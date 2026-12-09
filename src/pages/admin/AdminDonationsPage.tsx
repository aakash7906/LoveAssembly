import { useState, type FormEvent } from 'react'
import { Download, Plus, TrendingUp, Wallet } from 'lucide-react'
import { AdminHeader } from '@/components/admin/AdminHeader'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Dialog } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { CustomSelect } from '@/components/ui/select'
import { INITIAL_DONATIONS, type AdminDonation } from '@/data/adminData'
import { GIVING_FUNDS } from '@/data/churchData'

export function AdminDonationsPage() {
  const [donations, setDonations] = useState<AdminDonation[]>(INITIAL_DONATIONS)
  const [recordOpen, setRecordOpen] = useState(false)
  const [exported, setExported] = useState(false)

  const [donorName, setDonorName] = useState('')
  const [amount, setAmount] = useState('100')
  const [method, setMethod] = useState<'e-Transfer' | 'In-Person'>('e-Transfer')
  const [fund, setFund] = useState<string>(GIVING_FUNDS[0])

  const onlineTotal =
    donations
      .filter((d) => d.method === 'e-Transfer')
      .reduce((sum, d) => sum + d.amount, 0) + 8920
  const offlineTotal =
    donations
      .filter((d) => d.method === 'In-Person')
      .reduce((sum, d) => sum + d.amount, 0) + 2730
  const grandTotal = onlineTotal + offlineTotal

  const handleRecordDonation = (e: FormEvent) => {
    e.preventDefault()
    const cleanName = donorName.trim() || 'Anonymous Donor'
    const initials = cleanName
      .split(' ')
      .map((n) => n[0])
      .join('')
      .slice(0, 2)
      .toUpperCase()
    const parsedAmount = Number(amount) || 50
    const created: AdminDonation = {
      id: `don-${Date.now()}`,
      initials: initials || 'AD',
      name: cleanName,
      timestamp: 'Just now',
      amount: parsedAmount,
      method,
      fund,
    }
    setDonations((prev) => [created, ...prev])
    setDonorName('')
    setAmount('100')
    setRecordOpen(false)
  }

  const handleExportCsv = () => {
    const header = 'Name,Amount,Method,Fund,Timestamp'
    const rows = donations.map(
      (d) => `"${d.name}",${d.amount},"${d.method}","${d.fund}","${d.timestamp}"`,
    )
    const blob = new Blob([[header, ...rows].join('\n')], { type: 'text/csv;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'love-assembly-donations.csv'
    link.click()
    URL.revokeObjectURL(url)
    setExported(true)
    setTimeout(() => setExported(false), 2500)
  }

  return (
    <div className="space-y-5 pb-8">
      <AdminHeader
        title="Donations"
        rightSlot={
          <button
            type="button"
            onClick={() => setRecordOpen(true)}
            aria-label="Record donation"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md text-inverted-foreground transition-colors hover:bg-inverted-foreground/15 cursor-pointer"
          >
            <Plus className="h-5 w-5" />
          </button>
        }
      />

      <div className="mx-auto max-w-2xl space-y-5 px-4 sm:px-6 -mt-3">
        {/* Total Summary Card */}
        <Card>
          <CardContent className="flex items-center justify-between gap-3 p-4">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-red-soft text-primary">
                <Wallet className="h-5 w-5" />
              </span>
              <div>
                <p className="text-2xl font-bold text-secondary">
                  ${grandTotal.toLocaleString()}
                </p>
                <p className="text-xs text-muted-foreground">Total Donations</p>
              </div>
            </div>
            <Badge variant="success">
              <TrendingUp className="h-3 w-3" /> 8%
            </Badge>
          </CardContent>
        </Card>

        {/* Online vs Offline Split */}
        <div className="grid grid-cols-2 gap-3">
          <Card>
            <CardContent className="p-3.5 space-y-0.5">
              <p className="text-base font-bold text-secondary">
                ${onlineTotal.toLocaleString()}
              </p>
              <p className="text-xs text-muted-foreground">Interac e-Transfer</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-3.5 space-y-0.5">
              <p className="text-base font-bold text-secondary">
                ${offlineTotal.toLocaleString()}
              </p>
              <p className="text-xs text-muted-foreground">In-Person Offering</p>
            </CardContent>
          </Card>
        </div>

        {/* Recent Donations List */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-secondary">Recent Donations</h2>
            <button
              type="button"
              onClick={() => setRecordOpen(true)}
              className="text-xs font-semibold text-primary hover:underline cursor-pointer"
            >
              + Record
            </button>
          </div>

          <div className="space-y-2.5">
            {donations.map((item) => (
              <Card key={item.id}>
                <CardContent className="flex items-center justify-between gap-3 p-3.5">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-navy-soft text-xs font-bold text-secondary">
                      {item.initials}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-secondary">{item.name}</p>
                      <p className="truncate text-[11px] text-muted-foreground">
                        {item.timestamp}
                      </p>
                    </div>
                  </div>

                  <div className="shrink-0 text-right space-y-0.5">
                    <p className="text-sm font-bold text-secondary">${item.amount}</p>
                    <Badge variant={item.method === 'e-Transfer' ? 'success' : 'red'}>
                      {item.method}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <Button type="button" size="lg" onClick={handleExportCsv} className="w-full">
          <Download className="h-4 w-4" />
          <span>{exported ? 'Report Exported (.csv)' : 'Export Report'}</span>
        </Button>
      </div>

      {/* Record Donation Modal */}
      <Dialog
        open={recordOpen}
        onClose={() => setRecordOpen(false)}
        title="Record Donation"
        description="Log an Interac e-Transfer or in-person offering."
      >
        <form onSubmit={handleRecordDonation} noValidate className="space-y-4">
          <Input
            value={donorName}
            onChange={(e) => setDonorName(e.target.value)}
            placeholder="Donor Full Name"
          />
          <Input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Amount ($ CAD)"
          />
          <CustomSelect
            value={method}
            onValueChange={(val) => setMethod(val as 'e-Transfer' | 'In-Person')}
            options={['e-Transfer', 'In-Person']}
          />
          <CustomSelect value={fund} onValueChange={setFund} options={GIVING_FUNDS} />
          <Button type="submit" className="w-full">
            Save Donation
          </Button>
        </form>
      </Dialog>
    </div>
  )
}
