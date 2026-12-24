import type { ComponentType, CSSProperties, ReactNode } from 'react'
import { motion, useReducedMotion, type HTMLMotionProps } from 'framer-motion'

type SupportedTag = keyof HTMLElementTagNameMap

interface FadeInProps {
  children: ReactNode
  delay?: number
  duration?: number
  x?: number
  y?: number
  as?: SupportedTag
  className?: string
  style?: CSSProperties
}

type MotionHtmlComponent = ComponentType<HTMLMotionProps<'div'>>

const motionComponentCache = new Map<SupportedTag, MotionHtmlComponent>()

function getMotionComponent(as: SupportedTag): MotionHtmlComponent {
  let cached = motionComponentCache.get(as)
  if (!cached) {
    cached = motion.create(as) as unknown as MotionHtmlComponent
    motionComponentCache.set(as, cached)
  }
  return cached
}

export function FadeIn({
  children,
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  as = 'div',
  className,
  style,
}: FadeInProps) {
  const reduceMotion = useReducedMotion()
  const Component = getMotionComponent(as)

  if (reduceMotion) {
    return (
      <Component className={className} style={style}>
        {children}
      </Component>
    )
  }

  return (
    <Component
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '-40px', amount: 'some' }}
      transition={{
        duration,
        delay,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      className={className}
      style={style}
    >
      {children}
    </Component>
  )
}
