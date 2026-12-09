import { useEffect, useState } from 'react'
import { FoursquareEmblem } from '@/components/brand/FoursquareEmblem'

interface SplashScreenProps {
  onFinish: () => void
  durationMs?: number
}

/** Splash screen inspired by the Love Assembly reference: light header, sanctuary photo, and crimson wave loader. */
export function SplashScreen({ onFinish, durationMs = 2000 }: SplashScreenProps) {
  const [exiting, setExiting] = useState(false)

  useEffect(() => {
    const fadeTimer = setTimeout(() => setExiting(true), durationMs - 300)
    const doneTimer = setTimeout(onFinish, durationMs)
    return () => {
      clearTimeout(fadeTimer)
      clearTimeout(doneTimer)
    }
  }, [durationMs, onFinish])

  return (
    <div
      className={`relative flex min-h-screen flex-col justify-between overflow-hidden bg-background text-center transition-opacity duration-300 ${
        exiting ? 'opacity-0' : 'opacity-100'
      }`}
    >
      {/* Top Brand Lockup */}
      <div className="relative z-10 flex flex-col items-center space-y-3 px-6 pt-16 pb-6">
        <div className="rounded-2xl border border-border bg-card p-3 shadow-brand">
          <FoursquareEmblem size={64} />
        </div>

        <div className="space-y-0.5 pt-1">
          <h1 className="text-2xl font-bold tracking-wide text-primary uppercase">
            Love Assembly
          </h1>
          <p className="text-sm font-medium text-primary/85">Foursquare Gospel Church</p>
        </div>

        <p className="pt-2 text-base font-medium italic tracking-wide text-secondary">
          Worship &bull; Grow &bull; Belong
        </p>
      </div>

      {/* Lower Church Exterior Photo + Soft Top Fade + Bottom Crimson Wave */}
      <div className="relative flex-1 min-h-[300px]">
        <img
          src="/images/splash-church.jpg"
          alt="Foursquare Love Assembly Church Exterior"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-background via-background/80 to-transparent" />

        {/* Bottom Double Wave (Warm Amber + Deep Crimson) */}
        <svg
          viewBox="0 0 400 110"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-28 w-full"
        >
          <path
            d="M0,48 C110,80 250,12 400,44 L400,110 L0,110 Z"
            fill="var(--accent)"
            opacity="0.92"
          />
          <path
            d="M0,58 C120,90 255,20 400,52 L400,110 L0,110 Z"
            fill="var(--primary)"
          />
        </svg>

        {/* Centered Loader Ring inside Crimson Wave */}
        <div className="absolute inset-x-0 bottom-6 z-10 flex justify-center">
          <span
            aria-label="Loading"
            className="h-7 w-7 animate-spin rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground"
          />
        </div>
      </div>
    </div>
  )
}
