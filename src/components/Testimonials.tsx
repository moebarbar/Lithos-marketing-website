import { Quote } from 'lucide-react'
import Reveal from './Reveal'
import { Eyebrow, SectionTitle } from './ui'

const QUOTES = [
  {
    quote:
      'My students used to glaze over at the word “stratigraphy.” Now they argue about which layer came first. Lithos turned an abstract idea into something they can touch.',
    name: 'Priya Nadkarni',
    role: 'Earth Science Teacher, Denver',
    initials: 'PN',
  },
  {
    quote:
      'I plan every field trip in Lithos now. Being able to read a road cut before we even leave the classroom changes how the whole day unfolds.',
    name: 'Dr. Samuel Hart',
    role: 'Field Geologist, USGS',
    initials: 'SH',
  },
  {
    quote:
      'We embedded the deep-time timeline into our museum kiosks. Visitors linger twice as long — the layer-slider is genuinely magnetic.',
    name: 'Elise Moreau',
    role: 'Curator, Natural History Museum',
    initials: 'EM',
  },
]

export default function Testimonials() {
  return (
    <section className="relative border-t border-white/10 bg-[#070707] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <Reveal><Eyebrow>From the field</Eyebrow></Reveal>
          <Reveal variant="reveal" delay={0.1}>
            <SectionTitle className="mt-5">
              Trusted by people who <i>read</i> rock for a living.
            </SectionTitle>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {QUOTES.map((t, i) => (
            <Reveal key={t.name} delay={0.1 + i * 0.1}>
              <figure className="card-glow relative flex h-full flex-col rounded-2xl border border-white/10 bg-white/5 p-7">
                <Quote size={26} className="text-[#e8702a]/70" />
                <blockquote className="mt-4 flex-1 text-sm sm:text-base leading-relaxed text-white/80">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-white/10 pt-5">
                  <span className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-gradient-to-br from-[#e8702a] to-[#9c4313] text-sm font-semibold text-white">
                    {t.initials}
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-white">{t.name}</span>
                    <span className="block text-xs text-white/55">{t.role}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
