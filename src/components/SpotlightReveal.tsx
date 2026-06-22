import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react'

/** [offset 0–1, alpha 0–1] stops for the spotlight's radial gradient. */
type GradientStop = [number, number]

const DEFAULT_STOPS: GradientStop[] = [
  [0, 1],
  [0.4, 1],
  [0.6, 0.75],
  [0.75, 0.4],
  [0.88, 0.12],
  [1, 0],
]

interface SpotlightRevealProps {
  /** Bottom image, always visible. */
  baseImage: string
  /** Top image, revealed only inside the cursor spotlight. */
  revealImage: string
  /** Spotlight radius in px. */
  radius?: number
  /** Trailing ease, 0–1 (lower = laggier follow). 1 = instant. */
  easing?: number
  /** Softness profile of the spotlight; [offset, alpha] pairs. */
  gradientStops?: GradientStop[]
  /** Classes for the <section> (sizing/background, e.g. "h-screen bg-black"). */
  className?: string
  /** Inline styles for the <section> (e.g. { height: '100dvh' }). */
  style?: CSSProperties
  /** Extra classes for the base-image layer (e.g. "hero-zoom"). */
  baseClassName?: string
  /** Overlay content (headings, paragraphs, …). Position it yourself. */
  children?: ReactNode
  /**
   * On load, automatically sweep the spotlight across the frame once to
   * showcase the reveal, then hand control to the cursor on first move.
   */
  autoIntro?: boolean
}

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * A cursor-following spotlight that reveals a second image through a soft
 * circular mask laid over a base image.
 *
 * How it works: a hidden <canvas> draws a radial-gradient circle at the
 * (smoothed) cursor position; that drawing is exported and applied as a CSS
 * mask on the reveal layer, so the top image only shows inside the glow.
 *
 * @example
 * <SpotlightReveal
 *   baseImage="/day.jpg"
 *   revealImage="/night.jpg"
 *   radius={300}
 *   easing={0.12}
 *   className="h-screen bg-black"
 * >
 *   <h1 className="absolute inset-0 z-50 grid place-items-center text-white">
 *     Look closer
 *   </h1>
 * </SpotlightReveal>
 */
export default function SpotlightReveal({
  baseImage,
  revealImage,
  radius = 260,
  easing = 0.1,
  gradientStops = DEFAULT_STOPS,
  className = '',
  style,
  baseClassName = '',
  children,
  autoIntro = false,
}: SpotlightRevealProps) {
  const raw = useRef({ x: -9999, y: -9999 })
  const smooth = useRef({ x: -9999, y: -9999 })
  const rafRef = useRef<number | null>(null)
  const [pos, setPos] = useState({ x: -9999, y: -9999 })

  // Track the cursor and ease toward it every frame.
  useEffect(() => {
    const reduce = prefersReducedMotion()
    const W = window.innerWidth
    const H = window.innerHeight
    const cx = W / 2 // sweep is centered on the frame…
    const cy = H * 0.58 // …and a touch low, where a product usually sits

    // When auto-introducing, seed the spotlight at center so it doesn't fly
    // in from the corner.
    if (autoIntro) {
      raw.current = { x: cx, y: cy }
      smooth.current = { x: cx, y: cy }
    }

    let userMoved = false
    const startedAt = performance.now()
    const INTRO_MS = 2600

    const onMove = (e: MouseEvent) => {
      userMoved = true
      raw.current.x = e.clientX
      raw.current.y = e.clientY
    }
    window.addEventListener('mousemove', onMove)

    const ease = reduce ? 1 : Math.min(1, Math.max(0, easing))
    const tick = () => {
      // Scripted intro sweep until the visitor takes over.
      if (autoIntro && !userMoved && !reduce) {
        const elapsed = performance.now() - startedAt
        if (elapsed < INTRO_MS) {
          const t = elapsed / INTRO_MS
          raw.current.x = cx + Math.sin(t * Math.PI * 2) * (W * 0.17)
          raw.current.y = cy + Math.cos(t * Math.PI * 2) * (H * 0.04)
        } else {
          raw.current.x = cx
          raw.current.y = cy
        }
      }
      smooth.current.x += (raw.current.x - smooth.current.x) * ease
      smooth.current.y += (raw.current.y - smooth.current.y) * ease
      setPos({ x: smooth.current.x, y: smooth.current.y })
      rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('mousemove', onMove)
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current)
    }
  }, [easing, autoIntro])

  return (
    <section className={`relative w-full overflow-hidden ${className}`} style={style}>
      {/* Base image (always visible) */}
      <div
        className={`absolute inset-0 z-10 bg-center bg-cover bg-no-repeat ${baseClassName}`}
        style={{ backgroundImage: `url(${baseImage})` }}
      />

      {/* Reveal image, masked to the spotlight */}
      <RevealLayer
        image={revealImage}
        x={pos.x}
        y={pos.y}
        radius={radius}
        gradientStops={gradientStops}
      />

      {children}
    </section>
  )
}

interface RevealLayerProps {
  image: string
  x: number
  y: number
  radius: number
  gradientStops: GradientStop[]
}

function RevealLayer({ image, x, y, radius, gradientStops }: RevealLayerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const revealRef = useRef<HTMLDivElement>(null)

  // Keep the canvas sized to the viewport.
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)
    return () => window.removeEventListener('resize', resize)
  }, [])

  // Redraw the soft circular mask wherever the cursor is.
  useEffect(() => {
    const canvas = canvasRef.current
    const reveal = revealRef.current
    if (!canvas || !reveal) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    ctx.clearRect(0, 0, canvas.width, canvas.height)

    const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius)
    for (const [offset, alpha] of gradientStops) {
      gradient.addColorStop(offset, `rgba(255,255,255,${alpha})`)
    }

    ctx.fillStyle = gradient
    ctx.beginPath()
    ctx.arc(x, y, radius, 0, Math.PI * 2)
    ctx.fill()

    const url = canvas.toDataURL()
    reveal.style.maskImage = `url(${url})`
    reveal.style.webkitMaskImage = `url(${url})`
    reveal.style.maskSize = '100% 100%'
    reveal.style.webkitMaskSize = '100% 100%'
  }, [x, y, radius, gradientStops])

  return (
    <>
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0"
        style={{ display: 'none' }}
      />
      <div
        ref={revealRef}
        className="pointer-events-none absolute inset-0 z-30 bg-center bg-cover bg-no-repeat"
        style={{ backgroundImage: `url(${image})` }}
      />
    </>
  )
}
