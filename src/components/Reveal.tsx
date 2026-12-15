import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'
import { cn } from '../lib/cn'
import { EASE, revealViewport } from '../lib/motion'

type RevealDirection = 'up' | 'left' | 'right' | 'scale'

interface RevealProps {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
  x?: number
  scale?: number
  direction?: RevealDirection
}

const offsets: Record<RevealDirection, { x: number; y: number; scale: number }> = {
  up: { x: 0, y: 30, scale: 1 },
  left: { x: -40, y: 0, scale: 1 },
  right: { x: 40, y: 0, scale: 1 },
  scale: { x: 0, y: 0, scale: 0.96 },
}

export function Reveal({
  children,
  className,
  delay = 0,
  y = 30,
  x,
  scale,
  direction = 'up',
}: RevealProps) {
  const reduceMotion = useReducedMotion()

  if (reduceMotion) {
    return <div className={className}>{children}</div>
  }

  const base = offsets[direction]
  const from = {
    opacity: 0,
    x: x ?? base.x,
    y: direction === 'up' ? y : base.y,
    scale: scale ?? base.scale,
  }

  return (
    <motion.div
      className={cn(className)}
      initial={from}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={revealViewport}
      transition={{ duration: 0.7, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  )
}
