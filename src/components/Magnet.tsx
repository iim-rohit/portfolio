import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useReducedMotion } from 'framer-motion'

interface MagnetProps {
  children: ReactNode
  padding?: number
  strength?: number
  activeTransition?: string
  inactiveTransition?: string
  disabled?: boolean
  className?: string
  innerClassName?: string
}

export function Magnet({
  children,
  padding = 120,
  strength = 4,
  activeTransition = 'transform 0.28s cubic-bezier(0.22, 1, 0.36, 1)',
  inactiveTransition = 'transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)',
  disabled = false,
  className = '',
  innerClassName = '',
}: MagnetProps) {
  const reduceMotion = useReducedMotion()
  const [isActive, setIsActive] = useState(false)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isTouchDevice, setIsTouchDevice] = useState(false)
  const magnetRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    const update = () => setIsTouchDevice(!mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (disabled || reduceMotion || isTouchDevice) {
      setPosition({ x: 0, y: 0 })
      setIsActive(false)
      return undefined
    }

    const handleMouseMove = (e: MouseEvent) => {
      if (!magnetRef.current) return

      const { left, top, width, height } = magnetRef.current.getBoundingClientRect()
      const centerX = left + width / 2
      const centerY = top + height / 2

      const distX = Math.abs(centerX - e.clientX)
      const distY = Math.abs(centerY - e.clientY)

      if (distX < width / 2 + padding && distY < height / 2 + padding) {
        setIsActive(true)
        const offsetX = (e.clientX - centerX) / strength
        const offsetY = (e.clientY - centerY) / strength
        setPosition({ x: offsetX, y: offsetY })
      } else {
        setIsActive(false)
        setPosition({ x: 0, y: 0 })
      }
    }

    const handleMouseLeave = () => {
      setIsActive(false)
      setPosition({ x: 0, y: 0 })
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    document.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [padding, disabled, strength, reduceMotion, isTouchDevice])

  return (
    <div ref={magnetRef} className={className} style={{ position: 'relative' }}>
      <div
        className={innerClassName}
        style={{
          transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
          transition: isActive ? activeTransition : inactiveTransition,
          willChange: isTouchDevice || reduceMotion ? 'auto' : 'transform',
        }}
      >
        {children}
      </div>
    </div>
  )
}
