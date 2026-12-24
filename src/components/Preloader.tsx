import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { EASE } from '../lib/motion'

interface PreloaderProps {
  onComplete?: () => void
}

export function Preloader({ onComplete }: PreloaderProps) {
  const reduceMotion = useReducedMotion()
  const [visible, setVisible] = useState(true)
  const doneRef = useRef(false)

  useEffect(() => {
    if (doneRef.current) return undefined

    if (reduceMotion === true) {
      doneRef.current = true
      setVisible(false)
      onComplete?.()
      return undefined
    }

    const delay = reduceMotion === false ? 550 : 750
    const timer = window.setTimeout(() => {
      if (doneRef.current) return
      doneRef.current = true
      setVisible(false)
      onComplete?.()
    }, delay)

    return () => window.clearTimeout(timer)
  }, [reduceMotion, onComplete])

  if (reduceMotion === true) return null

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#120D02]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: EASE }}
        >
          <motion.div
            className="flex flex-col items-center gap-5"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, ease: EASE }}
          >
            <span className="echo-cta grid size-14 place-items-center rounded-full font-display text-base font-black tracking-tight text-[#120D02]">
              RK
            </span>
            <span className="relative h-[3px] w-32 overflow-hidden rounded-full bg-[#F4F0D8]/15">
              <motion.span
                className="absolute inset-0 origin-left rounded-full bg-gradient-to-r from-[#A1996C] via-[#EDE951] to-[#FC7A16]"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.5, ease: EASE }}
              />
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
