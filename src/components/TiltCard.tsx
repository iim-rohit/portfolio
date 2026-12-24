import {
  useEffect,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
} from 'react'
import { useReducedMotion } from 'framer-motion'

interface TiltCardProps {
  children: ReactNode
  className?: string
  maxTilt?: number
  glare?: boolean
}

export function TiltCard({
  children,
  className = '',
  maxTilt = 10,
  glare = true,
}: TiltCardProps) {
  const reduceMotion = useReducedMotion()
  const cardRef = useRef<HTMLDivElement | null>(null)
  const [canHover, setCanHover] = useState(false)
  const [transform, setTransform] = useState(
    'perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
  )
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50, opacity: 0 })

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    const update = () => setCanHover(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  const enabled = canHover && !reduceMotion

  const handleMouseMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (!enabled || !cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const px = x / rect.width
    const py = y / rect.height

    const rotateY = (px - 0.5) * maxTilt * 2
    const rotateX = (0.5 - py) * maxTilt * 2

    setTransform(
      `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`,
    )
    if (glare) {
      setGlarePos({ x: px * 100, y: py * 100, opacity: 1 })
    }
  }

  const handleMouseLeave = () => {
    if (!enabled) return
    setTransform('perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)')
    if (glare) {
      setGlarePos((prev) => ({ ...prev, opacity: 0 }))
    }
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative transition-transform duration-300 ease-out ${className}`}
      style={{
        transform: enabled ? transform : undefined,
        transformStyle: 'preserve-3d',
        willChange: enabled ? 'transform' : 'auto',
      }}
    >
      {glare && enabled && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
          style={{
            opacity: glarePos.opacity,
            background: `radial-gradient(circle 220px at ${glarePos.x}% ${glarePos.y}%, rgba(250, 246, 165, 0.14), transparent 70%)`,
          }}
        />
      )}
      {children}
    </div>
  )
}
