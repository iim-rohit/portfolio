function MarqueeGroup({
  items,
  duplicate = false,
}: {
  items: string[]
  duplicate?: boolean
}) {
  return (
    <div
      aria-hidden={duplicate || undefined}
      className="marquee-group flex shrink-0 items-center whitespace-nowrap"
    >
      {items.map((item) => (
        <div
          key={item}
          className="flex items-center gap-8 pr-8 text-sm font-semibold uppercase tracking-[0.15em] sm:text-base"
        >
          <span>{item}</span>
          <span
            aria-hidden="true"
            className="size-2 rounded-full bg-orange/40"
          />
        </div>
      ))}
    </div>
  )
}

const MARQUEE_ITEMS = [
  'Web Development',
  'React.js',
  'JavaScript',
  'Full Stack',
  'Responsive Design',
  'Problem Solving',
  'MERN Stack',
  'Creative Solutions',
]

export function TechMarquee() {
  return (
    <section
      aria-label="Technologies and focus areas"
      className="relative overflow-hidden border-y border-beige/60 bg-beige/30 py-4"
    >
      <div className="marquee">
        <div className="marquee-track">
          <MarqueeGroup items={MARQUEE_ITEMS} />
          <MarqueeGroup items={MARQUEE_ITEMS} duplicate />
        </div>
      </div>
    </section>
  )
}
