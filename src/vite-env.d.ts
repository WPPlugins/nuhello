/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_BASE?: string
  readonly VITE_DEV_TOKEN?: string
  readonly VITE_DEV_ORGANIZATION_ID?: string
  readonly VITE_DEV_BOT_ID?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
