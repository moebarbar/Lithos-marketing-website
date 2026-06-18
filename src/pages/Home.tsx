import { Link } from 'react-router-dom'
import {
  Layers,
  Clock,
  Map,
  Telescope,
  ArrowRight,
  Hand,
  Route,
  Sparkles,
} from 'lucide-react'
import Hero from '../Hero'
import Reveal from '../components/Reveal'
import Stat from '../components/Stat'
import Marquee from '../components/Marquee'
import Strata from '../components/Strata'
import Testimonials from '../components/Testimonials'
import { Eyebrow, SectionTitle, PrimaryButton, GhostButton } from '../components/ui'

const BG_IMAGE_2 =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260609_201152_bba90a12-bf12-459f-91f0-51f237dbaf3b.png&w=1280&q=85'

const STATS = [
  { value: 4.6, suffix: 'B', decimals: 1, label: 'years of strata mapped' },
  { value: 2400, suffix: '+', label: 'field sites worldwide' },
  { value: 38, label: 'rock & mineral families' },
]

const FEATURES = [
  {
    icon: Layers,
    title: 'Interactive strata maps',
    body: 'Drag a slider to lift each layer of rock away and watch the landscape rewind through eras of sediment.',
  },
  {
    icon: Clock,
    title: 'Deep-time timeline',
    body: 'Scrub across 4.6 billion years and see exactly which chapter of the planet you are standing on.',
  },
  {
    icon: Map,
    title: 'Fossil records',
    body: 'Tap any formation to surface the fossils, ash falls, and ancient seabeds preserved inside it.',
  },
  {
    icon: Telescope,
    title: 'Live field tours',
    body: 'Join geologists in the field as they read outcrops in real time, from canyon walls to coastal cliffs.',
  },
]

const STEPS = [
  {
    icon: Hand,
    step: '01',
    title: 'Peel back the crust',
    body: 'Start at the surface and strip away soil, then rock, then time — one layer at a time.',
  },
  {
    icon: Route,
    step: '02',
    title: 'Trace the layers',
    body: 'Follow a single bed of sediment across the map to see where ancient rivers and seas once ran.',
  },
  {
    icon: Sparkles,
    step: '03',
    title: 'Read the story',
    body: 'Annotations translate each formation into plain language — what happened here, and when.',
  },
]

export default function Home() {
  return (
    <>
      <Hero />

      {/* Mineral marquee divider */}
      <Marquee />

      {/* What lies beneath */}
      <section className="relative overflow-hidden border-t border-white/10 bg-black py-24 sm:py-32">
        {/* ambient glow */}
        <div className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-[#e8702a]/10 blur-[130px]" />
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-14 lg:grid-cols-2 lg:gap-20 lg:items-center">
            <div>
              <Reveal><Eyebrow>What lies beneath</Eyebrow></Reveal>
              <Reveal variant="reveal" delay={0.1}>
                <SectionTitle className="mt-5">
                  The ground is a <i>library</i> written in stone.
                </SectionTitle>
              </Reveal>
              <Reveal delay={0.2}>
                <p className="mt-6 max-w-lg text-base sm:text-lg leading-relaxed text-white/70">
                  Beneath every footstep lies a stack of pages — ash, silt, shell,
                  and lava — pressed into rock over unimaginable spans of time.
                  Lithos turns that buried archive into something you can open,
                  read, and explore from anywhere.
                </p>
              </Reveal>
              <Reveal delay={0.3}>
                <div className="mt-8 flex flex-wrap gap-3">
                  <PrimaryButton to="/features">
                    Explore the maps <ArrowRight size={16} />
                  </PrimaryButton>
                  <GhostButton to="/about">Our story</GhostButton>
                </div>
              </Reveal>
            </div>

            <div className="grid gap-5 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              {STATS.map((s, i) => (
                <Reveal key={s.label} delay={0.15 + i * 0.1}>
                  <Stat
                    value={s.value}
                    suffix={s.suffix}
                    decimals={s.decimals}
                    label={s.label}
                  />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Feature preview grid */}
      <section className="relative border-t border-white/10 bg-[#070707] py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <Reveal><Eyebrow>What you can do</Eyebrow></Reveal>
            <Reveal variant="reveal" delay={0.1}>
              <SectionTitle className="mt-5">
                Tools that make <i>deep time</i> legible.
              </SectionTitle>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((f, i) => (
              <Reveal key={f.title} delay={0.1 + i * 0.08}>
                <div className="card-glow group relative h-full rounded-2xl border border-white/10 bg-white/5 p-7 transition-all duration-300 hover:-translate-y-1 hover:bg-white/[0.07]">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#e8702a]/15 text-[#e8702a] transition-colors group-hover:bg-[#e8702a]/25">
                    <f.icon size={22} />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-white">{f.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/60">{f.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive geologic column */}
      <Strata />

      {/* How it works */}
      <section className="relative border-t border-white/10 bg-black py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <Reveal><Eyebrow>How it works</Eyebrow></Reveal>
            <Reveal variant="reveal" delay={0.1}>
              <SectionTitle className="mt-5">
                Three moves to read <i>any</i> landscape.
              </SectionTitle>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <Reveal key={s.step} delay={0.1 + i * 0.12}>
                <div className="relative h-full rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-transparent p-8">
                  <span className="font-playfair italic text-5xl text-white/15">{s.step}</span>
                  <div className="mt-5 flex h-11 w-11 items-center justify-center rounded-xl bg-[#e8702a]/15 text-[#e8702a]">
                    <s.icon size={20} />
                  </div>
                  <h3 className="mt-5 text-xl font-semibold text-white">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/60">{s.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <Testimonials />

      {/* CTA band */}
      <section className="relative overflow-hidden border-t border-white/10 bg-black">
        <div
          className="absolute inset-0 z-0 bg-cover bg-center opacity-40"
          style={{ backgroundImage: `url(${BG_IMAGE_2})` }}
        />
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-black via-black/80 to-black/60" />
        <div className="relative z-20 mx-auto max-w-4xl px-5 sm:px-8 py-28 text-center">
          <Reveal variant="reveal">
            <SectionTitle className="mx-auto">
              Start digging where you <i>stand</i>.
            </SectionTitle>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mx-auto mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-white/70">
              Drop a pin anywhere on Earth and Lithos will open the layers beneath
              it — free to explore, no equipment required.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <PrimaryButton to="/pricing">
                See the plans <ArrowRight size={16} />
              </PrimaryButton>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 border border-white/25 bg-white/5 hover:bg-white/10 text-white text-sm font-medium px-7 py-3 rounded-full transition-all hover:scale-[1.03] active:scale-95 backdrop-blur-md"
              >
                Talk to us
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
