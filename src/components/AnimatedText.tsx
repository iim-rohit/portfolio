import { useRef, type CSSProperties } from 'react'
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion'

interface AnimatedTextProps {
  text: string
  className?: string
  style?: CSSProperties
}

interface CharacterProps {
  char: string
  progress: MotionValue<number>
  range: [number, number]
}

function Character({ char, progress, range }: CharacterProps) {
  const opacity = useTransform(progress, range, [0.22, 1])

  return (
    <span className="relative inline-block">
      <span className="opacity-0 select-none" aria-hidden="true">
        {char}
      </span>
      <motion.span style={{ opacity }} className="absolute left-0 top-0">
        {char}
      </motion.span>
    </span>
  )
}

export function AnimatedText({
  text,
  className = '',
  style,
}: AnimatedTextProps) {
  const reduceMotion = useReducedMotion()
  const containerRef = useRef<HTMLParagraphElement | null>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.85', 'end 0.35'],
  })

  if (reduceMotion) {
    return (
      <p className={className} style={style}>
        {text}
      </p>
    )
  }

  const words = text.split(' ')
  const totalChars = text.length
  let charIndex = 0

  return (
    <p ref={containerRef} className={className} style={style}>
      {words.map((word, wordIdx) => {
        const wordStart = charIndex
        charIndex += word.length + 1

        return (
          <span key={wordIdx} className="inline-block whitespace-nowrap">
            {word.split('').map((char, idx) => {
              const currentIdx = wordStart + idx
              const start = currentIdx / totalChars
              const end = Math.min(1, (currentIdx + 1) / totalChars)

              return (
                <Character
                  key={idx}
                  char={char}
                  progress={scrollYProgress}
                  range={[start, end]}
                />
              )
            })}
            {wordIdx < words.length - 1 ? <span>&nbsp;</span> : null}
          </span>
        )
      })}
    </p>
  )
}
