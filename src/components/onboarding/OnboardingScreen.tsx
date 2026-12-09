import { useState } from 'react'
import { ArrowRight, CalendarDays, HeartHandshake, Sparkles } from 'lucide-react'
import { FoursquareEmblem } from '@/components/brand/FoursquareEmblem'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface OnboardingSlide {
  badge: string
  title: string
  image: string
  imageAlt: string
  icon: typeof Sparkles
}

const SLIDES: OnboardingSlide[] = [
  {
    badge: 'Sundays • 10:00 AM',
    title: 'Welcome Home to Love Assembly',
    image: '/images/hero-worship.jpg',
    imageAlt: 'Sunday Worship at Foursquare Love Assembly',
    icon: Sparkles,
  },
  {
    badge: 'Weekly & Youth',
    title: 'Grow Together All Week',
    image: '/images/gallery-2.jpg',
    imageAlt: 'Youth Sunday at Love Assembly',
    icon: CalendarDays,
  },
  {
    badge: 'Connect & Give',
    title: 'Plan Your Visit in Seconds',
    image: '/images/gallery-3.jpg',
    imageAlt: 'Church Family Fellowship at Love Assembly',
    icon: HeartHandshake,
  },
]

interface OnboardingScreenProps {
  onComplete: () => void
}

/** Modern 3-step mobile onboarding flow with real church imagery and centralized theme tokens. */
export function OnboardingScreen({ onComplete }: OnboardingScreenProps) {
  const [step, setStep] = useState(0)
  const current = SLIDES[step]
  const isLast = step === SLIDES.length - 1
  const Icon = current.icon

  const handleNext = () => {
    if (isLast) {
      onComplete()
    } else {
      setStep((prev) => prev + 1)
    }
  }

  return (
    <div className="flex min-h-screen flex-col justify-between bg-background px-5 py-6 text-foreground">
      {/* Top Bar */}
      <div className="mx-auto flex w-full max-w-md items-center justify-between">
        <div className="flex items-center gap-2.5">
          <FoursquareEmblem size={32} />
          <span className="text-sm font-bold text-secondary">Love Assembly</span>
        </div>

        <button
          type="button"
          onClick={onComplete}
          className="rounded-md px-2.5 py-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:bg-muted hover:text-foreground cursor-pointer"
        >
          Skip
        </button>
      </div>

      {/* Main Slide Card */}
      <div className="mx-auto my-auto flex w-full max-w-md flex-col space-y-6 py-4">
        <div className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-brand">
          <div className="relative aspect-[4/3] overflow-hidden bg-muted">
            <img
              src={current.image}
              alt={current.imageAlt}
              className="h-full w-full object-cover transition-all duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/70 via-transparent to-transparent" />

            <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-card/95 px-3 py-1 text-xs font-bold text-secondary shadow-sm backdrop-blur-xs">
              <Icon className="h-3.5 w-3.5 text-primary" />
              {current.badge}
            </span>
          </div>
        </div>

        <div className="text-center px-1">
          <h1 className="text-2xl font-semibold tracking-tight text-secondary">
            {current.title}
          </h1>
        </div>

        {/* Step Dots */}
        <div className="flex items-center justify-center gap-2" aria-label="Onboarding progress">
          {SLIDES.map((slide, index) => {
            const active = index === step
            return (
              <button
                key={slide.title}
                type="button"
                aria-label={`Go to slide ${index + 1}`}
                onClick={() => setStep(index)}
                className={cn(
                  'h-2 rounded-full transition-all duration-200 cursor-pointer',
                  active ? 'w-7 bg-primary' : 'w-2 bg-outline hover:bg-muted-foreground',
                )}
              />
            )
          })}
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="mx-auto flex w-full max-w-md items-center pt-2">
        <Button type="button" size="lg" onClick={handleNext} className="w-full">
          <span>{isLast ? 'Get Started' : 'Continue'}</span>
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}
