import { useEffect, useRef } from 'react'

const MARQUEE_IMAGES = [
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/248bfc5d-56db-4239-9b8b-55d078c89c70.webp',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/42da50f7-535b-49bc-a72a-0138b2f15755.webp',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/7ada20e6-bbc6-453e-b6a4-680482f45f83.webp',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/3bf83841-dc08-4ce8-8854-b34e6bbe7dd9.webp',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/f5d2e3bf-2320-43f8-94ec-8b451f0537d8.webp',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/2a92fa81-1507-4698-b82e-641a8e1ebd54.webp',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/12228a3b-6b4d-4054-87b2-0b7b2e21a464.webp',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/55e16004-e636-4340-8194-9719ea9f0033.webp',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/1185e3d2-9101-42b5-bee0-54c53c1e2c66.webp',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/7e8cae29-2041-43ae-ae70-4aa1ca292eba.webp',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/18674b94-060b-4a3b-9fd4-5d25a0951ace.webp',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/ef3346bf-f2a4-4657-8941-0b7dbf781c0e.webp',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/f43de64a-7d88-4b0b-b9cb-d93ae4378f7d.webp',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/02e9b7cc-3194-4206-b4d5-6280cce7170f.webp',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/8dd2ab4a-166c-4c64-a6c4-57ef2c9618e3.webp',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/0fcce704-0219-4d80-876f-fe1effbef7b5.webp',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/78f09194-6f98-4b51-8bf2-555b3d613e5a.webp',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/ec416072-5508-4057-81b3-db72b42c510c.webp',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/c95010ee-ded7-45ac-82ca-b76f4e742dd7.webp',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/c77626df-fc94-46d4-a032-069923d39ef0.webp',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/5f31a038-b188-4d05-81e9-1427fc36609b.webp',
]

const ROW_1 = MARQUEE_IMAGES.slice(0, 11)
const ROW_2 = MARQUEE_IMAGES.slice(11)

const ROW_1_TRIPLED = [...ROW_1, ...ROW_1, ...ROW_1]
const ROW_2_TRIPLED = [...ROW_2, ...ROW_2, ...ROW_2]

export function MarqueeSection() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const row1Ref = useRef<HTMLDivElement | null>(null)
  const row2Ref = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    let rafId = 0

    const updateTransforms = () => {
      if (!sectionRef.current) return
      const sectionTop = sectionRef.current.offsetTop
      const offset = (window.scrollY - sectionTop + window.innerHeight) * 0.3

      if (row1Ref.current) {
        row1Ref.current.style.transform = `translateX(${offset - 200}px)`
      }
      if (row2Ref.current) {
        row2Ref.current.style.transform = `translateX(${-(offset - 200)}px)`
      }
    }

    const handleScroll = () => {
      if (rafId) cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(updateTransforms)
    }

    updateTransforms()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll, { passive: true })

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      aria-label="3D Work Showcase Marquee"
      className="bg-[#0C0C0C] pt-24 sm:pt-32 md:pt-40 pb-10 overflow-hidden"
    >
      <div className="flex flex-col gap-3">
        {/* Row 1: moves RIGHT on scroll */}
        <div
          ref={row1Ref}
          className="flex gap-3 -ml-[2400px]"
          style={{ willChange: 'transform' }}
        >
          {ROW_1_TRIPLED.map((src, idx) => (
            <img
              key={`r1-${idx}`}
              src={src}
              alt={`3D artwork showcase ${idx + 1}`}
              loading="lazy"
              className="w-[420px] h-[270px] shrink-0 rounded-2xl object-cover bg-[#161616]"
            />
          ))}
        </div>

        {/* Row 2: moves LEFT on scroll */}
        <div
          ref={row2Ref}
          className="flex gap-3 -ml-[600px]"
          style={{ willChange: 'transform' }}
        >
          {ROW_2_TRIPLED.map((src, idx) => (
            <img
              key={`r2-${idx}`}
              src={src}
              alt={`3D motion showcase ${idx + 1}`}
              loading="lazy"
              className="w-[420px] h-[270px] shrink-0 rounded-2xl object-cover bg-[#161616]"
            />
          ))}
        </div>
      </div>
    </section>
  )
}
