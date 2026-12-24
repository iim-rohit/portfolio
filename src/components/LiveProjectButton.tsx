import type { AnchorHTMLAttributes } from 'react'

interface LiveProjectButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  label?: string
}

export function LiveProjectButton({
  label = 'Live Project',
  href = '#projects',
  className = '',
  ...props
}: LiveProjectButtonProps) {
  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] font-medium uppercase tracking-widest px-8 py-3 sm:px-10 sm:py-3.5 text-sm sm:text-base transition-colors duration-200 hover:bg-[#D7E2EA]/10 ${className}`}
      {...props}
    >
      {label}
    </a>
  )
}
