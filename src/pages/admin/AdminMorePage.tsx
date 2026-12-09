import { Link } from 'react-router-dom'
import {
  CalendarDays,
  ChevronRight,
  LogOut,
  PlayCircle,
  Users,
} from 'lucide-react'
import { AdminHeader } from '@/components/admin/AdminHeader'
import { Card, CardContent } from '@/components/ui/card'

export function AdminMorePage() {
  return (
    <div className="space-y-5 pb-8">
      <AdminHeader title="More" />

      <div className="mx-auto max-w-2xl space-y-4 px-4 sm:px-6 -mt-2">
        <Card>
          <CardContent className="divide-y divide-border p-0">
            <Link
              to="/admin/events"
              className="flex items-center justify-between gap-3 p-4 transition-colors hover:bg-muted/60 first:rounded-t-2xl"
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-red-soft text-primary">
                  <CalendarDays className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-bold text-secondary">Events Management</p>
                  <p className="text-xs text-muted-foreground">Create &amp; publish gatherings</p>
                </div>
              </div>
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
            </Link>

            <Link
              to="/admin/sermons"
              className="flex items-center justify-between gap-3 p-4 transition-colors hover:bg-muted/60"
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-red-soft text-primary">
                  <PlayCircle className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-bold text-secondary">Sermons &amp; Media</p>
                  <p className="text-xs text-muted-foreground">Upload video &amp; audio messages</p>
                </div>
              </div>
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
            </Link>

            <Link
              to="/admin/members"
              className="flex items-center justify-between gap-3 p-4 transition-colors hover:bg-muted/60 last:rounded-b-2xl"
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-navy-soft text-secondary">
                  <Users className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-bold text-secondary">Members Directory</p>
                  <p className="text-xs text-muted-foreground">View &amp; manage church members</p>
                </div>
              </div>
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
            </Link>
          </CardContent>
        </Card>

        <Link
          to="/"
          className="flex h-12 w-full items-center justify-center gap-2 rounded-md border border-primary/25 bg-brand-red-soft px-4 text-sm font-bold text-primary transition-colors hover:bg-brand-red-soft/80"
        >
          <LogOut className="h-4 w-4" /> Switch to Member App
        </Link>
      </div>
    </div>
  )
}
