/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** POST endpoint for contact form submissions (e.g. a Formspree URL). */
  readonly VITE_CONTACT_ENDPOINT?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
