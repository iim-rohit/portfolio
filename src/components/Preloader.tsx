import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { EASE } from '../lib/motion'

interface PreloaderProps {
  onComplete?: () => void
}

/** A brief cream/orange intro overlay that uses the existing brand mark. */
export function Preloader({ onComplete }: PreloaderProps) {
  const reduceMotion = useReducedMotion()
  const [visible, setVisible] = useState(!reduceMotion)

  useEffect(() => {
    if (reduceMotion) {
      onComplete?.()
      return undefined
    }

    const timer = window.setTimeout(() => {
      setVisible(false)
      onComplete?.()
    }, 720)
    return () => window.clearTimeout(timer)
  }, [reduceMotion, onComplete])

  if (reduceMotion) return null

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-cream"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: EASE }}
        >
          <motion.div
            className="flex flex-col items-center gap-5"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            <span className="grid size-14 place-items-center rounded-full bg-orange font-serif text-base font-bold text-white shadow-lg shadow-orange/20">
              RK
            </span>
            <span className="relative h-[2px] w-28 overflow-hidden rounded-full bg-beige">
              <motion.span
                className="preloader-line absolute inset-0 origin-left rounded-full bg-orange"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.62, ease: EASE }}
              />
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
