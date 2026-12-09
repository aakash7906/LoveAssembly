import { useMemo, useState, type FormEvent } from 'react'
import { CalendarPlus, MapPin, Plus, Search } from 'lucide-react'
import { AdminHeader } from '@/components/admin/AdminHeader'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Dialog } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { CustomSelect } from '@/components/ui/select'
import { Tabs } from '@/components/ui/tabs'
import { INITIAL_ADMIN_EVENTS, type AdminEvent } from '@/data/adminData'

type EventTab = 'upcoming' | 'past'

export function AdminEventsPage() {
  const [events, setEvents] = useState<AdminEvent[]>(INITIAL_ADMIN_EVENTS)
  const [tab, setTab] = useState<EventTab>('upcoming')
  const [query, setQuery] = useState('')
  const [createOpen, setCreateOpen] = useState(false)

  const [title, setTitle] = useState('')
  const [month, setMonth] = useState('DEC')
  const [day, setDay] = useState('27')
  const [time, setTime] = useState('10:00 AM – 12:00 PM')
  const [location, setLocation] = useState('Unit 13, 955 Wilson Ave')
  const [status, setStatus] = useState<'Published' | 'Draft'>('Published')

  const upcomingCount = events.filter((e) => e.timeframe === 'upcoming').length
  const pastCount = events.filter((e) => e.timeframe === 'past').length

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return events.filter((ev) => {
      const matchesTab = ev.timeframe === tab
      const matchesQuery =
        !q || ev.title.toLowerCase().includes(q) || ev.location.toLowerCase().includes(q)
      return matchesTab && matchesQuery
    })
  }, [events, tab, query])

  const toggleStatus = (id: string) => {
    setEvents((prev) =>
      prev.map((ev) =>
        ev.id === id
          ? { ...ev, status: ev.status === 'Published' ? 'Draft' : 'Published' }
          : ev,
      ),
    )
  }

  const handleCreate = (e: FormEvent) => {
    e.preventDefault()
    const created: AdminEvent = {
      id: `ev-${Date.now()}`,
      month: month.trim().toUpperCase() || 'DEC',
      day: day.trim() || '27',
      title: title.trim() || 'Special Prayer Service',
      time: time.trim() || '10:00 AM',
      location: location.trim() || 'Unit 13, 955 Wilson Ave',
      status,
      timeframe: 'upcoming',
    }
    setEvents((prev) => [created, ...prev])
    setTitle('')
    setCreateOpen(false)
    setTab('upcoming')
  }

  return (
    <div className="space-y-4 pb-8">
      <AdminHeader
        title="Events"
        rightSlot={
          <button
            type="button"
            onClick={() => setCreateOpen(true)}
            aria-label="Create event"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md text-inverted-foreground transition-colors hover:bg-inverted-foreground/15 cursor-pointer"
          >
            <Plus className="h-5 w-5" />
          </button>
        }
      />

      <div className="mx-auto max-w-2xl space-y-4 px-4 sm:px-6 -mt-2">
        <Tabs
          value={tab}
          onChange={setTab}
          className="grid w-full grid-cols-2"
          options={[
            { value: 'upcoming', label: `Upcoming (${upcomingCount})` },
            { value: 'past', label: `Past Events (${pastCount})` },
          ]}
        />

        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search events..."
            className="pl-10"
          />
        </div>

        <div className="space-y-2.5">
          {filtered.map((ev) => (
            <Card key={ev.id}>
              <CardContent className="flex items-center justify-between gap-3 p-3.5">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-13 w-13 shrink-0 flex-col items-center justify-center rounded-xl bg-brand-red-soft text-primary">
                    <span className="text-[10px] font-bold uppercase">{ev.month}</span>
                    <span className="text-base font-extrabold leading-tight text-secondary">
                      {ev.day}
                    </span>
                  </div>
                  <div className="min-w-0 space-y-0.5">
                    <p className="truncate text-sm font-bold text-secondary">{ev.title}</p>
                    <p className="truncate text-xs text-muted-foreground">{ev.time}</p>
                    <p className="flex items-center gap-1 truncate text-xs text-muted-foreground">
                      <MapPin className="h-3 w-3 shrink-0 text-primary" />
                      <span className="truncate">{ev.location}</span>
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => toggleStatus(ev.id)}
                  title="Tap to toggle Published / Draft"
                  className="shrink-0 cursor-pointer"
                >
                  <Badge variant={ev.status === 'Published' ? 'success' : 'muted'}>
                    {ev.status}
                  </Badge>
                </button>
              </CardContent>
            </Card>
          ))}
        </div>

        <Button type="button" size="lg" onClick={() => setCreateOpen(true)} className="w-full">
          <CalendarPlus className="h-4 w-4" /> Create New Event
        </Button>
      </div>

      {/* Create Event Modal */}
      <Dialog
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        title="Create New Event"
        description="Add a gathering to the Love Assembly calendar."
      >
        <form onSubmit={handleCreate} noValidate className="space-y-4">
          <Input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Event Title"
          />
          <div className="grid grid-cols-2 gap-3">
            <Input value={month} onChange={(e) => setMonth(e.target.value)} placeholder="Month (DEC)" />
            <Input value={day} onChange={(e) => setDay(e.target.value)} placeholder="Day (27)" />
          </div>
          <Input value={time} onChange={(e) => setTime(e.target.value)} placeholder="Time" />
          <Input
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Location"
          />
          <CustomSelect
            value={status}
            onValueChange={(val) => setStatus(val as 'Published' | 'Draft')}
            options={['Published', 'Draft']}
          />
          <Button type="submit" className="w-full">
            Save Event
          </Button>
        </form>
      </Dialog>
    </div>
  )
}
