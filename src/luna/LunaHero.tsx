import SpotlightReveal from '../components/SpotlightReveal'

/* ------------------------------------------------------------------ */
/* IMAGES                                                             */
/* Save your two Gemini renders into the `public/` folder as:         */
/*   public/luna-base.jpg    → LUNA bottle in the dark studio         */
/*   public/luna-reveal.jpg  → same bottle in the sunlit orchard      */
/* (Keep the bottle in the SAME position in both so the spotlight     */
/*  reveals "through" it.)                                            */
/* ------------------------------------------------------------------ */
const BASE_IMAGE = '/luna-base.jpg'
const REVEAL_IMAGE = '/luna-reveal.jpg'

const NAV_LINKS = ['Maison', 'Fragrances', 'The Notes', 'Atelier']
const NOTES = ['Bergamot', 'Orange Blossom', 'Warm Amber']

export default function LunaHero() {
  return (
    <div
      className="min-h-screen bg-[#0d0b09] text-[#f3ece1]"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* Refined editorial nav */}
      <nav className="fixed inset-x-0 top-0 z-[100] flex items-center justify-between px-6 py-5 sm:px-10">
        <a
          href="#"
          className="font-cormorant text-2xl font-medium uppercase tracking-[0.4em] text-[#f3ece1] sm:text-3xl"
        >
          Luna
        </a>
        <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-9 md:flex">
          {NAV_LINKS.map((label, i) => (
            <a
              key={label}
              href="#"
              className={`text-[11px] uppercase tracking-[0.22em] transition-colors ${
                i === 0 ? 'text-[#c8a25b]' : 'text-[#f3ece1]/65 hover:text-[#f3ece1]'
              }`}
            >
              {label}
            </a>
          ))}
        </div>
        <a
          href="#"
          className="hidden border-b border-[#c8a25b]/70 pb-1 text-[11px] uppercase tracking-[0.22em] text-[#f3ece1] transition-colors hover:border-[#c8a25b] md:inline-block"
        >
          Shop
        </a>
        <button className="text-[#f3ece1] md:hidden" aria-label="Open menu">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M3 6h18M3 12h18M3 18h18" strokeLinecap="round" />
          </svg>
        </button>
      </nav>

      {/* Hero with cursor spotlight */}
      <SpotlightReveal
        baseImage={BASE_IMAGE}
        revealImage={REVEAL_IMAGE}
        radius={360}
        easing={0.09}
        autoIntro
        className="h-screen bg-[#0d0b09]"
        style={{ height: '100dvh' }}
        baseClassName="hero-zoom"
      >
        {/* Left scrim — keeps the text column legible while the center stays clear */}
        <div
          className="pointer-events-none absolute inset-0 z-40"
          style={{
            background:
              'linear-gradient(to right, rgba(13,11,9,0.96) 0%, rgba(13,11,9,0.78) 26%, rgba(13,11,9,0.22) 48%, transparent 64%)',
          }}
        />
        {/* Edge vignette */}
        <div
          className="pointer-events-none absolute inset-0 z-40"
          style={{
            background:
              'radial-gradient(120% 100% at 62% 42%, transparent 46%, rgba(13,11,9,0.55) 100%)',
          }}
        />
        {/* Film grain */}
        <div className="grain-overlay pointer-events-none absolute inset-0 z-[45]" />

        {/* Poster frame — turns the photo into a composed layout */}
        <div className="pointer-events-none absolute inset-4 z-50 border border-white/12 sm:inset-6" />

        {/* Left editorial column */}
        <div className="absolute left-8 right-8 top-1/2 z-50 max-w-[300px] -translate-y-1/2 sm:left-12 sm:max-w-[460px] md:left-[4.5rem]">
          <span
            className="hero-anim hero-fade mb-6 block text-[11px] font-medium uppercase tracking-[0.34em] text-[#c8a25b]"
            style={{ animationDelay: '0.15s' }}
          >
            N°&nbsp;01 — Eau de Parfum
          </span>
          <h1 className="font-cormorant text-6xl font-medium leading-[0.9] text-[#f9f4ec] sm:text-7xl md:text-8xl">
            <span className="hero-anim hero-reveal block" style={{ animationDelay: '0.3s' }}>
              Every <em className="font-normal italic text-[#d9b876]">scent</em>
            </span>
            <span className="hero-anim hero-reveal block" style={{ animationDelay: '0.44s' }}>
              hides a <em className="font-normal italic">world</em>
            </span>
          </h1>
          <span
            className="hero-anim hero-fade my-7 block h-px w-16 bg-[#c8a25b]/60"
            style={{ animationDelay: '0.6s' }}
          />
          <p
            className="hero-anim hero-fade font-cormorant text-xl italic text-[#f3ece1]/75 sm:text-2xl"
            style={{ animationDelay: '0.68s' }}
          >
            {NOTES.join('  ·  ')}
          </p>
          <div
            className="hero-anim hero-fade mt-8 flex flex-wrap items-center gap-6"
            style={{ animationDelay: '0.85s' }}
          >
            <a
              href="#"
              className="inline-flex items-center gap-2 rounded-full bg-[#c8a25b] px-7 py-3 text-sm font-medium text-[#0d0b09] transition-all hover:scale-[1.03] hover:bg-[#d8b56e] hover:shadow-lg hover:shadow-[#c8a25b]/30 active:scale-95"
            >
              Discover the collection
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a
              href="#"
              className="text-xs uppercase tracking-[0.2em] text-[#f3ece1]/70 underline-offset-8 transition-colors hover:text-[#f3ece1] hover:underline"
            >
              The story
            </a>
          </div>
        </div>

        {/* Right vertical label */}
        <div className="absolute right-9 top-1/2 z-50 hidden -translate-y-1/2 lg:block">
          <span
            className="block text-[11px] uppercase tracking-[0.42em] text-[#f3ece1]/40"
            style={{ writingMode: 'vertical-rl' }}
          >
            Maison Luna · Paris
          </span>
        </div>

        {/* Bottom meta row — index + cursor hint */}
        <div className="absolute inset-x-8 bottom-9 z-50 flex items-center justify-between text-[11px] uppercase tracking-[0.28em] text-[#f3ece1]/45 sm:inset-x-12">
          <span className="hero-anim hero-fade hidden sm:block" style={{ animationDelay: '1.1s' }}>
            01&nbsp;/&nbsp;12
          </span>
          <span
            className="hero-anim hero-fade mx-auto flex items-center gap-2 sm:mx-0"
            style={{ animationDelay: '1.2s' }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#c8a25b]" />
            Move your cursor to reveal
          </span>
        </div>
      </SpotlightReveal>
    </div>
  )
}
