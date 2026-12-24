import { motion, useReducedMotion } from 'framer-motion'

/**
 * Clean, modern visual emblem for the hero section in the Keyvo
 * white-and-mint-green aesthetic. Respects reduced motion.
 */
export function HeroScene() {
  const reduceMotion = useReducedMotion()

  const nodes = [
    { label: '</>', x: 8, y: 10, delay: 0, size: 54 },
    { label: '{ }', x: 78, y: 14, delay: 0.5, size: 50 },
    { label: 'JS', x: 82, y: 72, delay: 1.0, size: 48 },
    { label: 'UI', x: 8, y: 74, delay: 1.5, size: 46 },
    { label: 'API', x: 46, y: -2, delay: 0.8, size: 46 },
  ]

  return (
    <div className="relative mx-auto w-full max-w-[500px]" aria-hidden="true">
      {/* Soft mint aura */}
      <div className="pointer-events-none absolute inset-4 -z-10 rounded-full bg-mint blur-3xl" />

      <div className="relative aspect-square w-full">
        {/* Subtle concentric rings */}
        <div className="absolute -inset-2 rounded-full border border-dashed border-accent/80 sm:-inset-4" />
        <div className="absolute inset-6 rounded-full border border-border bg-white/40 sm:inset-8" />

        {/* Main RK emblem */}
        <div className="absolute inset-[15%]">
          <div className="float-slow relative h-full w-full overflow-hidden rounded-full border-[6px] border-white shadow-[0_24px_60px_rgba(7,85,43,0.16)]">
            <div className="profile-gradient flex h-full w-full items-center justify-center">
              <div className="text-center">
                <span className="font-display text-6xl font-extrabold tracking-tight text-white sm:text-7xl lg:text-8xl">
                  RK
                </span>
                <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.32em] text-accent sm:text-xs">
                  Full Stack Developer
                </p>
              </div>
            </div>
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_28%_22%,rgba(168,232,177,0.28),transparent_48%)]" />
          </div>
        </div>

        {/* Floating tech nodes */}
        {nodes.map((n) => (
          <motion.div
            key={n.label}
            className="absolute grid place-items-center rounded-2xl border border-border bg-white font-mono text-xs font-bold text-forest shadow-[0_10px_28px_rgba(7,85,43,0.08)]"
            style={{
              left: `${n.x}%`,
              top: `${n.y}%`,
              width: n.size,
              height: n.size,
            }}
            animate={reduceMotion ? undefined : { y: [0, -7, 0] }}
            transition={
              reduceMotion
                ? undefined
                : {
                    duration: 4.8 + n.delay,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: n.delay,
                  }
            }
          >
            <span>{n.label}</span>
          </motion.div>
        ))}

        {/* Floating badge - top right */}
        <motion.div
          className="absolute right-0 top-[10%] rounded-2xl border border-border bg-white px-3.5 py-2.5 shadow-[0_12px_30px_rgba(16,27,20,0.07)] sm:-right-2 sm:px-4 sm:py-3"
          animate={reduceMotion ? undefined : { y: [0, -5, 0] }}
          transition={
            reduceMotion
              ? undefined
              : { duration: 4.5, repeat: Infinity, ease: 'easeInOut' }
          }
        >
          <p className="text-[11px] font-medium text-muted sm:text-xs">Experience</p>
          <p className="mt-0.5 font-display text-base font-bold text-ink sm:text-lg">
            Student
          </p>
        </motion.div>

        {/* Floating badge - bottom left */}
        <motion.div
          className="absolute bottom-[10%] left-0 rounded-2xl border border-accent/70 bg-white px-3.5 py-2.5 shadow-[0_12px_30px_rgba(7,85,43,0.08)] sm:-left-2 sm:px-4 sm:py-3"
          animate={reduceMotion ? undefined : { y: [0, -6, 0] }}
          transition={
            reduceMotion
              ? undefined
              : { duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }
          }
        >
          <p className="text-[11px] font-medium text-muted sm:text-xs">Focus</p>
          <p className="mt-0.5 font-display text-base font-bold text-forest sm:text-lg">
            MERN Stack
          </p>
        </motion.div>

        {/* Bottom accent pill */}
        <motion.div
          className="absolute -bottom-2 left-1/2 hidden -translate-x-1/2 items-center gap-2 rounded-full border border-border bg-white px-4 py-2 shadow-[0_10px_25px_rgba(16,27,20,0.06)] sm:flex"
          animate={reduceMotion ? undefined : { y: [0, -4, 0] }}
          transition={
            reduceMotion
              ? undefined
              : { duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }
          }
        >
          <span className="size-2 rounded-full bg-forest shadow-[0_0_8px_rgba(7,85,43,0.45)]" />
          <span className="text-xs font-semibold text-ink">
            Building modern web apps
          </span>
        </motion.div>
      </div>
    </div>
  )
}
