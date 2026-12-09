import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, CalendarDays, CheckCircle2, Clock, MapPin, Video } from 'lucide-react'
import { ServiceCard } from '@/components/church/ServiceCard'
import { ZoomRequestModal } from '@/components/church/ZoomRequestModal'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { CHURCH_SERVICES } from '@/data/churchData'

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const [zoomOpen, setZoomOpen] = useState(false)

  const service = CHURCH_SERVICES.find((item) => item.slug === slug)

  if (!service) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center space-y-4">
        <h1 className="text-2xl font-extrabold text-secondary">Service Not Found</h1>
        <p className="text-sm text-muted-foreground">
          The gathering you are looking for could not be found. Explore our weekly schedule below.
        </p>
        <Link to="/services">
          <Button>Back to All Services</Button>
        </Link>
      </div>
    )
  }

  const related = CHURCH_SERVICES.filter((item) => item.slug !== service.slug).slice(0, 3)

  return (
    <div className="space-y-12 pb-16">
      <section className="hero-surface py-6 sm:py-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-4">
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-inverted-foreground/85 hover:text-accent"
          >
            <ArrowLeft className="h-4 w-4" /> All Services &amp; Gatherings
          </Link>
          <div className="space-y-2">
            <Badge variant="gold">{service.scheduleLabel}</Badge>
            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              {service.title}
            </h1>
            <p className="max-w-2xl text-base text-inverted-foreground/90">{service.summary}</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-6">
            <Card>
              <CardContent className="p-6 space-y-4">
                <h2 className="text-xl font-bold text-secondary">About This Gathering</h2>
                {service.details.map((paragraph) => (
                  <p key={paragraph} className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {paragraph}
                  </p>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 space-y-4">
                <h2 className="text-xl font-bold text-secondary">What to Expect</h2>
                <ul className="space-y-3">
                  {service.whatToExpect.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm text-foreground">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-5">
            <Card>
              <CardContent className="p-6 space-y-4">
                <h3 className="text-lg font-bold text-secondary">Schedule &amp; Access</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex items-start gap-2.5">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" />
                    <div>
                      <p className="font-semibold text-foreground">When</p>
                      <p className="text-muted-foreground">{service.dayAndTime}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" />
                    <div>
                      <p className="font-semibold text-foreground">Where</p>
                      <p className="text-muted-foreground">{service.locationLabel}</p>
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  {service.actionType === 'zoom' ? (
                    <Button onClick={() => setZoomOpen(true)} className="w-full" size="lg">
                      <Video className="h-4 w-4" /> {service.actionLabel}
                    </Button>
                  ) : (
                    <Link to={`/visit?service=${encodeURIComponent(service.title)}`}>
                      <Button className="w-full" size="lg">
                        <CalendarDays className="h-4 w-4" /> {service.actionLabel}
                      </Button>
                    </Link>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 space-y-5">
        <h2 className="text-2xl font-extrabold text-secondary">Other Gatherings</h2>
        <div className="grid gap-5 md:grid-cols-3">
          {related.map((item) => (
            <ServiceCard
              key={item.slug}
              service={item}
              onRequestZoom={() => setZoomOpen(true)}
            />
          ))}
        </div>
      </section>

      <ZoomRequestModal open={zoomOpen} onClose={() => setZoomOpen(false)} />
    </div>
  )
}
