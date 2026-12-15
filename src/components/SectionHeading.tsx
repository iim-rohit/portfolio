import type { ReactNode } from 'react'
import { cn } from '../lib/cn'

interface SectionHeadingProps {
  eyebrow?: string
  title: ReactNode
  description?: string
  titleId?: string
  className?: string
  center?: boolean
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  titleId,
  className,
  center = false,
}: SectionHeadingProps) {
  return (
    <div className={cn('max-w-3xl', center && 'mx-auto text-center', className)}>
      {eyebrow && (
        <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-orange/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-orange">
          <span className="size-1.5 rounded-full bg-orange" />
          {eyebrow}
        </p>
      )}

      <h2
        id={titleId}
        className="font-serif text-[clamp(2rem,5vw,3.5rem)] font-bold leading-[1.1] tracking-tight text-charcoal"
      >
        {title}
      </h2>

      {description && (
        <p className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-muted sm:text-lg">
          {description}
        </p>
      )}
    </div>
  )
}
