import { useReducedMotion } from 'framer-motion'
import { useEffect } from 'react'
import { gsap } from '../lib/gsap'

/**
 * Scroll-linked details that are purely transform-based, so they never
 * trigger layout shifts. Skipped entirely for reduced-motion users.
 */
export function useScrollEnhancements() {
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (reduceMotion) return undefined

    const context = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-scroll-line]').forEach((line) => {
        gsap.fromTo(
          line,
          { scaleY: 0 },
          {
            scaleY: 1,
            duration: 0.9,
            ease: 'power2.out',
            transformOrigin: 'top center',
            scrollTrigger: {
              trigger: line.parentElement ?? line,
              start: 'top 85%',
              once: true,
            },
          },
        )
      })

      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((element) => {
        const distance = Number(element.dataset.parallax) || 30

        gsap.to(element, {
          y: distance,
          ease: 'none',
          scrollTrigger: {
            trigger: element.closest('section') ?? element,
            start: 'top top',
            end: 'bottom top',
            scrub: 1,
          },
        })
      })
    })

    return () => context.revert()
  }, [reduceMotion])
}
