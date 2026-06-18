import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'

/** Small uppercase terracotta label that opens most sections. */
export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#e8702a]">
      <span className="h-px w-6 bg-[#e8702a]/60" />
      {children}
    </span>
  )
}

/**
 * Section heading. Wrap words in <i> inside `children` to render them in
 * Playfair italic — the brand's display accent.
 */
export function SectionTitle({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <h2
      className={`text-white leading-[1.02] text-4xl sm:text-5xl md:text-6xl tracking-[-0.04em] [&_i]:font-playfair [&_i]:italic [&_i]:font-normal ${className}`}
    >
      {children}
    </h2>
  )
}

type ButtonProps = {
  children: ReactNode
  to?: string
  href?: string
  type?: 'button' | 'submit'
  className?: string
}

/** Terracotta pill — the primary call to action everywhere. */
export function PrimaryButton({ children, to, href, type = 'button', className = '' }: ButtonProps) {
  const cls = `inline-flex items-center justify-center gap-2 bg-[#e8702a] hover:bg-[#d2611f] text-white text-sm font-medium px-7 py-3 rounded-full transition-all hover:scale-[1.03] active:scale-95 hover:shadow-lg hover:shadow-[#e8702a]/30 ${className}`
  if (to) return <Link to={to} className={cls}>{children}</Link>
  if (href) return <a href={href} className={cls}>{children}</a>
  return <button type={type} className={cls}>{children}</button>
}

/** Glassy ghost pill for secondary actions. */
export function GhostButton({ children, to, href, className = '' }: ButtonProps) {
  const cls = `inline-flex items-center justify-center gap-2 border border-white/25 bg-white/5 hover:bg-white/10 text-white text-sm font-medium px-7 py-3 rounded-full transition-all hover:scale-[1.03] active:scale-95 backdrop-blur-md ${className}`
  if (to) return <Link to={to} className={cls}>{children}</Link>
  if (href) return <a href={href} className={cls}>{children}</a>
  return <button className={cls}>{children}</button>
}
