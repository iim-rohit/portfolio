import { GraduationCap, BadgeCheck, Calendar } from 'lucide-react'
import { portfolio } from '../data/portfolio'
import { Container } from './Container'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function Education() {
  const { education, certification } = portfolio

  return (
    <section
      id="education"
      aria-labelledby="education-title"
      className="relative bg-cream py-24 sm:py-32"
    >
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Education & Certification"
            title={
              <>
                My Academic{' '}
                <span className="text-orange">Background</span>
              </>
            }
            description="The educational foundation and certifications behind my development journey."
            titleId="education-title"
            center
          />
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {/* Education Timeline */}
          <Reveal delay={0.05} direction="left">
            <div className="rounded-3xl border border-beige/60 bg-white p-6 shadow-sm sm:p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="grid size-10 place-items-center rounded-xl bg-orange/10 text-orange">
                  <GraduationCap aria-hidden="true" className="size-5" />
                </div>
                <h3 className="text-lg font-bold text-charcoal">Education</h3>
              </div>

              <div className="relative">
                <div data-scroll-line className="timeline-line" />

                <ol className="space-y-6">
                  {education.map((item, index) => (
                    <li key={item.degree} className="relative pl-10">
                      {/* Timeline dot */}
                      <span
                        aria-hidden="true"
                        className="absolute left-0 top-1 grid size-6 place-items-center rounded-full border-2 border-orange bg-white"
                      >
                        <span className="size-2 rounded-full bg-orange" />
                      </span>

                      <Reveal delay={index * 0.08} direction="left">
                        <div className="rounded-2xl border border-beige/40 bg-cream/30 p-4 transition-all duration-300 hover:border-orange/30 hover:shadow-sm">
                          <h4 className="text-base font-bold text-charcoal">
                            {item.degree}
                          </h4>
                          <p className="mt-1 text-sm text-muted">
                            {item.institution}
                          </p>
                          <div className="mt-3 flex flex-wrap items-center gap-3">
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-orange/10 px-3 py-1 text-xs font-semibold text-orange">
                              <Calendar aria-hidden="true" className="size-3" />
                              {item.period}
                            </span>
                            <span className="text-xs text-muted">
                              {item.location}
                            </span>
                          </div>
                        </div>
                      </Reveal>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </Reveal>

          {/* Certification */}
          <Reveal delay={0.1} direction="right">
            <div className="rounded-3xl border border-orange/20 bg-gradient-to-br from-orange/5 to-beige/20 p-6 shadow-sm sm:p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="grid size-10 place-items-center rounded-xl bg-orange text-white">
                  <BadgeCheck aria-hidden="true" className="size-5" />
                </div>
                <h3 className="text-lg font-bold text-charcoal">Certification</h3>
              </div>

              <div className="rounded-2xl border border-orange/15 bg-white p-6 shadow-sm">
                {/* Certificate icon */}
                <div className="mx-auto grid size-16 place-items-center rounded-2xl bg-orange/10">
                  <BadgeCheck
                    aria-hidden="true"
                    className="size-8 text-orange"
                  />
                </div>

                <h4 className="mt-5 text-center text-xl font-bold text-charcoal">
                  {certification.title}
                </h4>
                <p className="mt-2 text-center text-sm text-muted">
                  Issued by {certification.issuer}
                </p>

                <div className="mt-6 rounded-xl bg-cream/70 p-4">
                  <p className="text-center text-sm leading-relaxed text-muted">
                    A comprehensive certification focused on MongoDB, Express.js,
                    React.js and Node.js — building full-stack development skills
                    through hands-on practice.
                  </p>
                </div>

                <div className="mt-5 flex justify-center">
                  <span className="inline-flex items-center gap-2 rounded-full bg-orange/10 px-4 py-2 text-sm font-semibold text-orange">
                    <span className="size-2 rounded-full bg-orange" />
                    Learning Milestone
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
