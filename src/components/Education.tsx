import { BadgeCheck, Calendar, GraduationCap, MapPin } from 'lucide-react'
import { portfolio } from '../data/portfolio'
import { Container } from './Container'
import { FadeIn } from './FadeIn'
import { TiltCard } from './TiltCard'

export function Education() {
  const { education, certification } = portfolio

  return (
    <section
      id="education"
      aria-labelledby="education-title"
      className="relative overflow-hidden border-t border-[#F4F0D8]/10 bg-[#120D02] py-24 sm:py-32"
    >
      <Container className="relative z-10">
        <FadeIn className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-[#A1996C]">
            Education &amp; Certification
          </p>
          <h2
            id="education-title"
            className="echo-heading font-display font-black uppercase leading-[0.95] tracking-[-0.03em]"
            style={{ fontSize: 'clamp(2.4rem, 7.5vw, 5.75rem)' }}
          >
            My Academic Background
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-[#BDB698] sm:text-base">
            The educational foundation and certifications behind my development
            journey.
          </p>
        </FadeIn>

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          {/* Education Card */}
          <FadeIn delay={0.06} y={30}>
            <TiltCard
              maxTilt={6}
              className="h-full rounded-[32px] border border-[#F4F0D8]/18 bg-gradient-to-b from-[#1D1606] to-[#140F03] p-6 shadow-[0_24px_60px_rgba(0,0,0,0.5)] sm:p-8"
            >
              <div className="mb-7 flex items-center gap-3.5">
                <div className="grid size-12 place-items-center rounded-2xl border border-[#FAF6A5]/30 bg-[#FAF6A5]/10 text-[#FAF6A5]">
                  <GraduationCap aria-hidden="true" className="size-6" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-extrabold uppercase tracking-wide text-[#F4F0D8]">
                    Education
                  </h3>
                  <p className="text-xs uppercase tracking-[0.18em] text-[#A1996C]">
                    University Degree
                  </p>
                </div>
              </div>

              <ol className="space-y-5">
                {education.map((item) => (
                  <li
                    key={item.degree}
                    className="rounded-2xl border border-[#F4F0D8]/14 bg-[#120D02]/85 p-6 transition-colors duration-200 hover:border-[#FAF6A5]/40"
                  >
                    <h4 className="font-display text-lg font-bold text-[#F4F0D8] sm:text-xl">
                      {item.degree}
                    </h4>
                    <p className="mt-2 text-sm font-medium text-[#BDB698] sm:text-base">
                      {item.institution}
                    </p>
                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#EDE951]/40 bg-[#EDE951]/10 px-3.5 py-1.5 text-xs font-semibold text-[#FAF6A5]">
                        <Calendar aria-hidden="true" className="size-3.5" />
                        {item.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#BDB698]">
                        <MapPin aria-hidden="true" className="size-3.5 text-[#A1996C]" />
                        {item.location}
                      </span>
                    </div>
                  </li>
                ))}
              </ol>
            </TiltCard>
          </FadeIn>

          {/* Certification Card */}
          <FadeIn delay={0.14} y={30}>
            <TiltCard
              maxTilt={6}
              className="h-full rounded-[32px] border border-[#FAF6A5]/25 bg-gradient-to-br from-[#231B07] via-[#181204] to-[#120D02] p-6 shadow-[0_24px_60px_rgba(0,0,0,0.5)] sm:p-8"
            >
              <div className="mb-7 flex items-center gap-3.5">
                <div className="echo-cta grid size-12 place-items-center rounded-2xl text-[#120D02]">
                  <BadgeCheck aria-hidden="true" className="size-6" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-extrabold uppercase tracking-wide text-[#F4F0D8]">
                    Certification
                  </h3>
                  <p className="text-xs uppercase tracking-[0.18em] text-[#A1996C]">
                    Verified Milestone
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-[#F4F0D8]/14 bg-[#120D02]/85 p-6">
                <h4 className="font-display text-xl font-bold text-[#FAF6A5]">
                  {certification.title}
                </h4>
                <p className="mt-1.5 text-sm font-medium text-[#BDB698]">
                  Issued by {certification.issuer}
                </p>

                <p className="mt-5 rounded-xl border border-[#F4F0D8]/10 bg-[#1A1405]/70 p-4 text-sm leading-relaxed text-[#BDB698]">
                  A comprehensive certification focused on MongoDB, Express.js,
                  React.js and Node.js — building full-stack development skills
                  through hands-on practice.
                </p>

                <div className="mt-5">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#EDE951]/40 bg-[#EDE951]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF6A5]">
                    <span className="size-1.5 rounded-full bg-[#EDE951]" />
                    Learning Milestone
                  </span>
                </div>
              </div>
            </TiltCard>
          </FadeIn>
        </div>
      </Container>
    </section>
  )
}
