import { CONNECT_SCOPES } from '@plugins/types/connect'

export function ScopeList() {
  return (
    <ul className="flex flex-col gap-3">
      {CONNECT_SCOPES.map((scope) => (
        <li key={scope} className="flex items-start gap-3 text-[13.5px] text-ink-2">
          <span
            aria-hidden="true"
            className="mt-px grid size-[18px] flex-none place-items-center rounded-full bg-ok-bg text-[10px] font-extrabold text-ok"
          >
            ✓
          </span>
          {scope}
        </li>
      ))}
    </ul>
  )
}
