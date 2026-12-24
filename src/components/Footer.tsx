import { ArrowUp, Heart } from 'lucide-react'
import { portfolio } from '../data/portfolio'
import { Container } from './Container'
import { FadeIn } from './FadeIn'
import { GithubIcon, LinkedinIcon } from './SocialIcons'

export function Footer() {
  const year = new Date().getFullYear()
  const { person, nav } = portfolio

  return (
    <footer className="relative overflow-hidden border-t border-[#F4F0D8]/12 bg-[#0D0901] text-[#F4F0D8]">
      <Container className="relative py-14">
        <div className="grid gap-10 md:grid-cols-3 md:gap-8">
          {/* Brand */}
          <FadeIn>
            <div>
              <a href="#home" className="inline-flex items-center gap-3">
                <span className="echo-cta grid size-10 place-items-center rounded-full font-display text-xs font-black text-[#120D02]">
                  RK
                </span>
                <span className="flex flex-col leading-none">
                  <span className="font-display text-sm font-bold uppercase tracking-[0.14em] text-[#F4F0D8]">
                    {person.name}
                  </span>
                  <span className="mt-1 text-[11px] uppercase tracking-[0.16em] text-[#A1996C]">
                    {person.role}
                  </span>
                </span>
              </a>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#BDB698]">
                Building modern digital experiences with passion and precision.
              </p>
            </div>
          </FadeIn>

          {/* Quick Links */}
          <FadeIn delay={0.08}>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#FAF6A5]">
                Quick Links
              </h4>
              <nav aria-label="Footer navigation" className="mt-4">
                <ul className="space-y-2.5">
                  {nav.map((item) => (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        className="inline-block text-sm uppercase tracking-[0.12em] text-[#BDB698] transition-colors hover:text-[#FAF6A5]"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </FadeIn>

          {/* Social & Contact */}
          <FadeIn delay={0.14}>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#FAF6A5]">
                Connect
              </h4>
              <div className="mt-4 flex gap-3">
                <a
                  href={person.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="GitHub"
                  className="grid size-10 place-items-center rounded-xl border border-[#F4F0D8]/18 bg-[#1A1405] text-[#F4F0D8]/80 transition-all duration-200 hover:border-[#FAF6A5]/60 hover:text-[#FAF6A5]"
                >
                  <GithubIcon aria-hidden="true" className="size-4" />
                </a>
                <a
                  href={person.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="LinkedIn"
                  className="grid size-10 place-items-center rounded-xl border border-[#F4F0D8]/18 bg-[#1A1405] text-[#F4F0D8]/80 transition-all duration-200 hover:border-[#FAF6A5]/60 hover:text-[#FAF6A5]"
                >
                  <LinkedinIcon aria-hidden="true" className="size-4" />
                </a>
              </div>
              <div className="mt-4 space-y-1.5">
                <a
                  href={`mailto:${person.email}`}
                  className="block text-sm text-[#BDB698] transition-colors hover:text-[#F4F0D8]"
                >
                  {person.email}
                </a>
                <a
                  href={`tel:${person.phoneHref}`}
                  className="block text-sm text-[#BDB698] transition-colors hover:text-[#F4F0D8]"
                >
                  {person.phone}
                </a>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#F4F0D8]/10 pt-8 sm:flex-row">
          <p className="flex items-center gap-1.5 text-xs text-[#BDB698]">
            © {year} {person.name}. Made with
            <Heart aria-hidden="true" className="size-3 text-[#FAF6A5]" />
            All rights reserved.
          </p>
          <a
            href="#home"
            className="inline-flex items-center gap-2 rounded-full border border-[#F4F0D8]/20 bg-[#1A1405] px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#F4F0D8] transition-all duration-200 hover:border-[#FAF6A5] hover:text-[#FAF6A5]"
          >
            Back to top
            <ArrowUp aria-hidden="true" className="size-3.5" />
          </a>
        </div>
      </Container>
    </footer>
  )
}
