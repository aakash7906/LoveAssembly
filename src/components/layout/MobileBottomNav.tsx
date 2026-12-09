import { NavLink, useLocation } from 'react-router-dom'
import { CalendarDays, Heart, Home, Image, MapPin, type LucideIcon } from 'lucide-react'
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

/** Smoothly animated curved-notch bottom navigation bar with a floating active icon circle. */
export function FloatingNavDock({ items, ariaLabel, className }: FloatingNavDockProps) {
  const { pathname } = useLocation()

  const matchedIndex = items.findIndex((item) =>
    item.end ? pathname === item.to : pathname === item.to || pathname.startsWith(`${item.to}/`),
  )
  const hasActiveTab = matchedIndex !== -1
  const activeIndex = hasActiveTab ? matchedIndex : 0

  const colPercent = 100 / items.length
  const centerPercent = (activeIndex + 0.5) * colPercent
  // SVG is 200% wide, so shifting by (centerPercent - 50)% of bar = (centerPercent - 50) / 2 % of SVG
  const svgTranslatePercent = (centerPercent - 50) / 2
  const ActiveIcon = items[activeIndex]?.icon

  return (
    <div className={cn('pointer-events-none fixed inset-x-0 bottom-0 z-40 px-3 pb-2.5', className)}>
      <nav
        aria-label={ariaLabel}
        className="pointer-events-auto relative mx-auto h-16 max-w-md drop-shadow-[0_-4px_18px_rgba(31,23,26,0.1)]"
      >
        {/* Sliding Curved-Notch Background (clipped cleanly to rounded bar) */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
          {hasActiveTab ? (
            <div
              style={{ transform: `translateX(${svgTranslatePercent}%)` }}
              className="absolute inset-y-0 -left-1/2 w-[200%] transition-transform duration-300 ease-out"
            >
              <svg
                viewBox="0 0 800 64"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="h-full w-full"
              >
                {/* Deep hemisphere cradle centered at x=400 (50% of 800) */}
                <path
                  d="M 0,0 L 346,0 C 366,0 366,38 400,38 C 434,38 434,0 454,0 L 800,0 L 800,64 L 0,64 Z"
                  fill="var(--brand-red-soft)"
                />
              </svg>
            </div>
          ) : (
            <div className="h-full w-full bg-brand-red-soft" />
          )}
        </div>

        {/* Floating Active Circle */}
        {hasActiveTab && ActiveIcon && (
          <div
            style={{ left: `${centerPercent}%` }}
            className="pointer-events-none absolute -top-3.5 z-10 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full bg-card text-primary shadow-[0_6px_18px_rgba(31,23,26,0.16)] transition-all duration-300 ease-out"
          >
            <ActiveIcon className="h-5 w-5 translate-y-0.5 transition-transform duration-200" />
          </div>
        )}

        {/* Fixed 5-Column Tab Items */}
        <div className="relative z-10 grid h-full grid-cols-5">
          {items.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              aria-label={label}
              className={({ isActive }) =>
                cn(
                  'flex flex-col items-center justify-end gap-1 pb-2 text-[10px] transition-colors focus:outline-none focus-visible:outline-none',
                  isActive
                    ? 'font-bold text-primary'
                    : 'font-medium text-secondary/75 hover:text-secondary',
                )
              }
            >
              {({ isActive }) => (
                <>
                  <Icon
                    className={cn(
                      'h-4.5 w-4.5 shrink-0 transition-all duration-200',
                      isActive ? 'translate-y-2 opacity-0' : 'translate-y-0 opacity-100',
                    )}
                  />
                  <span className="leading-none">{label}</span>
                </>
              )}
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  )
}

const MOBILE_TABS: readonly NavDockItem[] = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/services', label: 'Services', icon: CalendarDays },
  { to: '/visit', label: 'Visit', icon: MapPin },
  { to: '/gallery', label: 'Gallery', icon: Image },
  { to: '/give', label: 'Give', icon: Heart },
]

/** Mobile-first bottom navigation bar for the Member App. */
export function MobileBottomNav() {
  return (
    <FloatingNavDock
      items={MOBILE_TABS}
      ariaLabel="Mobile quick navigation"
      className="lg:hidden"
    />
  )
}
