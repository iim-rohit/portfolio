import { motion, useReducedMotion } from 'framer-motion'
import { portfolio } from '../data/portfolio'
import { EASE } from '../lib/motion'
import { Container } from './Container'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

const INFO = [
  { label: 'Name', value: 'Rohit Kumar' },
  { label: 'Education', value: 'B.Tech in IT' },
  { label: 'Location', value: 'Patna, Bihar' },
  { label: 'Focus', value: 'Full Stack Dev' },
]

export function About() {
  const { person } = portfolio
  const reduceMotion = useReducedMotion()

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative bg-white py-24 sm:py-32"
    >
      {/* Decorative top wave */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 -top-px h-20 bg-gradient-to-b from-cream to-transparent"
      />

      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {/* Left — Image */}
          <Reveal direction="left">
            <div className="relative mx-auto max-w-md lg:mx-0">
              {/* Decorative frame */}
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-3xl border-2 border-dashed border-beige/60"
              />
              <div className="relative overflow-hidden rounded-3xl bg-beige shadow-xl">
                <div className="profile-gradient aspect-[4/5] flex items-center justify-center">
                  <div className="text-center">
                    <span className="font-serif text-7xl font-bold text-white/70 sm:text-8xl">
                      RK
                    </span>
                    <p className="mt-2 text-sm font-medium text-white/60">
                      Rohit Kumar
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating accent */}
              <div
                aria-hidden="true"
                className="float-slow absolute -right-6 -top-6 size-14 rounded-full bg-orange/20"
              />
              <div
                aria-hidden="true"
                className="float-slower absolute -bottom-4 -left-4 size-10 rounded-full bg-beige"
              />
            </div>
          </Reveal>

          {/* Right — Content */}
          <Reveal delay={0.1} direction="right">
            <SectionHeading
              eyebrow="About Me"
              title={person.aboutHeading}
              titleId="about-title"
            />

            <p className="mt-7 text-pretty text-base leading-[1.8] text-muted sm:text-lg">
              {person.aboutDescription}
            </p>

            {/* Info cards */}
            <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4">
              {INFO.map((info, index) => (
                <motion.div
                  key={info.label}
                  initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                  whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{
                    duration: 0.5,
                    delay: 0.16 + index * 0.07,
                    ease: EASE,
                  }}
                  whileHover={
                    reduceMotion
                      ? undefined
                      : { y: -3, transition: { duration: 0.2, ease: EASE } }
                  }
                  className="rounded-2xl border border-beige/60 bg-cream/50 px-4 py-3 transition-all duration-300 hover:border-orange/30 hover:shadow-sm"
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-orange">
                    {info.label}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-charcoal">
                    {info.value}
                  </p>
                </motion.div>
              ))}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
