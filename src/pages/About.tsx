import { Compass, Microscope, Globe2, HeartHandshake, ArrowRight } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import { Eyebrow, SectionTitle, PrimaryButton } from '../components/ui'

const VALUES = [
  {
    icon: Compass,
    title: 'Curiosity first',
    body: 'We build for the question every kid asks on a hike — “what is this rock, and how did it get here?”',
  },
  {
    icon: Microscope,
    title: 'Rigour you can trust',
    body: 'Every layer in our maps is reviewed against field surveys and peer-reviewed stratigraphy.',
  },
  {
    icon: Globe2,
    title: 'Open to everyone',
    body: 'The crust belongs to all of us. Core exploration is free, forever, on every device.',
  },
  {
    icon: HeartHandshake,
    title: 'In service of teachers',
    body: 'Classrooms shaped our roadmap. If it does not help a student see deep time, we do not ship it.',
  },
]

const TIMELINE = [
  {
    year: '2019',
    title: 'A question on a canyon rim',
    body: 'Founders Mara Okonkwo and Tomas Reyes sketched the first layer-slider on a notebook at the edge of a road cut in Utah.',
  },
  {
    year: '2021',
    title: 'First strata maps',
    body: 'We digitised 120 field sites and released the deep-time timeline to a small circle of geology educators.',
  },
  {
    year: '2023',
    title: 'Field tours go live',
    body: 'Geologists began streaming outcrop readings, turning static maps into living lessons watched in 40 countries.',
  },
  {
    year: '2025',
    title: '2,400 sites and counting',
    body: 'Lithos now maps strata on every continent, with new formations added by a growing community of contributors.',
  },
]

const TEAM = [
  { name: 'Mara Okonkwo', role: 'Co-founder · Stratigraphy', initials: 'MO' },
  { name: 'Tomas Reyes', role: 'Co-founder · Product', initials: 'TR' },
  { name: 'Dr. Lena Vasquez', role: 'Lead Geologist', initials: 'LV' },
  { name: 'Idris Haddad', role: 'Head of Field Tours', initials: 'IH' },
]

export default function About() {
  return (
    <>
      <PageHeader
        eyebrow="Our story"
        title={<>We are mapping the <i>archive</i> beneath your feet.</>}
        subtitle="Lithos began with a simple frustration: the most extraordinary story on Earth was buried, unreadable, and locked away in textbooks. So we set out to dig it up."
      />

      {/* Mission */}
      <section className="border-b border-white/10 bg-black py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20 lg:items-center">
            <div>
              <Reveal><Eyebrow>The mission</Eyebrow></Reveal>
              <Reveal variant="reveal" delay={0.1}>
                <SectionTitle className="mt-5">
                  Make four billion years <i>readable</i> in an afternoon.
                </SectionTitle>
              </Reveal>
            </div>
            <div className="space-y-5 text-base sm:text-lg leading-relaxed text-white/70">
              <Reveal delay={0.15}>
                <p>
                  Geology is the planet&apos;s memoir, but it is written in a language
                  most people never learn to read. A cliff face holds millions of
                  years of weather, oceans, and upheaval — and to the untrained eye
                  it looks like nothing more than striped rock.
                </p>
              </Reveal>
              <Reveal delay={0.25}>
                <p>
                  We think that is a tragedy worth fixing. By turning surveys,
                  cores, and fossil records into maps you can peel apart with your
                  finger, Lithos lets anyone trace the chapters of deep time — no
                  field training, no jargon, just curiosity.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="border-b border-white/10 bg-[#070707] py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <Reveal><Eyebrow>What we value</Eyebrow></Reveal>
            <Reveal variant="reveal" delay={0.1}>
              <SectionTitle className="mt-5">
                The bedrock we <i>build</i> on.
              </SectionTitle>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={0.1 + i * 0.08}>
                <div className="card-glow relative h-full rounded-2xl border border-white/10 bg-white/5 p-7 transition-transform duration-300 hover:-translate-y-1">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#e8702a]/15 text-[#e8702a]">
                    <v.icon size={22} />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-white">{v.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/60">{v.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="border-b border-white/10 bg-black py-24 sm:py-32">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <Reveal><Eyebrow>How we got here</Eyebrow></Reveal>
            <Reveal variant="reveal" delay={0.1}>
              <SectionTitle className="mt-5">
                Our own <i>strata</i>, year by year.
              </SectionTitle>
            </Reveal>
          </div>

          <div className="mt-14 border-l border-white/15 pl-8 sm:pl-10">
            {TIMELINE.map((t, i) => (
              <Reveal key={t.year} delay={0.05 + i * 0.1}>
                <div className="relative pb-12 last:pb-0">
                  <span className="absolute -left-[41px] sm:-left-[49px] top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#e8702a] ring-4 ring-black" />
                  <div className="font-playfair italic text-2xl text-[#e8702a]">{t.year}</div>
                  <h3 className="mt-1 text-xl font-semibold text-white">{t.title}</h3>
                  <p className="mt-2 max-w-2xl text-sm sm:text-base leading-relaxed text-white/60">
                    {t.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="border-b border-white/10 bg-[#070707] py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <Reveal><Eyebrow>The people</Eyebrow></Reveal>
            <Reveal variant="reveal" delay={0.1}>
              <SectionTitle className="mt-5">
                Geologists, builders, <i>storytellers</i>.
              </SectionTitle>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM.map((m, i) => (
              <Reveal key={m.name} delay={0.1 + i * 0.08}>
                <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-7 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#e8702a] to-[#9c4313] text-lg font-semibold text-white">
                    {m.initials}
                  </div>
                  <h3 className="mt-5 text-base font-semibold text-white">{m.name}</h3>
                  <p className="mt-1 text-sm text-white/55">{m.role}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2}>
            <div className="mt-14 flex flex-col items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-8 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="text-xl font-semibold text-white">Want to dig with us?</h3>
                <p className="mt-1 text-sm text-white/60">
                  We are always looking for geologists, educators, and engineers.
                </p>
              </div>
              <PrimaryButton to="/contact">
                Get in touch <ArrowRight size={16} />
              </PrimaryButton>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
