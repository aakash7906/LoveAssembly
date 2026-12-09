import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight, CalendarDays, Check, MapPin } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Tabs } from '@/components/ui/tabs'
import { CHURCH_INFO } from '@/data/churchData'

type EventFilter = 'upcoming' | 'past' | 'all'

interface ChurchEventItem {
  id: string
  month: string
  day: string
  title: string
  time: string
  location: string
  status: 'upcoming' | 'past'
  serviceSlug: string
}

const CHURCH_EVENTS: ChurchEventItem[] = [
  {
    id: 'dec-11-friday',
    month: 'DEC',
    day: '11',
    title: 'In-Person Friday Service',
    time: '7:00 PM EST • 2nd Friday',
    location: 'Unit 13, 955 Wilson Ave',
    status: 'upcoming',
    serviceSlug: 'second-friday-in-person',
  },
  {
    id: 'dec-13-sunday',
    month: 'DEC',
    day: '13',
    title: 'Sunday Celebration Service',
    time: '10:00 AM EST',
    location: 'Unit 13, 955 Wilson Ave',
    status: 'upcoming',
    serviceSlug: 'sunday-celebration-service',
  },
  {
    id: 'dec-14-zoom',
    month: 'DEC',
    day: '14',
    title: 'Monday Zoom Prayer Meeting',
    time: '8:00 PM EST',
    location: 'Online via Private Zoom',
    status: 'upcoming',
    serviceSlug: 'monday-zoom-prayer',
  },
  {
    id: 'dec-20-youth',
    month: 'DEC',
    day: '20',
    title: 'Youth Sunday',
    time: '10:00 AM EST • 3rd Sunday',
    location: 'Unit 13, 955 Wilson Ave',
    status: 'upcoming',
    serviceSlug: 'youth-sunday',
  },
  {
    id: 'dec-25-vigil',
    month: 'DEC',
    day: '25',
    title: 'Monthly Night Vigil',
    time: 'Last Friday • Night',
    location: 'Unit 13, 955 Wilson Ave',
    status: 'upcoming',
    serviceSlug: 'monthly-night-vigil',
  },
  {
    id: 'dec-06-sunday',
    month: 'DEC',
    day: '06',
    title: 'Sunday Celebration Service',
    time: '10:00 AM EST',
    location: 'Unit 13, 955 Wilson Ave',
    status: 'past',
    serviceSlug: 'sunday-celebration-service',
  },
  {
    id: 'dec-04-friday',
    month: 'DEC',
    day: '04',
    title: 'Friday Bible Study & Prayer',
    time: '7:00 PM EST',
    location: 'Love Assembly',
    status: 'past',
    serviceSlug: 'friday-bible-study-prayer',
  },
  {
    id: 'nov-27-vigil',
    month: 'NOV',
    day: '27',
    title: 'Monthly Night Vigil',
    time: 'Last Friday • Night',
    location: 'Unit 13, 955 Wilson Ave',
    status: 'past',
    serviceSlug: 'monthly-night-vigil',
  },
]

