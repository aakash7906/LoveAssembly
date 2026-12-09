import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Bell,
  CalendarDays,
  CalendarPlus,
  CheckCircle2,
  Gift,
  Heart,
  Home,
  Megaphone,
  PlayCircle,
  UserPlus,
  Users,
  Wallet,
} from 'lucide-react'
import { AdminHeader } from '@/components/admin/AdminHeader'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Dialog } from '@/components/ui/dialog'
import { Input, Textarea } from '@/components/ui/input'
import {
  INITIAL_ADMIN_EVENTS,
  INITIAL_DONATIONS,
  INITIAL_MEMBERS,
  INITIAL_PRAYER_REQUESTS,
} from '@/data/adminData'
import { CHURCH_INFO } from '@/data/churchData'

export function AdminDashboardPage() {
  const [noticeOpen, setNoticeOpen] = useState(false)
  const [noticeTitle, setNoticeTitle] = useState('')
  const [noticeBody, setNoticeBody] = useState('')
  const [noticeSent, setNoticeSent] = useState(false)

  const totalDonations = INITIAL_DONATIONS.reduce((sum, d) => sum + d.amount, 0) + 11650
  const upcomingCount = INITIAL_ADMIN_EVENTS.filter((e) => e.timeframe === 'upcoming').length
  const nextEvent = INITIAL_ADMIN_EVENTS.find((e) => e.id === 'ev-2') ?? INITIAL_ADMIN_EVENTS[0]

  const handleSendNotice = (e: FormEvent) => {
    e.preventDefault()
    setNoticeSent(true)
  }

  return (
    <div className="space-y-5 pb-6">
      <AdminHeader
        title="Dashboard"
        leftSlot={
          <Link
            to="/"
            aria-label="Back to Member App"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md text-inverted-foreground transition-colors hover:bg-inverted-foreground/15"
          >
            <Home className="h-5 w-5" />
          </Link>
        }
        rightSlot={
          <button
            type="button"
            onClick={() => {
              setNoticeSent(false)
              setNoticeOpen(true)
            }}
            aria-label="Send announcement"
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-md text-inverted-foreground transition-colors hover:bg-inverted-foreground/15 cursor-pointer"
          >
            <Bell className="h-5 w-5" />
            <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-accent" />
          </button>
        }
      />

      <div className="mx-auto max-w-2xl space-y-5 px-4 sm:px-6 -mt-3">
        {/* Pastor Welcome + Date Card */}
        <Card>
          <CardContent className="flex items-center justify-between gap-3 p-3.5 sm:p-4">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-red-soft text-sm font-bold text-primary">
                SA
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-medium text-muted-foreground">Welcome back,</p>
                <p className="truncate text-sm font-bold text-secondary">
                  {CHURCH_INFO.leadPastor}
                </p>
                <p className="text-[11px] text-muted-foreground">Church Administrator</p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1.5 rounded-xl border border-border bg-muted px-2.5 py-1.5 text-[11px] font-semibold text-secondary">
              <CalendarDays className="h-3.5 w-3.5 text-primary" />
              <span>Sun, Dec 13</span>
            </div>
          </CardContent>
        </Card>

        {/* 2x2 KPI Stats Grid */}
        <div className="grid grid-cols-2 gap-3">
          <Link to="/admin/members" className="block">
            <Card className="h-full transition-transform hover:-translate-y-0.5">
              <CardContent className="p-4 space-y-2">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand-navy-soft text-secondary">
                  <Users className="h-4.5 w-4.5" />
                </span>
                <div>
                  <p className="text-xl font-bold text-secondary">
                    {243 + INITIAL_MEMBERS.length}
                  </p>
                  <p className="text-xs text-muted-foreground">Total Members</p>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link to="/admin/prayers" className="block">
            <Card className="h-full transition-transform hover:-translate-y-0.5">
              <CardContent className="p-4 space-y-2">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand-red-soft text-primary">
                  <Heart className="h-4.5 w-4.5 fill-current" />
                </span>
                <div>
                  <p className="text-xl font-bold text-secondary">
                    {43 + INITIAL_PRAYER_REQUESTS.length}
                  </p>
                  <p className="text-xs text-muted-foreground">Prayer Requests</p>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link to="/admin/donations" className="block">
            <Card className="h-full transition-transform hover:-translate-y-0.5">
              <CardContent className="p-4 space-y-2">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand-red-soft text-primary">
                  <Gift className="h-4.5 w-4.5" />
                </span>
                <div>
                  <p className="text-xl font-bold text-secondary">
                    ${totalDonations.toLocaleString()}
                  </p>
                  <p className="text-xs text-muted-foreground">Donations</p>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link to="/admin/events" className="block">
            <Card className="h-full transition-transform hover:-translate-y-0.5">
              <CardContent className="p-4 space-y-2">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand-gold-soft text-primary">
                  <CalendarDays className="h-4.5 w-4.5" />
                </span>
                <div>
                  <p className="text-xl font-bold text-secondary">{upcomingCount}</p>
                  <p className="text-xs text-muted-foreground">Upcoming Events</p>
                </div>
              </CardContent>
            </Card>
          </Link>
        </div>

        {/* Quick Actions (3x2 Grid) */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-secondary">Quick Actions</h2>
            <Link
              to="/admin/more"
              className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
            >
              See All <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            <Link
              to="/admin/events"
              className="flex flex-col items-center gap-2 rounded-2xl border border-border bg-card p-3.5 text-center shadow-brand transition-transform hover:-translate-y-0.5"
            >
              <CalendarPlus className="h-5 w-5 text-primary" />
              <span className="text-[11px] font-semibold text-secondary">Add Event</span>
            </Link>

            <Link
              to="/admin/prayers"
              className="flex flex-col items-center gap-2 rounded-2xl border border-border bg-card p-3.5 text-center shadow-brand transition-transform hover:-translate-y-0.5"
            >
              <Heart className="h-5 w-5 text-primary" />
              <span className="text-[11px] font-semibold text-secondary">View Prayers</span>
            </Link>

            <Link
              to="/admin/donations"
              className="flex flex-col items-center gap-2 rounded-2xl border border-border bg-card p-3.5 text-center shadow-brand transition-transform hover:-translate-y-0.5"
            >
              <Wallet className="h-5 w-5 text-primary" />
              <span className="text-[11px] font-semibold text-secondary">Record Donation</span>
            </Link>

            <Link
              to="/admin/sermons"
              className="flex flex-col items-center gap-2 rounded-2xl border border-border bg-card p-3.5 text-center shadow-brand transition-transform hover:-translate-y-0.5"
            >
              <PlayCircle className="h-5 w-5 text-primary" />
              <span className="text-[11px] font-semibold text-secondary">Upload Sermon</span>
            </Link>

            <Link
              to="/admin/members"
              className="flex flex-col items-center gap-2 rounded-2xl border border-border bg-card p-3.5 text-center shadow-brand transition-transform hover:-translate-y-0.5"
            >
              <UserPlus className="h-5 w-5 text-primary" />
              <span className="text-[11px] font-semibold text-secondary">Add Member</span>
            </Link>

            <button
              type="button"
              onClick={() => {
                setNoticeSent(false)
                setNoticeOpen(true)
              }}
              className="flex flex-col items-center gap-2 rounded-2xl border border-border bg-card p-3.5 text-center shadow-brand transition-transform hover:-translate-y-0.5 cursor-pointer"
            >
              <Megaphone className="h-5 w-5 text-primary" />
              <span className="text-[11px] font-semibold text-secondary">Send Notice</span>
            </button>
          </div>
        </div>

        {/* Upcoming Events Preview */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-secondary">Upcoming Events</h2>
            <Link
              to="/admin/events"
              className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
            >
              See All <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <Link to="/admin/events" className="block">
            <Card className="overflow-hidden transition-transform hover:-translate-y-0.5">
              <CardContent className="flex items-center justify-between gap-3 p-0">
                <div className="flex min-w-0 items-center gap-3 p-3.5">
                  <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-xl bg-brand-red-soft text-primary">
                    <span className="text-[10px] font-bold uppercase">{nextEvent.month}</span>
                    <span className="text-base font-extrabold leading-tight text-secondary">
                      {nextEvent.day}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-secondary">{nextEvent.title}</p>
                    <p className="truncate text-xs text-muted-foreground">{nextEvent.time}</p>
                  </div>
                </div>
                <img
                  src="/images/gallery-2.jpg"
                  alt={nextEvent.title}
                  className="h-18 w-24 shrink-0 object-cover"
                />
              </CardContent>
            </Card>
          </Link>
        </div>
      </div>

      {/* Send Announcement Modal */}
      <Dialog
        open={noticeOpen}
        onClose={() => setNoticeOpen(false)}
        title="Send Church Notification"
        description="Broadcast a quick update to Love Assembly members."
      >
        {noticeSent ? (
          <div className="space-y-4 py-2 text-center">
            <CheckCircle2 className="mx-auto h-10 w-10 text-success" />
            <p className="text-sm font-semibold text-secondary">
              Announcement prepared for congregation!
            </p>
            <Button onClick={() => setNoticeOpen(false)} className="w-full">
              Done
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSendNotice} noValidate className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="notice-title" className="text-xs font-semibold text-muted-foreground">
                Title
              </label>
              <Input
                id="notice-title"
                value={noticeTitle}
                onChange={(e) => setNoticeTitle(e.target.value)}
                placeholder="e.g., Youth Sunday This Week"
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="notice-body" className="text-xs font-semibold text-muted-foreground">
                Message
              </label>
              <Textarea
                id="notice-body"
                value={noticeBody}
                onChange={(e) => setNoticeBody(e.target.value)}
                placeholder="Write a short message..."
              />
            </div>
            <Button type="submit" className="w-full">
              Send Notification
            </Button>
          </form>
        )}
      </Dialog>
    </div>
  )
}
