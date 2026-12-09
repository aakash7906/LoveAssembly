import { CalendarDays, Heart, Home, Image, MapPin } from 'lucide-react'
import { FloatingNavDock, type NavDockItem } from '@/components/layout/FloatingNavDock'

const MOBILE_TABS: readonly NavDockItem[] = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/services', label: 'Services', icon: CalendarDays },
  { to: '/visit', label: 'Visit', icon: MapPin },
  { to: '/gallery', label: 'Gallery', icon: Image },
  { to: '/give', label: 'Give', icon: Heart },
]

/** Mobile-first floating expanding pill navigation dock. */
export function MobileBottomNav() {
  return (
    <FloatingNavDock
      items={MOBILE_TABS}
      ariaLabel="Mobile quick navigation"
      className="lg:hidden"
    />
  )
}
