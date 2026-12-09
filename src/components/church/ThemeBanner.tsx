import { BookOpen } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { CHURCH_THEMES } from '@/data/churchData'

/** Displays the current Theme of the Year & Theme of the Month from churchData. */
export function ThemeBanner() {
  const { year, month } = CHURCH_THEMES

  return (
    <section className="mx-auto max-w-6xl px-4 sm:px-6">
      <div className="grid gap-5 md:grid-cols-2">
        <Card>
          <CardContent className="p-6 space-y-2.5">
            <Badge variant="red">{year.tag}</Badge>
            <h2 className="text-xl font-bold text-secondary sm:text-2xl">{year.title}</h2>
            <p className="flex items-center gap-1.5 text-sm font-semibold text-brand-blue">
              <BookOpen className="h-4 w-4 shrink-0" />
              <span>{year.scripture}</span>
            </p>
            <p className="text-sm leading-relaxed text-muted-foreground">{year.note}</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 space-y-2.5">
            <Badge variant="blue">{month.tag}</Badge>
            <h2 className="text-xl font-bold text-secondary sm:text-2xl">{month.title}</h2>
            <p className="flex items-center gap-1.5 text-sm font-semibold text-brand-blue">
              <BookOpen className="h-4 w-4 shrink-0" />
              <span>{month.scripture}</span>
            </p>
            <p className="text-sm leading-relaxed text-muted-foreground">{month.note}</p>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
