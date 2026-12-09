import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { ArrowLeft, User } from 'lucide-react'
import { FoursquareEmblem } from '@/components/brand/FoursquareEmblem'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Services' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/give', label: 'Watch & Give' },
  { to: '/visit', label: 'Visit' },
] as const

export function Navbar() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const isProfilePage = pathname === '/profile'

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-card/95 backdrop-blur-md">
      {isProfilePage ? (
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => navigate(-1)}
              aria-label="Go back"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-muted cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <span className="text-lg font-bold text-secondary">My Profile</span>
          </div>

          <div className="inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-secondary bg-brand-gold-soft text-secondary">
            <User className="h-5 w-5" />
          </div>
        </div>
      ) : (
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
          <Link
            to="/"
            className="flex items-center gap-2.5 text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-lg"
          >
            <FoursquareEmblem size={34} />
            <div className="leading-tight">
              <span className="block text-base font-bold tracking-tight text-secondary sm:text-lg">
                Love Assembly
              </span>
              <span className="block text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                Foursquare Gospel Church
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-5 lg:flex" aria-label="Main navigation">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  cn(
                    'text-sm font-semibold transition-colors hover:text-primary',
                    isActive ? 'text-primary' : 'text-foreground',
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              to="/profile"
              aria-label="My Profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-muted text-secondary transition-colors hover:bg-brand-gold-soft"
            >
              <User className="h-5 w-5" />
            </Link>

            <Link to="/visit" className="hidden sm:inline-flex">
              <Button size="sm" className="px-4">
                Plan Your Visit
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
