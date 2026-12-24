import type { ReactNode } from 'react'
import { cn } from '../lib/cn'

interface SectionHeadingProps {
  eyebrow?: string
  title: ReactNode
  description?: string
  titleId?: string
  className?: string
  center?: boolean
  inverted?: boolean
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  titleId,
  className,
  center = false,
  inverted = false,
}: SectionHeadingProps) {
  return (
    <div className={cn('max-w-3xl', center && 'mx-auto text-center', className)}>
      {eyebrow && (
        <p
          className={cn(
            'mb-4 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em]',
            inverted
              ? 'border border-white/15 bg-white/10 text-accent'
              : 'border border-accent/60 bg-mint text-forest',
          )}
        >
          <span
            className={cn(
              'size-1.5 rounded-full',
              inverted ? 'bg-accent' : 'bg-forest',
            )}
          />
          {eyebrow}
        </p>
      )}

      <h2
        id={titleId}
        className={cn(
          'font-display text-[clamp(2rem,4.8vw,3.35rem)] font-extrabold leading-[1.1] tracking-tight',
          inverted ? 'text-white' : 'text-ink',
        )}
      >
        {title}
      </h2>

      {description && (
        <p
          className={cn(
            'mt-5 max-w-2xl text-pretty text-base leading-relaxed sm:text-lg',
            center && 'mx-auto',
            inverted ? 'text-white/75' : 'text-muted',
          )}
        >
          {description}
        </p>
      )}
    </div>
  )
}
