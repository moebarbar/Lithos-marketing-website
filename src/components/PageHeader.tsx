import type { ReactNode } from 'react'
import Reveal from './Reveal'
import { Eyebrow } from './ui'
import { useParallax } from './hooks'

const BG_IMAGE_1 =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260609_195923_b0ba8ace-1d1d-4f2c-9a28-1ab84b330680.png&w=1280&q=85'

interface PageHeaderProps {
  eyebrow: string
  title: ReactNode
  subtitle: string
}

/**
 * Shared header band for inner pages — echoes the homepage hero (dark, the same
 * landscape image, Playfair display) so every page opens in the same key.
 */
export default function PageHeader({ eyebrow, title, subtitle }: PageHeaderProps) {
  const { ref, offset } = useParallax<HTMLDivElement>(0.15)
  return (
    <header className="relative overflow-hidden border-b border-white/10 bg-black">
      {/* Landscape image, dimmed and parallaxing on scroll */}
      <div
        ref={ref}
        className="absolute -inset-x-0 -top-[12%] -bottom-[12%] z-0 bg-cover bg-center opacity-30 hero-zoom will-change-transform"
        style={{
          backgroundImage: `url(${BG_IMAGE_1})`,
          transform: `translate3d(0, ${offset}px, 0)`,
        }}
      />
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-black via-black/85 to-black/40" />
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-black via-transparent to-black/60" />

      <div className="relative z-20 mx-auto max-w-7xl px-5 sm:px-8 pt-36 pb-20 sm:pt-44 sm:pb-28">
        <Reveal variant="fade" delay={0.05}>
          <Eyebrow>{eyebrow}</Eyebrow>
        </Reveal>
        <Reveal variant="reveal" delay={0.15}>
          <h1 className="mt-5 max-w-3xl text-white leading-[1.0] text-5xl sm:text-7xl tracking-[-0.045em] [&_i]:font-playfair [&_i]:italic [&_i]:font-normal">
            {title}
          </h1>
        </Reveal>
        <Reveal variant="fade" delay={0.3}>
          <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-white/70">
            {subtitle}
          </p>
        </Reveal>
      </div>
    </header>
  )
}