export function EventsPage() {
  const navigate = useNavigate()
  const [filter, setFilter] = useState<EventFilter>('upcoming')
  const [calendarAdded, setCalendarAdded] = useState(false)

  const filteredEvents = useMemo(() => {
    if (filter === 'all') return CHURCH_EVENTS
    return CHURCH_EVENTS.filter((event) => event.status === filter)
  }, [filter])

  const handleAddToCalendar = () => {
    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Foursquare Love Assembly//Events//EN',
      'BEGIN:VEVENT',
      'SUMMARY:Sunday Celebration Service - Foursquare Love Assembly',
      'DESCRIPTION:Weekly Sunday Worship Service at 10:00 AM EST. 3rd Sundays are Youth Sunday.',
      `LOCATION:${CHURCH_INFO.fullAddress}`,
      'DTSTART:20261213T150000Z',
      'DTEND:20261213T170000Z',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n')

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'love-assembly-sunday-service.ics'
    link.click()
    URL.revokeObjectURL(url)

    setCalendarAdded(true)
    setTimeout(() => setCalendarAdded(false), 3000)
  }

  return (
    <div className="pb-12">
      {/* Top Crimson Bar Matching Reference */}
      <section className="hero-surface px-4 pb-8 pt-4 sm:px-6">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Go back"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md text-inverted-foreground transition-colors hover:bg-inverted-foreground/15 cursor-pointer"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>

          <h1 className="text-lg font-semibold tracking-tight text-inverted-foreground sm:text-xl">
            Events
          </h1>

          <button
            type="button"
            onClick={handleAddToCalendar}
            aria-label="Download calendar invite"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md text-inverted-foreground transition-colors hover:bg-inverted-foreground/15 cursor-pointer"
          >
            <CalendarDays className="h-5 w-5" />
          </button>
        </div>
      </section>

      {/* Main Sheet Container */}
      <div className="relative z-10 -mt-4 mx-auto max-w-6xl rounded-t-3xl bg-background px-4 pt-5 sm:px-6 space-y-5">
        {/* Filter Tabs */}
        <Tabs
          value={filter}
          onChange={setFilter}
          className="grid w-full grid-cols-3 sm:inline-flex sm:w-auto"
          options={[
            { value: 'upcoming', label: 'Upcoming' },
            { value: 'past', label: 'Past' },
            { value: 'all', label: 'All' },
          ]}
        />

        {/* Featured Sanctuary / Gathering Photo */}
        <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-brand">
          <img
            src="/images/gallery-3.jpg"
            alt="Church Family & Fellowship at Love Assembly"
            className="h-36 w-full object-cover sm:h-48"
          />
        </div>

        {/* Event Cards List */}
        <div className="space-y-3">
          {filteredEvents.map((event) => (
            <Link key={event.id} to={`/services/${event.serviceSlug}`} className="block">
              <Card className="transition-transform duration-150 hover:-translate-y-0.5">
                <CardContent className="flex items-center gap-3.5 p-3.5 sm:p-4">
                  <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-xl bg-brand-red-soft text-primary">
                    <span className="text-[10px] font-bold uppercase tracking-wider">
                      {event.month}
                    </span>
                    <span className="text-lg font-extrabold leading-tight text-secondary">
                      {event.day}
                    </span>
                  </div>

                  <div className="min-w-0 flex-1 space-y-0.5">
                    <h2 className="truncate text-base font-bold text-secondary">{event.title}</h2>
                    <p className="truncate text-xs text-muted-foreground">{event.time}</p>
                    <p className="flex items-center gap-1 truncate text-xs text-muted-foreground">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-primary" />
                      <span className="truncate">{event.location}</span>
                    </p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {/* Add to Calendar Button */}
        <button
          type="button"
          onClick={handleAddToCalendar}
          className="flex h-12 w-full items-center justify-center gap-2 rounded-md bg-brand-red-soft px-4 text-sm font-bold text-primary transition-colors hover:bg-brand-red-soft/80 cursor-pointer"
        >
          {calendarAdded ? (
            <>
              <Check className="h-4 w-4" /> Added to Calendar (.ics)
            </>
          ) : (
            <>
              <CalendarDays className="h-4 w-4" /> Add to Calendar
            </>
          )}
        </button>

        {/* Annual / Theme Highlight Card */}
        <div className="space-y-2.5 pt-1">
          <h2 className="text-lg font-bold text-secondary">Annual Theme</h2>
          <Link
            to="/about"
            className="group relative block overflow-hidden rounded-2xl border border-border bg-inverted shadow-brand"
          >
            <img
              src="/images/gallery-2.jpg"
              alt="2026 Year of Divine Intervention"
              className="h-36 w-full object-cover opacity-80 transition-transform duration-300 group-hover:scale-105 sm:h-44"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/85 via-brand-navy/40 to-transparent" />
            <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
              <p className="text-lg font-bold text-inverted-foreground sm:text-xl">
                2026: Divine Intervention
              </p>
              <span className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-inverted-foreground/90">
                Learn More <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </Link>
        </div>
      </div>
    </div>
  )
}
