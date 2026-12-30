import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export function SectionLabel({
  index,
  children,
  className,
}: {
  index: string
  children: ReactNode
  className?: string
}) {
  return (
    <p
      className={cn(
        'inline-flex items-center gap-3 text-[11px] font-extrabold uppercase tracking-[0.26em]',
        className,
      )}
    >
      <span className="inline-flex h-6 items-center rounded-full bg-primary px-2.5 font-display text-sm leading-none tracking-normal text-primary-foreground">
        {index}
      </span>
      <span className="opacity-75">{children}</span>
    </p>
  )
}
