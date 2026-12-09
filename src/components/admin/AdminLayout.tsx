import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { BarChart3, HeartHandshake, Home, MoreHorizontal, Wallet } from 'lucide-react'
import { DesktopDeviceFrame } from '@/components/layout/DesktopDeviceFrame'
import { FloatingNavDock, type NavDockItem } from '@/components/layout/MobileBottomNav'

const ADMIN_TABS: readonly NavDockItem[] = [
  { to: '/admin', label: 'Home', icon: Home, end: true },
  { to: '/admin/prayers', label: 'Prayers', icon: HeartHandshake },
  { to: '/admin/donations', label: 'Donations', icon: Wallet },
  { to: '/admin/reports', label: 'Reports', icon: BarChart3 },
  { to: '/admin/more', label: 'More', icon: MoreHorizontal },
]

export function AdminLayout() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  return (
    <DesktopDeviceFrame>
      <div className="flex min-h-screen flex-col bg-background text-foreground">
        <main className="flex-1 pb-24">
          <Outlet />
        </main>

        <FloatingNavDock items={ADMIN_TABS} ariaLabel="Admin navigation" />
      </div>
    </DesktopDeviceFrame>
  )
}
