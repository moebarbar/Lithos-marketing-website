import {
  Layers,
  Clock,
  Fish,
  Telescope,
  Download,
  GraduationCap,
  Mountain,
  Waves,
  Gem,
  ArrowRight,
} from 'lucide-react'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import { Eyebrow, SectionTitle, PrimaryButton } from '../components/ui'

const BG_IMAGE_1 =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260609_195923_b0ba8ace-1d1d-4f2c-9a28-1ab84b330680.png&w=1280&q=85'
const BG_IMAGE_2 =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260609_201152_bba90a12-bf12-459f-91f0-51f237dbaf3b.png&w=1280&q=85'

const PILLARS = [
  {
    icon: Layers,
    eyebrow: 'Strata maps',
    title: 'Peel the crust, one layer at a time',
    body: 'Our signature layer-slider lets you lift away each bed of rock to reveal what came before. Cross-sections snap to real survey data, so the deeper you dig, the further back in time you travel.',
    points: ['Survey-accurate cross-sections', 'Pinch to reveal sub-layers', 'Compare two sites side by side'],
    image: BG_IMAGE_1,
  },
  {
    icon: Clock,
    eyebrow: 'Deep-time timeline',
    title: 'Scrub through 4.6 billion years',
    body: 'A single timeline ties every formation to the era that made it. Drag the playhead and watch continents drift, oceans rise, and life appear across the geologic record.',
    points: ['Eon, era, period, epoch views', 'Mass-extinction markers', 'Jump to any formation’s age'],
    image: BG_IMAGE_2,
  },
]

const CAPABILITIES = [
  { icon: Fish, title: 'Fossil records', body: 'Surface the fossils, traces, and ancient ecosystems locked inside each layer.' },
  { icon: Telescope, title: 'Live field tours', body: 'Watch geologists read outcrops in real time, with chat and timestamped notes.' },
  { icon: Mountain, title: 'Terrain overlays', body: 'Drape strata data over satellite, elevation, and hillshade basemaps.' },
  { icon: Waves, title: 'Paleo-environments', body: 'See whether you are standing on an ancient seabed, dune, reef, or floodplain.' },
  { icon: Gem, title: 'Mineral atlas', body: 'Tap any formation to identify its dominant rocks and minerals.' },
  { icon: Download, title: 'Offline field packs', body: 'Download maps for a region and explore them with no signal in the backcountry.' },
]

const AUDIENCES = [
  {
    icon: GraduationCap,
    title: 'For classrooms',
    body: 'Lesson-ready maps, guided tours, and student worksheets that make stratigraphy click in a single period.',
  },
  {
    icon: Mountain,
    title: 'For field trips',
    body: 'Plan routes around real outcrops, then read every road cut and cliff face along the way.',
  },
  {
    icon: Telescope,
    title: 'For the curious',
    body: 'No background required. Drop a pin on your hometown and start uncovering its deep history tonight.',
  },
]

export default function Features() {
  return (
    <>
      <PageHeader
        eyebrow="Field guides"
        title={<>Everything you need to <i>read</i> the rock.</>}
        subtitle="Lithos is a full toolkit for exploring deep time — from layer-by-layer strata maps to live tours led by working geologists."
      />

      {/* Alternating pillars */}
      <section className="border-b border-white/10 bg-black">
        {PILLARS.map((p, i) => (
          <div key={p.title} className="border-b border-white/10 last:border-b-0 py-24 sm:py-28">
            <div className="mx-auto max-w-7xl px-5 sm:px-8">
              <div className={`grid items-center gap-12 lg:grid-cols-2 lg:gap-20 ${i % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''}`}>
                <div>
                  <Reveal><Eyebrow>{p.eyebrow}</Eyebrow></Reveal>
                  <Reveal variant="reveal" delay={0.1}>
                    <h2 className="mt-5 text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.03em] text-white leading-[1.05]">
                      {p.title}
                    </h2>
                  </Reveal>
                  <Reveal delay={0.2}>
                    <p className="mt-5 max-w-lg text-base sm:text-lg leading-relaxed text-white/70">{p.body}</p>
                  </Reveal>
                  <Reveal delay={0.3}>
                    <ul className="mt-6 space-y-3">
                      {p.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-3 text-sm text-white/75">
                          <span className="mt-[7px] h-1.5 w-1.5 flex-none rounded-full bg-[#e8702a]" />
                          {pt}
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                </div>
                <Reveal variant="reveal" delay={0.15}>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10">
                    <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${p.image})` }} />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute left-5 top-5 flex h-11 w-11 items-center justify-center rounded-xl bg-black/60 text-[#e8702a] backdrop-blur-md">
                      <p.icon size={20} />
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Capabilities grid */}
      <section className="border-b border-white/10 bg-[#070707] py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <Reveal><Eyebrow>The full kit</Eyebrow></Reveal>
            <Reveal variant="reveal" delay={0.1}>
              <SectionTitle className="mt-5">
                Built for the way geology <i>actually</i> works.
              </SectionTitle>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CAPABILITIES.map((c, i) => (
              <Reveal key={c.title} delay={0.08 + (i % 3) * 0.08}>
                <div className="card-glow group relative h-full rounded-2xl border border-white/10 bg-white/5 p-7 transition-all duration-300 hover:-translate-y-1">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#e8702a]/15 text-[#e8702a]">
                    <c.icon size={22} />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-white">{c.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/60">{c.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Audiences */}
      <section className="border-b border-white/10 bg-black py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <Reveal><Eyebrow>Who it&apos;s for</Eyebrow></Reveal>
            <Reveal variant="reveal" delay={0.1}>
              <SectionTitle className="mt-5">
                One platform, many <i>kinds</i> of explorer.
              </SectionTitle>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {AUDIENCES.map((a, i) => (
              <Reveal key={a.title} delay={0.1 + i * 0.1}>
                <div className="h-full rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-transparent p-8">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#e8702a]/15 text-[#e8702a]">
                    <a.icon size={20} />
                  </div>
                  <h3 className="mt-5 text-xl font-semibold text-white">{a.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/60">{a.body}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2}>
            <div className="mt-14 text-center">
              <PrimaryButton to="/pricing">
                Find your plan <ArrowRight size={16} />
              </PrimaryButton>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
