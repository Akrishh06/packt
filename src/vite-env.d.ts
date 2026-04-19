/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** AI Swarm API base URL (no trailing slash). Example: https://xxxx.ngrok-free.dev */
  readonly VITE_SWARM_API_URL?: string
  /** @deprecated use VITE_SWARM_API_URL */
  readonly VITE_PACKT_API_URL?: string
  /** Main Engine API base (no trailing slash). Defaults to Render deploy if unset. */
  readonly VITE_MAIN_ENGINE_API_URL?: string
  /** Set `"true"` to skip all Main Engine requests. */
  readonly VITE_MAIN_ENGINE_DISABLED?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
