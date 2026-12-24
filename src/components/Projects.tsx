import { useRef } from 'react'
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion'
import {
  ArrowUpRight,
  ExternalLink,
  GitBranch,
  Lock,
  MapPin,
  MessageCircle,
  ReceiptText,
  Send,
  Users,
  Zap,
} from 'lucide-react'
import { portfolio } from '../data/portfolio'
import type { Project } from '../data/types'
import { Container } from './Container'
import { FadeIn } from './FadeIn'

function ChatSidePanels() {
  return (
    <>
      {/* Left Panel 1: Active Rooms */}
      <div className="flex flex-1 flex-col justify-between rounded-[24px] border border-[#F4F0D8]/14 bg-gradient-to-br from-[#211906] to-[#120D02] p-5 sm:rounded-[30px] sm:p-6">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A1996C]">
            <Users aria-hidden="true" className="size-3.5 text-[#FAF6A5]" />
            Chat Rooms
          </span>
          <span className="flex items-center gap-1.5 text-[11px] font-medium text-[#EDE951]">
            <span className="size-1.5 rounded-full bg-[#EDE951] pulse-soft" />
            Live
          </span>
        </div>

        <div className="mt-4 space-y-2.5">
          {[
            { room: '# general-dev', active: '12 online' },
            { room: '# react-help', active: '5 online' },
            { room: '# project-room', active: '3 online' },
          ].map((item, idx) => (
            <div
              key={item.room}
              className={`flex items-center justify-between rounded-xl border px-3.5 py-2 text-xs ${
                idx === 0
                  ? 'border-[#FAF6A5]/35 bg-[#FAF6A5]/10 text-[#FAF6A5]'
                  : 'border-[#F4F0D8]/10 bg-[#120D02]/70 text-[#BDB698]'
              }`}
            >
              <span className="font-mono font-medium">{item.room}</span>
              <span className="text-[10px] opacity-80">{item.active}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Left Panel 2: Auth & History */}
      <div className="flex flex-1 flex-col justify-between rounded-[24px] border border-[#F4F0D8]/14 bg-gradient-to-br from-[#1C1505] to-[#120D02] p-5 sm:rounded-[30px] sm:p-6">
        <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A1996C]">
          <Lock aria-hidden="true" className="size-3.5 text-[#FAF6A5]" />
          Auth &amp; Message History
        </div>
        <div className="mt-4 space-y-2.5">
          <div className="rounded-xl border border-[#F4F0D8]/10 bg-[#120D02]/80 px-3.5 py-2.5">
            <p className="text-[10px] uppercase tracking-[0.18em] text-[#A1996C]">
              Session Status
            </p>
            <p className="mt-1 font-display text-sm font-bold text-[#F4F0D8]">
              Authenticated Room Access
            </p>
          </div>
          <div className="flex items-center justify-between rounded-xl border border-[#F4F0D8]/10 bg-[#120D02]/80 px-3.5 py-2.5 text-xs text-[#BDB698]">
            <span>Persistent History</span>
            <span className="font-mono text-[#FAF6A5]">Synced</span>
          </div>
        </div>
      </div>
    </>
  )
}

