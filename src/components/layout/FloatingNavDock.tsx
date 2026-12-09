import { NavLink } from 'react-router-dom'
import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface NavDockItem {
  to: string
  label: string
  icon: LucideIcon
  end?: boolean
}

interface FloatingNavDockProps {
  items: readonly NavDockItem[]
  ariaLabel: string
  className?: string
}

/** Transparent frosted-glass floating dock with upward icon zoom animation on active/tap. */
export function FloatingNavDock({ items, ariaLabel, className }: FloatingNavDockProps) {
  return (
    <div className={cn('pointer-events-none fixed inset-x-0 bottom-3.5 z-40 px-3.5', className)}>
      <nav
        aria-label={ariaLabel}
        className="pointer-events-auto mx-auto grid max-w-md grid-cols-5 gap-1 rounded-3xl border border-border/60 bg-card/55 p-1.5 shadow-[0_12px_32px_-8px_rgba(31,23,26,0.14)] backdrop-blur-xl"
      >
        {items.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            aria-label={label}
            className={({ isActive }) =>
              cn(
                'group flex flex-col items-center justify-center gap-0.5 rounded-2xl py-1.5 text-[10px] transition-all duration-200',
                isActive
                  ? 'bg-primary font-bold text-primary-foreground shadow-sm'
                  : 'font-medium text-secondary/75 hover:bg-card/60 hover:text-secondary',
              )
            }
          >
            {({ isActive }) => (
              <>
                <Icon
                  className={cn(
                    'h-4.5 w-4.5 shrink-0 transition-transform duration-300 ease-out group-active:-translate-y-1 group-active:scale-120',
                    isActive ? '-translate-y-0.5 scale-115' : 'translate-y-0 scale-100',
                  )}
                />
                <span className="leading-none">{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
