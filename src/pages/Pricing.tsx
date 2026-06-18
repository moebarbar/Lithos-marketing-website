import { Check, ArrowRight } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import { Eyebrow, SectionTitle, PrimaryButton, GhostButton } from '../components/ui'

const TIERS = [
  {
    name: 'Explorer',
    price: 'Free',
    cadence: 'forever',
    tagline: 'For the curious, on any device.',
    features: [
      'Full strata maps for 2,400+ sites',
      'Deep-time timeline',
      'Drop a pin anywhere on Earth',
      'Basic fossil records',
      'Community field tours (replays)',
    ],
    cta: 'Start exploring',
    to: '/contact',
    featured: false,
  },
  {
    name: 'Field Geologist',
    price: '$12',
    cadence: 'per month',
    tagline: 'For serious diggers and educators.',
    features: [
      'Everything in Explorer',
      'Offline field packs',
      'Side-by-side site comparison',
      'Live field tours + Q&A',
      'Mineral atlas & paleo-environments',
      'Exportable cross-sections',
    ],
    cta: 'Start 14-day trial',
    to: '/contact',
    featured: true,
  },
  {
    name: 'Institution',
    price: 'Custom',
    cadence: 'per seat',
    tagline: 'For schools, museums & universities.',
    features: [
      'Everything in Field Geologist',
      'Classroom dashboards & rosters',
      'Lesson plans + student worksheets',
      'SSO & district-wide deployment',
      'Private regional map layers',
      'Dedicated geologist support',
    ],
    cta: 'Talk to sales',
    to: '/contact',
    featured: false,
  },
]

const FAQS = [
  {
    q: 'Is the free plan really free?',
    a: 'Yes. Explorer gives you full access to our strata maps and the deep-time timeline with no card required, forever. We believe core exploration of the planet should be open to everyone.',
  },
  {
    q: 'Can I use Lithos offline in the field?',
    a: 'Field Geologist and Institution plans include offline field packs. Download any region before you head out and explore its full strata with no signal.',
  },
  {
    q: 'Do you offer discounts for schools?',
    a: 'Absolutely. Institution pricing is per seat and scales down with size, and we offer additional grants for under-resourced classrooms. Reach out and we will tailor a plan.',
  },
  {
    q: 'How accurate are the maps?',
    a: 'Every layer is reconciled against published field surveys and peer-reviewed stratigraphy. Where data is interpolated we label it clearly, so you always know what is measured and what is modelled.',
  },
  {
    q: 'Can I cancel anytime?',
    a: 'Yes — monthly plans can be cancelled in one click and you keep access until the end of your billing period. No retention mazes, no buried buttons.',
  },
]

export default function Pricing() {
  return (
    <>
      <PageHeader
        eyebrow="Plans"
        title={<>Pick the depth you want to <i>dig</i> to.</>}
        subtitle="Start free and explore the crust forever. Upgrade when you want offline packs, live tours, and tools built for the field and the classroom."
      />

      {/* Tiers */}
      <section className="border-b border-white/10 bg-black py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-stretch gap-6 lg:grid-cols-3">
            {TIERS.map((t, i) => (
              <Reveal key={t.name} delay={0.1 + i * 0.1}>
                <div
                  className={`relative flex h-full flex-col rounded-2xl border p-8 ${
                    t.featured
                      ? 'border-[#e8702a]/60 bg-gradient-to-b from-[#e8702a]/10 to-transparent shadow-lg shadow-[#e8702a]/10'
                      : 'border-white/10 bg-white/5'
                  }`}
                >
                  {t.featured && (
                    <span className="absolute -top-3 left-8 rounded-full bg-[#e8702a] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
                      Most popular
                    </span>
                  )}
                  <h3 className="text-lg font-semibold text-white">{t.name}</h3>
                  <p className="mt-1 text-sm text-white/55">{t.tagline}</p>
                  <div className="mt-6 flex items-end gap-2">
                    <span className="font-playfair italic text-5xl text-white tracking-[-0.02em]">{t.price}</span>
                    <span className="mb-2 text-sm text-white/50">{t.cadence}</span>
                  </div>

                  <ul className="mt-8 flex-1 space-y-3">
                    {t.features.map((f) => (
                      <li key={f} className="flex items-start gap-3 text-sm text-white/75">
                        <Check size={17} className="mt-0.5 flex-none text-[#e8702a]" />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8">
                    {t.featured ? (
                      <PrimaryButton to={t.to} className="w-full">
                        {t.cta} <ArrowRight size={16} />
                      </PrimaryButton>
                    ) : (
                      <GhostButton to={t.to} className="w-full">{t.cta}</GhostButton>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2}>
            <p className="mt-10 text-center text-sm text-white/45">
              All plans include unlimited map exploration. Prices in USD. Annual billing saves 20%.
            </p>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-b border-white/10 bg-[#070707] py-24 sm:py-32">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <div className="text-center">
            <Reveal><Eyebrow>Questions</Eyebrow></Reveal>
            <Reveal variant="reveal" delay={0.1}>
              <SectionTitle className="mt-5">
                Before you start <i>digging</i>.
              </SectionTitle>
            </Reveal>
          </div>

          <div className="mt-12 divide-y divide-white/10 rounded-2xl border border-white/10 bg-white/5">
            {FAQS.map((f, i) => (
              <Reveal key={f.q} delay={0.05 + i * 0.06}>
                <details className="group p-6 [&_summary]:cursor-pointer">
                  <summary className="flex list-none items-center justify-between gap-4 text-base font-medium text-white marker:hidden">
                    {f.q}
                    <span className="flex h-6 w-6 flex-none items-center justify-center rounded-full border border-white/20 text-white/60 transition-transform duration-300 group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-white/60">{f.a}</p>
                </details>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2}>
            <div className="mt-12 text-center">
              <p className="text-white/60">Still deciding?</p>
              <div className="mt-4">
                <PrimaryButton to="/contact">
                  Talk to a geologist <ArrowRight size={16} />
                </PrimaryButton>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
