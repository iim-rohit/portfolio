import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { portfolio } from '../data/portfolio'
import type { Skill } from '../data/types'
import { Icon } from './Icon'

// Row 1: Existing frontend and backend technologies
const ROW_1_SKILLS: Skill[] = [
  ...portfolio.skills.Frontend,
  ...portfolio.skills.Learning.filter(
    (s) => s.name === 'Node.js' || s.name === 'Express.js',
  ),
]

// Row 2: Existing programming languages, databases, and development tools
const ROW_2_SKILLS: Skill[] = [
  ...portfolio.skills.Programming,
  ...portfolio.skills.Learning.filter((s) => s.name === 'MongoDB'),
  ...portfolio.skills.Tools,
]

function TechTile({ skill }: { skill: Skill }) {
  return (
    <div className="group flex h-[112px] w-[220px] shrink-0 items-center gap-4 rounded-[26px] border border-[#F4F0D8]/16 bg-gradient-to-br from-[#1E1706] to-[#140F03] px-5 shadow-[0_14px_34px_rgba(0,0,0,0.45)] transition-colors duration-300 hover:border-[#FAF6A5]/45 sm:h-[128px] sm:w-[260px] sm:rounded-[30px] sm:px-6">
      <div className="grid size-13 shrink-0 place-items-center rounded-2xl border border-[#F4F0D8]/15 bg-[#120D02] text-[#FAF6A5] shadow-[inset_0_1px_0_rgba(250,246,165,0.2)] transition-transform duration-300 group-hover:scale-105 group-hover:rotate-6 sm:size-15">
        <Icon name={skill.icon} className="size-6 sm:size-7" strokeWidth={1.6} />
      </div>
      <div className="min-w-0">
        <p className="truncate font-display text-base font-bold tracking-tight text-[#F4F0D8] sm:text-lg">
          {skill.name}
        </p>
        <p className="mt-0.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#A1996C]">
          {skill.category}
        </p>
      </div>
    </div>
  )
}

export function TechMarquee() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const row1Shift = useTransform(scrollYProgress, [0, 1], [-80, 80])
  const row2Shift = useTransform(scrollYProgress, [0, 1], [80, -80])

  const row1Loop = [...ROW_1_SKILLS, ...ROW_1_SKILLS, ...ROW_1_SKILLS, ...ROW_1_SKILLS]
  const row2Loop = [...ROW_2_SKILLS, ...ROW_2_SKILLS, ...ROW_2_SKILLS, ...ROW_2_SKILLS]

  return (
    <section
      ref={sectionRef}
      aria-label="Technologies showcase marquee"
      className="marquee-pause relative overflow-hidden border-y border-[#F4F0D8]/10 bg-[#120D02] py-14 sm:py-20"
    >
      {/* Edge fade masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#120D02] to-transparent sm:w-28"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#120D02] to-transparent sm:w-28"
      />

      <div className="flex flex-col gap-4 sm:gap-5">
        {/* Row 1: moves RIGHT */}
        <motion.div style={reduceMotion ? undefined : { x: row1Shift }}>
          <div className="marquee-track-right gap-4 sm:gap-5">
            {row1Loop.map((skill, idx) => (
              <TechTile key={`r1-${skill.name}-${idx}`} skill={skill} />
            ))}
          </div>
        </motion.div>

        {/* Row 2: moves LEFT */}
        <motion.div style={reduceMotion ? undefined : { x: row2Shift }}>
          <div className="marquee-track-left gap-4 sm:gap-5">
            {row2Loop.map((skill, idx) => (
              <TechTile key={`r2-${skill.name}-${idx}`} skill={skill} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
