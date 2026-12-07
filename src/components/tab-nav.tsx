import { NavLink } from 'react-router'
import { cn } from '@plugins/ui/cn'

interface ITabDefinition {
  to: string
  label: string
  count: string
  end: boolean
}

const TABS: ITabDefinition[] = [
  { to: '/', label: 'Dashboard', count: '', end: true },
  { to: '/brand-health', label: 'Brand Health', count: '', end: false },
  { to: '/voice-of-customer', label: 'Voice of Customer', count: '', end: false },
  { to: '/inbox', label: 'Inbox', count: '', end: false },
  { to: '/plan', label: 'Plan', count: '', end: false },
]

export function TabNav() {
  return (
    <nav aria-label="nuhello sections" className="flex flex-wrap gap-1 border-b border-hair">
      {TABS.map((tab) => (
        <NavLink
          key={tab.to}
          to={tab.to}
          end={tab.end}
          className={({ isActive }) =>
            cn(
              '-mb-px flex items-center whitespace-nowrap border-b-2 px-3.5 py-3 text-sm',
              isActive
                ? 'border-brand font-semibold text-brand'
                : 'border-transparent font-medium text-muted hover:text-ink-2',
            )
          }
        >
          {({ isActive }) => (
            <>
              {tab.label}
              {tab.count !== '' && (
                <span
                  className={cn(
                    'ml-1.5 rounded-full px-[7px] py-0.5 text-[11px] font-semibold',
                    isActive ? 'bg-brand-100 text-brand' : 'bg-hair-2 text-muted',
                  )}
                >
                  {tab.count}
                </span>
              )}
            </>
          )}
        </NavLink>
      ))}
    </nav>
  )
}
