import {
  ArrowUpRight,
  ExternalLink,
  GitBranch,
  MessageCircle,
  ReceiptText,
  Send,
  Zap,
  MapPin,
} from 'lucide-react'
import { motion, useReducedMotion, type Variants } from 'framer-motion'
import type { PointerEvent } from 'react'
import { portfolio } from '../data/portfolio'
import type { Project } from '../data/types'
import { EASE } from '../lib/motion'
import { Container } from './Container'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

const actionVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASE },
  },
}

function ChatPreview() {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-t-2xl bg-gradient-to-br from-orange/5 to-beige/30">
      <div className="absolute inset-0 flex items-center justify-center p-6">
        <div className="zoom-on-hover w-full max-w-[320px]">
          <div className="relative overflow-hidden rounded-2xl border border-beige bg-white shadow-xl">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-beige/60 px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="grid size-8 place-items-center rounded-xl bg-orange/10 text-orange">
                  <MessageCircle aria-hidden="true" className="size-4" />
                </span>
                <div>
                  <p className="text-xs font-bold text-charcoal">Buzz Chat</p>
                  <p className="text-[10px] text-muted">3 online</p>
                </div>
              </div>
              <span className="size-2 rounded-full bg-green-500" />
            </div>

            {/* Messages */}
            <div className="space-y-3 px-4 py-4">
              <div className="flex items-end gap-2">
                <span className="grid size-6 place-items-center rounded-full bg-beige text-[9px] font-bold text-muted">
                  A
                </span>
                <div className="rounded-2xl rounded-bl-sm bg-cream px-3 py-2 text-xs text-charcoal">
                  Hey, is this room open?
                </div>
              </div>
              <div className="flex justify-end">
                <div className="rounded-2xl rounded-br-sm bg-orange px-3 py-2 text-xs font-medium text-white">
                  Joined. Let&apos;s chat!
                </div>
              </div>
              <div className="flex items-end gap-2">
                <span className="grid size-6 place-items-center rounded-full bg-beige text-[9px] font-bold text-muted">
                  B
                </span>
                <div className="flex items-center gap-1 rounded-2xl rounded-bl-sm bg-cream px-3 py-2.5">
                  <span className="size-1 rounded-full bg-muted animate-pulse" />
                  <span className="size-1 rounded-full bg-muted animate-pulse" style={{ animationDelay: '0.2s' }} />
                  <span className="size-1 rounded-full bg-muted animate-pulse" style={{ animationDelay: '0.4s' }} />
                </div>
              </div>
            </div>

            {/* Input */}
            <div className="flex items-center gap-2 border-t border-beige/60 px-4 py-3">
              <div className="flex-1 rounded-full bg-cream px-3 py-2 text-[10px] text-muted">
                Type a message…
              </div>
              <span className="grid size-8 place-items-center rounded-full bg-orange text-white">
                <Send aria-hidden="true" className="size-3.5" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function BillingPreview() {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-t-2xl bg-gradient-to-br from-orange/5 to-beige/30">
      <div className="absolute inset-0 flex items-center justify-center p-6">
        <div className="zoom-on-hover w-full max-w-[320px]">
          <div className="relative overflow-hidden rounded-2xl border border-beige bg-white shadow-xl">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-beige/60 px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="grid size-8 place-items-center rounded-xl bg-orange text-white">
                  <Zap aria-hidden="true" className="size-4" />
                </span>
                <div>
                  <p className="text-xs font-bold text-charcoal">Smart Billing</p>
                  <p className="text-[10px] text-muted">Electricity System</p>
                </div>
              </div>
              <ReceiptText aria-hidden="true" className="size-4 text-muted" />
            </div>

            {/* Bill details */}
            <div className="space-y-3 px-4 py-4">
              {[
                ['Consumer ID', 'RJ-2024-0847'],
                ['Units Used', '245 kWh'],
                ['Amount Due', '₹1,470'],
                ['Due Date', '15 Dec 2024'],
              ].map(([label, value]) => (
                <div key={label} className="flex items-center justify-between text-xs">
                  <span className="text-muted">{label}</span>
                  <span className="font-semibold text-charcoal">{value}</span>
                </div>
              ))}
            </div>

            {/* Access info */}
            <div className="mx-4 mb-3 flex items-center gap-2 rounded-xl bg-cream px-3 py-2">
              <MapPin aria-hidden="true" className="size-3.5 text-orange" />
              <span className="text-[10px] font-medium text-muted">
                Rural-first access — pay online
              </span>
            </div>

            {/* Pay button */}
            <div className="px-4 pb-4">
              <button className="flex w-full items-center justify-center gap-2 rounded-full bg-orange px-4 py-2.5 text-xs font-semibold text-white">
                Pay Bill Now
                <ArrowUpRight aria-hidden="true" className="size-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const reduceMotion = useReducedMotion()

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (reduceMotion || event.pointerType !== 'mouse') return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5

    event.currentTarget.style.setProperty('--tilt-y', `${x * 6}deg`)
    event.currentTarget.style.setProperty('--tilt-x', `${-y * 6}deg`)
  }

  const resetTilt = (event: PointerEvent<HTMLElement>) => {
    if (reduceMotion) return
    event.currentTarget.style.setProperty('--tilt-x', '0deg')
    event.currentTarget.style.setProperty('--tilt-y', '0deg')
  }

  const actionGesture = reduceMotion
    ? {}
    : {
        whileHover: { y: -2, scale: 1.02 },
        whileTap: { scale: 0.97 },
        transition: { duration: 0.2, ease: EASE },
      }

  return (
    <article
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      className="tilt-card group overflow-hidden rounded-3xl border border-beige/60 bg-white shadow-sm"
    >
      {/* Preview */}
      <div className="relative aspect-[16/10] overflow-hidden">
        {project.illustration === 'chat' ? <ChatPreview /> : <BillingPreview />}
      </div>

      {/* Content */}
      <div className="p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-orange">
          Project {String(index + 1).padStart(2, '0')}
        </p>
        <h3 className="mt-2 text-2xl font-bold tracking-tight text-charcoal">
          {project.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
          {project.description}
        </p>

        {/* Tech stack */}
        <div className="mt-5 flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-full bg-cream px-3 py-1 text-xs font-medium text-charcoal"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Action buttons */}
        <motion.div variants={actionVariants} className="mt-6 flex flex-wrap gap-3">
          {project.liveUrl ? (
            <motion.a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer noopener"
              {...actionGesture}
              className="inline-flex items-center gap-2 rounded-full bg-orange px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-charcoal"
            >
              <ExternalLink aria-hidden="true" className="size-4" />
              Live Demo
            </motion.a>
          ) : (
            <span className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-beige bg-cream/50 px-5 py-2.5 text-sm font-medium text-muted">
              <ExternalLink aria-hidden="true" className="size-4" />
              Demo Coming Soon
            </span>
          )}

          {project.githubUrl ? (
            <motion.a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer noopener"
              {...actionGesture}
              className="inline-flex items-center gap-2 rounded-full border-2 border-charcoal/15 px-5 py-2.5 text-sm font-semibold text-charcoal transition-all duration-300 hover:border-orange hover:text-orange"
            >
              <GitBranch aria-hidden="true" className="size-4" />
              GitHub
            </motion.a>
          ) : (
            <span className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-beige bg-cream/50 px-5 py-2.5 text-sm font-medium text-muted">
              <GitBranch aria-hidden="true" className="size-4" />
              Repo Coming Soon
            </span>
          )}
        </motion.div>
      </div>
    </article>
  )
}

export function Projects() {
  const { projects } = portfolio

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="relative bg-white py-24 sm:py-32"
    >
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Featured Projects"
            title={
              <>
                Things I&apos;ve{' '}
                <span className="text-orange">Built</span>
              </>
            }
            description="Academic projects where I practised taking an idea from a concept to a working web experience."
            titleId="projects-title"
            center
          />
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {projects.map((project, index) => (
            <Reveal
              key={project.id}
              delay={index * 0.1}
              direction="scale"
              scale={0.97}
            >
              <ProjectCard project={project} index={index} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
