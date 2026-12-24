import { ArrowUpRight, Download, Mail, MapPin, Phone, Send } from 'lucide-react'
import { type FormEvent, useState } from 'react'
import { portfolio } from '../data/portfolio'
import { Container } from './Container'
import { FadeIn } from './FadeIn'
import { GithubIcon, LinkedinIcon } from './SocialIcons'

interface FormData {
  name: string
  email: string
  subject: string
  message: string
}

interface FormErrors {
  name?: string
  email?: string
  subject?: string
  message?: string
}

function validateForm(data: FormData): FormErrors {
  const errors: FormErrors = {}
  if (!data.name.trim()) errors.name = 'Name is required'
  if (!data.email.trim()) {
    errors.email = 'Email is required'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = 'Please enter a valid email'
  }
  if (!data.subject.trim()) errors.subject = 'Subject is required'
  if (!data.message.trim()) {
    errors.message = 'Message is required'
  } else if (data.message.trim().length < 10) {
    errors.message = 'Message must be at least 10 characters'
  }
  return errors
}

export function Contact() {
  const { person } = portfolio
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const validationErrors = validateForm(formData)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    const mailto = `mailto:${person.email}?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`,
    )}`
    window.location.href = mailto

    setSubmitted(true)
    setFormData({ name: '', email: '', subject: '', message: '' })
    setErrors({})
    setTimeout(() => setSubmitted(false), 5000)
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative overflow-hidden border-t border-[#F4F0D8]/12 bg-[#120D02] py-24 sm:py-32"
    >
      {/* Subtle warm ambient glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-10 size-[420px] rounded-full bg-[#C9B800]/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 size-[380px] rounded-full bg-[#FC7A16]/10 blur-[110px]"
      />

      <Container className="relative z-10">
        <FadeIn className="mx-auto max-w-4xl text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-[#A1996C]">
            Get In Touch
          </p>
          <h2
            id="contact-title"
            className="echo-heading font-display font-black uppercase leading-[0.95] tracking-[-0.03em]"
            style={{ fontSize: 'clamp(2.2rem, 6.8vw, 5.25rem)' }}
          >
            Have a Project in Mind? Let&apos;s Build Something Together.
          </h2>
        </FadeIn>

        <div className="mt-16 grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-12">
          {/* Left: Original Contact Info Cards, Socials & Resume */}
          <FadeIn delay={0.08} y={24}>
            <div className="space-y-4">
              {/* Email */}
              <a
                href={`mailto:${person.email}`}
                className="group flex items-center gap-4 rounded-[26px] border border-[#F4F0D8]/16 bg-gradient-to-r from-[#1D1606] to-[#140F03] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FAF6A5]/50"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl border border-[#FAF6A5]/25 bg-[#FAF6A5]/10 text-[#FAF6A5]">
                  <Mail aria-hidden="true" className="size-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A1996C]">
                    Email
                  </p>
                  <p className="mt-1 truncate text-sm font-semibold text-[#F4F0D8] transition-colors group-hover:text-[#FAF6A5] sm:text-base">
                    {person.email}
                  </p>
                </div>
                <ArrowUpRight
                  aria-hidden="true"
                  className="ml-auto size-4 shrink-0 text-[#BDB698] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#FAF6A5]"
                />
              </a>

              {/* Phone */}
              <a
                href={`tel:${person.phoneHref}`}
                className="group flex items-center gap-4 rounded-[26px] border border-[#F4F0D8]/16 bg-gradient-to-r from-[#1D1606] to-[#140F03] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FAF6A5]/50"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl border border-[#FAF6A5]/25 bg-[#FAF6A5]/10 text-[#FAF6A5]">
                  <Phone aria-hidden="true" className="size-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A1996C]">
                    Phone
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#F4F0D8] transition-colors group-hover:text-[#FAF6A5] sm:text-base">
                    {person.phone}
                  </p>
                </div>
                <ArrowUpRight
                  aria-hidden="true"
                  className="ml-auto size-4 shrink-0 text-[#BDB698] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#FAF6A5]"
                />
              </a>

              {/* Location */}
              <div className="flex items-center gap-4 rounded-[26px] border border-[#F4F0D8]/16 bg-gradient-to-r from-[#1D1606] to-[#140F03] p-5">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl border border-[#FAF6A5]/25 bg-[#FAF6A5]/10 text-[#FAF6A5]">
                  <MapPin aria-hidden="true" className="size-5" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A1996C]">
                    Location
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#F4F0D8] sm:text-base">
                    {person.location}
                  </p>
                </div>
              </div>

              {/* Social Links + Resume Download */}
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={person.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="LinkedIn profile"
                  className="group inline-flex items-center gap-3 rounded-2xl border border-[#F4F0D8]/18 bg-[#1A1405] px-5 py-3.5 text-sm font-semibold text-[#F4F0D8] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FAF6A5]/60 hover:text-[#FAF6A5]"
                >
                  <LinkedinIcon aria-hidden="true" className="size-4" />
                  LinkedIn
                </a>
                <a
                  href={person.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="GitHub profile"
                  className="group inline-flex items-center gap-3 rounded-2xl border border-[#F4F0D8]/18 bg-[#1A1405] px-5 py-3.5 text-sm font-semibold text-[#F4F0D8] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FAF6A5]/60 hover:text-[#FAF6A5]"
                >
                  <GithubIcon aria-hidden="true" className="size-4" />
                  GitHub
                </a>
                <a
                  href={person.resumeUrl}
                  download
                  className="group inline-flex items-center gap-2.5 rounded-2xl border border-[#FAF6A5]/35 bg-[#FAF6A5]/10 px-5 py-3.5 text-sm font-semibold text-[#FAF6A5] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FAF6A5]/20"
                >
                  <Download aria-hidden="true" className="size-4" />
                  Download Resume
                </a>
              </div>
            </div>
          </FadeIn>

          {/* Right: Working Validated Contact Form */}
          <FadeIn delay={0.14} y={24}>
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-[32px] border border-[#F4F0D8]/18 bg-gradient-to-b from-[#1D1606] to-[#140F03] p-6 shadow-[0_28px_70px_rgba(0,0,0,0.6)] sm:p-9"
            >
              <h3 className="font-display text-xl font-extrabold uppercase tracking-wide text-[#F4F0D8]">
                Send a Message
              </h3>
              <p className="mt-1.5 text-sm text-[#BDB698]">
                Fill out the form below and I&apos;ll get back to you.
              </p>

              <div className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A1996C]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="mt-2 w-full rounded-2xl border border-[#F4F0D8]/16 bg-[#120D02] px-4 py-3.5 text-sm text-[#F4F0D8] placeholder:text-[#BDB698]/50 outline-none transition-colors focus:border-[#FAF6A5]"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-[#FC7A16]">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A1996C]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    className="mt-2 w-full rounded-2xl border border-[#F4F0D8]/16 bg-[#120D02] px-4 py-3.5 text-sm text-[#F4F0D8] placeholder:text-[#BDB698]/50 outline-none transition-colors focus:border-[#FAF6A5]"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-[#FC7A16]">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A1996C]"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Project discussion"
                    className="mt-2 w-full rounded-2xl border border-[#F4F0D8]/16 bg-[#120D02] px-4 py-3.5 text-sm text-[#F4F0D8] placeholder:text-[#BDB698]/50 outline-none transition-colors focus:border-[#FAF6A5]"
                  />
                  {errors.subject && (
                    <p className="mt-1.5 text-xs text-[#FC7A16]">
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A1996C]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project…"
                    className="mt-2 w-full resize-none rounded-2xl border border-[#F4F0D8]/16 bg-[#120D02] px-4 py-3.5 text-sm text-[#F4F0D8] placeholder:text-[#BDB698]/50 outline-none transition-colors focus:border-[#FAF6A5]"
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-[#FC7A16]">
                      {errors.message}
                    </p>
                  )}
                </div>
              </div>

              <button
                type="submit"
                className="echo-cta mt-7 inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full px-9 py-4 font-display text-xs font-bold uppercase tracking-[0.16em] transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98] sm:w-auto"
              >
                Send Message
                <Send aria-hidden="true" className="size-4" />
              </button>

              {submitted && (
                <p className="mt-4 text-sm font-medium text-[#FAF6A5]">
                  Your email app should open with the message. If it doesn&apos;t,
                  you can email me directly.
                </p>
              )}
            </form>
          </FadeIn>
        </div>
      </Container>
    </section>
  )
}
