import {
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './SocialIcons'
import { motion, useReducedMotion } from 'framer-motion'
import { type FormEvent, useState } from 'react'
import { portfolio } from '../data/portfolio'
import { EASE } from '../lib/motion'
import { Container } from './Container'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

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
  const reduceMotion = useReducedMotion()

  const pressable = reduceMotion
    ? {}
    : {
        whileHover: { y: -2, scale: 1.02 },
        whileTap: { scale: 0.97 },
        transition: { duration: 0.2, ease: EASE },
      }

  const socialGesture = reduceMotion
    ? {}
    : {
        whileHover: { y: -2, scale: 1.05 },
        whileTap: { scale: 0.96 },
        transition: { duration: 0.22, ease: EASE },
      }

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
    setSubmitted(true)
    setFormData({ name: '', email: '', subject: '', message: '' })
    setErrors({})
    setTimeout(() => setSubmitted(false), 5000)
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative overflow-hidden bg-dark py-24 sm:py-32"
    >
      {/* Decorative elements */}
      <div
        aria-hidden="true"
        className="absolute left-0 top-0 size-[400px] rounded-full bg-orange/5 blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="absolute right-0 bottom-0 size-[300px] rounded-full bg-orange/5 blur-[80px]"
      />

      <Container className="relative">
        <Reveal>
          <SectionHeading
            eyebrow="Get In Touch"
            title={
              <span className="text-white">
                Have a Project in Mind?{' '}
                <span className="text-orange">
                  Let&apos;s Build Something Together.
                </span>
              </span>
            }
            titleId="contact-title"
            center
          />
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-14">
          {/* Contact info cards */}
          <Reveal delay={0.05}>
            <div className="space-y-4">
              {/* Email */}
              <a
                href={`mailto:${person.email}`}
                className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm transition-all duration-300 hover:border-orange/40 hover:bg-white/10"
              >
                <span className="grid size-12 place-items-center rounded-xl bg-orange/15 text-orange">
                  <Mail aria-hidden="true" className="size-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-white/50">
                    Email
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-white transition-colors group-hover:text-orange">
                    {person.email}
                  </p>
                </div>
                <ArrowUpRight
                  aria-hidden="true"
                  className="ml-auto size-4 text-white/30 transition-all duration-200 group-hover:text-orange group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>

              {/* Phone */}
              <a
                href={`tel:${person.phoneHref}`}
                className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm transition-all duration-300 hover:border-orange/40 hover:bg-white/10"
              >
                <span className="grid size-12 place-items-center rounded-xl bg-orange/15 text-orange">
                  <Phone aria-hidden="true" className="size-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-white/50">
                    Phone
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-white transition-colors group-hover:text-orange">
                    {person.phone}
                  </p>
                </div>
                <ArrowUpRight
                  aria-hidden="true"
                  className="ml-auto size-4 text-white/30 transition-all duration-200 group-hover:text-orange group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>

              {/* Location */}
              <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
                <span className="grid size-12 place-items-center rounded-xl bg-orange/15 text-orange">
                  <MapPin aria-hidden="true" className="size-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-white/50">
                    Location
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-white">
                    {person.location}
                  </p>
                </div>
              </div>

              {/* Social links */}
              <div className="flex gap-3 pt-2">
                <motion.a
                  href={person.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="LinkedIn profile"
                  {...socialGesture}
                  className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-3 backdrop-blur-sm transition-all duration-300 hover:border-orange/40 hover:bg-white/10"
                >
                  <LinkedinIcon
                    aria-hidden="true"
                    className="size-5 text-white/50 transition-colors group-hover:text-orange"
                  />
                  <span className="text-sm font-medium text-white/70 group-hover:text-white">
                    LinkedIn
                  </span>
                </motion.a>
                <motion.a
                  href={person.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="GitHub profile"
                  {...socialGesture}
                  className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-3 backdrop-blur-sm transition-all duration-300 hover:border-orange/40 hover:bg-white/10"
                >
                  <GithubIcon
                    aria-hidden="true"
                    className="size-5 text-white/50 transition-colors group-hover:text-orange"
                  />
                  <span className="text-sm font-medium text-white/70 group-hover:text-white">
                    GitHub
                  </span>
                </motion.a>
              </div>
            </div>
          </Reveal>

          {/* Contact form */}
          <Reveal delay={0.1}>
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm sm:p-8"
            >
              <h3 className="text-lg font-bold text-white">Send a Message</h3>
              <p className="mt-1 text-sm text-white/50">
                Fill out the form below and I&apos;ll get back to you.
              </p>

              <div className="mt-6 space-y-4">
                {/* Name */}
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-white/60"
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
                    className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none transition-colors focus:border-orange"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-red-400">{errors.name}</p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-white/60"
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
                    className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none transition-colors focus:border-orange"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-400">{errors.email}</p>
                  )}
                </div>

                {/* Subject */}
                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-semibold uppercase tracking-wider text-white/60"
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
                    className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none transition-colors focus:border-orange"
                  />
                  {errors.subject && (
                    <p className="mt-1 text-xs text-red-400">{errors.subject}</p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold uppercase tracking-wider text-white/60"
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
                    className="mt-2 w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none transition-colors focus:border-orange"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-red-400">
                      {errors.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Submit */}
              <motion.button
                type="submit"
                {...pressable}
                className="mt-6 inline-flex w-full items-center justify-center gap-3 rounded-full bg-orange px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-orange/20 transition-all duration-300 hover:bg-white hover:text-charcoal hover:shadow-white/20 sm:w-auto"
              >
                Send Message
                <Send aria-hidden="true" className="size-4" />
              </motion.button>

              {submitted && (
                <p className="mt-4 text-sm font-medium text-green-400">
                  ✓ Message sent successfully! I&apos;ll get back to you soon.
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