function ChatFeaturedPreview() {
  return (
    <div className="flex h-full min-h-[280px] w-full items-center justify-center rounded-[24px] border border-[#F4F0D8]/16 bg-[radial-gradient(circle_at_top_right,rgba(237,233,81,0.12),transparent_55%),linear-gradient(155deg,#211806_0%,#120D02_100%)] p-5 sm:rounded-[32px] sm:p-8">
      <div className="w-full max-w-[380px] overflow-hidden rounded-3xl border border-[#F4F0D8]/18 bg-[#120D02]/95 shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#F4F0D8]/12 px-5 py-4">
          <div className="flex items-center gap-3">
            <span className="echo-cta grid size-9 place-items-center rounded-xl text-[#120D02]">
              <MessageCircle aria-hidden="true" className="size-4" />
            </span>
            <div>
              <p className="font-display text-sm font-bold text-[#F4F0D8]">
                Buzz Chat
              </p>
              <p className="text-[11px] text-[#A1996C]">3 online</p>
            </div>
          </div>
          <span className="size-2.5 rounded-full bg-[#EDE951] pulse-soft" />
        </div>

        {/* Messages */}
        <div className="space-y-3.5 px-5 py-5">
          <div className="flex items-end gap-2.5">
            <span className="grid size-7 shrink-0 place-items-center rounded-full border border-[#FAF6A5]/30 bg-[#1F1806] text-[10px] font-bold text-[#FAF6A5]">
              A
            </span>
            <div className="rounded-2xl rounded-bl-sm border border-[#F4F0D8]/12 bg-[#1B1405] px-3.5 py-2.5 text-xs text-[#F4F0D8]">
              Hey, is this room open?
            </div>
          </div>
          <div className="flex justify-end">
            <div className="echo-cta rounded-2xl rounded-br-sm px-3.5 py-2.5 text-xs font-bold text-[#120D02]">
              Joined. Let&apos;s chat!
            </div>
          </div>
          <div className="flex items-end gap-2.5">
            <span className="grid size-7 shrink-0 place-items-center rounded-full border border-[#FAF6A5]/30 bg-[#1F1806] text-[10px] font-bold text-[#FAF6A5]">
              B
            </span>
            <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-[#F4F0D8]/12 bg-[#1B1405] px-4 py-3">
              <span className="size-1.5 rounded-full bg-[#FAF6A5]/70 animate-pulse" />
              <span
                className="size-1.5 rounded-full bg-[#FAF6A5]/70 animate-pulse"
                style={{ animationDelay: '0.2s' }}
              />
              <span
                className="size-1.5 rounded-full bg-[#FAF6A5]/70 animate-pulse"
                style={{ animationDelay: '0.4s' }}
              />
            </div>
          </div>
        </div>

        {/* Input */}
        <div className="flex items-center gap-2.5 border-t border-[#F4F0D8]/12 px-4 py-3.5">
          <div className="flex-1 rounded-full border border-[#F4F0D8]/14 bg-[#1A1405] px-4 py-2 text-xs text-[#BDB698]">
            Type a message…
          </div>
          <span className="echo-cta grid size-9 place-items-center rounded-full text-[#120D02]">
            <Send aria-hidden="true" className="size-3.5" />
          </span>
        </div>
      </div>
    </div>
  )
}

function BillingSidePanels() {
  return (
    <>
      {/* Left Panel 1: Usage Analytics */}
      <div className="flex flex-1 flex-col justify-between rounded-[24px] border border-[#F4F0D8]/14 bg-gradient-to-br from-[#211906] to-[#120D02] p-5 sm:rounded-[30px] sm:p-6">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A1996C]">
            <Zap aria-hidden="true" className="size-3.5 text-[#FAF6A5]" />
            Usage Analytics
          </span>
          <span className="font-mono text-xs font-semibold text-[#FAF6A5]">
            245 kWh
          </span>
        </div>

        <div className="mt-5 flex h-24 items-end gap-2">
          {[42, 60, 52, 74, 68, 86].map((height, idx) => (
            <div key={idx} className="flex flex-1 flex-col items-center gap-1.5">
              <div
                className="w-full rounded-t-lg bg-gradient-to-t from-[#3A3204] via-[#C9B800] to-[#FAF6A5]"
                style={{ height: `${height}%` }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Left Panel 2: Rural-First Access */}
      <div className="flex flex-1 flex-col justify-between rounded-[24px] border border-[#F4F0D8]/14 bg-gradient-to-br from-[#1C1505] to-[#120D02] p-5 sm:rounded-[30px] sm:p-6">
        <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A1996C]">
          <MapPin aria-hidden="true" className="size-3.5 text-[#FAF6A5]" />
          Rural Accessibility
        </div>

        <div className="mt-4 space-y-2.5">
          <div className="rounded-xl border border-[#FAF6A5]/25 bg-[#FAF6A5]/8 px-3.5 py-2.5">
            <p className="text-[10px] uppercase tracking-[0.18em] text-[#A1996C]">
              Design Priority
            </p>
            <p className="mt-1 font-display text-sm font-bold text-[#F4F0D8]">
              Simple Online Bill Tracking
            </p>
          </div>
          <div className="flex items-center justify-between rounded-xl border border-[#F4F0D8]/10 bg-[#120D02]/80 px-3.5 py-2.5 text-xs text-[#BDB698]">
            <span>Payment Tracking</span>
            <span className="font-mono text-[#EDE951]">Instant</span>
          </div>
        </div>
      </div>
    </>
  )
}

function BillingFeaturedPreview() {
  return (
    <div className="flex h-full min-h-[280px] w-full items-center justify-center rounded-[24px] border border-[#F4F0D8]/16 bg-[radial-gradient(circle_at_top_right,rgba(252,122,22,0.12),transparent_55%),linear-gradient(155deg,#211806_0%,#120D02_100%)] p-5 sm:rounded-[32px] sm:p-8">
      <div className="w-full max-w-[380px] overflow-hidden rounded-3xl border border-[#F4F0D8]/18 bg-[#120D02]/95 shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#F4F0D8]/12 px-5 py-4">
          <div className="flex items-center gap-3">
            <span className="echo-cta grid size-9 place-items-center rounded-xl text-[#120D02]">
              <Zap aria-hidden="true" className="size-4" />
            </span>
            <div>
              <p className="font-display text-sm font-bold text-[#F4F0D8]">
                Smart Billing
              </p>
              <p className="text-[11px] text-[#A1996C]">Electricity System</p>
            </div>
          </div>
          <ReceiptText aria-hidden="true" className="size-4 text-[#A1996C]" />
        </div>

        {/* Bill details */}
        <div className="space-y-3 px-5 py-5">
          {[
            ['Consumer ID', 'RJ-2024-0847'],
            ['Units Used', '245 kWh'],
            ['Amount Due', '₹1,470'],
            ['Due Date', '15 Dec 2024'],
          ].map(([label, value]) => (
            <div
              key={label}
              className="flex items-center justify-between border-b border-[#F4F0D8]/8 pb-2.5 text-xs last:border-b-0 last:pb-0"
            >
              <span className="text-[#BDB698]">{label}</span>
              <span className="font-mono font-semibold text-[#F4F0D8]">
                {value}
              </span>
            </div>
          ))}
        </div>

        {/* Access info */}
        <div className="mx-5 mb-4 flex items-center gap-2 rounded-xl border border-[#FAF6A5]/25 bg-[#FAF6A5]/8 px-3.5 py-2.5">
          <MapPin aria-hidden="true" className="size-3.5 text-[#FAF6A5]" />
          <span className="text-[11px] font-medium text-[#FAF6A5]">
            Rural-first access — pay online
          </span>
        </div>

        {/* Pay button preview */}
        <div className="px-5 pb-5">
          <div className="echo-cta flex w-full items-center justify-center gap-2 rounded-full px-4 py-2.5 font-display text-xs font-bold uppercase tracking-[0.14em] text-[#120D02]">
            Pay Bill Now
            <ArrowUpRight aria-hidden="true" className="size-3.5" />
          </div>
        </div>
      </div>
    </div>
  )
}

interface StickyProjectCardProps {
  project: Project
  index: number
  totalCards: number
  progress: MotionValue<number>
}

function StickyProjectCard({
  project,
  index,
  totalCards,
  progress,
}: StickyProjectCardProps) {
  const reduceMotion = useReducedMotion()
  const targetScale = 1 - (totalCards - 1 - index) * 0.04
  const range: [number, number] = [index * (1 / totalCards), 1]
  const scale = useTransform(progress, range, [1, targetScale])
  const numberLabel = String(index + 1).padStart(2, '0')

  return (
    <div className="lg:sticky lg:top-24 xl:top-28 mb-10 last:mb-0 lg:mb-16">
      <motion.article
        style={
          reduceMotion
            ? undefined
            : {
                scale,
                top: `${index * 20}px`,
              }
        }
        className="relative w-full origin-top overflow-hidden rounded-[32px] border border-[#F4F0D8]/25 bg-gradient-to-b from-[#1C1505] to-[#120D02] p-5 shadow-[0_32px_90px_rgba(0,0,0,0.75)] sm:rounded-[42px] sm:p-7 md:rounded-[52px] md:p-9"
      >
        {/* Top Information Row */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#F4F0D8]/12 pb-6 lg:flex-row lg:items-center">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-7">
            <span
              className="echo-heading shrink-0 font-display font-black leading-[0.85] tabular-nums"
              style={{ fontSize: 'clamp(3rem, 7vw, 6.25rem)' }}
            >
              {numberLabel}
            </span>

            <div className="min-w-0">
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[#FAF6A5]/30 bg-[#FAF6A5]/8 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FAF6A5]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <h3
                className="mt-3 font-display font-extrabold uppercase leading-tight tracking-tight text-[#F4F0D8]"
                style={{ fontSize: 'clamp(1.35rem, 2.6vw, 2.35rem)' }}
              >
                {project.title}
              </h3>

              <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#BDB698] sm:text-base">
                {project.description}
              </p>
            </div>
          </div>

          {/* Action Buttons — strictly preserving original URLs */}
          <div className="flex shrink-0 flex-wrap items-center gap-3">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="echo-cta inline-flex items-center gap-2 rounded-full px-6 py-3 font-display text-xs font-bold uppercase tracking-[0.14em] transition-transform duration-200 hover:scale-[1.03] active:scale-[0.97]"
              >
                <ExternalLink aria-hidden="true" className="size-4" />
                Live Demo
              </a>
            ) : (
              <span className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-[#F4F0D8]/20 bg-[#120D02]/80 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#BDB698]">
                <ExternalLink aria-hidden="true" className="size-3.5" />
                Demo Coming Soon
              </span>
            )}

            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 rounded-full border border-[#F4F0D8]/30 bg-[#1A1405] px-5 py-2.5 font-display text-xs font-bold uppercase tracking-[0.14em] text-[#F4F0D8] transition-colors duration-200 hover:border-[#FAF6A5] hover:text-[#FAF6A5]"
              >
                <GitBranch aria-hidden="true" className="size-4" />
                GitHub
              </a>
            ) : (
              <span className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-[#F4F0D8]/16 bg-[#120D02]/70 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#BDB698]/80">
                <GitBranch aria-hidden="true" className="size-3.5" />
                Repo Coming Soon
              </span>
            )}
          </div>
        </div>

        {/* Bottom 40 / 60 Visual Columns */}
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-10 sm:gap-5">
          <div className="flex flex-col gap-4 md:col-span-4 sm:gap-5">
            {project.illustration === 'chat' ? (
              <ChatSidePanels />
            ) : (
              <BillingSidePanels />
            )}
          </div>

          <div className="md:col-span-6">
            {project.illustration === 'chat' ? (
              <ChatFeaturedPreview />
            ) : (
              <BillingFeaturedPreview />
            )}
          </div>
        </div>
      </motion.article>
    </div>
  )
}

export function Projects() {
  const { projects } = portfolio
  const stackRef = useRef<HTMLDivElement | null>(null)
  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ['start start', 'end end'],
  })

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="relative border-t border-[#F4F0D8]/10 bg-[#120D02] py-24 sm:py-32"
    >
      <Container>
        <FadeIn className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-[#A1996C]">
            Featured Projects
          </p>
          <h2
            id="projects-title"
            className="echo-heading font-display font-black uppercase leading-[0.95] tracking-[-0.03em]"
            style={{ fontSize: 'clamp(2.6rem, 9vw, 7.25rem)' }}
          >
            Things I&apos;ve Built
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-[#BDB698] sm:text-base">
            Academic projects where I practised taking an idea from a concept to
            a working web experience.
          </p>
        </FadeIn>

        <div ref={stackRef} className="relative mt-16 sm:mt-20">
          {projects.map((project, index) => (
            <StickyProjectCard
              key={project.id}
              project={project}
              index={index}
              totalCards={projects.length}
              progress={scrollYProgress}
            />
          ))}
        </div>
      </Container>
    </section>
  )
}
