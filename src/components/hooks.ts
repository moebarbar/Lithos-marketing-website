import { useEffect, useRef, useState } from 'react'

const reduceMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Fires once when the element first scrolls into view. */
export function useInView<T extends HTMLElement = HTMLDivElement>(threshold = 0.3) {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          io.disconnect()
        }
      },
      { threshold },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [threshold])
  return { ref, inView }
}

/** Eased 0 → target count, started when `active` becomes true. */
export function useCountUp(target: number, active: boolean, duration = 1700) {
  const [value, setValue] = useState(0)
  useEffect(() => {
    if (!active) return
    if (reduceMotion()) {
      setValue(target)
      return
    }
    let raf = 0
    const start = performance.now()
    const tick = (now: number) => {
      // Clamp to [0,1]: rAF's frame timestamp can precede `start`, which would
      // otherwise produce a negative value on the first frame.
      const t = Math.min(1, Math.max(0, (now - start) / duration))
      const eased = 1 - Math.pow(1 - t, 3)
      setValue(target * eased)
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [target, active, duration])
  return value
}

/** Scroll-linked vertical parallax offset (px) centered on the element. */
export function useParallax<T extends HTMLElement = HTMLDivElement>(factor = 0.18) {
  const ref = useRef<T>(null)
  const [offset, setOffset] = useState(0)
  useEffect(() => {
    if (reduceMotion()) return
    let raf = 0
    const update = () => {
      raf = 0
      const el = ref.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const fromCenter = rect.top + rect.height / 2 - window.innerHeight / 2
      setOffset(-fromCenter * factor)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [factor])
  return { ref, offset }
}
