import { Compass, Rocket } from 'lucide-react'
import { portfolio } from '../data/portfolio'
import { Container } from './Container'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function Journey() {
  const { journeyItems } = portfolio

  return (
    <section
      id="journey"
      aria-labelledby="journey-title"
      className="relative bg-white py-24 sm:py-32"
    >
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Experience"
            title={
              <>
                My Development{' '}
                <span className="text-orange">Journey</span>
              </>
            }
            description="A timeline of my learning path, practical projects and continuous growth as a developer."
            titleId="journey-title"
            center
          />
        </Reveal>

        <div className="mx-auto mt-14 max-w-3xl">
          <div className="relative">
            {/* Timeline line */}
            <div
              aria-hidden="true"
              data-scroll-line
              className="absolute left-[11px] top-2 bottom-2 w-[2px] bg-gradient-to-b from-orange via-beige to-transparent"
            />

            <ol className="space-y-6">
              {journeyItems.map((item, index) => (
                <li key={index} className="relative pl-10">
                  {/* Dot */}
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-1.5 grid size-6 place-items-center rounded-full border-2 border-orange bg-white"
                  >
                    <span className="size-2 rounded-full bg-orange" />
                  </span>

                  <Reveal
                    delay={index * 0.06}
                    direction={index % 2 === 0 ? 'left' : 'right'}
                  >
                    <div className="rounded-2xl border border-beige/60 bg-cream/40 p-5 transition-all duration-300 hover:border-orange/30 hover:bg-white hover:shadow-sm">
                      <div className="flex items-start gap-3">
                        <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg bg-orange/10 text-orange">
                          {index < journeyItems.length - 1 ? (
                            <Compass
                              aria-hidden="true"
                              className="size-4"
                            />
                          ) : (
                            <Rocket
                              aria-hidden="true"
                              className="size-4"
                            />
                          )}
                        </span>
                        <p className="text-sm leading-relaxed text-muted sm:text-base">
                          {item}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>

          {/* Summary */}
          <Reveal delay={0.3}>
            <div className="mt-10 rounded-3xl bg-gradient-to-r from-orange/10 to-beige/30 p-6 text-center sm:p-8">
              <Rocket
                aria-hidden="true"
                className="mx-auto size-8 text-orange"
              />
              <h3 className="mt-3 text-lg font-bold text-charcoal">
                The Journey Continues
              </h3>
              <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-muted">
                I&apos;m actively learning and building every day, working
                towards becoming a skilled Full Stack Developer. Every project is
                a step forward.
              </p>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
