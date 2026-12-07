import { cn } from './cn'
import { Tag } from './tag'
import type { IStoreAccessScope } from './screen.interfaces'
import { Tone } from './ui.interfaces'

interface IStoreAccessRowProps {
  scope: IStoreAccessScope
  isGranted: boolean
  isPending: boolean
  onToggle: (isGranted: boolean) => void
}

export function StoreAccessRow({ scope, isGranted, isPending, onToggle }: IStoreAccessRowProps) {
  return (
    <li
      className={cn(
        'flex items-start gap-3 border-b border-hair-2 px-4 py-3.5 transition-colors last:border-b-0',
        isPending && 'bg-sunk/40',
      )}
    >
      <div className="min-w-0 flex-1">
        <div className="mb-1 flex items-center gap-2">
          <p className="truncate text-sm font-semibold">{scope.title}</p>
          {isPending ? (
            <span
              aria-live="polite"
              className="text-[11px] font-semibold uppercase tracking-[0.4px] text-faint"
            >
              Waiting for Shopify…
            </span>
          ) : (
            isGranted && <Tag label="Allowed" tone={Tone.Ok} hasDot />
          )}
        </div>
        <p className="text-[12.5px] leading-relaxed text-muted">{scope.detail}</p>
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={isGranted}
        aria-label={`Allow nuhello to read ${scope.title.toLowerCase()}`}
        aria-busy={isPending}
        disabled={isPending}
        onClick={() => onToggle(!isGranted)}
        className={cn(
          'mt-0.5 inline-flex h-6 w-11 flex-none items-center rounded-full border transition-colors duration-200',
          isPending ? 'cursor-wait' : 'cursor-pointer',
          isGranted ? 'border-brand bg-brand' : 'border-hair bg-sunk',
        )}
      >
        <span
          className={cn(
            'grid size-4 place-items-center rounded-full bg-white shadow-sm',
            'transition-transform duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)]',
            isGranted ? 'translate-x-[22px]' : 'translate-x-[3px]',
          )}
        >
          {isPending && (
            <span
              aria-hidden="true"
              className={cn(
                'size-2.5 animate-spin rounded-full border-[1.5px] motion-reduce:animate-pulse',
                isGranted ? 'border-brand/25 border-t-brand' : 'border-ink/20 border-t-ink/60',
              )}
            />
          )}
        </span>
      </button>
    </li>
  )
}
