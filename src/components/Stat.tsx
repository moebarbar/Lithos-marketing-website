import { useInView, useCountUp } from './hooks'

interface StatProps {
  value: number
  label: string
  prefix?: string
  suffix?: string
  decimals?: number
}

function format(n: number, decimals: number) {
  return n.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })
}

/** Animated count-up statistic, triggered when scrolled into view. */
export default function Stat({ value, label, prefix = '', suffix = '', decimals = 0 }: StatProps) {
  const { ref, inView } = useInView<HTMLDivElement>(0.4)
  const current = useCountUp(value, inView)

  return (
    <div
      ref={ref}
      className="card-glow relative rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
    >
      <div className="font-playfair italic text-4xl sm:text-5xl text-[#e8702a] tracking-[-0.02em] tabular-nums">
        {prefix}
        {format(current, decimals)}
        {suffix}
      </div>
      <div className="mt-3 text-sm leading-snug text-white/60">{label}</div>
    </div>
  )
}
