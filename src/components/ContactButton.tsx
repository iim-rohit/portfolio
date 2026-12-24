import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react'
import { ArrowUpRight } from 'lucide-react'

type ContactButtonProps = {
  label?: string
  className?: string
  showArrow?: boolean
} & (
  | ({ href: string } & AnchorHTMLAttributes<HTMLAnchorElement>)
  | ({ href?: undefined } & ButtonHTMLAttributes<HTMLButtonElement>)
)

export function ContactButton({
  label = 'Contact Me',
  className = '',
  showArrow = true,
  ...props
}: ContactButtonProps) {
  const baseClass = `echo-cta group inline-flex items-center justify-center gap-2.5 rounded-full font-display font-bold uppercase tracking-[0.14em] px-8 py-3.5 sm:px-10 sm:py-4 text-xs sm:text-sm cursor-pointer transition-all duration-200 hover:scale-[1.03] active:scale-[0.97] ${className}`

  const content = (
    <>
      <span>{label}</span>
      {showArrow && (
        <ArrowUpRight
          aria-hidden="true"
          className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      )}
    </>
  )

  if ('href' in props && props.href) {
    const { href, ...anchorProps } = props
    return (
      <a href={href} className={baseClass} {...anchorProps}>
        {content}
      </a>
    )
  }

  const { type = 'button', ...buttonProps } =
    props as ButtonHTMLAttributes<HTMLButtonElement>
  return (
    <button type={type} className={baseClass} {...buttonProps}>
      {content}
    </button>
  )
}
