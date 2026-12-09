import type { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

interface AdminHeaderProps {
  title: string
  leftSlot?: ReactNode
  rightSlot?: ReactNode
}

/** Shared crimson top bar for all Church Admin Panel screens. */
export function AdminHeader({ title, leftSlot, rightSlot }: AdminHeaderProps) {
  const navigate = useNavigate()

  return (
    <section className="hero-surface px-4 pb-4 pt-2.5 sm:px-6">
      <div className="mx-auto flex max-w-2xl items-center justify-between gap-2">
        <div className="w-10">
          {leftSlot ?? (
            <button
              type="button"
              onClick={() => navigate(-1)}
              aria-label="Go back"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md text-inverted-foreground transition-colors hover:bg-inverted-foreground/15 cursor-pointer"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
          )}
        </div>

        <h1 className="text-lg font-semibold tracking-tight text-inverted-foreground">{title}</h1>

        <div className="flex w-10 justify-end">{rightSlot}</div>
      </div>
    </section>
  )
}
