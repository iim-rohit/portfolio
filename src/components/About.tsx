import { portfolio } from '../data/portfolio'
import { AnimatedText } from './AnimatedText'
import { ContactButton } from './ContactButton'
import { Container } from './Container'
import { FadeIn } from './FadeIn'

const INFO = [
  { label: 'Name', value: 'Rohit Kumar' },
  { label: 'Education', value: 'B.Tech in IT' },
  { label: 'Location', value: 'Patna, Bihar' },
  { label: 'Focus', value: 'Full Stack Dev' },
]

const CORNER_MASK = {
  maskImage: 'radial-gradient(circle at center, #000 54%, transparent 92%)',
  WebkitMaskImage: 'radial-gradient(circle at center, #000 54%, transparent 92%)',
}

export function About() {
  const { person } = portfolio

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#120D02] py-28 sm:py-36"
    >
      {/* Subtle central ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-0 h-[420px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(201,184,0,0.11)_0%,transparent_70%)] blur-3xl"
      />

      {/* Corner 1: Top-Left 3D Laptop */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute left-[-2%] top-[4%] w-[130px] opacity-85 sm:left-[2%] sm:w-[175px] md:left-[4%] md:w-[220px] lg:w-[250px]"
      >
        <FadeIn delay={0.1} x={-60} y={0} duration={0.9}>
          <img
            src="/assets/3d/about-laptop.jpg"
            alt=""
            loading="lazy"
            className="studio-render float-slow h-auto w-full object-contain"
            style={CORNER_MASK}
          />
        </FadeIn>
      </div>

      {/* Corner 2: Top-Right 3D Code Brackets */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute right-[-2%] top-[4%] w-[130px] opacity-85 sm:right-[2%] sm:w-[175px] md:right-[4%] md:w-[220px] lg:w-[250px]"
      >
        <FadeIn delay={0.18} x={60} y={0} duration={0.9}>
          <img
            src="/assets/3d/about-brackets.jpg"
            alt=""
            loading="lazy"
            className="studio-render float-slow-reverse h-auto w-full object-contain"
            style={CORNER_MASK}
          />
        </FadeIn>
      </div>

      {/* Corner 3: Bottom-Left 3D Database / Server */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute bottom-[5%] left-[-2%] w-[125px] opacity-85 sm:left-[3%] sm:w-[170px] md:left-[5%] md:w-[210px] lg:w-[240px]"
      >
        <FadeIn delay={0.24} x={-60} y={0} duration={0.9}>
          <img
            src="/assets/3d/about-database.jpg"
            alt=""
            loading="lazy"
            className="studio-render float-slow-reverse h-auto w-full object-contain"
            style={CORNER_MASK}
          />
        </FadeIn>
      </div>

      {/* Corner 4: Bottom-Right 3D Software Dev Object */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute bottom-[5%] right-[-2%] w-[130px] opacity-85 sm:right-[3%] sm:w-[175px] md:right-[5%] md:w-[215px] lg:w-[245px]"
      >
        <FadeIn delay={0.3} x={60} y={0} duration={0.9}>
          <img
            src="/assets/3d/about-cube.jpg"
            alt=""
            loading="lazy"
            className="studio-render float-slow h-auto w-full object-contain"
            style={CORNER_MASK}
          />
        </FadeIn>
      </div>

      <Container className="relative z-10">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <FadeIn delay={0} y={24}>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-[#A1996C]">
              About Me
            </p>
            <h2
              id="about-title"
              className="echo-heading font-display font-black uppercase leading-[0.95] tracking-[-0.03em]"
              style={{ fontSize: 'clamp(2.5rem, 8.5vw, 6.75rem)' }}
            >
              {person.aboutHeading}
            </h2>
          </FadeIn>

          <div className="mt-10 sm:mt-14">
            <AnimatedText
              text={person.aboutDescription}
              className="mx-auto max-w-[640px] text-center font-medium leading-[1.7] text-[#F4F0D8]"
              style={{ fontSize: 'clamp(1.05rem, 2vw, 1.45rem)' }}
            />
          </div>

          {/* Original personal info summary */}
          <FadeIn delay={0.15} y={24} className="mt-10 w-full max-w-2xl sm:mt-12">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
              {INFO.map((info) => (
                <div
                  key={info.label}
                  className="rounded-2xl border border-[#F4F0D8]/14 bg-[#1A1405]/85 px-4 py-3.5 backdrop-blur-sm transition-colors duration-200 hover:border-[#FAF6A5]/40"
                >
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A1996C]">
                    {info.label}
                  </p>
                  <p className="mt-1 font-display text-sm font-bold text-[#F4F0D8]">
                    {info.value}
                  </p>
                </div>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={0.22} y={24} className="mt-12 sm:mt-14">
            <ContactButton href="#contact" label="Contact Me" />
          </FadeIn>
        </div>
      </Container>
    </section>
  )
}
