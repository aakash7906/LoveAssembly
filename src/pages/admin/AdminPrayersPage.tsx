import { useMemo, useState, type FormEvent } from 'react'
import { ChevronRight, Plus, Search } from 'lucide-react'
import { AdminHeader } from '@/components/admin/AdminHeader'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Dialog } from '@/components/ui/dialog'
import { Input, Textarea } from '@/components/ui/input'
import { CustomSelect } from '@/components/ui/select'
import { Tabs } from '@/components/ui/tabs'
import {
  INITIAL_PRAYER_REQUESTS,
  type AdminPrayerRequest,
  type PrayerStatus,
} from '@/data/adminData'

type PrayerTab = 'all' | 'pending' | 'resolved'

function getStatusBadgeVariant(status: PrayerStatus) {
  if (status === 'Urgent') return 'red' as const
  if (status === 'Pending') return 'warning' as const
  if (status === 'In Progress') return 'navy' as const
  return 'success' as const
}

export function AdminPrayersPage() {
  const [requests, setRequests] = useState<AdminPrayerRequest[]>(INITIAL_PRAYER_REQUESTS)
  const [tab, setTab] = useState<PrayerTab>('all')
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<AdminPrayerRequest | null>(null)
  const [addOpen, setAddOpen] = useState(false)

  const [newName, setNewName] = useState('')
  const [newMessage, setNewMessage] = useState('')
  const [newStatus, setNewStatus] = useState<PrayerStatus>('Pending')

  const pendingCount = requests.filter((r) => r.status !== 'Resolved').length
  const resolvedCount = requests.filter((r) => r.status === 'Resolved').length

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return requests.filter((req) => {
      const matchesTab =
        tab === 'all' ||
        (tab === 'pending' && req.status !== 'Resolved') ||
        (tab === 'resolved' && req.status === 'Resolved')
      const matchesQuery =
        !q || req.name.toLowerCase().includes(q) || req.message.toLowerCase().includes(q)
      return matchesTab && matchesQuery
    })
  }, [requests, tab, query])

  const updateStatus = (id: string, status: PrayerStatus) => {
    setRequests((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)))
    setSelected((prev) => (prev && prev.id === id ? { ...prev, status } : prev))
  }

  const handleAddPrayer = (e: FormEvent) => {
    e.preventDefault()
    const cleanName = newName.trim() || 'Church Member'
    const initials = cleanName
      .split(' ')
      .map((n) => n[0])
      .join('')
      .slice(0, 2)
      .toUpperCase()
    const created: AdminPrayerRequest = {
      id: `pr-${Date.now()}`,
      initials: initials || 'CM',
      name: cleanName,
      timestamp: 'Just now',
      message: newMessage.trim() || 'Prayer request logged by church administrator.',
      status: newStatus,
    }
    setRequests((prev) => [created, ...prev])
    setNewName('')
    setNewMessage('')
    setAddOpen(false)
  }

  return (
    <div className="relative space-y-4 pb-8">
      <AdminHeader title="Prayer Requests" />

      <div className="mx-auto max-w-2xl space-y-4 px-4 sm:px-6 -mt-2">
        <Tabs
          value={tab}
          onChange={setTab}
          className="grid w-full grid-cols-3"
          options={[
            { value: 'all', label: `All (${requests.length})` },
            { value: 'pending', label: `Pending (${pendingCount})` },
            { value: 'resolved', label: `Resolved (${resolvedCount})` },
          ]}
        />

        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search prayer requests..."
            className="pl-10"
          />
        </div>

        <div className="space-y-2.5">
          {filtered.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelected(item)}
              className="block w-full text-left cursor-pointer"
            >
              <Card className="transition-transform hover:-translate-y-0.5">
                <CardContent className="flex items-center justify-between gap-3 p-3.5">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-navy-soft text-xs font-bold text-secondary">
                      {item.initials}
                    </span>
                    <div className="min-w-0 space-y-0.5">
                      <p className="truncate text-sm font-bold text-secondary">{item.name}</p>
                      <p className="truncate text-[11px] text-muted-foreground">{item.timestamp}</p>
                      <p className="truncate text-xs text-muted-foreground">{item.message}</p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5">
                    <Badge variant={getStatusBadgeVariant(item.status)}>{item.status}</Badge>
                    <ChevronRight className="h-4 w-4 text-muted-foreground" />
                  </div>
                </CardContent>
              </Card>
            </button>
          ))}
        </div>
      </div>

      {/* Floating Add Button */}
      <button
        type="button"
        onClick={() => setAddOpen(true)}
        aria-label="Add prayer request"
        className="fixed bottom-24 right-4 z-30 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform hover:scale-105 cursor-pointer lg:bottom-8"
      >
        <Plus className="h-5 w-5" />
      </button>

      {/* Prayer Detail & Status Modal */}
      <Dialog
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.name}
        description={selected?.timestamp}
      >
        {selected && (
          <div className="space-y-4">
            <p className="rounded-xl bg-muted p-4 text-sm text-foreground">{selected.message}</p>
            <div className="flex flex-wrap gap-2">
              <Button
                size="sm"
                variant="outline"
                onClick={() => updateStatus(selected.id, 'In Progress')}
              >
                Mark In Progress
              </Button>
              <Button size="sm" onClick={() => updateStatus(selected.id, 'Resolved')}>
                Mark Resolved
              </Button>
            </div>
          </div>
        )}
      </Dialog>

      {/* Add Prayer Modal */}
      <Dialog
        open={addOpen}
        onClose={() => setAddOpen(false)}
        title="Log Prayer Request"
        description="Add a new prayer request from a member or guest."
      >
        <form onSubmit={handleAddPrayer} noValidate className="space-y-4">
          <Input
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="Member / Guest Name"
          />
          <CustomSelect
            value={newStatus}
            onValueChange={(val) => setNewStatus(val as PrayerStatus)}
            options={['Urgent', 'Pending', 'In Progress', 'Resolved']}
          />
          <Textarea
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Prayer details..."
          />
          <Button type="submit" className="w-full">
            Save Prayer Request
          </Button>
        </form>
      </Dialog>
    </div>
  )
}
