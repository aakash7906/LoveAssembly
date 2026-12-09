import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  CalendarDays,
  Check,
  Copy,
  Gift,
  Heart,
  MapPin,
  Play,
  PlayCircle,
  Users,
} from 'lucide-react'
import { GalleryLightbox } from '@/components/church/GalleryLightbox'
import { ServiceCard } from '@/components/church/ServiceCard'
import { ThemeBanner } from '@/components/church/ThemeBanner'
import { ZoomRequestModal } from '@/components/church/ZoomRequestModal'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Tabs } from '@/components/ui/tabs'
import { CHURCH_INFO, CHURCH_SERVICES, GALLERY_PHOTOS } from '@/data/churchData'
import type { GalleryPhoto } from '@/types/church'

type HomeScheduleTab = 'weekly' | 'special'

export function HomePage() {
  const [scheduleTab, setScheduleTab] = useState<HomeScheduleTab>('weekly')
  const [zoomOpen, setZoomOpen] = useState(false)
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null)
  const [copiedInterac, setCopiedInterac] = useState(false)

  const weeklyServices = CHURCH_SERVICES.filter((s) =>
    ['sunday-celebration-service', 'monday-zoom-prayer', 'friday-bible-study-prayer'].includes(
      s.slug,
    ),
  )
  const specialServices = CHURCH_SERVICES.filter((s) =>
    ['second-friday-in-person', 'monthly-night-vigil', 'youth-sunday'].includes(s.slug),
  )

  const visibleServices = scheduleTab === 'weekly' ? weeklyServices : specialServices
  const galleryPreview = GALLERY_PHOTOS.slice(1, 5)
  const youthService = CHURCH_SERVICES.find((s) => s.slug === 'youth-sunday')

  const handleCopyInterac = async () => {
    try {
      await navigator.clipboard.writeText(CHURCH_INFO.interacEmail)
      setCopiedInterac(true)
      setTimeout(() => setCopiedInterac(false), 2500)
    } catch {
      setCopiedInterac(false)
    }
  }

  return (
    <div className="space-y-8 pb-12 pt-5 sm:space-y-12 sm:pt-8">
      {/* Greeting + Featured Live/Video Card + 4 Quick Tiles (Reference Layout) */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 space-y-5">
        <div className="space-y-1">
          <p className="text-sm font-medium text-muted-foreground">Welcome Back!</p>
          <h1 className="text-2xl font-semibold tracking-tight text-secondary sm:text-3xl">
            to Love Assembly
          </h1>
          <p className="text-sm text-muted-foreground">
            A place to worship, grow and belong together.
          </p>
        </div>

        {/* Featured Video / Live Service Card */}
        <a
          href={CHURCH_INFO.youtubeSubscribeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative block overflow-hidden rounded-2xl border border-border bg-inverted shadow-brand"
        >
          <img
            src="/images/hero-worship.jpg"
            alt="Foursquare Love Assembly Sunday Worship"
            className="h-48 w-full object-cover opacity-85 transition-transform duration-300 group-hover:scale-105 sm:h-64"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/85 via-brand-navy/35 to-transparent" />

          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-4 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-card text-primary shadow-lg transition-transform duration-200 group-hover:scale-110">
              <Play className="ml-0.5 h-6 w-6 fill-current" />
            </span>
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-inverted-foreground">
              Watch Live Service <ArrowRight className="h-4 w-4" />
            </span>
          </div>
        </a>

        {/* 4 Quick Action Tiles */}
        <div className="grid grid-cols-4 gap-2.5 sm:gap-4">
          <Link
            to="/events"
            className="flex flex-col items-center gap-2 rounded-2xl border border-border bg-card p-3 text-center shadow-brand transition-transform hover:-translate-y-0.5 sm:p-4"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-muted text-primary">
              <CalendarDays className="h-5 w-5" />
            </span>
            <span className="text-xs font-semibold text-secondary">Events</span>
          </Link>

          <Link
            to="/give"
            className="flex flex-col items-center gap-2 rounded-2xl border border-border bg-card p-3 text-center shadow-brand transition-transform hover:-translate-y-0.5 sm:p-4"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-muted text-primary">
              <PlayCircle className="h-5 w-5" />
            </span>
            <span className="text-xs font-semibold text-secondary">Watch</span>
          </Link>

          <button
            type="button"
            onClick={() => setZoomOpen(true)}
            className="flex flex-col items-center gap-2 rounded-2xl border border-border bg-card p-3 text-center shadow-brand transition-transform hover:-translate-y-0.5 sm:p-4 cursor-pointer"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-muted text-primary">
              <Heart className="h-5 w-5 fill-current" />
            </span>
            <span className="text-xs font-semibold text-secondary">Prayer</span>
          </button>

          <Link
            to="/give"
            className="flex flex-col items-center gap-2 rounded-2xl border border-border bg-card p-3 text-center shadow-brand transition-transform hover:-translate-y-0.5 sm:p-4"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-muted text-primary">
              <Gift className="h-5 w-5" />
            </span>
            <span className="text-xs font-semibold text-secondary">Give</span>
          </Link>
        </div>
      </section>

      {/* Upcoming Events Highlight (Reference Layout) */}
      {youthService && (
        <section className="mx-auto max-w-6xl px-4 sm:px-6 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-secondary sm:text-xl">Upcoming Events</h2>
            <Link
              to="/events"
              className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
            >
              See All <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <Link to={`/services/${youthService.slug}`} className="block">
            <Card className="overflow-hidden transition-transform hover:-translate-y-0.5">
              <CardContent className="flex items-center justify-between gap-3 p-0">
                <div className="flex items-center gap-3.5 p-3.5 sm:p-4">
                  <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-xl bg-brand-red-soft text-primary">
                    <span className="text-[10px] font-bold uppercase tracking-wider">3rd Sun</span>
                    <span className="text-base font-extrabold leading-tight">10:00</span>
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-bold text-secondary">{youthService.title}</p>
                    <p className="truncate text-xs text-muted-foreground">
                       Unit 13, 955 Wilson Ave
                    </p>
                  </div>
                </div>
                <img
                  src="/images/gallery-2.jpg"
                  alt={youthService.title}
                  className="h-20 w-24 shrink-0 object-cover sm:w-32"
                />
              </CardContent>
            </Card>
          </Link>
        </section>
      )}

      {/* Latest Sermons / Online Worship Highlight (Reference Layout) */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-secondary sm:text-xl">Latest Sermons</h2>
          <a
            href={CHURCH_INFO.youtubeSubscribeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
          >
            See All <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <a
          href={CHURCH_INFO.youtubeSubscribeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="block"
        >
          <Card className="overflow-hidden transition-transform hover:-translate-y-0.5">
            <CardContent className="flex items-center justify-between gap-3 p-3">
              <div className="flex min-w-0 items-center gap-3">
                <img
                  src="/images/gallery-1.jpg"
                  alt="Sunday Celebration Worship & Word"
                  className="h-16 w-24 shrink-0 rounded-xl object-cover"
                />
                <div className="min-w-0">
                  <p className="truncate font-bold text-secondary">Sunday Worship &amp; Word</p>
                  <p className="truncate text-xs text-muted-foreground">
                    Sundays at 10:00 AM &bull; YouTube Channel
                  </p>
                </div>
              </div>

              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-xs">
                <Play className="ml-0.5 h-4 w-4 fill-current" />
              </span>
            </CardContent>
          </Card>
        </a>
      </section>

      {/* Theme of the Year & Month */}
      <ThemeBanner />

      {/* What to Expect */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 space-y-5">
        <div className="flex items-end justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-lg font-bold text-secondary sm:text-xl">What to Expect</h2>
            <p className="text-xs text-muted-foreground sm:text-sm">
              Established {CHURCH_INFO.establishedYear} &bull; Hebrews 13:8
            </p>
          </div>
          <Link
            to="/about"
            className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-xs font-semibold text-primary hover:underline"
          >
            About Us <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardContent className="p-5 space-y-2">
              <Badge variant="red">Sundays &bull; 10:00 AM</Badge>
              <h3 className="text-base font-bold text-secondary">Warm Worship</h3>
              <p className="text-sm text-muted-foreground">
                Vibrant praise, prayer, and practical Bible teaching for all ages.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-5 space-y-2">
              <Badge variant="blue">3rd Sundays</Badge>
              <h3 className="text-base font-bold text-secondary">Youth Sunday</h3>
              <p className="text-sm text-muted-foreground">
                Empowering young people to lead, worship, and grow in Christ.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-5 space-y-2">
              <Badge variant="gold">North York</Badge>
              <h3 className="text-base font-bold text-secondary">Easy to Find</h3>
              <p className="text-sm text-muted-foreground">
                <strong className="text-foreground">Unit 13, 955 Wilson Ave</strong> &bull; Plaza
                parking &amp; TTC access.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Services & Prayer Gatherings */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 space-y-5">
        <div className="flex items-end justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-lg font-bold text-secondary sm:text-xl">
              Services &amp; Gatherings
            </h2>
          </div>
          <Link
            to="/services"
            className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-xs font-semibold text-primary hover:underline"
          >
            All Services <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <Tabs
          value={scheduleTab}
          onChange={setScheduleTab}
          className="grid w-full grid-cols-2 sm:inline-flex sm:w-auto"
          options={[
            { value: 'weekly', label: 'Weekly Services' },
            { value: 'special', label: 'Monthly & Special' },
          ]}
        />

        <div className="grid gap-4 md:grid-cols-3">
          {visibleServices.map((service) => (
            <ServiceCard
              key={service.slug}
              service={service}
              onRequestZoom={() => setZoomOpen(true)}
            />
          ))}
        </div>
      </section>

      {/* Life at Love Assembly (Gallery Preview) */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 space-y-5">
        <div className="flex items-end justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-lg font-bold text-secondary sm:text-xl">
              Life at Love Assembly
            </h2>
            <p className="text-xs text-muted-foreground sm:text-sm">
              Worship, youth, and fellowship in North York.
            </p>
          </div>
          <Link
            to="/gallery"
            className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-xs font-semibold text-primary hover:underline"
          >
            Full Gallery <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {galleryPreview.map((photo) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setSelectedPhoto(photo)}
              className="group overflow-hidden rounded-2xl border border-border bg-card text-left shadow-brand transition-transform duration-150 hover:-translate-y-1 cursor-pointer"
            >
              <div className="aspect-[4/3] overflow-hidden bg-muted">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="p-4">
                <p className="font-bold text-secondary">{photo.title}</p>
                <p className="mt-1 text-xs text-muted-foreground">{photo.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Watch & Give Split Banner */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="hero-surface grid gap-6 rounded-2xl p-6 sm:p-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-3">
            <Badge variant="gold">Online Ministry</Badge>
            <h2 className="text-xl font-bold text-inverted-foreground sm:text-2xl">
              Watch &amp; Stay Connected
            </h2>
            <p className="text-sm text-inverted-foreground/85">
              Sunday worship replays and sermons on our YouTube channel.
            </p>
            <div className="grid grid-cols-2 gap-2 pt-1 sm:flex sm:flex-wrap sm:gap-3">
              <a
                href={CHURCH_INFO.youtubeSubscribeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto"
              >
                <Button size="sm" className="w-full px-3 text-xs sm:h-11 sm:px-5 sm:text-sm">
                  <PlayCircle className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
                  <span className="truncate">Watch YouTube</span>
                </Button>
              </a>
              <Link to="/give" className="w-full sm:w-auto">
                <Button
                  size="sm"
                  variant="outline-inverted"
                  className="w-full px-3 text-xs sm:h-11 sm:px-5 sm:text-sm"
                >
                  <span className="truncate">Giving &amp; Receipts</span>
                </Button>
              </Link>
            </div>
          </div>

          <Card className="bg-card text-card-foreground">
            <CardContent className="p-5 space-y-3.5">
              <Badge variant="red">Tithes &amp; Offerings</Badge>
              <div>
                <h3 className="text-base font-bold text-secondary">Support the Ministry</h3>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  Give securely via Interac e-Transfer:
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-dashed border-primary/40 bg-muted p-3">
                <span className="text-sm font-bold text-secondary break-all">
                  {CHURCH_INFO.interacEmail}
                </span>
                <Button
                  type="button"
                  size="sm"
                  variant="secondary"
                  onClick={handleCopyInterac}
                >
                  {copiedInterac ? (
                    <>
                      <Check className="h-4 w-4" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" /> Copy Email
                    </>
                  )}
                </Button>
              </div>

              <p className="rounded-xl border-l-4 border-l-success bg-success/10 p-3 text-xs leading-relaxed text-foreground">
                <strong>Official Canadian Tax Receipts:</strong> {CHURCH_INFO.charityNote}
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Quick Plan Your Visit CTA */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <Card>
          <CardContent className="flex flex-col items-start justify-between gap-4 p-5 sm:flex-row sm:items-center sm:p-6">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary">
                <Users className="h-4 w-4" /> First-Time Guest Welcome
              </div>
              <h2 className="text-xl font-bold text-secondary">
                Planning to Join Us This Sunday?
              </h2>
              <p className="flex items-center gap-1.5 text-xs text-muted-foreground sm:text-sm">
                <MapPin className="h-4 w-4 shrink-0 text-primary" />
                <span>{CHURCH_INFO.fullAddress}</span>
              </p>
            </div>
            <div className="grid w-full grid-cols-2 gap-2 sm:flex sm:w-auto sm:flex-row">
              <Link to="/visit" className="w-full sm:w-auto">
                <Button size="sm" className="w-full px-3 text-xs sm:h-12 sm:px-7 sm:text-base">
                  <CalendarDays className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
                  <span className="truncate">Plan Your Visit</span>
                </Button>
              </Link>
              <Link to="/visit" className="w-full sm:w-auto">
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full px-3 text-xs sm:h-12 sm:px-7 sm:text-base"
                >
                  <span className="truncate">Get Directions</span>
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </section>

      <ZoomRequestModal open={zoomOpen} onClose={() => setZoomOpen(false)} />
      <GalleryLightbox photo={selectedPhoto} onClose={() => setSelectedPhoto(null)} />
    </div>
  )
}
