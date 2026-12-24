import { useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Download, Mail, MapPin, Phone, X } from 'lucide-react'
import { portfolio } from '../data/portfolio'
import { ContactButton } from './ContactButton'

interface ContactModalProps {
  isOpen: boolean
  onClose: () => void
}

export function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const { person } = portfolio
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const mailto = `mailto:${person.email}?subject=${encodeURIComponent(
      `Portfolio Inquiry from ${name}`,
    )}&body=${encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`,
    )}`
    window.location.href = mailto

    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setName('')
      setEmail('')
      setMessage('')
      onClose()
    }, 1600)
  }

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
            className="relative w-full max-w-lg rounded-[32px] border-2 border-[#D7E2EA]/40 bg-[#0C0C0C] p-6 sm:p-8 text-[#D7E2EA]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close contact dialog"
              className="absolute right-5 top-5 rounded-full p-2 text-[#D7E2EA]/70 hover:text-[#D7E2EA] hover:bg-[#D7E2EA]/10 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-2">
              <Mail className="w-5 h-5 text-[#BBCCD7]" />
              <span className="text-xs uppercase tracking-widest text-[#D7E2EA]/70">
                Get in touch with {person.name}
              </span>
            </div>

            <h3 className="hero-heading text-3xl sm:text-4xl font-black uppercase tracking-tight mb-4">
              Let&apos;s Talk
            </h3>

            {/* Direct Info */}
            <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-[#D7E2EA]/75 mb-5">
              <a
                href={`mailto:${person.email}`}
                className="inline-flex items-center gap-1.5 hover:text-white"
              >
                <Mail className="w-3.5 h-3.5" />
                {person.email}
              </a>
              <a
                href={`tel:${person.phoneHref}`}
                className="inline-flex items-center gap-1.5 hover:text-white"
              >
                <Phone className="w-3.5 h-3.5" />
                {person.phone}
              </a>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" />
                {person.location}
              </span>
            </div>

            {submitted ? (
              <div className="py-10 flex flex-col items-center text-center gap-3">
                <div className="w-12 h-12 rounded-full bg-[#7621B0]/30 border border-[#D7E2EA]/40 flex items-center justify-center">
                  <Check className="w-6 h-6 text-white" />
                </div>
                <p className="text-lg font-medium uppercase tracking-wide">
                  Opening Mail App
                </p>
                <p className="text-sm font-light text-[#D7E2EA]/70">
                  Thanks for reaching out to {person.name}.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="YOUR NAME"
                  className="w-full rounded-2xl border border-[#D7E2EA]/25 bg-white/5 px-4 py-3 text-sm text-[#D7E2EA] placeholder:text-[#D7E2EA]/40 focus:border-[#D7E2EA] focus:outline-none"
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="YOUR EMAIL"
                  className="w-full rounded-2xl border border-[#D7E2EA]/25 bg-white/5 px-4 py-3 text-sm text-[#D7E2EA] placeholder:text-[#D7E2EA]/40 focus:border-[#D7E2EA] focus:outline-none"
                />
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="TELL ME ABOUT YOUR PROJECT OR OPPORTUNITY..."
                  className="w-full rounded-2xl border border-[#D7E2EA]/25 bg-white/5 px-4 py-3 text-sm text-[#D7E2EA] placeholder:text-[#D7E2EA]/40 focus:border-[#D7E2EA] focus:outline-none resize-none"
                />
                <div className="pt-2 flex items-center justify-between gap-3">
                  <a
                    href={person.resumeUrl}
                    download
                    className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#D7E2EA]/75 hover:text-white transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    Resume PDF
                  </a>
                  <ContactButton type="submit" label="Send Message" />
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
