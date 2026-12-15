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
      <span className="relative grid size-10 place-items-center rounded-full bg-orange font-serif text-sm font-bold text-white transition-transform duration-300 group-hover:scale-105 group-hover:rotate-6">
        RK
      </span>
      <span className="hidden flex-col leading-none sm:flex">
        <span className="text-sm font-bold tracking-tight text-charcoal">
          Rohit Kumar
        </span>
        <span className="mt-0.5 text-[11px] font-medium text-muted">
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
    const onScroll = () => setScrolled(window.scrollY > 12)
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

  const pressable = reduceMotion
    ? {}
    : {
        whileHover: { y: -2, scale: 1.03 },
        whileTap: { scale: 0.97 },
        transition: { duration: 0.2, ease: EASE },
      }

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-500',
          scrolled
            ? 'border-b border-beige/60 bg-cream/90 shadow-sm backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent',
        )}
      >
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: -16 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: EASE }}
        >
          <Container>
            <div className="flex h-[72px] items-center justify-between gap-4">
              <Brand />

              <nav
                aria-label="Primary navigation"
                className="hidden items-center gap-1 lg:flex"
              >
                {nav.map((item, index) => {
                  const isActive = activeId === item.href.slice(1)
                  return (
                    <motion.a
                      key={item.href}
                      href={item.href}
                      aria-current={isActive ? 'location' : undefined}
                      initial={reduceMotion ? false : { opacity: 0, y: -12 }}
                      animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.5,
                        delay: 0.22 + index * 0.06,
                        ease: EASE,
                      }}
                      className={cn(
                        'group relative rounded-full px-4 py-2 text-sm font-medium transition-all duration-300',
                        isActive
                          ? 'text-orange'
                          : 'text-charcoal/70 hover:text-orange',
                      )}
                    >
                      {item.label}
                      {!isActive && (
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-4 bottom-0 h-px origin-center scale-x-0 bg-orange/50 transition-transform duration-300 group-hover:scale-x-100"
                        />
                      )}
                      {isActive && (
                        <motion.span
                          layoutId="nav-indicator"
                          aria-hidden="true"
                          className="absolute -bottom-0.5 left-1/2 h-0.5 w-5 -translate-x-1/2 rounded-full bg-orange"
                          transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        />
                      )}
                    </motion.a>
                  )
                })}
              </nav>

              <div className="flex items-center gap-3">
                <motion.a
                  href="#contact"
                  {...pressable}
                  className="group hidden items-center gap-2 rounded-full bg-orange px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-charcoal hover:shadow-lg sm:inline-flex"
                >
                  Let&apos;s Talk
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </motion.a>

                <motion.button
                  ref={menuButtonRef}
                  type="button"
                  onClick={() => setMenuOpen(true)}
                  aria-expanded={menuOpen}
                  aria-controls="mobile-menu"
                  aria-label="Open navigation menu"
                  {...(reduceMotion
                    ? {}
                    : { whileTap: { scale: 0.94 }, transition: { duration: 0.18 } })}
                  className="grid size-11 place-items-center rounded-full border border-beige bg-white text-charcoal transition-colors hover:border-orange hover:text-orange lg:hidden"
                >
                  <Menu aria-hidden="true" className="size-5" />
                </motion.button>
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
            className="fixed inset-0 z-[80] flex flex-col overflow-hidden bg-cream lg:hidden"
            initial={reduceMotion ? false : { opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduceMotion ? { opacity: 1 } : { opacity: 0, x: '100%' }}
            transition={{ duration: 0.35, ease: EASE }}
          >
            <Container className="flex h-[72px] shrink-0 items-center justify-between border-b border-beige">
              <Brand />
              <motion.button
                type="button"
                onClick={closeMenu}
                aria-label="Close navigation menu"
                {...(reduceMotion
                  ? {}
                  : { whileTap: { scale: 0.94 }, transition: { duration: 0.18 } })}
                className="grid size-11 place-items-center rounded-full border border-beige bg-white text-charcoal transition-colors hover:border-orange hover:text-orange"
              >
                <X aria-hidden="true" className="size-5" />
              </motion.button>
            </Container>

            <Container className="flex flex-1 flex-col justify-between overflow-y-auto py-8">
              <nav aria-label="Mobile navigation" className="mt-4">
                <ul className="space-y-2">
                  {nav.map((item, index) => (
                    <motion.li
                      key={item.href}
                      initial={reduceMotion ? false : { opacity: 0, x: 20 }}
                      animate={reduceMotion ? undefined : { opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.4,
                        delay: 0.08 + index * 0.06,
                        ease: EASE,
                      }}
                    >
                      <a
                        href={item.href}
                        onClick={closeMenu}
                        className="group flex items-center justify-between rounded-2xl px-4 py-4 transition-colors hover:bg-beige/50"
                      >
                        <span className="font-serif text-2xl font-semibold text-charcoal transition-colors group-hover:text-orange">
                          {item.label}
                        </span>
                        <ArrowUpRight
                          aria-hidden="true"
                          className="size-5 text-muted transition-all duration-300 group-hover:text-orange group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </nav>

              <div className="mt-8 space-y-3 border-t border-beige pt-6">
                <p className="flex items-center gap-2 text-sm font-medium text-orange">
                  <span className="size-2 rounded-full bg-orange animate-pulse" />
                  {person.status}
                </p>
                <a
                  href={`mailto:${person.email}`}
                  className="block text-sm text-muted transition-colors hover:text-orange"
                >
                  {person.email}
                </a>
                <a
                  href={`tel:${person.phoneHref}`}
                  className="block text-sm text-muted transition-colors hover:text-orange"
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
