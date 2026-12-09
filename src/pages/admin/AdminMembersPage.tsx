import { useMemo, useState, type FormEvent } from 'react'
import { ChevronRight, Search, UserPlus } from 'lucide-react'
import { AdminHeader } from '@/components/admin/AdminHeader'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Dialog } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { CustomSelect } from '@/components/ui/select'
import { Tabs } from '@/components/ui/tabs'
import { INITIAL_MEMBERS, type AdminMember } from '@/data/adminData'

type MemberTab = 'all' | 'active'

export function AdminMembersPage() {
  const [members, setMembers] = useState<AdminMember[]>(INITIAL_MEMBERS)
  const [tab, setTab] = useState<MemberTab>('all')
  const [query, setQuery] = useState('')
  const [addOpen, setAddOpen] = useState(false)

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [ministry, setMinistry] = useState('Worship & Choir')

  const activeCount = members.filter((m) => m.status === 'Active').length

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return members.filter((mem) => {
      const matchesTab = tab === 'all' || mem.status === 'Active'
      const matchesQuery =
        !q ||
        mem.name.toLowerCase().includes(q) ||
        mem.email.toLowerCase().includes(q) ||
        mem.ministry.toLowerCase().includes(q)
      return matchesTab && matchesQuery
    })
  }, [members, tab, query])

  const toggleMemberStatus = (id: string) => {
    setMembers((prev) =>
      prev.map((m) =>
        m.id === id ? { ...m, status: m.status === 'Active' ? 'Inactive' : 'Active' } : m,
      ),
    )
  }

  const handleAddMember = (e: FormEvent) => {
    e.preventDefault()
    const cleanName = name.trim() || 'New Member'
    const initials = cleanName
      .split(' ')
      .map((n) => n[0])
      .join('')
      .slice(0, 2)
      .toUpperCase()
    const created: AdminMember = {
      id: `mem-${Date.now()}`,
      initials: initials || 'NM',
      name: cleanName,
      email: email.trim() || 'member@loveassembly.ca',
      ministry,
      status: 'Active',
    }
    setMembers((prev) => [created, ...prev])
    setName('')
    setEmail('')
    setAddOpen(false)
  }

  return (
    <div className="space-y-4 pb-8">
      <AdminHeader title="Members" />

      <div className="mx-auto max-w-2xl space-y-4 px-4 sm:px-6 -mt-2">
        <Tabs
          value={tab}
          onChange={setTab}
          className="grid w-full grid-cols-2"
          options={[
            { value: 'all', label: `All (${243 + members.length})` },
            { value: 'active', label: `Active (${243 + activeCount})` },
          ]}
        />

        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search members..."
            className="pl-10"
          />
        </div>

        <div className="space-y-2.5">
          {filtered.map((member) => (
            <Card key={member.id}>
              <CardContent className="flex items-center justify-between gap-3 p-3.5">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-red-soft text-xs font-bold text-primary">
                    {member.initials}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-secondary">{member.name}</p>
                    <p className="truncate text-xs text-muted-foreground">{member.email}</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => toggleMemberStatus(member.id)}
                  className="flex shrink-0 items-center gap-1 cursor-pointer"
                  title="Tap to toggle Active / Inactive"
                >
                  <Badge variant={member.status === 'Active' ? 'success' : 'muted'}>
                    {member.status}
                  </Badge>
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                </button>
              </CardContent>
            </Card>
          ))}
        </div>

        <Button type="button" size="lg" onClick={() => setAddOpen(true)} className="w-full">
          <UserPlus className="h-4 w-4" /> Add Member
        </Button>
      </div>

      <Dialog
        open={addOpen}
        onClose={() => setAddOpen(false)}
        title="Add Church Member"
        description="Register a new member in the Love Assembly directory."
      >
        <form onSubmit={handleAddMember} noValidate className="space-y-4">
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full Name"
          />
          <Input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email Address"
          />
          <CustomSelect
            value={ministry}
            onValueChange={setMinistry}
            options={[
              'Worship & Choir',
              'Youth Ministry',
              'Prayer & Intercession',
              'Ushering & Hospitality',
              'Media & Sound',
            ]}
          />
          <Button type="submit" className="w-full">
            Save Member
          </Button>
        </form>
      </Dialog>
    </div>
  )
}
