import { Fragment } from 'react'
import { motion, useReducedMotion, type Variants } from 'framer-motion'
import { ArrowDown, Download } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './SocialIcons'
import { portfolio } from '../data/portfolio'
import { useTypewriter } from '../hooks/useTypewriter'
import { EASE } from '../lib/motion'
import { Container } from './Container'

const container: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.05,
    },
  },
}

const item: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: EASE },
  },
}

const heading: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: EASE,
      staggerChildren: 0.045,
      delayChildren: 0.12,
    },
  },
}

const word: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: EASE },
  },
}

const HEADLINE_WORDS = 'Building Digital Experiences That Make an'.split(' ')

export function Hero({ introDone = true }: { introDone?: boolean }) {
  const { person } = portfolio
  const reduceMotion = useReducedMotion()
  const show = !reduceMotion && introDone
  const entranceProps = reduceMotion
    ? { initial: false as const }
    : { initial: 'hidden' as const, animate: show ? ('show' as const) : ('hidden' as const) }

  const typedRole = useTypewriter(person.role, {
    enabled: show,
    startDelay: 140,
    speed: 55,
  })

  const gesture = reduceMotion
    ? {}
    : {
        whileHover: { y: -2, scale: 1.02 },
        whileTap: { scale: 0.97 },
        transition: { duration: 0.22, ease: EASE },
      }

  const iconGesture = reduceMotion
    ? {}
    : {
        whileHover: { y: -2, scale: 1.08 },
        whileTap: { scale: 0.94 },
        transition: { duration: 0.22, ease: EASE },
      }

  const profileInitial = { opacity: 0, scale: 0.9, y: 12 }
  const profileAnimate = show
    ? { opacity: 1, scale: 1, y: 0 }
    : profileInitial

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-cream pb-16 pt-28 sm:pt-32 lg:min-h-[100svh] lg:pb-20 lg:pt-36"
    >
      {/* Decorative blobs */}
      <div
        aria-hidden="true"
        data-parallax="24"
        className="hero-blob -right-32 top-10 size-[500px] bg-orange/20 lg:size-[600px]"
      />
      <div
        aria-hidden="true"
        data-parallax="-18"
        className="hero-blob -left-20 bottom-20 size-[350px] bg-beige/50"
      />

      {/* Floating decorative shapes */}
      <div
        aria-hidden="true"
        data-parallax="32"
        className="float-slow absolute right-[12%] top-[15%] hidden size-16 rounded-full border-2 border-orange/20 lg:block"
      />
      <div
        aria-hidden="true"
        data-parallax="-24"
        className="float-slower absolute left-[8%] top-[40%] hidden size-8 rounded-full bg-orange/15 lg:block"
      />
      <div
        aria-hidden="true"
        className="float-x absolute right-[25%] bottom-[20%] hidden size-5 rotate-45 border-2 border-beige lg:block"
      />
      <div
        aria-hidden="true"
        className="spin-slow absolute left-[15%] bottom-[25%] hidden size-12 rounded-lg border border-orange/10 lg:block"
      />

      <Container className="relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8">
          {/* Left content */}
          <motion.div variants={container} {...entranceProps}>
            {/* Badge */}
            <motion.div variants={item}>
              <span className="inline-flex items-center gap-2 rounded-full bg-orange/10 px-4 py-2 text-sm font-semibold text-orange">
                <span className="pulse-soft size-2 rounded-full bg-orange" />
                <span className="relative inline-block">
                  <span aria-hidden="true" className="invisible whitespace-pre">
                    {person.role}
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 whitespace-pre"
                  >
                    {typedRole}
                    {typedRole.length < person.role.length && (
                      <span className="type-caret ml-0.5 inline-block h-[1em] w-px translate-y-[0.1em] bg-orange" />
                    )}
                  </span>
                  <span className="sr-only">{person.role}</span>
                </span>
              </span>
            </motion.div>

            {/* Main heading */}
            <motion.h1
              id="hero-title"
              variants={heading}
              className="mt-8 font-serif text-[clamp(2.6rem,6.5vw,5rem)] font-bold leading-[1.05] tracking-tight text-charcoal"
            >
              {HEADLINE_WORDS.map((text, index) => (
                <Fragment key={`${text}-${index}`}>
                  <motion.span variants={word} className="inline-block">
                    {text}
                  </motion.span>
                  {index < HEADLINE_WORDS.length - 1 ? ' ' : null}
                </Fragment>
              ))}{' '}
              <motion.span variants={word} className="inline-block">
                <span className="relative inline-block text-orange">
                  Impact
                  <svg
                    aria-hidden="true"
                    className="absolute -bottom-2 left-0 w-full"
                    viewBox="0 0 200 12"
                    fill="none"
                  >
                    <path
                      d="M2 8c40-6 80-4 120-2s50 4 76-2"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      opacity="0.4"
                    />
                  </svg>
                </span>
              </motion.span>
              <motion.span variants={word} className="inline-block">
                .
              </motion.span>
            </motion.h1>

            {/* Intro text */}
            <motion.p
              variants={item}
              className="mt-7 max-w-xl text-pretty text-base leading-relaxed text-muted sm:text-lg"
            >
              Hi, I&apos;m{' '}
              <span className="font-semibold text-charcoal">Rohit Kumar</span>,
              a passionate Full Stack Developer who loves transforming ideas into
              modern, responsive and functional web applications.
            </motion.p>

            {/* CTA buttons */}
            <motion.div
              variants={item}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <motion.a
                href="#projects"
                {...gesture}
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-orange px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-orange/20 transition-all duration-300 hover:bg-charcoal hover:shadow-charcoal/20"
              >
                Explore My Work
                <ArrowDown
                  aria-hidden="true"
                  className="size-4 transition-transform duration-300 group-hover:translate-y-0.5"
                />
              </motion.a>
              <motion.a
                href={person.resumeUrl}
                download
                {...gesture}
                className="group inline-flex items-center justify-center gap-3 rounded-full border-2 border-charcoal/15 bg-white px-7 py-3.5 text-sm font-semibold text-charcoal transition-all duration-300 hover:border-orange hover:text-orange"
              >
                Download Resume
                <Download
                  aria-hidden="true"
                  className="size-4 transition-transform duration-300 group-hover:translate-y-0.5"
                />
              </motion.a>
            </motion.div>

            {/* Social + Availability */}
            <motion.div
              variants={item}
              className="mt-8 flex flex-wrap items-center gap-5"
            >
              <div className="flex items-center gap-3">
                <motion.a
                  href={person.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="GitHub profile"
                  {...iconGesture}
                  className="grid size-10 place-items-center rounded-full border border-beige bg-white text-charcoal/60 transition-all duration-300 hover:border-orange hover:text-orange hover:shadow-md"
                >
                  <GithubIcon aria-hidden="true" className="size-4" />
                </motion.a>
                <motion.a
                  href={person.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="LinkedIn profile"
                  {...iconGesture}
                  className="grid size-10 place-items-center rounded-full border border-beige bg-white text-charcoal/60 transition-all duration-300 hover:border-orange hover:text-orange hover:shadow-md"
                >
                  <LinkedinIcon aria-hidden="true" className="size-4" />
                </motion.a>
              </div>

              <span className="hidden h-5 w-px bg-beige sm:block" />

              <span className="flex items-center gap-2 text-sm font-medium text-muted">
                <span className="size-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]" />
                {person.status}
              </span>
            </motion.div>
          </motion.div>

          {/* Right side — Profile Visual */}
          <motion.div
            initial={reduceMotion ? false : profileInitial}
            animate={reduceMotion ? undefined : profileAnimate}
            transition={{ duration: 1, delay: show ? 0.25 : 0, ease: EASE }}
            className="relative flex items-center justify-center"
          >
            <div className="relative">
              {/* Decorative ring */}
              <div
                aria-hidden="true"
                className="spin-slow absolute -inset-6 rounded-full border border-dashed border-orange/20"
              />

              {/* Profile image container */}
              <div className="float-slow relative size-72 overflow-hidden rounded-full border-4 border-white shadow-2xl shadow-orange/10 sm:size-80 lg:size-96">
                <div className="profile-gradient h-full w-full flex items-center justify-center">
                  <span className="font-serif text-6xl font-bold text-white/80 sm:text-7xl lg:text-8xl">
                    RK
                  </span>
                </div>
              </div>

              {/* Floating badge - top right */}
              <div className="float-slow absolute -right-4 top-8 rounded-2xl border border-beige bg-white px-4 py-3 shadow-lg sm:top-12">
                <p className="text-xs font-semibold text-muted">Experience</p>
                <p className="mt-0.5 text-lg font-bold text-charcoal">Student</p>
              </div>

              {/* Floating badge - bottom left */}
              <div className="float-slower absolute -left-4 bottom-8 rounded-2xl border border-beige bg-white px-4 py-3 shadow-lg sm:bottom-12">
                <p className="text-xs font-semibold text-muted">Focus</p>
                <p className="mt-0.5 text-lg font-bold text-orange">MERN Stack</p>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>

      {/* Scroll indicator */}
      <div className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-muted lg:flex">
        <span className="text-xs font-medium tracking-widest uppercase">
          Scroll to explore
        </span>
        <motion.span
          animate={reduceMotion ? undefined : { y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="h-8 w-px bg-gradient-to-b from-transparent via-orange to-orange"
        />
      </div>
    </section>
  )
}
