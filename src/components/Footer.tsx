import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUp, Heart } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './SocialIcons'
import { portfolio } from '../data/portfolio'
import { EASE } from '../lib/motion'
import { Container } from './Container'
import { Reveal } from './Reveal'

export function Footer() {
  const year = new Date().getFullYear()
  const { person, nav } = portfolio
  const reduceMotion = useReducedMotion()

  const socialGesture = reduceMotion
    ? {}
    : {
        whileHover: { y: -3, scale: 1.08, rotate: -6 },
        whileTap: { scale: 0.94 },
        transition: { duration: 0.25, ease: EASE },
      }

  const linkGesture = reduceMotion
    ? {}
    : {
        whileHover: { y: -2 },
        whileTap: { scale: 0.97 },
        transition: { duration: 0.2, ease: EASE },
      }

  return (
    <footer className="relative overflow-hidden border-t border-orange bg-orange">
      {/* Warm gradient overlay for depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-orange-light/50 via-transparent to-[#c4714e]/60"
      />
      <Container className="relative py-12">
        <div className="grid gap-10 md:grid-cols-3 md:gap-8">
          {/* Brand */}
          <Reveal>
            <div>
              <a href="#home" className="inline-flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-full bg-dark font-serif text-sm font-bold text-orange">
                  RK
                </span>
                <span className="flex flex-col leading-none">
                  <span className="text-sm font-bold text-dark">
                    {person.name}
                  </span>
                  <span className="mt-0.5 text-xs text-dark/70">
                    Full Stack Developer
                  </span>
                </span>
              </a>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-dark/70">
                Building modern digital experiences with passion and precision.
              </p>
            </div>
          </Reveal>

          {/* Quick Links */}
          <Reveal delay={0.08} direction="right">
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-dark">
                Quick Links
              </h4>
              <nav aria-label="Footer navigation" className="mt-4">
                <ul className="space-y-2">
                  {nav.map((item) => (
                    <li key={item.href}>
                      <motion.a
                        href={item.href}
                        {...linkGesture}
                        className="inline-block text-sm text-dark/75 transition-colors hover:text-dark"
                      >
                        {item.label}
                      </motion.a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </Reveal>

          {/* Social & Contact */}
          <Reveal delay={0.16} direction="right">
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-dark">
                Connect
              </h4>
              <div className="mt-4 flex gap-3">
                <motion.a
                  href={person.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="GitHub"
                  {...socialGesture}
                  className="grid size-10 place-items-center rounded-xl border border-dark/20 text-dark/70 transition-all duration-300 hover:border-dark hover:bg-dark/10 hover:text-dark"
                >
                  <GithubIcon aria-hidden="true" className="size-4" />
                </motion.a>
                <motion.a
                  href={person.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="LinkedIn"
                  {...socialGesture}
                  className="grid size-10 place-items-center rounded-xl border border-dark/20 text-dark/70 transition-all duration-300 hover:border-dark hover:bg-dark/10 hover:text-dark"
                >
                  <LinkedinIcon aria-hidden="true" className="size-4" />
                </motion.a>
              </div>
              <div className="mt-4 space-y-1">
                <a
                  href={`mailto:${person.email}`}
                  className="block text-sm text-dark/75 transition-colors hover:text-dark"
                >
                  {person.email}
                </a>
                <a
                  href={`tel:${person.phoneHref}`}
                  className="block text-sm text-dark/75 transition-colors hover:text-dark"
                >
                  {person.phone}
                </a>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Bottom bar */}
        <Reveal delay={0.22}>
          <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-dark/20 pt-8 sm:flex-row">
            <p className="flex items-center gap-1 text-xs text-dark/70">
              © {year} Rohit Kumar. Made with
              <Heart aria-hidden="true" className="size-3 text-dark" />
              All rights reserved.
            </p>
            <motion.a
              href="#home"
              {...linkGesture}
              className="inline-flex items-center gap-2 rounded-full border border-dark/25 px-4 py-2 text-xs text-dark/75 transition-all duration-300 hover:border-dark hover:text-dark"
            >
              Back to top
              <ArrowUp
                aria-hidden="true"
                className="size-3 transition-transform duration-300"
              />
            </motion.a>
          </div>
        </Reveal>
      </Container>
    </footer>
  )
}
