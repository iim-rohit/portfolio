import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, Download } from 'lucide-react'
import { portfolio } from '../data/portfolio'
import { useTypewriter } from '../hooks/useTypewriter'
import { EASE } from '../lib/motion'
import { ContactButton } from './ContactButton'
import { Container } from './Container'
import { FadeIn } from './FadeIn'
import { Magnet } from './Magnet'
import { GithubIcon, LinkedinIcon } from './SocialIcons'

export function Hero({ introDone = true }: { introDone?: boolean }) {
  const { person } = portfolio
  const reduceMotion = useReducedMotion()
  const show = !reduceMotion && introDone

  const typedRole = useTypewriter(person.role, {
    enabled: show,
    startDelay: 120,
    speed: 55,
  })

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#120D02] pt-24 pb-12 sm:pt-28 sm:pb-16"
    >
      {/* Ambient cinematic gold & bronze lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[42%] -z-10 h-[440px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(237,233,81,0.16)_0%,rgba(252,122,22,0.08)_40%,transparent_72%)] blur-3xl sm:h-[580px] sm:w-[760px]"
      />
      <div
        aria-hidden="true"
        className="studio-grid pointer-events-none absolute inset-0 -z-10"
      />

      <Container className="relative z-10 flex flex-1 flex-col justify-between gap-8">
        {/* Top Role & Status Pill */}
        <FadeIn delay={0.05} y={18} className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <span className="inline-flex items-center gap-2.5 rounded-full border border-[#F4F0D8]/20 bg-[#1A1405]/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#FAF6A5] backdrop-blur-sm">
            <span className="pulse-soft size-2 rounded-full bg-[#EDE951]" />
            <span className="relative inline-block">
              <span aria-hidden="true" className="invisible whitespace-pre">
                {person.role}
              </span>
              <span aria-hidden="true" className="absolute inset-0 whitespace-pre">
                {reduceMotion ? person.role : typedRole}
              </span>
              <span className="sr-only">{person.role}</span>
            </span>
          </span>

          <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-[#BDB698]">
            <span className="size-1.5 rounded-full bg-[#EDE951]" />
            {person.status}
          </span>
        </FadeIn>

        {/* Centerpiece: Oversized Echo-style Gradient Name + Floating 3D Workstation */}
        <div className="relative flex flex-col items-center justify-center py-2 sm:py-4">
          <motion.h1
            id="hero-title"
            initial={reduceMotion ? false : { opacity: 0, y: 36 }}
            animate={
              reduceMotion
                ? undefined
                : show
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 36 }
            }
            transition={{ duration: 0.85, ease: EASE }}
            className="echo-heading w-full select-none text-center font-display font-black uppercase leading-[0.9] tracking-[-0.04em]"
            style={{ fontSize: 'clamp(3.1rem, 11.8vw, 11.5rem)' }}
          >
            {person.name}
          </motion.h1>

          {/* Centered Floating Magnetic 3D Developer Workstation */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.9, y: 24 }}
            animate={
              reduceMotion
                ? undefined
                : show
                  ? { opacity: 1, scale: 1, y: 0 }
                  : { opacity: 0, scale: 0.9, y: 24 }
            }
            transition={{ duration: 0.95, delay: 0.18, ease: EASE }}
            className="relative -mt-4 w-[270px] sm:-mt-8 sm:w-[360px] md:-mt-12 md:w-[440px] lg:-mt-16 lg:w-[500px]"
          >
            <Magnet padding={180} strength={5}>
              <div className="float-slow relative">
                <img
                  src="/assets/3d/hero-workstation.jpg"
                  alt="3D floating futuristic developer workstation displaying code"
                  className="studio-render h-auto w-full select-none object-contain"
                  style={{
                    maskImage:
                      'radial-gradient(circle at center, #000 56%, transparent 94%)',
                    WebkitMaskImage:
                      'radial-gradient(circle at center, #000 56%, transparent 94%)',
                  }}
                  draggable={false}
                />
              </div>
            </Magnet>
          </motion.div>

          {/* Existing Hero Heading */}
          <FadeIn delay={0.25} y={20} className="-mt-2 max-w-3xl text-center sm:-mt-4">
            <p
              className="font-display font-bold tracking-tight text-[#F4F0D8]"
              style={{ fontSize: 'clamp(1.25rem, 2.6vw, 2.2rem)' }}
            >
              {person.heroHeading}
            </p>
          </FadeIn>
        </div>

        {/* Bottom Editorial Bar: Intro + Resume + Socials + Gold Pill CTA */}
        <div className="grid items-end gap-8 border-t border-[#F4F0D8]/12 pt-7 lg:grid-cols-[1.2fr_auto]">
          <FadeIn delay={0.3} y={20} className="space-y-5">
            <p className="max-w-xl text-pretty text-sm leading-relaxed text-[#BDB698] sm:text-base">
              {person.heroIntro}
            </p>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full border border-[#F4F0D8]/25 bg-[#1A1405] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F4F0D8] transition-all duration-200 hover:border-[#FAF6A5]/60 hover:text-[#FAF6A5]"
              >
                Explore My Work
                <ArrowDown
                  aria-hidden="true"
                  className="size-3.5 transition-transform duration-200 group-hover:translate-y-0.5"
                />
              </a>

              <a
                href={person.resumeUrl}
                download
                className="group inline-flex items-center gap-2 rounded-full border border-[#F4F0D8]/20 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#BDB698] transition-all duration-200 hover:border-[#FAF6A5]/50 hover:text-[#F4F0D8]"
              >
                <Download
                  aria-hidden="true"
                  className="size-3.5 transition-transform duration-200 group-hover:translate-y-0.5"
                />
                Download Resume
              </a>

              <div className="flex items-center gap-2.5 pl-1">
                <a
                  href={person.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="GitHub profile"
                  className="grid size-10 place-items-center rounded-full border border-[#F4F0D8]/20 bg-[#1A1405] text-[#F4F0D8]/80 transition-all duration-200 hover:border-[#FAF6A5]/60 hover:text-[#FAF6A5]"
                >
                  <GithubIcon aria-hidden="true" className="size-4" />
                </a>
                <a
                  href={person.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="LinkedIn profile"
                  className="grid size-10 place-items-center rounded-full border border-[#F4F0D8]/20 bg-[#1A1405] text-[#F4F0D8]/80 transition-all duration-200 hover:border-[#FAF6A5]/60 hover:text-[#FAF6A5]"
                >
                  <LinkedinIcon aria-hidden="true" className="size-4" />
                </a>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.4} y={20} className="flex items-center justify-start lg:justify-end">
            <ContactButton href="#contact" label="Contact Me" />
          </FadeIn>
        </div>
      </Container>
    </section>
  )
}
