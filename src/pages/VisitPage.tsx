import { useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  ShieldCheck,
  Video,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { DatePicker } from '@/components/ui/date-picker'
import { Input, Textarea } from '@/components/ui/input'
import { CustomSelect } from '@/components/ui/select'
import { Tabs } from '@/components/ui/tabs'
import { CHURCH_INFO } from '@/data/churchData'

type VisitMode = 'in-person' | 'zoom'
type VisitStep = 1 | 2 | 3

const SERVICE_OPTIONS = [
  'Sunday Celebration Service (10:00 AM)',
  '3rd Sunday — Youth Sunday (10:00 AM)',
  'Friday Bible Study & Prayer (7:00 PM)',
  '2nd Friday In-Person Service (7:00 PM)',
  'Monthly Night Vigil (Last Friday)',
] as const

export function VisitPage() {
  const [searchParams] = useSearchParams()
  const initialServiceParam = searchParams.get('service') ?? ''
  const tabParam = searchParams.get('tab')
  const initialMode: VisitMode = tabParam === 'zoom' ? 'zoom' : 'in-person'

  const matchedService =
    SERVICE_OPTIONS.find((opt) =>
      opt.toLowerCase().includes(initialServiceParam.toLowerCase()),
    ) ?? SERVICE_OPTIONS[0]

  const [mode, setMode] = useState<VisitMode>(initialMode)

  // Multi-step In-Person Visit state
  const [step, setStep] = useState<VisitStep>(1)
  const [service, setService] = useState<string>(matchedService)
  const [visitDate, setVisitDate] = useState('')
  const [partySize, setPartySize] = useState('1 Guest')
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [notes, setNotes] = useState('')
  const [visitConfirmed, setVisitConfirmed] = useState(false)

  // Zoom request state
  const [zoomName, setZoomName] = useState('')
  const [zoomEmail, setZoomEmail] = useState('')
  const [zoomPrayer, setZoomPrayer] = useState('')
  const [zoomConfirmed, setZoomConfirmed] = useState(false)

  const handleNextFromStep1 = () => {
    setStep(2)
  }

  const handleNextFromStep2 = (e: FormEvent) => {
    e.preventDefault()
    setStep(3)
  }

  const handleConfirmVisit = () => {
    setVisitConfirmed(true)
  }

  const handleResetVisit = () => {
    setStep(1)
    setVisitDate('')
    setPartySize('1 Guest')
    setFullName('')
    setEmail('')
    setPhone('')
    setNotes('')
    setVisitConfirmed(false)
  }

  const handleZoomSubmit = (e: FormEvent) => {
    e.preventDefault()
    setZoomConfirmed(true)
  }

  return (
    <div className="space-y-6 pb-10 sm:space-y-10 sm:pb-16 overflow-x-hidden">
      <section className="hero-surface py-6 sm:py-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-2">
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Plan Your Visit
          </h1>
          <p className="max-w-xl text-sm text-inverted-foreground/90 sm:text-base">
            Register your Sunday visit or request the Monday Zoom link.
          </p>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 sm:px-6 space-y-5">
        <Tabs
          value={mode}
          onChange={setMode}
          className="grid w-full grid-cols-2 sm:inline-flex sm:w-auto"
          options={[
            { value: 'in-person', label: 'In-Person Visit' },
            { value: 'zoom', label: 'Monday Zoom Link' },
          ]}
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-8">
          {/* Left Column: Interactive Form Workflow */}
          <Card className="w-full min-w-0">
            <CardContent className="p-4 sm:p-6">
              {mode === 'in-person' ? (
                visitConfirmed ? (
                  <div className="space-y-5 text-center py-4">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-success/15 text-success">
                      <CheckCircle2 className="h-8 w-8" />
                    </div>
                    <div className="space-y-1.5">
                      <Badge variant="success">Visit Confirmed</Badge>
                      <h2 className="text-2xl font-extrabold text-secondary">
                        We Look Forward to Welcoming You!
                      </h2>
                      <p className="text-sm text-muted-foreground">
                        Thank you, <strong className="text-foreground">{fullName}</strong>. Your
                        first-time guest registration has been prepared for{' '}
                        <strong className="text-foreground">{service}</strong>.
                      </p>
                    </div>

                    <div className="rounded-xl bg-muted p-4 text-left text-sm space-y-1.5">
                      <p>
                        <span className="font-semibold text-secondary">Service:</span> {service}
                      </p>
                      <p>
                        <span className="font-semibold text-secondary">Preferred Date:</span>{' '}
                        {visitDate || 'Upcoming Service'}
                      </p>
                      <p>
                        <span className="font-semibold text-secondary">Party Size:</span>{' '}
                        {partySize}
                      </p>
                      <p>
                        <span className="font-semibold text-secondary">Location:</span>{' '}
                        {CHURCH_INFO.fullAddress}
                      </p>
                    </div>

                    <div className="flex flex-col gap-2 sm:flex-row sm:justify-center">
                      <a
                        href={CHURCH_INFO.googleMapsDirectionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Button variant="secondary" className="w-full sm:w-auto">
                          <MapPin className="h-4 w-4" /> Open Directions
                        </Button>
                      </a>
                      <Button variant="outline" onClick={handleResetVisit}>
                        Register Another Visit
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {/* Stepper Indicator */}
                    <div className="flex items-center justify-between gap-2 border-b border-border pb-3 text-[11px] font-bold sm:text-xs">
                      <span className={step >= 1 ? 'text-primary whitespace-nowrap' : 'text-muted-foreground whitespace-nowrap'}>
                        1. Service
                      </span>
                      <span className="h-px flex-1 bg-border" />
                      <span className={step >= 2 ? 'text-primary whitespace-nowrap' : 'text-muted-foreground whitespace-nowrap'}>
                        2. Details
                      </span>
                      <span className="h-px flex-1 bg-border" />
                      <span className={step >= 3 ? 'text-primary whitespace-nowrap' : 'text-muted-foreground whitespace-nowrap'}>
                        3. Review
                      </span>
                    </div>

                    {step === 1 && (
                      <div className="space-y-4">
                        <div>
                          <h2 className="text-xl font-bold text-secondary">
                            Select a Service &amp; Date
                          </h2>
                          <p className="text-sm text-muted-foreground">
                            Choose which gathering you plan to attend.
                          </p>
                        </div>

                        <div className="space-y-1.5">
                          <label
                            htmlFor="visit-service"
                            className="text-xs font-semibold text-muted-foreground"
                          >
                            Service Gathering
                          </label>
                          <CustomSelect
                            id="visit-service"
                            value={service}
                            onValueChange={setService}
                            options={SERVICE_OPTIONS}
                            ariaLabel="Service Gathering"
                          />
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                          <div className="space-y-1.5">
                            <label
                              htmlFor="visit-date"
                              className="text-xs font-semibold text-muted-foreground"
                            >
                              Preferred Date (Optional)
                            </label>
                            <DatePicker
                              id="visit-date"
                              value={visitDate}
                              onChange={setVisitDate}
                              placeholder="Select a Sunday or Friday"
                            />
                          </div>

                          <div className="space-y-1.5">
                            <label
                              htmlFor="visit-guests"
                              className="text-xs font-semibold text-muted-foreground"
                            >
                              Who is Coming?
                            </label>
                            <CustomSelect
                              id="visit-guests"
                              value={partySize}
                              onValueChange={setPartySize}
                              options={['1 Guest', '2 Guests', 'Family (3–4)', 'Group (5+)']}
                              ariaLabel="Who is Coming"
                            />
                          </div>
                        </div>

                        <Button onClick={handleNextFromStep1} className="w-full" size="lg">
                          Continue to Your Details <ArrowRight className="h-4 w-4" />
                        </Button>
                      </div>
                    )}

                    {step === 2 && (
                      <form onSubmit={handleNextFromStep2} noValidate className="space-y-4">
                        <div>
                          <h2 className="text-xl font-bold text-secondary">
                            Your Contact Information
                          </h2>
                          <p className="text-sm text-muted-foreground">
                            So our hospitality team can greet you warmly when you arrive.
                          </p>
                        </div>

                        <div className="space-y-1.5">
                          <label
                            htmlFor="visit-name"
                            className="text-xs font-semibold text-muted-foreground"
                          >
                            Full Name
                          </label>
                          <Input
                            id="visit-name"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            placeholder="Your Full Name"
                          />
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                          <div className="space-y-1.5">
                            <label
                              htmlFor="visit-email"
                              className="text-xs font-semibold text-muted-foreground"
                            >
                              Email Address
                            </label>
                            <Input
                              id="visit-email"
                              type="text"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              placeholder="you@example.com"
                            />
                          </div>

                          <div className="space-y-1.5">
                            <label
                              htmlFor="visit-phone"
                              className="text-xs font-semibold text-muted-foreground"
                            >
                              Phone Number (Optional)
                            </label>
                            <Input
                              id="visit-phone"
                              type="tel"
                              value={phone}
                              onChange={(e) => setPhone(e.target.value)}
                              placeholder="(416) 555-0199"
                            />
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <label
                            htmlFor="visit-notes"
                            className="text-xs font-semibold text-muted-foreground"
                          >
                            Questions or Prayer Requests (Optional)
                          </label>
                          <Textarea
                            id="visit-notes"
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            placeholder="Let us know how we can pray for you or help with your visit..."
                          />
                        </div>

                        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-between">
                          <Button type="button" variant="outline" onClick={() => setStep(1)}>
                            <ArrowLeft className="h-4 w-4" /> Back
                          </Button>
                          <Button type="submit">
                            Review Details <ArrowRight className="h-4 w-4" />
                          </Button>
                        </div>
                      </form>
                    )}

                    {step === 3 && (
                      <div className="space-y-5">
                        <div>
                          <h2 className="text-xl font-bold text-secondary">
                            Review Your Visit Details
                          </h2>
                          <p className="text-sm text-muted-foreground">
                            Please confirm everything looks right before submitting.
                          </p>
                        </div>

                        <div className="rounded-xl bg-muted p-4 space-y-2 text-sm">
                          <p>
                            <span className="font-semibold text-secondary">Service:</span>{' '}
                            {service}
                          </p>
                          <p>
                            <span className="font-semibold text-secondary">Date:</span>{' '}
                            {visitDate || 'Next Available Service'}
                          </p>
                          <p>
                            <span className="font-semibold text-secondary">Party Size:</span>{' '}
                            {partySize}
                          </p>
                          <p>
                            <span className="font-semibold text-secondary">Name:</span> {fullName}
                          </p>
                          <p>
                            <span className="font-semibold text-secondary">Email:</span> {email}
                          </p>
                          {phone && (
                            <p>
                              <span className="font-semibold text-secondary">Phone:</span> {phone}
                            </p>
                          )}
                          {notes && (
                            <p>
                              <span className="font-semibold text-secondary">Notes:</span> {notes}
                            </p>
                          )}
                        </div>

                        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-between">
                          <Button type="button" variant="outline" onClick={() => setStep(2)}>
                            <ArrowLeft className="h-4 w-4" /> Edit Details
                          </Button>
                          <Button onClick={handleConfirmVisit} size="lg">
                            <CalendarDays className="h-4 w-4" /> Confirm My Visit
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                )
              ) : zoomConfirmed ? (
                <div className="space-y-4 py-4 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-success/15 text-success">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h2 className="text-xl font-bold text-secondary">Zoom Request Confirmed</h2>
                  <p className="text-sm text-muted-foreground">
                    Thank you, <strong className="text-foreground">{zoomName}</strong>. Your
                    Monday 8:00 PM EST Zoom Prayer link request for{' '}
                    <strong className="text-foreground">{zoomEmail}</strong> is confirmed.
                  </p>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setZoomConfirmed(false)
                      setZoomName('')
                      setZoomEmail('')
                      setZoomPrayer('')
                    }}
                  >
                    Submit Another Request
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleZoomSubmit} noValidate className="space-y-4">
                  <div className="space-y-1">
                    <Badge variant="blue">
                      <Video className="h-3.5 w-3.5" /> Mondays • 8:00 PM EST
                    </Badge>
                    <h2 className="pt-1 text-xl font-bold text-secondary">
                      Request Monday Zoom Prayer Link
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      Enter your name and email to receive our private Zoom meeting link and
                      passcode.
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="page-zoom-name"
                      className="text-xs font-semibold text-muted-foreground"
                    >
                      Full Name
                    </label>
                    <Input
                      id="page-zoom-name"
                      value={zoomName}
                      onChange={(e) => setZoomName(e.target.value)}
                      placeholder="Your Full Name"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="page-zoom-email"
                      className="text-xs font-semibold text-muted-foreground"
                    >
                      Email Address
                    </label>
                    <Input
                      id="page-zoom-email"
                      type="text"
                      value={zoomEmail}
                      onChange={(e) => setZoomEmail(e.target.value)}
                      placeholder="you@example.com"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="page-zoom-prayer"
                      className="text-xs font-semibold text-muted-foreground"
                    >
                      Prayer Focus (Optional)
                    </label>
                    <Textarea
                      id="page-zoom-prayer"
                      value={zoomPrayer}
                      onChange={(e) => setZoomPrayer(e.target.value)}
                      placeholder="Share a prayer request for Monday night..."
                    />
                  </div>

                  <div className="flex items-start gap-2 rounded-xl bg-muted p-3 text-xs text-muted-foreground">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" />
                    <span>
                      For security, our Zoom link is shared directly with members and registered
                      guests rather than posted publicly.
                    </span>
                  </div>

                  <Button type="submit" size="lg" className="w-full">
                    Send Zoom Details
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>

          {/* Right Column: Location Map & Directions */}
          <div className="w-full min-w-0 space-y-5">
            <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-brand">
              <iframe
                title="Foursquare Love Assembly Location Map"
                src={CHURCH_INFO.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-64 w-full border-0 sm:h-80"
              />
            </div>

            <Card className="w-full min-w-0">
              <CardContent className="p-4 sm:p-5 space-y-3 text-sm">
                <h3 className="font-bold text-secondary">Getting Here &amp; Office Info</h3>
                <p className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span>
                    <strong className="block text-foreground">{CHURCH_INFO.fullAddress}</strong>
                    <span className="text-xs text-muted-foreground">
                      {CHURCH_INFO.parkingAndTransit}
                    </span>
                  </span>
                </p>
                <p className="flex items-start gap-2">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" />
                  <span className="text-xs text-muted-foreground">
                    <strong className="block text-sm text-foreground">
                      Sunday Worship: 10:00 AM EST
                    </strong>
                    Youth Sunday: 3rd Sunday • Friday Bible Study: 7:00 PM
                  </span>
                </p>
                <p className="flex items-start gap-2">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-gold" />
                  <span className="text-xs text-muted-foreground">
                    Admin: {CHURCH_INFO.adminEmail}
                    <br />
                    Interac e-Transfer: {CHURCH_INFO.interacEmail}
                  </span>
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
