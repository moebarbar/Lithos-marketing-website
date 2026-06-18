export const SITE_NAME = 'Lithos'

interface PageMeta {
  title: string
  description: string
}

/** Per-route <title> and meta description, applied client-side on navigation. */
export const PAGE_META: Record<string, PageMeta> = {
  '/': {
    title: 'Lithos — Layers hold tales of time',
    description:
      'Interactive geology maps that let you peel back the crust to trace stones, fossils, and deep time beneath your feet.',
  },
  '/about': {
    title: 'Our Story — Lithos',
    description:
      'How Lithos began, the mission to make four billion years readable, and the geologists and builders behind it.',
  },
  '/features': {
    title: 'Field Guides — Lithos',
    description:
      'Strata maps, a deep-time timeline, fossil records, live field tours, and the full toolkit for reading the rock.',
  },
  '/pricing': {
    title: 'Plans — Lithos',
    description:
      'Start free and explore the crust forever. Upgrade for offline field packs, live tours, and classroom tools.',
  },
  '/contact': {
    title: 'Contact — Lithos',
    description:
      'Get in touch with the people who map deep time — for general questions, schools, partnerships, or press.',
  },
}

const FALLBACK = PAGE_META['/']

export function applyPageMeta(pathname: string) {
  const meta = PAGE_META[pathname] ?? FALLBACK
  document.title = meta.title

  const setMeta = (selector: string, attr: string, value: string) => {
    const el = document.head.querySelector<HTMLMetaElement>(selector)
    if (el) el.setAttribute(attr, value)
  }
  setMeta('meta[name="description"]', 'content', meta.description)
  setMeta('meta[property="og:title"]', 'content', meta.title)
  setMeta('meta[property="og:description"]', 'content', meta.description)
  setMeta('meta[name="twitter:title"]', 'content', meta.title)
  setMeta('meta[name="twitter:description"]', 'content', meta.description)
}
