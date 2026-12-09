import { NavLink } from 'react-router-dom'
import { CalendarDays, Heart, Home, Image, MapPin } from 'lucide-react'
import { cn } from '@/lib/utils'

const MOBILE_TABS = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/services', label: 'Services', icon: CalendarDays },
  { to: '/visit', label: 'Visit', icon: MapPin },
  { to: '/gallery', label: 'Gallery', icon: Image },
  { to: '/give', label: 'Give', icon: Heart },
] as const

/** Mobile-first thumb-friendly bottom navigation bar with active pill indicator. */
export function MobileBottomNav() {
  return (
    <nav
      aria-label="Mobile quick navigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border/80 bg-card/95 backdrop-blur-lg lg:hidden"
    >
      <div className="grid grid-cols-5 px-1 py-1.5">
        {MOBILE_TABS.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              cn(
                'flex flex-col items-center justify-center gap-0.5 py-1 text-[11px] font-semibold transition-colors',
                isActive ? 'text-primary' : 'text-muted-foreground hover:text-foreground',
              )
            }
          >
            {({ isActive }) => (
              <>
                <span
                  className={cn(
                    'flex h-7 w-12 items-center justify-center rounded-full transition-colors',
                    isActive ? 'bg-brand-red-soft text-brand-red' : 'bg-transparent',
                  )}
                >
                  <Icon className="h-4.5 w-4.5" />
                </span>
                <span>{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
