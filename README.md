# Lithos

Marketing site for **Lithos** — interactive geology maps that let you peel back the
crust and trace how stones, fossils, and deep time shape the ground beneath your feet.

A five-page, dark/editorial single-page app with a signature cursor-spotlight hero,
consistent scroll-driven motion, an interactive geologic column, and a film-grain finish.

## Tech stack

- **React 18** + **TypeScript**
- **Vite 5** (build/dev)
- **Tailwind CSS 3**
- **React Router 6** (client-side routing)
- **lucide-react** (icons)
- Animation: hand-rolled **CSS keyframes** + `IntersectionObserver` (no animation library)

## Prerequisites

- **Node.js 18+** (a `.nvmrc` pins 20 — run `nvm use` if you use nvm)
- npm 9+

## Getting started

```bash
npm install      # install dependencies
npm run dev      # start the dev server → http://localhost:5173
```

## Scripts

| Command              | Description                                        |
| -------------------- | -------------------------------------------------- |
| `npm run dev`        | Start the Vite dev server with HMR                 |
| `npm run build`      | Type-check (`tsc -b`) and build to `dist/`         |
| `npm run preview`    | Serve the production build locally                 |
| `npm run lint`       | Lint with ESLint                                   |
| `npm run type-check` | Type-check only, no emit                           |

## Environment variables

| Variable                | Purpose                                                              |
| ----------------------- | ------------------------------------------------------------------- |
| `VITE_CONTACT_ENDPOINT` | POST URL for the contact form (e.g. a Formspree form). Optional.    |

Copy `.env.example` to `.env.local` and fill in the value. **Without it, the contact
form still works** — it shows a local success state instead of delivering. Create a
free endpoint at [Formspree](https://formspree.io) (or Getform/Basin) and paste its
POST URL. On Vercel/Netlify, set the same variable in the project's env settings.

## Project structure

```
.
├── public/
│   ├── lithos.svg         # favicon
│   └── _redirects         # Netlify SPA fallback (copied into dist/)
├── src/
│   ├── components/        # shared layout + UI
│   │   ├── Layout.tsx     # Nav + Footer + Grain + ScrollProgress (wraps every page)
│   │   ├── Nav.tsx        # scroll/route-aware glass nav + mobile drawer
│   │   ├── Footer.tsx
│   │   ├── PageHeader.tsx # inner-page hero band (parallax image)
│   │   ├── Reveal.tsx     # scroll-triggered entrance animations
│   │   ├── Stat.tsx       # animated count-up statistic
│   │   ├── Marquee.tsx    # scrolling mineral band
│   │   ├── Strata.tsx     # interactive geologic column
│   │   ├── Testimonials.tsx
│   │   ├── Grain.tsx      # film-grain overlay
│   │   ├── ScrollProgress.tsx
│   │   ├── hooks.ts       # useInView / useCountUp / useParallax
│   │   └── ui.tsx         # Eyebrow / SectionTitle / buttons
│   ├── pages/             # one file per route
│   │   ├── Home.tsx
│   │   ├── About.tsx
│   │   ├── Features.tsx
│   │   ├── Pricing.tsx
│   │   └── Contact.tsx
│   ├── Hero.tsx           # cursor-spotlight reveal hero
│   ├── App.tsx            # routes
│   ├── main.tsx           # entry + <BrowserRouter>
│   └── index.css          # fonts, Tailwind layers, keyframes
└── index.html
```

## Routing note (important for hosting)

This app uses **client-side routing** (`BrowserRouter`). Routes like `/about` only
exist in the browser, so a static host must **rewrite all unknown paths to
`/index.html`** — otherwise a hard refresh or deep link to `/about` returns 404.

Config for this is already included:

- **Vercel** → `vercel.json` (`rewrites`)
- **Netlify** → `netlify.toml` + `public/_redirects`

## Before going live

The canonical/social URLs use a placeholder domain, `https://lithos.earth`. Once you
have a real domain, find-and-replace it in:

- `index.html` (canonical + `og:url`)
- `public/sitemap.xml` and `public/robots.txt`

SEO note: titles, descriptions, and OG/Twitter tags are set in `index.html` (site-level,
read by crawlers) and updated per route at runtime in `src/seo.ts`. Because this is a
client-rendered SPA, crawlers that don't execute JS see the site-level tags from
`index.html`; add prerendering/SSR later if you need per-page link previews.

## Deployment

The output is a fully static `dist/` folder. Build with `npm run build`.

### Vercel

Import the repo (auto-detected as Vite). Settings are read from `vercel.json`:

- Build command: `npm run build`
- Output directory: `dist`

Or via CLI: `npm i -g vercel && vercel`.

### Netlify

Import the repo. Settings are read from `netlify.toml`:

- Build command: `npm run build`
- Publish directory: `dist`

For a manual drag-and-drop deploy, run `npm run build` and drop the `dist/` folder
into Netlify — the bundled `_redirects` file keeps routing working.

### Any static host (S3 / Cloudflare Pages / nginx / etc.)

1. `npm run build`
2. Serve the `dist/` folder.
3. Add an SPA fallback so all routes serve `index.html`
   (e.g. nginx `try_files $uri /index.html;`).

> **GitHub Pages** serves from a subpath and has no rewrite support, so it needs
> extra setup (a `base` in `vite.config.ts` plus a `404.html` fallback, or
> `HashRouter`). Vercel/Netlify/Cloudflare Pages are the smoother options.

## Accessibility & motion

All entrance animations, the marquee, count-ups, and parallax honor
`prefers-reduced-motion: reduce`.
