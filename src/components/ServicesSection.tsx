import { portfolio } from '../data/portfolio'
import { FadeIn } from './FadeIn'

interface SkillRow {
  number: string
  name: string
  description: string
  tags: string[]
}

export function ServicesSection() {
  const { skills, education, certification, journeyItems } = portfolio
  const primaryEdu = education[0]

  const rows: SkillRow[] = [
    {
      number: '01',
      name: 'Frontend Development',
      description:
        'Built a strong foundation in HTML5, CSS3 and JavaScript, creating responsive web interfaces and component-driven, interactive user interfaces with ReactJS.',
      tags: skills.Frontend.map((s) => s.name),
    },
    {
      number: '02',
      name: 'Programming Fundamentals',
      description:
        'Started my development journey with C and C++ programming fundamentals during my B.Tech Information Technology studies.',
      tags: skills.Programming.map((s) => s.name),
    },
    {
      number: '03',
      name: 'Developer Tools',
      description:
        'Using Git, GitHub, and VS Code for version control, clean workflows, and building practical web applications.',
      tags: skills.Tools.map((s) => s.name),
    },
    {
      number: '04',
      name: 'MERN Stack (Learning)',
      description:
        'Currently learning MongoDB, Express.js and Node.js alongside earning a MERN Stack Certification to become a well-rounded Full Stack Developer.',
      tags: skills.Learning.map((s) => s.name),
    },
    {
      number: '05',
      name: 'Education & Certification',
      description: primaryEdu
        ? `${primaryEdu.degree} at ${primaryEdu.institution}, ${primaryEdu.location} (${primaryEdu.period}). Earned ${certification.title} from ${certification.issuer}.`
        : `${certification.title} — ${certification.issuer}.`,
      tags: [
        primaryEdu?.period ?? '2022 – 2026',
        certification.title,
        certification.issuer,
      ],
    },
  ]

  return (
    <section
      id="skills"
      className="bg-[#FFFFFF] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32"
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="text-[#0C0C0C] font-black uppercase text-center leading-none tracking-tight mb-16 sm:mb-20 md:mb-28"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Skills
        </h2>
      </FadeIn>

      <div className="max-w-5xl mx-auto">
        {rows.map((item, i) => (
          <FadeIn
            key={item.number}
            delay={i * 0.1}
            y={30}
            className="border-t border-[rgba(12,12,12,0.15)] last:border-b py-8 sm:py-10 md:py-12"
          >
            <div className="flex items-start sm:items-center gap-6 sm:gap-10 md:gap-16">
              <span
                className="font-black text-[#0C0C0C] leading-none shrink-0 tabular-nums"
                style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
              >
                {item.number}
              </span>

              <div className="flex flex-col gap-2">
                <h3
                  className="font-medium uppercase text-[#0C0C0C] leading-tight"
                  style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
                >
                  {item.name}
                </h3>
                <p
                  className="font-light leading-relaxed max-w-2xl text-[#0C0C0C] opacity-60"
                  style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}
                >
                  {item.description}
                </p>
                <div className="flex flex-wrap gap-2 mt-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#0C0C0C]/20 px-3 py-0.5 text-xs sm:text-sm font-medium uppercase tracking-wider text-[#0C0C0C]/80"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </FadeIn>
        ))}

        {/* Journey Highlights */}
        <FadeIn delay={0.2} y={30} className="pt-12 sm:pt-16">
          <h3
            className="font-medium uppercase text-[#0C0C0C] tracking-wider mb-6"
            style={{ fontSize: 'clamp(1rem, 2vw, 1.6rem)' }}
          >
            Development Journey
          </h3>
          <ol className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {journeyItems.map((step, idx) => (
              <li
                key={idx}
                className="rounded-2xl border border-[rgba(12,12,12,0.12)] p-4 sm:p-5 text-[#0C0C0C]/75 font-light text-sm sm:text-base leading-relaxed"
              >
                <span className="font-bold text-[#0C0C0C] mr-2">
                  {String(idx + 1).padStart(2, '0')}.
                </span>
                {step}
              </li>
            ))}
          </ol>
        </FadeIn>
      </div>
    </section>
  )
}
