import { Link } from 'react-router-dom'
import { ArrowRight, Clock, MapPin } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import type { ChurchServiceItem } from '@/types/church'

interface ServiceCardProps {
  service: ChurchServiceItem
  onRequestZoom?: () => void
}

/** Reusable service/gathering card linking to its detail page or triggering Zoom access. */
export function ServiceCard({ service, onRequestZoom }: ServiceCardProps) {
  return (
    <Card className="flex h-full flex-col transition-transform duration-150 hover:-translate-y-0.5">
      <CardHeader className="space-y-2.5">
        <div>
          <Badge variant={service.tone}>{service.scheduleLabel}</Badge>
        </div>
        <CardTitle>{service.title}</CardTitle>
      </CardHeader>

      <CardContent className="flex-1 space-y-3">
        <p className="text-sm leading-relaxed text-muted-foreground">{service.summary}</p>
        <div className="space-y-1.5 pt-1 text-xs text-muted-foreground">
          <p className="flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 shrink-0 text-brand-blue" />
            <span>{service.dayAndTime}</span>
          </p>
          <p className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-brand-red" />
            <span>{service.locationLabel}</span>
          </p>
        </div>
      </CardContent>

      <CardFooter className="flex flex-wrap gap-2 pt-2">
        <Link to={`/services/${service.slug}`} className="flex-1">
          <Button variant="outline" size="sm" className="w-full justify-between">
            <span>View Details</span>
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>

        {service.actionType === 'zoom' && onRequestZoom && (
          <Button variant="secondary" size="sm" onClick={onRequestZoom} className="flex-1">
            Get Zoom Link
          </Button>
        )}
      </CardFooter>
    </Card>
  )
}
