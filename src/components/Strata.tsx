import Reveal from './Reveal'
import { Eyebrow, SectionTitle } from './ui'

const LAYERS = [
  {
    era: 'Quaternary',
    age: '0 – 2.6 Mya',
    desc: 'Ice ages carve the modern landscape. Glaciers advance and retreat, rivers braid new valleys, and the first humans leave their mark.',
    gradient: 'linear-gradient(105deg, #c9a063, #a9824a)',
  },
  {
    era: 'Neogene',
    age: '2.6 – 23 Mya',
    desc: 'Grasslands spread across drying continents and mammals diversify into the forms we know today.',
    gradient: 'linear-gradient(105deg, #b07d4a, #936139)',
  },
  {
    era: 'Cretaceous',
    age: '66 – 145 Mya',
    desc: 'Warm chalk seas blanket the planet, ammonites drift overhead, and the last of the dinosaurs walk the floodplains.',
    gradient: 'linear-gradient(105deg, #9c6b3f, #7e5532)',
  },
  {
    era: 'Jurassic',
    age: '145 – 201 Mya',
    desc: 'Shallow tropical oceans lay down thick limestone while great reptiles dominate land, sea, and sky.',
    gradient: 'linear-gradient(105deg, #855636, #6b4530)',
  },
  {
    era: 'Permian',
    age: '252 – 299 Mya',
    desc: 'Vast red deserts spread across a single supercontinent — then the largest extinction in Earth’s history.',
    gradient: 'linear-gradient(105deg, #7a4a30, #5e3826)',
  },
  {
    era: 'Cambrian',
    age: '485 – 539 Mya',
    desc: 'An explosion of complex life fills the ancient seabeds, leaving the first rich fossil record in stone.',
    gradient: 'linear-gradient(105deg, #5a3a2c, #432b22)',
  },
  {
    era: 'Precambrian',
    age: '539 – 4,600 Mya',
    desc: 'Earth forms and cools. The oldest rocks and the first stromatolites record nearly four billion silent years.',
    gradient: 'linear-gradient(105deg, #3a2722, #241a18)',
  },
]

/** Interactive geologic column — hover (desktop) to expand a layer. */
export default function Strata() {
  return (
    <section className="relative overflow-hidden border-t border-white/10 bg-black py-24 sm:py-32">
      {/* ambient glow */}
      <div className="pointer-events-none absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-[#e8702a]/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:items-center">
          <div>
            <Reveal><Eyebrow>The column</Eyebrow></Reveal>
            <Reveal variant="reveal" delay={0.1}>
              <SectionTitle className="mt-5">
                Every layer is a <i>chapter</i> you can open.
              </SectionTitle>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-6 max-w-md text-base sm:text-lg leading-relaxed text-white/70">
                This is the geologic column — the stacked record of deep time, oldest
                at the bottom. Hover any layer to read the story pressed into it.
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <p className="mt-6 text-xs uppercase tracking-[0.16em] text-white/35">
                <span className="hidden md:inline">Hover a layer to expand →</span>
                <span className="md:hidden">Scroll the column →</span>
              </p>
            </Reveal>
          </div>

          <Reveal variant="reveal" delay={0.15}>
            <div className="flex flex-col overflow-hidden rounded-2xl border border-white/10 md:h-[540px]">
              {LAYERS.map((l) => (
                <div
                  key={l.era}
                  className="group/layer relative overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:flex-1 md:hover:flex-[4]"
                  style={{ background: l.gradient }}
                >
                  <div className="flex h-full flex-col justify-end p-5 md:p-6">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <span className="font-playfair italic text-2xl md:text-3xl text-white drop-shadow">
                        {l.era}
                      </span>
                      <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-white/75">
                        {l.age}
                      </span>
                    </div>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-white/85 md:translate-y-2 md:opacity-0 md:transition-all md:duration-500 md:group-hover/layer:translate-y-0 md:group-hover/layer:opacity-100">
                      {l.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
