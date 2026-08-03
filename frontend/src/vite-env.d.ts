/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** SecureStorage 난독화용 — public/admin 공용 (클라이언트 노출 — 민감 토큰 저장 금지) */
  readonly VITE_STORAGE_KEY: string
  readonly VITE_USE_MOCK: string
  readonly VITE_API_BASE_URL: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
