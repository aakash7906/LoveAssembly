import { useMemo, useState, type FormEvent } from 'react'
import { Play, Plus, Search } from 'lucide-react'
import { AdminHeader } from '@/components/admin/AdminHeader'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Dialog } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { CustomSelect } from '@/components/ui/select'
import { Tabs } from '@/components/ui/tabs'
import { INITIAL_SERMONS, type AdminSermon } from '@/data/adminData'

type SermonFilter = 'all' | 'Video' | 'Audio'

export function AdminSermonsPage() {
  const [sermons, setSermons] = useState<AdminSermon[]>(INITIAL_SERMONS)
  const [filter, setFilter] = useState<SermonFilter>('all')
  const [query, setQuery] = useState('')
  const [uploadOpen, setUploadOpen] = useState(false)

  const [title, setTitle] = useState('')
  const [duration, setDuration] = useState('35 min')
  const [format, setFormat] = useState<'Video' | 'Audio'>('Video')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return sermons.filter((ser) => {
      const matchesFilter = filter === 'all' || ser.format === filter
      const matchesQuery = !q || ser.title.toLowerCase().includes(q)
      return matchesFilter && matchesQuery
    })
  }, [sermons, filter, query])

  const handleUpload = (e: FormEvent) => {
    e.preventDefault()
    const created: AdminSermon = {
      id: `ser-${Date.now()}`,
      title: title.trim() || 'Sunday Word & Worship',
      date: 'Dec 9, 2026',
      duration: duration.trim() || '35 min',
      format,
      thumbnail: '/images/hero-worship.jpg',
    }
    setSermons((prev) => [created, ...prev])
    setTitle('')
    setUploadOpen(false)
  }

  return (
    <div className="space-y-4 pb-8">
      <AdminHeader
        title="Sermons"
        rightSlot={
          <button
            type="button"
            onClick={() => setUploadOpen(true)}
            aria-label="Upload sermon"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md text-inverted-foreground transition-colors hover:bg-inverted-foreground/15 cursor-pointer"
          >
            <Plus className="h-5 w-5" />
          </button>
        }
      />

      <div className="mx-auto max-w-2xl space-y-4 px-4 sm:px-6 -mt-2">
        <Tabs
          value={filter}
          onChange={setFilter}
          className="grid w-full grid-cols-3"
          options={[
            { value: 'all', label: 'All' },
            { value: 'Video', label: 'Video' },
            { value: 'Audio', label: 'Audio' },
          ]}
        />

        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search sermons..."
            className="pl-10"
          />
        </div>

        <Button type="button" size="lg" onClick={() => setUploadOpen(true)} className="w-full">
          <Plus className="h-4 w-4" /> Upload Sermon
        </Button>

        <div className="space-y-2.5">
          {filtered.map((sermon) => (
            <Card key={sermon.id}>
              <CardContent className="flex items-center justify-between gap-3 p-3">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-xl bg-muted">
                    <img
                      src={sermon.thumbnail}
                      alt={sermon.title}
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute inset-0 flex items-center justify-center bg-brand-navy/30">
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-card text-primary">
                        <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
                      </span>
                    </span>
                  </div>
                  <div className="min-w-0 space-y-1">
                    <p className="truncate text-sm font-bold text-secondary">{sermon.title}</p>
                    <p className="truncate text-xs text-muted-foreground">
                      {sermon.date} &bull; {sermon.duration}
                    </p>
                  </div>
                </div>

                <Badge variant={sermon.format === 'Video' ? 'red' : 'gold'}>
                  {sermon.format}
                </Badge>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <Dialog
        open={uploadOpen}
        onClose={() => setUploadOpen(false)}
        title="Upload Sermon"
        description="Publish a new video or audio message."
      >
        <form onSubmit={handleUpload} noValidate className="space-y-4">
          <Input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Sermon Title"
          />
          <Input
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            placeholder="Duration (e.g., 35 min)"
          />
          <CustomSelect
            value={format}
            onValueChange={(val) => setFormat(val as 'Video' | 'Audio')}
            options={['Video', 'Audio']}
          />
          <Button type="submit" className="w-full">
            Publish Sermon
          </Button>
        </form>
      </Dialog>
    </div>
  )
}
