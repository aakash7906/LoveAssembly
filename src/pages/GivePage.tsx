import { useState, type FormEvent } from 'react'
import { Check, CheckCircle2, Copy, HeartHandshake, PlayCircle } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { CustomSelect } from '@/components/ui/select'
import { CHURCH_INFO, GIVING_FUNDS } from '@/data/churchData'

export function GivePage() {
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [copiedMemo, setCopiedMemo] = useState(false)
  const [fund, setFund] = useState<string>(GIVING_FUNDS[0])
  const [donorName, setDonorName] = useState('')
  const [donorEmail, setDonorEmail] = useState('')
  const [pledgeSubmitted, setPledgeSubmitted] = useState(false)

  const formattedMemo = donorName.trim()
    ? `${fund} | ${donorName.trim()}${donorEmail.trim() ? ` | ${donorEmail.trim()}` : ''}`
    : `${fund} | Your Full Name & Email/Mailing Address`

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CHURCH_INFO.interacEmail)
      setCopiedEmail(true)
      setTimeout(() => setCopiedEmail(false), 2500)
    } catch {
      setCopiedEmail(false)
    }
  }

  const handleCopyMemo = async () => {
    try {
      await navigator.clipboard.writeText(formattedMemo)
      setCopiedMemo(true)
      setTimeout(() => setCopiedMemo(false), 2500)
    } catch {
      setCopiedMemo(false)
    }
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setPledgeSubmitted(true)
  }

  return (
    <div className="space-y-12 pb-16">
      <section className="hero-surface py-6 sm:py-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-3">
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Watch &amp; Give
          </h1>
          <p className="max-w-xl text-sm text-inverted-foreground/90 sm:text-base">
            Watch Sunday replays on YouTube or give via Interac e-Transfer.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
          {/* Watch Online */}
          <Card>
            <CardContent className="p-6 sm:p-8 space-y-5">
              <Badge variant="red">Online Ministry</Badge>
              <div className="space-y-2">
                <h2 className="text-2xl font-extrabold text-secondary">
                  Watch Services &amp; Messages Anytime
                </h2>
                <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                  Subscribe to the official Foursquare Love Assembly YouTube channel for full
                  Sunday worship replays, sermons, Youth Sunday highlights, and special events.
                </p>
              </div>

              <div className="overflow-hidden rounded-xl border border-border bg-muted">
                <img
                  src="/images/gallery-1.jpg"
                  alt="Sunday Worship at Foursquare Love Assembly"
                  className="h-52 w-full object-cover"
                />
              </div>

              <a
                href={CHURCH_INFO.youtubeSubscribeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <Button size="lg" className="w-full">
                  <PlayCircle className="h-5 w-5" /> Subscribe on YouTube
                </Button>
              </a>
            </CardContent>
          </Card>

          {/* Give via Interac e-Transfer */}
          <Card>
            <CardContent className="p-6 sm:p-8 space-y-5">
              <Badge variant="blue">
                <HeartHandshake className="h-3.5 w-3.5" /> Tithes &amp; Offerings
              </Badge>
              <div className="space-y-2">
                <h2 className="text-2xl font-extrabold text-secondary">Support the Ministry</h2>
                <p className="text-sm text-muted-foreground">
                  Send your contribution via Interac e-Transfer to our official church email:
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-dashed border-info/50 bg-muted p-4">
                <span className="text-sm font-bold text-secondary break-all sm:text-base">
                  {CHURCH_INFO.interacEmail}
                </span>
                <Button type="button" size="sm" variant="secondary" onClick={handleCopyEmail}>
                  {copiedEmail ? (
                    <>
                      <Check className="h-4 w-4" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" /> Copy Email
                    </>
                  )}
                </Button>
              </div>

              <div className="rounded-xl border-l-4 border-l-success bg-success/10 p-4 text-xs leading-relaxed text-foreground sm:text-sm">
                <strong>Official Canadian Tax Receipts:</strong> {CHURCH_INFO.charityNote}
              </div>

              {/* Tax Receipt Message Helper */}
              {pledgeSubmitted ? (
                <div className="rounded-xl border border-border bg-muted p-5 text-center space-y-3">
                  <CheckCircle2 className="mx-auto h-8 w-8 text-success" />
                  <h3 className="font-bold text-secondary">Receipt Note Prepared</h3>
                  <p className="text-xs text-muted-foreground">
                    Copy the formatted message below and paste it into your bank’s Interac
                    e-Transfer memo field when sending to {CHURCH_INFO.interacEmail}.
                  </p>
                  <div className="rounded-lg bg-card p-3 text-xs font-semibold text-foreground break-words border border-border">
                    {formattedMemo}
                  </div>
                  <div className="flex flex-wrap justify-center gap-2">
                    <Button type="button" size="sm" onClick={handleCopyMemo}>
                      {copiedMemo ? 'Copied Memo!' : 'Copy Memo Text'}
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() => setPledgeSubmitted(false)}
                    >
                      Edit Details
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-3 border-t border-border pt-4">
                  <h3 className="text-sm font-bold text-secondary">
                    Prepare Your e-Transfer Tax Receipt Note
                  </h3>
                  <CustomSelect
                    value={fund}
                    onValueChange={setFund}
                    options={GIVING_FUNDS}
                    ariaLabel="Giving Fund"
                  />
                  <div className="grid gap-3 sm:grid-cols-2">
                    <Input
                      value={donorName}
                      onChange={(e) => setDonorName(e.target.value)}
                      placeholder="Full Name for Tax Receipt"
                    />
                    <Input
                      type="text"
                      value={donorEmail}
                      onChange={(e) => setDonorEmail(e.target.value)}
                      placeholder="Email for Tax Receipt"
                    />
                  </div>
                  <Button type="submit" variant="secondary" className="w-full">
                    Generate e-Transfer Memo
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
