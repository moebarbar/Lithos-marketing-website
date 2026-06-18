import { useEffect, useRef, useState, type ElementType, type ReactNode } from 'react'

interface RevealProps {
  children: ReactNode
  /** Which hero keyframe to use — matches the homepage entrance language. */
  variant?: 'fade' | 'reveal'
  /** Seconds of stagger delay. */
  delay?: number
  className?: string
  /** Render as a different element (e.g. 'li', 'section'). */
  as?: ElementType
}

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Fires the shared hero entrance animations (heroReveal / heroFadeUp) the first
 * time an element scrolls into view. Used across every page so the motion
 * language stays identical from the homepage down.
 */
export default function Reveal({
  children,
  variant = 'fade',
  delay = 0,
  className = '',
  as: Tag = 'div',
}: RevealProps) {
  const ref = useRef<HTMLElement>(null)
  const [shown, setShown] = useState(prefersReducedMotion())

  useEffect(() => {
    if (shown) return
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true)
          io.disconnect()
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -60px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [shown])

  return (
    <Tag
      ref={ref}
      className={`${shown ? `hero-anim hero-${variant}` : 'opacity-0'} ${className}`}
      style={shown ? { animationDelay: `${delay}s` } : undefined}
    >
      {children}
    </Tag>
  )
}
