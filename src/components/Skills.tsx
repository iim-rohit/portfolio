import { motion, useReducedMotion } from 'framer-motion'
import { portfolio } from '../data/portfolio'
import { EASE } from '../lib/motion'
import { Container } from './Container'
import { Icon } from './Icon'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

const categories = ['Frontend', 'Programming', 'Tools', 'Learning'] as const

const categoryDescriptions: Record<(typeof categories)[number], string> = {
  Frontend: 'Building beautiful interfaces',
  Programming: 'Core programming languages',
  Tools: 'Development workflow',
  Learning: 'Currently exploring',
}

export function Skills() {
  const { skills } = portfolio
  const reduceMotion = useReducedMotion()

  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="relative bg-cream py-24 sm:py-32"
    >
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Skills & Technologies"
            title={
              <>
                Technologies I{' '}
                <span className="text-orange">Work With</span>
              </>
            }
            description="A showcase of my current toolkit — from web fundamentals to backend technologies I'm actively learning."
            titleId="skills-title"
            center
          />
        </Reveal>

        <div className="mt-14 grid gap-8 sm:grid-cols-2">
          {categories.map((category, catIndex) => (
            <Reveal
              key={category}
              delay={catIndex * 0.08}
              direction={catIndex % 2 === 0 ? 'left' : 'right'}
            >
              <div className="rounded-3xl border border-beige/60 bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-md sm:p-8">
                {/* Category header */}
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-charcoal">
                      {category}
                    </h3>
                    <p className="mt-0.5 text-sm text-muted">
                      {categoryDescriptions[category]}
                    </p>
                  </div>
                  {category === 'Learning' && (
                    <span className="rounded-full bg-orange/10 px-3 py-1 text-xs font-semibold text-orange">
                      In Progress
                    </span>
                  )}
                </div>

                {/* Skills grid */}
                <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
                  {skills[category].map((skill, index) => (
                    <motion.div
                      key={skill.name}
                      initial={
                        reduceMotion
                          ? false
                          : { opacity: 0, y: 16, scale: 0.96 }
                      }
                      whileInView={
                        reduceMotion
                          ? undefined
                          : { opacity: 1, y: 0, scale: 1 }
                      }
                      viewport={{ once: true, margin: '-60px' }}
                      transition={{
                        duration: 0.45,
                        delay: 0.12 + catIndex * 0.08 + index * 0.05,
                        ease: EASE,
                      }}
                      whileHover={
                        reduceMotion
                          ? undefined
                          : {
                              y: -4,
                              scale: 1.02,
                              transition: { duration: 0.2, ease: EASE },
                            }
                      }
                      className="group flex flex-col items-center gap-3 rounded-2xl border border-beige/40 bg-cream/50 px-3 py-5 text-center transition-all duration-300 hover:border-orange/30 hover:bg-orange/5 hover:shadow-sm"
                    >
                      <div className="grid size-11 place-items-center rounded-xl bg-white text-orange shadow-sm transition-all duration-300 group-hover:bg-orange group-hover:text-white group-hover:shadow-md">
                        <Icon
                          name={skill.icon}
                          className="size-5 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110"
                          strokeWidth={1.5}
                        />
                      </div>
                      <span className="text-sm font-semibold text-charcoal">
                        {skill.name}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
