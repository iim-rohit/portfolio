import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { portfolio } from '../data/portfolio'
import { useActiveSection } from '../hooks/useActiveSection'
import { cn } from '../lib/cn'
import { EASE } from '../lib/motion'
import { Container } from './Container'

const SECTION_IDS = ['home', 'about', 'skills', 'projects', 'journey', 'contact'] as const

function Brand() {
  return (
    <a
      href="#home"
      aria-label="Rohit Kumar — back to top"
      className="group inline-flex items-center gap-3"
    >
      <span className="echo-cta relative grid size-10 place-items-center rounded-full font-display text-xs font-black tracking-tight text-[#120D02] transition-transform duration-300 group-hover:scale-105">
        RK
      </span>
      <span className="hidden flex-col leading-none sm:flex">
        <span className="font-display text-sm font-bold uppercase tracking-[0.14em] text-[#F4F0D8]">
          Rohit Kumar
        </span>
        <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.2em] text-[#BDB698]">
          Full Stack Developer
        </span>
      </span>
    </a>
  )
}

export function Navbar() {
  const { nav, person } = portfolio
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const activeId = useActiveSection(SECTION_IDS)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const menuPanelRef = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 1024px)')
    const onChange = () => {
      if (mediaQuery.matches) setMenuOpen(false)
    }
    mediaQuery.addEventListener('change', onChange)
    return () => mediaQuery.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if (!menuOpen) return undefined

    const previouslyFocused = document.activeElement as HTMLElement | null
    const panel = menuPanelRef.current
    const focusable = panel?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled])',
    )
    const first = focusable?.[0]
    const last = focusable?.[focusable.length - 1]
    const originalOverflow = document.body.style.overflow

    document.body.style.overflow = 'hidden'
    first?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        return
      }
      if (event.key !== 'Tab' || !first || !last) return
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = originalOverflow
      previouslyFocused?.focus()
    }
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-300',
          scrolled
            ? 'border-b border-[#F4F0D8]/12 bg-[#120D02]/90 shadow-[0_10px_40px_rgba(0,0,0,0.55)] backdrop-blur-xl'
            : 'border-b border-transparent bg-[#120D02]/45 backdrop-blur-md',
        )}
      >
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: -14 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
        >
          <Container>
            <div className="flex h-[78px] items-center justify-between gap-4">
              <Brand />

              <nav
                aria-label="Primary navigation"
                className="hidden items-center gap-6 lg:flex xl:gap-8"
              >
                {nav.map((item) => {
                  const isActive = activeId === item.href.slice(1)
                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      aria-current={isActive ? 'location' : undefined}
                      className={cn(
                        'relative py-2 text-xs font-medium uppercase tracking-[0.2em] transition-opacity duration-200 hover:opacity-70',
                        isActive ? 'text-[#FAF6A5]' : 'text-[#F4F0D8]/85',
                      )}
                    >
                      {item.label}
                      {isActive && (
                        <motion.span
                          layoutId="echo-nav-indicator"
                          aria-hidden="true"
                          className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#A1996C] via-[#EDE951] to-[#FC7A16]"
                          transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        />
                      )}
                    </a>
                  )
                })}
              </nav>

              <div className="flex items-center gap-3">
                <a
                  href="#contact"
                  className="echo-cta group hidden items-center gap-1.5 rounded-full px-5 py-2.5 font-display text-xs font-bold uppercase tracking-[0.14em] transition-transform duration-200 hover:scale-[1.03] active:scale-[0.97] sm:inline-flex"
                >
                  Contact Me
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>

                <button
                  ref={menuButtonRef}
                  type="button"
                  onClick={() => setMenuOpen(true)}
                  aria-expanded={menuOpen}
                  aria-controls="mobile-menu"
                  aria-label="Open navigation menu"
                  className="grid size-11 place-items-center rounded-full border border-[#F4F0D8]/20 bg-[#1A1405] text-[#F4F0D8] transition-colors hover:border-[#FAF6A5]/60 hover:text-[#FAF6A5] lg:hidden"
                >
                  <Menu aria-hidden="true" className="size-5" />
                </button>
              </div>
            </div>
          </Container>
        </motion.div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            ref={menuPanelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="fixed inset-0 z-[80] flex flex-col overflow-hidden bg-[#120D02] lg:hidden"
            initial={reduceMotion ? false : { opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduceMotion ? { opacity: 1 } : { opacity: 0, x: '100%' }}
            transition={{ duration: 0.32, ease: EASE }}
          >
            <Container className="flex h-[78px] shrink-0 items-center justify-between border-b border-[#F4F0D8]/12">
              <Brand />
              <button
                type="button"
                onClick={closeMenu}
                aria-label="Close navigation menu"
                className="grid size-11 place-items-center rounded-full border border-[#F4F0D8]/20 bg-[#1A1405] text-[#F4F0D8] transition-colors hover:border-[#FAF6A5]/60 hover:text-[#FAF6A5]"
              >
                <X aria-hidden="true" className="size-5" />
              </button>
            </Container>

            <Container className="flex flex-1 flex-col justify-between overflow-y-auto py-8">
              <nav aria-label="Mobile navigation" className="mt-2">
                <ul className="space-y-2">
                  {nav.map((item, index) => (
                    <motion.li
                      key={item.href}
                      initial={reduceMotion ? false : { opacity: 0, x: 20 }}
                      animate={reduceMotion ? undefined : { opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.35,
                        delay: 0.05 + index * 0.04,
                        ease: EASE,
                      }}
                    >
                      <a
                        href={item.href}
                        onClick={closeMenu}
                        className="group flex items-center justify-between rounded-2xl border border-transparent px-4 py-4 transition-colors hover:border-[#F4F0D8]/15 hover:bg-[#1A1405]"
                      >
                        <span className="echo-heading font-display text-2xl font-black uppercase tracking-tight">
                          {item.label}
                        </span>
                        <ArrowUpRight
                          aria-hidden="true"
                          className="size-5 text-[#BDB698] transition-all duration-200 group-hover:text-[#FAF6A5] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </nav>

              <div className="mt-8 space-y-3 border-t border-[#F4F0D8]/12 pt-6">
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#FAF6A5]">
                  <span className="size-2 rounded-full bg-[#EDE951] pulse-soft" />
                  {person.status}
                </p>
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
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
