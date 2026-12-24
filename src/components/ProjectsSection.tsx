import { useRef } from 'react'
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { Mail, MapPin, Phone, Download } from 'lucide-react'
import { portfolio } from '../data/portfolio'
import type { Project } from '../data/types'
import { FadeIn } from './FadeIn'
import { LiveProjectButton } from './LiveProjectButton'

const PROJECT_VISUALS: Record<
  Project['illustration'],
  { col1Image1: string; col1Image2: string; col2Image: string }
> = {
  chat: {
    col1Image1:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png&w=1280&q=85',
    col1Image2:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png&w=1280&q=85',
    col2Image:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327.png&w=1280&q=85',
  },
  billing: {
    col1Image1:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f.png&w=1280&q=85',
    col1Image2:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png&w=1280&q=85',
    col2Image:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea.png&w=1280&q=85',
  },
}

interface ProjectCardProps {
  project: Project
  index: number
  totalCards: number
  progress: MotionValue<number>
}

function ProjectCard({ project, index, totalCards, progress }: ProjectCardProps) {
  const targetScale = 1 - (totalCards - 1 - index) * 0.03
  const range: [number, number] = [index * (1 / totalCards), 1]
  const scale = useTransform(progress, range, [1, targetScale])
  const visuals = PROJECT_VISUALS[project.illustration]
  const numberLabel = String(index + 1).padStart(2, '0')

  return (
    <div className="h-[85vh] flex items-start justify-center sticky top-24 md:top-32">
      <motion.article
        style={{
          scale,
          top: `${index * 28}px`,
        }}
        className="relative w-full max-w-6xl origin-top rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:p-6 md:p-8"
      >
        {/* Top Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4 sm:mb-6">
          <div className="flex items-center gap-4 sm:gap-8">
            <span
              className="font-black text-[#D7E2EA] leading-none tabular-nums"
              style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
            >
              {numberLabel}
            </span>

            <div className="flex flex-col">
              <span className="text-[#D7E2EA]/60 uppercase tracking-widest text-xs sm:text-sm font-light">
                {project.techStack.join(' · ')}
              </span>
              <h3
                className="text-[#D7E2EA] font-medium uppercase leading-tight"
                style={{ fontSize: 'clamp(1.1rem, 2.5vw, 2.25rem)' }}
              >
                {project.title}
              </h3>
              <p className="text-[#D7E2EA]/70 font-light text-xs sm:text-sm max-w-xl mt-1 leading-relaxed">
                {project.description}
              </p>
            </div>
          </div>

          <LiveProjectButton
            href={project.liveUrl ?? '#projects'}
            target={project.liveUrl ? '_blank' : undefined}
            rel={project.liveUrl ? 'noreferrer noopener' : undefined}
            label={project.liveUrl ? 'Live Project' : 'Demo Coming Soon'}
            aria-label={`${project.title} project link`}
          />
        </div>

        {/* Bottom Row: 40% Left (2 stacked) / 60% Right (1 tall) */}
        <div className="grid grid-cols-1 md:grid-cols-10 gap-3 sm:gap-4">
          <div className="md:col-span-4 flex flex-col gap-3 sm:gap-4">
            <img
              src={visuals.col1Image1}
              alt={`${project.title} visual 1`}
              loading="lazy"
              className="w-full rounded-[40px] sm:rounded-[50px] md:rounded-[60px] object-cover bg-[#161616]"
              style={{ height: 'clamp(130px, 16vw, 230px)' }}
            />
            <img
              src={visuals.col1Image2}
              alt={`${project.title} visual 2`}
              loading="lazy"
              className="w-full rounded-[40px] sm:rounded-[50px] md:rounded-[60px] object-cover bg-[#161616]"
              style={{ height: 'clamp(160px, 22vw, 340px)' }}
            />
          </div>

          <div className="md:col-span-6">
            <img
              src={visuals.col2Image}
              alt={`${project.title} featured visual`}
              loading="lazy"
              className="w-full h-full min-h-[240px] rounded-[40px] sm:rounded-[50px] md:rounded-[60px] object-cover bg-[#161616]"
            />
          </div>
        </div>
      </motion.article>
    </div>
  )
}

export function ProjectsSection() {
  const { projects, person } = portfolio
  const containerRef = useRef<HTMLDivElement | null>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  return (
    <section
      id="projects"
      className="relative bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 z-10 px-5 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-16 sm:pb-24"
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="hero-heading font-black uppercase text-center leading-none tracking-tight mb-16 sm:mb-20 md:mb-28"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Project
        </h2>
      </FadeIn>

      <div ref={containerRef} className="relative">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
            totalCards={projects.length}
            progress={scrollYProgress}
          />
        ))}
      </div>

      {/* Direct Contact Footer Bar */}
      <footer
        id="contact"
        className="max-w-6xl mx-auto mt-20 pt-10 border-t border-[#D7E2EA]/15 flex flex-wrap items-center justify-between gap-6 text-sm text-[#D7E2EA]/80"
      >
        <div className="flex flex-col gap-1">
          <span className="text-lg font-bold uppercase tracking-wider text-[#D7E2EA]">
            {person.name}
          </span>
          <span className="font-light text-[#D7E2EA]/60">
            {person.role} · {person.location}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <a
            href={`mailto:${person.email}`}
            className="inline-flex items-center gap-2 hover:text-white transition-colors"
          >
            <Mail className="w-4 h-4" />
            {person.email}
          </a>
          <a
            href={`tel:${person.phoneHref}`}
            className="inline-flex items-center gap-2 hover:text-white transition-colors"
          >
            <Phone className="w-4 h-4" />
            {person.phone}
          </a>
          <span className="inline-flex items-center gap-2 text-[#D7E2EA]/60">
            <MapPin className="w-4 h-4" />
            {person.location}
          </span>
          <a
            href={person.resumeUrl}
            download
            className="inline-flex items-center gap-2 rounded-full border border-[#D7E2EA]/30 px-4 py-1.5 text-xs uppercase tracking-widest hover:bg-[#D7E2EA]/10 transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            Resume
          </a>
        </div>
      </footer>
    </section>
  )
}
