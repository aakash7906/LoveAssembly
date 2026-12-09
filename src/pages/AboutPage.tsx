import { Link } from 'react-router-dom'
import { CalendarDays, MapPin, Users } from 'lucide-react'
import { FoursquareEmblem } from '@/components/brand/FoursquareEmblem'
import { ThemeBanner } from '@/components/church/ThemeBanner'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { CHURCH_INFO, FOURSQUARE_PILLARS } from '@/data/churchData'

export function AboutPage() {
  return (
    <div className="space-y-12 pb-16">
      {/* Page Header */}
      <section className="hero-surface py-6 sm:py-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl space-y-3">
            <Badge variant="gold">Established {CHURCH_INFO.establishedYear} • North York</Badge>
            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              About Foursquare Love Assembly
            </h1>
            <p className="text-base text-inverted-foreground/90">
              {CHURCH_INFO.scriptureMotto} A multicultural, Christ-centered church family serving
              North York and the Jane &amp; Wilson community.
            </p>
          </div>
        </div>
      </section>

      {/* Story & Leadership */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div className="space-y-4">
            <h2 className="text-2xl font-extrabold text-secondary sm:text-3xl">
              Our Church Family &amp; Heritage
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              Founded in {CHURCH_INFO.establishedYear} in North York, Toronto,{' '}
              <strong className="text-foreground">{CHURCH_INFO.name}</strong> is part of{' '}
              {CHURCH_INFO.affiliation} and the International Church of the Foursquare Gospel.
            </p>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              Led by <strong className="text-foreground">{CHURCH_INFO.leadPastor}</strong> and a
              dedicated ministry team, we gather to worship Jesus Christ, teach Scripture
              practically, pray for one another, and raise the next generation in faith and love.
            </p>
            <div className="grid grid-cols-2 gap-2 pt-2 sm:flex sm:flex-wrap sm:gap-3">
              <Link to="/visit" className="w-full sm:w-auto">
                <Button size="sm" className="w-full px-3 text-xs sm:h-11 sm:px-5 sm:text-sm">
                  <CalendarDays className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
                  <span className="truncate">Plan Your Visit</span>
                </Button>
              </Link>
              <Link to="/services" className="w-full sm:w-auto">
                <Button
                  size="sm"
                  variant="outline"
                  className="w-full px-3 text-xs sm:h-11 sm:px-5 sm:text-sm"
                >
                  <span className="truncate">Weekly Services</span>
                </Button>
              </Link>
            </div>
          </div>

          <Card>
            <CardContent className="p-6 space-y-4">
              <div className="flex items-center gap-4">
                <FoursquareEmblem size={56} />
                <div>
                  <h3 className="text-lg font-bold text-secondary">{CHURCH_INFO.name}</h3>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    {CHURCH_INFO.affiliation}
                  </p>
                </div>
              </div>
              <div className="space-y-2.5 border-t border-border pt-4 text-sm text-muted-foreground">
                <p className="flex items-start gap-2">
                  <Users className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" />
                  <span>
                    <strong className="text-foreground">Pastoral Leadership:</strong>{' '}
                    {CHURCH_INFO.leadPastor}
                  </span>
                </p>
                <p className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" />
                  <span>
                    <strong className="text-foreground">Sanctuary:</strong>{' '}
                    {CHURCH_INFO.fullAddress}
                  </span>
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Foursquare 4-Fold Gospel */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 space-y-6">
        <div className="max-w-2xl space-y-1.5">
          <h2 className="text-2xl font-extrabold text-secondary sm:text-3xl">
            The Foursquare Emblem &amp; Core Beliefs
          </h2>
          <p className="text-sm text-muted-foreground sm:text-base">
            Our four-quadrant emblem reflects the fourfold ministry of Jesus Christ.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FOURSQUARE_PILLARS.map((pillar) => (
            <Card key={pillar.title}>
              <CardContent className="p-5 space-y-2.5">
                <Badge variant={pillar.tone}>{pillar.symbol}</Badge>
                <h3 className="text-base font-bold text-secondary">{pillar.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {pillar.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* 2026 Themes */}
      <ThemeBanner />
    </div>
  )
}
