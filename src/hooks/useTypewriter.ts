import { useEffect, useState } from 'react'

interface TypewriterOptions {
  enabled?: boolean
  speed?: number
  startDelay?: number
}

/** Types a phrase once, then holds the final text. No layout shift: callers reserve the full width. */
export function useTypewriter(
  text: string,
  { enabled = true, speed = 60, startDelay = 700 }: TypewriterOptions = {},
) {
  const [length, setLength] = useState(enabled ? 0 : text.length)

  useEffect(() => {
    if (!enabled) {
      setLength(text.length)
      return undefined
    }

    setLength(0)
    let index = 0
    let timer = 0

    const start = window.setTimeout(() => {
      const step = () => {
        index += 1
        setLength(index)
        if (index < text.length) {
          timer = window.setTimeout(step, speed)
        }
      }
      step()
    }, startDelay)

    return () => {
      window.clearTimeout(start)
      window.clearTimeout(timer)
    }
  }, [text, enabled, speed, startDelay])

  return text.slice(0, length)
}
