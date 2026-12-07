import type { Plugin } from 'vite'

interface IWordPressGlobal {
  readonly global: string
  readonly exports: readonly string[]
}

const VIRTUAL_PREFIX = '\0wordpress-global:'

const REACT_EXPORTS = [
  'Children',
  'Component',
  'Fragment',
  'Profiler',
  'PureComponent',
  'StrictMode',
  'Suspense',
  'cloneElement',
  'createContext',
  'createElement',
  'createRef',
  'forwardRef',
  'isValidElement',
  'lazy',
  'memo',
  'startTransition',
  'use',
  'useActionState',
  'useCallback',
  'useContext',
  'useDebugValue',
  'useDeferredValue',
  'useEffect',
  'useId',
  'useImperativeHandle',
  'useInsertionEffect',
  'useLayoutEffect',
  'useMemo',
  'useOptimistic',
  'useReducer',
  'useRef',
  'useState',
  'useSyncExternalStore',
  'useTransition',
  'version',
]

const REACT_DOM_EXPORTS = [
  'createPortal',
  'createRoot',
  'flushSync',
  'hydrateRoot',
  'unstable_batchedUpdates',
  'version',
]

const WORDPRESS_GLOBALS: Record<string, IWordPressGlobal> = {
  react: { global: 'React', exports: REACT_EXPORTS },
  'react-dom': { global: 'ReactDOM', exports: REACT_DOM_EXPORTS },
  'react-dom/client': { global: 'ReactDOM', exports: REACT_DOM_EXPORTS },
  'react/jsx-runtime': { global: 'ReactJSXRuntime', exports: ['Fragment', 'jsx', 'jsxs'] },
}

function wordpressGlobalModule(wordpressGlobal: IWordPressGlobal) {
  const namedExports = wordpressGlobal.exports.map((name) => `export const ${name} = host.${name};`)
  const header = [`const host = window.${wordpressGlobal.global};`, 'export default host;']
  return [...header, ...namedExports].join('\n')
}

export function wordpressReactGlobals(): Plugin {
  return {
    name: 'nuhello:wordpress-react-globals',
    apply: 'build',
    enforce: 'pre',
    resolveId(source) {
      return Object.hasOwn(WORDPRESS_GLOBALS, source) ? VIRTUAL_PREFIX + source : null
    },
    load(id) {
      if (!id.startsWith(VIRTUAL_PREFIX)) {
        return null
      }
      const wordpressGlobal = WORDPRESS_GLOBALS[id.slice(VIRTUAL_PREFIX.length)]
      return wordpressGlobal === undefined ? null : wordpressGlobalModule(wordpressGlobal)
    },
  }
}
