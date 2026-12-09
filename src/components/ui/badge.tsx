import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold tracking-wide transition-colors',
  {
    variants: {
      variant: {
        red: 'bg-brand-red-soft text-brand-red',
        blue: 'bg-brand-blue-soft text-brand-blue',
        gold: 'bg-brand-gold-soft text-primary',
        navy: 'bg-brand-navy-soft text-secondary dark:text-foreground',
        success: 'bg-success/15 text-success',
        warning: 'bg-warning/15 text-warning',
        muted: 'bg-muted text-muted-foreground',
        outline: 'border border-outline text-foreground',
      },
    },
    defaultVariants: {
      variant: 'navy',
    },
  },
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />
}

export { Badge, badgeVariants }
