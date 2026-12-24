import { Download } from 'lucide-react'
import { portfolio } from '../data/portfolio'
import { ContactButton } from './ContactButton'
import { FadeIn } from './FadeIn'
import { Magnet } from './Magnet'

interface HeroSectionProps {
  onContactClick: () => void
}

const PORTRAIT_URL =
  'https://shrug-person-78902957.figma.site/_components/v2/d24c01ad3a56fc65e942a1f501eb73db42d7cf9a/Rectangle_40443.81459862.png'

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export function HeroSection({ onContactClick }: HeroSectionProps) {
  const { person } = portfolio
  const firstName = person.name.split(' ')[0]?.toLowerCase() ?? 'rohit'

  return (
    <section
      id="home"
      className="relative h-screen flex flex-col justify-between bg-[#0C0C0C]"
      style={{ overflowX: 'clip' }}
    >
      {/* Top Navbar */}
      <FadeIn delay={0} y={-20} as="header" className="relative z-20">
        <nav
          aria-label="Primary Navigation"
          className="flex items-center justify-between px-6 md:px-10 pt-6 md:pt-8"
        >
          {NAV_LINKS.map((link) =>
            link.label === 'Contact' ? (
              <button
                key={link.label}
                type="button"
                onClick={onContactClick}
                className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] hover:opacity-70 transition-opacity duration-200 cursor-pointer bg-transparent border-0"
              >
                {link.label}
              </button>
            ) : (
              <a
                key={link.label}
                href={link.href}
                className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] hover:opacity-70 transition-opacity duration-200"
              >
                {link.label}
              </a>
            ),
          )}
        </nav>
      </FadeIn>

      {/* Massive Hero Heading */}
      <div className="overflow-hidden w-full px-2 sm:px-4">
        <FadeIn delay={0.15} y={40}>
          <h1 className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap w-full text-center text-[13vw] sm:text-[14vw] md:text-[15vw] lg:text-[16.5vw] mt-6 sm:mt-4 md:-mt-5 select-none">
            Hi, i&apos;m {firstName}
          </h1>
        </FadeIn>
      </div>

      {/* Centered Magnetic Hero Portrait */}
      <div className="absolute left-1/2 -translate-x-1/2 z-10 w-[280px] sm:w-[360px] md:w-[440px] lg:w-[520px] top-1/2 -translate-y-1/2 sm:top-auto sm:translate-y-0 sm:bottom-0 pointer-events-none">
        <FadeIn delay={0.6} y={30}>
          <Magnet
            padding={150}
            strength={3}
            activeTransition="transform 0.3s ease-out"
            inactiveTransition="transform 0.6s ease-in-out"
          >
            <img
              src={PORTRAIT_URL}
              alt={`${person.name} — ${person.role}`}
              className="w-full h-auto block object-contain select-none"
              draggable={false}
            />
          </Magnet>
        </FadeIn>
      </div>

      {/* Bottom Bar */}
      <div className="relative z-20 mt-auto flex justify-between items-end px-6 md:px-10 pb-7 sm:pb-8 md:pb-10">
        <FadeIn delay={0.35} y={20} className="flex flex-col gap-3">
          <p
            className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[180px] sm:max-w-[260px] md:max-w-[320px]"
            style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)' }}
          >
            {person.role} · {person.location}
          </p>
          <a
            href={person.resumeUrl}
            download
            className="inline-flex items-center gap-2 text-xs sm:text-sm uppercase tracking-widest text-[#D7E2EA]/75 hover:text-[#D7E2EA] transition-colors w-fit"
          >
            <Download className="w-4 h-4" />
            Download Resume
          </a>
        </FadeIn>

        <FadeIn delay={0.5} y={20}>
          <ContactButton onClick={onContactClick} />
        </FadeIn>
      </div>
    </section>
  )
}
