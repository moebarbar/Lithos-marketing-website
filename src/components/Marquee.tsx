const MINERALS = [
  'Quartzite',
  'Basalt',
  'Limestone',
  'Granite',
  'Obsidian',
  'Sandstone',
  'Shale',
  'Gneiss',
  'Marble',
  'Slate',
  'Schist',
  'Dolomite',
  'Pumice',
  'Gabbro',
  'Chert',
]

/** Infinitely scrolling band of rock & mineral names — an editorial divider. */
export default function Marquee() {
  return (
    <div className="marquee-pause border-y border-white/10 bg-[#070707] py-5">
      <div className="marquee-mask overflow-hidden">
        <div className="animate-marquee flex w-max items-center">
          {[0, 1].map((dup) => (
            <ul key={dup} className="flex items-center" aria-hidden={dup === 1}>
              {MINERALS.map((m) => (
                <li key={`${dup}-${m}`} className="flex items-center">
                  <span className="px-7 font-playfair italic text-xl sm:text-2xl text-white/45">
                    {m}
                  </span>
                  <span className="h-1.5 w-1.5 rotate-45 bg-[#e8702a]/70" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  )
}
