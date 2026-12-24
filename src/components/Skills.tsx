import { portfolio } from '../data/portfolio'
import { Container } from './Container'
import { FadeIn } from './FadeIn'
import { Icon } from './Icon'
import { TiltCard } from './TiltCard'

const categories = ['Frontend', 'Programming', 'Tools', 'Learning'] as const

const categoryDescriptions: Record<(typeof categories)[number], string> = {
  Frontend: 'Building beautiful interfaces',
  Programming: 'Core programming languages',
  Tools: 'Development workflow',
  Learning: 'Currently exploring',
}

export function Skills() {
  const { skills } = portfolio

  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="relative overflow-hidden border-t border-[#F4F0D8]/10 bg-[#120D02] py-24 sm:py-32"
    >
      {/* Subtle warm ambient glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-24 size-72 rounded-full bg-[#C9B800]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-24 size-80 rounded-full bg-[#FC7A16]/10 blur-3xl"
      />

      <Container className="relative z-10">
        <FadeIn className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-[#A1996C]">
            Skills &amp; Technologies
          </p>
          <h2
            id="skills-title"
            className="echo-heading font-display font-black uppercase leading-[0.95] tracking-[-0.03em]"
            style={{ fontSize: 'clamp(2.4rem, 7.5vw, 5.75rem)' }}
          >
            Technologies I Work With
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-[#BDB698] sm:text-base">
            A showcase of my current toolkit — from web fundamentals to backend
            technologies I&apos;m actively learning.
          </p>
        </FadeIn>

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          {categories.map((category, catIndex) => (
            <FadeIn key={category} delay={catIndex * 0.08} y={30}>
              <div className="h-full rounded-[32px] border border-[#F4F0D8]/16 bg-gradient-to-b from-[#1C1505] to-[#140F03] p-6 shadow-[0_24px_60px_rgba(0,0,0,0.5)] sm:p-8">
                {/* Category header */}
                <div className="flex items-center justify-between gap-3 border-b border-[#F4F0D8]/10 pb-5">
                  <div>
                    <h3 className="font-display text-xl font-extrabold uppercase tracking-wide text-[#F4F0D8]">
                      {category}
                    </h3>
                    <p className="mt-1 text-xs font-medium tracking-wide text-[#BDB698] sm:text-sm">
                      {categoryDescriptions[category]}
                    </p>
                  </div>
                  {category === 'Learning' && (
                    <span className="rounded-full border border-[#EDE951]/45 bg-[#EDE951]/12 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FAF6A5]">
                      In Progress
                    </span>
                  )}
                </div>

                {/* 3D Interactive Technology Cards */}
                <div className="mt-6 grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
                  {skills[category].map((skill, index) => (
                    <FadeIn
                      key={skill.name}
                      delay={0.08 + catIndex * 0.05 + index * 0.05}
                      y={20}
                    >
                      <TiltCard
                        maxTilt={12}
                        className="group h-full rounded-2xl border border-[#F4F0D8]/14 bg-[#120D02]/90 p-5 text-center shadow-[0_12px_28px_rgba(0,0,0,0.4)] hover:border-[#FAF6A5]/50 hover:shadow-[0_18px_38px_rgba(237,233,81,0.12)]"
                      >
                        <div
                          className="flex flex-col items-center gap-3.5"
                          style={{ transform: 'translateZ(20px)' }}
                        >
                          <div className="grid size-13 place-items-center rounded-2xl border border-[#F4F0D8]/16 bg-gradient-to-br from-[#261D08] to-[#140F03] text-[#FAF6A5] shadow-[inset_0_1px_0_rgba(250,246,165,0.25)] transition-all duration-300 group-hover:scale-110 group-hover:rotate-12 group-hover:border-[#EDE951]/60">
                            <Icon
                              name={skill.icon}
                              className="size-6"
                              strokeWidth={1.6}
                            />
                          </div>
                          <span className="font-display text-sm font-bold tracking-wide text-[#F4F0D8] transition-colors group-hover:text-[#FAF6A5]">
                            {skill.name}
                          </span>
                        </div>
                      </TiltCard>
                    </FadeIn>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  )
}
