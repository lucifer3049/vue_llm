/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Base URL for API calls. Empty → same-origin (dev Vite proxy / prod nginx). */
  readonly VITE_API_BASE?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
