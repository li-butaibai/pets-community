/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_APP_TITLE: string
  readonly VITE_API_BASE_URL: string
  readonly VITE_API_TIMEOUT: string
  readonly VITE_USE_MOCK: 'true' | 'false'
  readonly VITE_SOURCEMAP: 'true' | 'false' | 'hidden'
  readonly VITE_DROP_CONSOLE: 'true' | 'false'
  readonly VITE_CDN_URL: string
  readonly VITE_SENTRY_DSN: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
