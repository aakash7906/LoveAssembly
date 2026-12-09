import { cn } from '@/lib/utils'

export interface TabOption<T extends string> {
  value: T
  label: string
}

interface TabsProps<T extends string> {
  options: readonly TabOption<NoInfer<T>>[]
  value: T
  onChange: (value: NoInfer<T>) => void
  className?: string
}

/** Responsive pill tab switcher using centralized theme tokens. */
export function Tabs<T extends string>({ options, value, onChange, className }: TabsProps<T>) {
  return (
    <div
      role="tablist"
      className={cn('inline-flex flex-wrap gap-1.5 rounded-lg bg-muted p-1.5', className)}
    >
      {options.map((option) => {
        const active = option.value === value
        return (
          <button
            key={option.value}
            role="tab"
            type="button"
            aria-selected={active}
            onClick={() => onChange(option.value)}
            className={cn(
              'rounded-md px-3 py-2 text-xs font-semibold whitespace-nowrap transition-all cursor-pointer sm:px-4 sm:text-sm',
              active
                ? 'bg-primary text-primary-foreground shadow-xs'
                : 'text-muted-foreground hover:text-foreground',
            )}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}
