import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { ServiceCard } from '@/components/church/ServiceCard'
import { ZoomRequestModal } from '@/components/church/ZoomRequestModal'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { CustomSelect } from '@/components/ui/select'
import { CHURCH_SERVICES } from '@/data/churchData'
import type { ServiceCategory } from '@/types/church'

type ServiceFilter = 'all' | ServiceCategory

export function ServicesPage() {
  const [filter, setFilter] = useState<ServiceFilter>('all')
  const [query, setQuery] = useState('')
  const [zoomOpen, setZoomOpen] = useState(false)

  const filteredServices = useMemo(() => {
    const normalized = query.trim().toLowerCase()
    return CHURCH_SERVICES.filter((service) => {
      const matchesCategory = filter === 'all' || service.category === filter
      const matchesQuery =
        !normalized ||
        service.title.toLowerCase().includes(normalized) ||
        service.summary.toLowerCase().includes(normalized) ||
        service.dayAndTime.toLowerCase().includes(normalized)
      return matchesCategory && matchesQuery
    })
  }, [filter, query])

  return (
    <div className="space-y-5 pb-12 sm:space-y-8 sm:pb-16">
      <section className="hero-surface py-6 sm:py-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-3">
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Services &amp; Prayer Gatherings
          </h1>
          <p className="max-w-xl text-sm text-inverted-foreground/90 sm:text-base">
            In person at 955 Wilson Ave or online via Monday Zoom Prayer.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 space-y-5">
        <div className="grid gap-3 md:flex md:items-center md:justify-between">
          <div className="relative w-full md:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search services or times..."
              className="pl-10"
              aria-label="Search services"
            />
          </div>

          <CustomSelect
            value={filter}
            onValueChange={(val) => setFilter(val as ServiceFilter)}
            className="md:w-56"
            ariaLabel="Filter gatherings by category"
            options={[
              { value: 'all', label: 'All Gatherings' },
              { value: 'weekly', label: 'Weekly Services' },
              { value: 'monthly', label: 'Monthly Special' },
              { value: 'online', label: 'Online Zoom' },
            ]}
          />
        </div>

        {filteredServices.length === 0 ? (
          <div className="rounded-2xl border border-border bg-card p-10 text-center space-y-3">
            <p className="text-base font-bold text-secondary">No matching services found</p>
            <p className="text-sm text-muted-foreground">
              Try clearing your search or switching back to All Gatherings.
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setFilter('all')
                setQuery('')
              }}
            >
              Reset Filters
            </Button>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredServices.map((service) => (
              <ServiceCard
                key={service.slug}
                service={service}
                onRequestZoom={() => setZoomOpen(true)}
              />
            ))}
          </div>
        )}
      </section>

      <ZoomRequestModal open={zoomOpen} onClose={() => setZoomOpen(false)} />
    </div>
  )
}
