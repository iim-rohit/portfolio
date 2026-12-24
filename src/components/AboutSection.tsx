import { portfolio } from '../data/portfolio'
import { AnimatedText } from './AnimatedText'
import { ContactButton } from './ContactButton'
import { FadeIn } from './FadeIn'

interface AboutSectionProps {
  onContactClick: () => void
}

const DECORATIVE_IMAGES = {
  topLeft:
    'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png',
  bottomLeft:
    'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png',
  topRight:
    'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png',
  bottomRight:
    'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png',
}

export function AboutSection({ onContactClick }: AboutSectionProps) {
  const { person, education, certification } = portfolio
  const primaryEducation = education[0]

  return (
    <section
      id="about"
      className="relative min-h-screen flex flex-col items-center justify-center bg-[#0C0C0C] px-5 sm:px-8 md:px-10 py-20 overflow-hidden"
    >
      {/* Top-Left Moon Icon */}
      <div className="pointer-events-none select-none absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%] w-[120px] sm:w-[160px] md:w-[210px]">
        <FadeIn delay={0.1} x={-80} y={0} duration={0.9}>
          <img
            src={DECORATIVE_IMAGES.topLeft}
            alt=""
            aria-hidden="true"
            className="w-full h-auto object-contain"
          />
        </FadeIn>
      </div>

      {/* Bottom-Left 3D Object */}
      <div className="pointer-events-none select-none absolute bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] w-[100px] sm:w-[140px] md:w-[180px]">
        <FadeIn delay={0.25} x={-80} y={0} duration={0.9}>
          <img
            src={DECORATIVE_IMAGES.bottomLeft}
            alt=""
            aria-hidden="true"
            className="w-full h-auto object-contain"
          />
        </FadeIn>
      </div>

      {/* Top-Right Lego Icon */}
      <div className="pointer-events-none select-none absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%] w-[120px] sm:w-[160px] md:w-[210px]">
        <FadeIn delay={0.15} x={80} y={0} duration={0.9}>
          <img
            src={DECORATIVE_IMAGES.topRight}
            alt=""
            aria-hidden="true"
            className="w-full h-auto object-contain"
          />
        </FadeIn>
      </div>

      {/* Bottom-Right 3D Group */}
      <div className="pointer-events-none select-none absolute bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] w-[130px] sm:w-[170px] md:w-[220px]">
        <FadeIn delay={0.3} x={80} y={0} duration={0.9}>
          <img
            src={DECORATIVE_IMAGES.bottomRight}
            alt=""
            aria-hidden="true"
            className="w-full h-auto object-contain"
          />
        </FadeIn>
      </div>

      {/* Center Content */}
      <div className="relative z-10 flex flex-col items-center gap-16 sm:gap-20 md:gap-24">
        <div className="flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
          <FadeIn delay={0} y={40}>
            <h2
              className="hero-heading font-black uppercase leading-none tracking-tight text-center"
              style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
            >
              About me
            </h2>
          </FadeIn>

          <AnimatedText
            text={person.aboutDescription}
            className="text-[#D7E2EA] font-medium text-center leading-relaxed max-w-[560px]"
            style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}
          />

          {/* Key Portfolio Info Pills */}
          <FadeIn delay={0.15} y={20}>
            <div className="flex flex-wrap items-center justify-center gap-2.5 max-w-2xl">
              <span className="rounded-full border border-[#D7E2EA]/25 px-4 py-1.5 text-xs sm:text-sm uppercase tracking-wider text-[#D7E2EA]/85">
                {person.name}
              </span>
              {primaryEducation ? (
                <span className="rounded-full border border-[#D7E2EA]/25 px-4 py-1.5 text-xs sm:text-sm uppercase tracking-wider text-[#D7E2EA]/85">
                  {primaryEducation.degree} ({primaryEducation.period})
                </span>
              ) : null}
              <span className="rounded-full border border-[#D7E2EA]/25 px-4 py-1.5 text-xs sm:text-sm uppercase tracking-wider text-[#D7E2EA]/85">
                {certification.title} — {certification.issuer}
              </span>
              <span className="rounded-full border border-[#D7E2EA]/25 px-4 py-1.5 text-xs sm:text-sm uppercase tracking-wider text-[#D7E2EA]/85">
                {person.status}
              </span>
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={0.2} y={20}>
          <ContactButton onClick={onContactClick} />
        </FadeIn>
      </div>
    </section>
  )
}
