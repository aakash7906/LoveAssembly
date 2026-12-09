import { useState, type FormEvent } from 'react'
import { CheckCircle2, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Dialog } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'

interface ZoomRequestModalProps {
  open: boolean
  onClose: () => void
}

/** Interactive frontend simulation for requesting the Monday 8:00 PM Zoom Prayer link. */
export function ZoomRequestModal({ open, onClose }: ZoomRequestModalProps) {
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [prayerTopic, setPrayerTopic] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleClose = () => {
    setSubmitted(false)
    setFullName('')
    setEmail('')
    setPrayerTopic('')
    onClose()
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      title="Monday Zoom Prayer Meeting"
      description="Every Monday at 8:00 PM EST. Enter your details to receive the private Zoom link and passcode."
    >
      {submitted ? (
        <div className="space-y-4 py-2 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-success/15 text-success">
            <CheckCircle2 className="h-7 w-7" />
          </div>
          <div className="space-y-1">
            <h4 className="text-lg font-bold text-secondary">Request Received!</h4>
            <p className="text-sm text-muted-foreground">
              Thank you, <span className="font-semibold text-foreground">{fullName}</span>. In
              a live deployment, the Monday 8:00 PM EST Zoom meeting details would be sent to{' '}
              <span className="font-semibold text-foreground">{email}</span>.
            </p>
          </div>
          <Button onClick={handleClose} variant="secondary" className="w-full">
            Done
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="zoom-name" className="text-xs font-semibold text-muted-foreground">
              Full Name
            </label>
            <Input
              id="zoom-name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Your Full Name"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="zoom-email" className="text-xs font-semibold text-muted-foreground">
              Email Address
            </label>
            <Input
              id="zoom-email"
              type="text"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="zoom-topic" className="text-xs font-semibold text-muted-foreground">
              Prayer Request (Optional)
            </label>
            <Input
              id="zoom-topic"
              value={prayerTopic}
              onChange={(e) => setPrayerTopic(e.target.value)}
              placeholder="Any prayer focus you'd like us to lift up"
            />
          </div>

          <div className="flex items-start gap-2 rounded-xl bg-muted p-3 text-xs text-muted-foreground">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" />
            <span>
              For security, our Zoom link is shared privately with registered guests rather than
              posted publicly.
            </span>
          </div>

          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <Button type="button" variant="outline" onClick={handleClose}>
              Cancel
            </Button>
            <Button type="submit">Send Zoom Details</Button>
          </div>
        </form>
      )}
    </Dialog>
  )
}
