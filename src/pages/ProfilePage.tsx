import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import {
  CalendarDays,
  ChevronRight,
  Info,
  LogOut,
  Mail,
  MapPin,
  Pencil,
  ShieldCheck,
  User,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Dialog } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { CustomSelect } from '@/components/ui/select'
import { CHURCH_INFO } from '@/data/churchData'

interface UserProfileState {
  name: string
  email: string
  ministryFocus: string
  location: string
}

export function ProfilePage() {
  const [profile, setProfile] = useState<UserProfileState>({
    name: 'Grace Okafor',
    email: 'grace.okafor@example.com',
    ministryFocus: 'Sunday Worship & Youth',
    location: 'North York, ON',
  })

  const [editOpen, setEditOpen] = useState(false)
  const [visitsOpen, setVisitsOpen] = useState(false)
  const [logoutOpen, setLogoutOpen] = useState(false)

  // Edit form draft state
  const [draftName, setDraftName] = useState(profile.name)
  const [draftEmail, setDraftEmail] = useState(profile.email)
  const [draftMinistry, setDraftMinistry] = useState(profile.ministryFocus)
  const [draftLocation, setDraftLocation] = useState(profile.location)

  const openEditModal = () => {
    setDraftName(profile.name)
    setDraftEmail(profile.email)
    setDraftMinistry(profile.ministryFocus)
    setDraftLocation(profile.location)
    setEditOpen(true)
  }

  const handleSaveProfile = (e: FormEvent) => {
    e.preventDefault()
    setProfile((prev) => ({
      ...prev,
      name: draftName.trim() || prev.name,
      email: draftEmail.trim() || prev.email,
      ministryFocus: draftMinistry,
      location: draftLocation.trim() || 'North York, ON',
    }))
    setEditOpen(false)
  }

  return (
    <div className="mx-auto max-w-2xl space-y-5 px-4 py-5 pb-16 sm:px-6 sm:py-8">
      {/* Profile Summary Card */}
      <Card>
        <CardContent className="p-0">
          <div className="flex items-center justify-between gap-3 p-5">
            <div className="flex min-w-0 items-center gap-3.5">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-brand-blue/30 bg-brand-blue-soft text-brand-blue">
                <User className="h-7 w-7" />
              </div>
              <div className="min-w-0">
                <h2 className="truncate text-lg font-extrabold text-secondary sm:text-xl">
                  {profile.name}
                </h2>
                <p className="truncate text-sm text-muted-foreground">{profile.email}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={openEditModal}
              aria-label="Edit profile"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-muted text-secondary transition-colors hover:bg-brand-gold-soft cursor-pointer"
            >
              <Pencil className="h-4 w-4" />
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-5 py-3 text-xs font-medium text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <span>{profile.ministryFocus}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-brand-red" />
              <span>{profile.location}</span>
            </span>
          </div>
        </CardContent>
      </Card>

      {/* Grouped Navigation & Preferences Card (Hamburger + Navbar items) */}
      <Card>
        <CardContent className="divide-y divide-border p-0">
          {/* Planned Visits */}
          <button
            type="button"
            onClick={() => setVisitsOpen(true)}
            className="flex w-full items-center justify-between gap-3 p-4 text-left transition-colors hover:bg-muted/60 first:rounded-t-xl cursor-pointer"
          >
            <div className="flex min-w-0 items-center gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-red-soft text-brand-red">
                <CalendarDays className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="font-bold text-secondary">My Planned Visits</p>
                <p className="truncate text-xs text-muted-foreground">
                  Sunday Celebration &amp; Monday Zoom Prayer
                </p>
              </div>
            </div>
            <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
          </button>

          {/* About Us */}
          <Link
            to="/about"
            className="flex items-center justify-between gap-3 p-4 transition-colors hover:bg-muted/60"
          >
            <div className="flex min-w-0 items-center gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-blue-soft text-brand-blue">
                <Info className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="font-bold text-secondary">About Us</p>
                <p className="truncate text-xs text-muted-foreground">
                  Est. {CHURCH_INFO.establishedYear} • {CHURCH_INFO.leadPastor}
                </p>
              </div>
            </div>
            <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
          </Link>

          {/* Contact & Directions */}
          <Link
            to="/visit"
            className="flex items-center justify-between gap-3 p-4 transition-colors hover:bg-muted/60"
          >
            <div className="flex min-w-0 items-center gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-blue-soft text-brand-blue">
                <Mail className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="font-bold text-secondary">Contact &amp; Directions</p>
                <p className="truncate text-xs text-muted-foreground">
                  {CHURCH_INFO.addressLine1} • {CHURCH_INFO.adminEmail}
                </p>
              </div>
            </div>
            <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
          </Link>

          {/* Church Admin Panel */}
          <Link
            to="/admin"
            className="flex items-center justify-between gap-3 p-4 transition-colors hover:bg-muted/60 last:rounded-b-xl"
          >
            <div className="flex min-w-0 items-center gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-red-soft text-primary">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="font-bold text-secondary">Church Admin Panel</p>
                <p className="truncate text-xs text-muted-foreground">
                  Manage events, prayers, donations &amp; members
                </p>
              </div>
            </div>
            <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
          </Link>
        </CardContent>
      </Card>

      {/* Log Out Button */}
      <Button
        type="button"
        variant="outline"
        size="lg"
        onClick={() => setLogoutOpen(true)}
        className="w-full border-primary/25 bg-brand-red-soft text-primary hover:bg-brand-red-soft/80"
      >
        <LogOut className="h-4 w-4" /> Log Out
      </Button>

      {/* Log Out Confirmation Modal */}
      <Dialog
        open={logoutOpen}
        onClose={() => setLogoutOpen(false)}
        title="Log Out"
        description="Are you sure you want to log out of your Love Assembly profile?"
      >
        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <Button type="button" variant="outline" onClick={() => setLogoutOpen(false)}>
            Cancel
          </Button>
          <Button
            type="button"
            onClick={() => {
              setLogoutOpen(false)
              window.dispatchEvent(new Event('loveassembly:replay-intro'))
            }}
          >
            Log Out
          </Button>
        </div>
      </Dialog>

      {/* Edit Profile Modal */}
      <Dialog
        open={editOpen}
        onClose={() => setEditOpen(false)}
        title="Edit Profile"
        description="Update your guest or member details for Love Assembly."
      >
        <form onSubmit={handleSaveProfile} noValidate className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="profile-name" className="text-xs font-semibold text-muted-foreground">
              Full Name
            </label>
            <Input
              id="profile-name"
              value={draftName}
              onChange={(e) => setDraftName(e.target.value)}
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="profile-email" className="text-xs font-semibold text-muted-foreground">
              Email Address
            </label>
            <Input
              id="profile-email"
              type="text"
              value={draftEmail}
              onChange={(e) => setDraftEmail(e.target.value)}
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="profile-ministry"
              className="text-xs font-semibold text-muted-foreground"
            >
              Ministry Focus
            </label>
            <CustomSelect
              id="profile-ministry"
              value={draftMinistry}
              onValueChange={setDraftMinistry}
              options={[
                'Sunday Worship & Youth',
                'Prayer & Intercession',
                'Friday Bible Study',
                'First-Time Guest',
              ]}
              ariaLabel="Ministry Focus"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="profile-location"
              className="text-xs font-semibold text-muted-foreground"
            >
              City / Neighbourhood
            </label>
            <Input
              id="profile-location"
              value={draftLocation}
              onChange={(e) => setDraftLocation(e.target.value)}
            />
          </div>

          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <Button type="button" variant="outline" onClick={() => setEditOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Save Changes</Button>
          </div>
        </form>
      </Dialog>

      {/* Planned Visits Summary Modal */}
      <Dialog
        open={visitsOpen}
        onClose={() => setVisitsOpen(false)}
        title="My Planned Visits"
        description="Your upcoming gatherings at Foursquare Love Assembly."
      >
        <div className="space-y-3 text-sm">
          <div className="rounded-xl border border-border bg-muted p-3.5 space-y-1">
            <p className="font-bold text-secondary">Sunday Celebration Service</p>
            <p className="text-xs text-muted-foreground">
              Every Sunday • 10:00 AM EST • {CHURCH_INFO.addressLine1}
            </p>
          </div>
          <div className="rounded-xl border border-border bg-muted p-3.5 space-y-1">
            <p className="font-bold text-secondary">Monday Zoom Prayer Meeting</p>
            <p className="text-xs text-muted-foreground">
              Every Monday • 8:00 PM EST • Online via Private Zoom Link
            </p>
          </div>
          <div className="pt-2 flex flex-col gap-2 sm:flex-row">
            <Link to="/visit" onClick={() => setVisitsOpen(false)} className="flex-1">
              <Button className="w-full">Plan a New Visit</Button>
            </Link>
            <Button
              type="button"
              variant="outline"
              onClick={() => setVisitsOpen(false)}
              className="flex-1"
            >
              Close
            </Button>
          </div>
        </div>
      </Dialog>
    </div>
  )
}
