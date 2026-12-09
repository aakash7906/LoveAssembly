import { useEffect } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { BarChart3, HeartHandshake, Home, MoreHorizontal, Wallet } from 'lucide-react'
import { DesktopDeviceFrame } from '@/components/layout/DesktopDeviceFrame'
import { cn } from '@/lib/utils'

const ADMIN_TABS = [
  { to: '/admin', label: 'Home', icon: Home, end: true },
  { to: '/admin/prayers', label: 'Prayers', icon: HeartHandshake, end: false },
  { to: '/admin/donations', label: 'Donations', icon: Wallet, end: false },
  { to: '/admin/reports', label: 'Reports', icon: BarChart3, end: false },
  { to: '/admin/more', label: 'More', icon: MoreHorizontal, end: false },
] as const

export function AdminLayout() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  return (
    <DesktopDeviceFrame>
      <div className="flex min-h-screen flex-col bg-background text-foreground">
        <main className="flex-1 pb-20 lg:pb-6">
          <Outlet />
        </main>

        {/* Admin Bottom Navigation Bar */}
        <nav
          aria-label="Admin navigation"
          className="fixed inset-x-0 bottom-0 z-40 border-t border-border/80 bg-card/95 backdrop-blur-lg"
        >
          <div className="mx-auto grid max-w-2xl grid-cols-5 px-1 py-1.5">
            {ADMIN_TABS.map(({ to, label, icon: Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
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
      </div>
    </DesktopDeviceFrame>
  )
}
