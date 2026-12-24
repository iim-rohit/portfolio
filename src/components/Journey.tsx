import { Compass, Rocket } from 'lucide-react'
import { portfolio } from '../data/portfolio'
import { Container } from './Container'
import { FadeIn } from './FadeIn'

export function Journey() {
  const { journeyItems } = portfolio

  return (
    <section
      id="journey"
      aria-labelledby="journey-title"
      className="relative overflow-hidden border-t border-[#F4F0D8]/10 bg-[#120D02] py-24 sm:py-32"
    >
      <Container className="relative z-10">
        <FadeIn className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-[#A1996C]">
            Experience
          </p>
          <h2
            id="journey-title"
            className="echo-heading font-display font-black uppercase leading-[0.95] tracking-[-0.03em]"
            style={{ fontSize: 'clamp(2.4rem, 7.5vw, 5.75rem)' }}
          >
            My Development Journey
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-[#BDB698] sm:text-base">
            A timeline of my learning path, practical projects and continuous
            growth as a developer.
          </p>
        </FadeIn>

        <div className="mx-auto mt-16 max-w-4xl">
          <div className="relative">
            {/* Animated connecting vertical timeline line */}
            <div
              aria-hidden="true"
              data-scroll-line
              className="absolute bottom-4 left-[23px] top-4 w-[2px] bg-gradient-to-b from-[#FAF6A5] via-[#C9B800]/60 to-transparent sm:left-[31px]"
            />

            <ol className="space-y-6">
              {journeyItems.map((item, index) => {
                const stepNumber = String(index + 1).padStart(2, '0')
                const isLast = index === journeyItems.length - 1

                return (
                  <li
                    key={index}
                    className="relative pl-14 sm:pl-20"
                  >
                    {/* Large numbered indicator */}
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-4 grid size-12 place-items-center rounded-2xl border border-[#FAF6A5]/35 bg-[#1A1405] font-display text-sm font-black tabular-nums text-[#FAF6A5] shadow-[0_8px_24px_rgba(0,0,0,0.6)] sm:size-16 sm:text-lg"
                    >
                      {stepNumber}
                    </span>

                    <FadeIn delay={index * 0.06} y={24}>
                      <div className="group rounded-[26px] border border-[#F4F0D8]/14 bg-gradient-to-r from-[#1B1405] to-[#140F03] p-5 transition-all duration-300 hover:border-[#FAF6A5]/45 sm:p-7">
                        <div className="flex items-start gap-4">
                          <span className="mt-0.5 grid size-10 shrink-0 place-items-center rounded-xl border border-[#F4F0D8]/15 bg-[#120D02] text-[#FAF6A5] transition-transform duration-300 group-hover:scale-105">
                            {isLast ? (
                              <Rocket aria-hidden="true" className="size-4" />
                            ) : (
                              <Compass aria-hidden="true" className="size-4" />
                            )}
                          </span>
                          <p className="text-sm leading-relaxed text-[#F4F0D8]/90 sm:text-base">
                            {item}
                          </p>
                        </div>
                      </div>
                    </FadeIn>
                  </li>
                )
              })}
            </ol>
          </div>

          {/* Summary card */}
          <FadeIn delay={0.2} y={24}>
            <div className="mt-12 rounded-[32px] border border-[#FAF6A5]/25 bg-gradient-to-br from-[#241B07] via-[#191204] to-[#120D02] p-7 text-center shadow-[0_24px_60px_rgba(0,0,0,0.45)] sm:p-10">
              <div className="echo-cta mx-auto grid size-13 place-items-center rounded-2xl text-[#120D02]">
                <Rocket aria-hidden="true" className="size-6" />
              </div>
              <h3 className="mt-5 font-display text-xl font-extrabold uppercase tracking-wide text-[#FAF6A5]">
                The Journey Continues
              </h3>
              <p className="mx-auto mt-2.5 max-w-lg text-sm leading-relaxed text-[#BDB698] sm:text-base">
                I&apos;m actively learning and building every day, working
                towards becoming a skilled Full Stack Developer. Every project
                is a step forward.
              </p>
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  )
}
