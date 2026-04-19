import type {
  SwarmAnalyzeResponse,
  SwarmApiErrorBody,
  SwarmHealthResponse,
  SwarmPersonasResponse,
} from "@/lib/api/swarm-types"

/**
 * Required on every request to `*.ngrok-free.app` / `*.ngrok-free.dev` so the interstitial
 * does not block programmatic access from the dashboard.
 */
const NGROK_SKIP_HEADER = "ngrok-skip-browser-warning"

/** Every Swarm fetch (GET/POST) — ngrok requires skip header or it returns HTML interstitial. */
function swarmHeaders(): HeadersInit {
  return {
    Accept: "application/json",
    "Content-Type": "application/json",
    [NGROK_SKIP_HEADER]: "true",
  }
}

/** Swarm analyze can take 15–25s+; abort after this so the UI doesn’t hang forever. */
export const SWARM_ANALYZE_TIMEOUT_MS = 180_000

function errorFromResponse(res: Response, text: string): Error {
  try {
    const j = JSON.parse(text) as SwarmApiErrorBody
    return new Error(j.message || j.error || text.slice(0, 500))
  } catch {
    return new Error(text.slice(0, 500) || `HTTP ${res.status}`)
  }
}

/** Base URL: no trailing slash. Uses `VITE_SWARM_API_URL` or legacy `VITE_PACKT_API_URL`. */
export function getSwarmBaseUrl(): string | undefined {
  const a = import.meta.env.VITE_SWARM_API_URL?.trim()
  const b = import.meta.env.VITE_PACKT_API_URL?.trim()
  const raw = a || b
  if (!raw) return undefined
  return raw.replace(/\/$/, "")
}

/** @deprecated use getSwarmBaseUrl */
export const getPacktApiBaseUrl = getSwarmBaseUrl

/** `GET /health` */
export async function fetchSwarmHealth(): Promise<SwarmHealthResponse> {
  const base = getSwarmBaseUrl()
  if (!base) throw new Error("Swarm API URL is not configured (VITE_SWARM_API_URL)")
  const res = await fetch(`${base}/health`, {
    method: "GET",
    headers: swarmHeaders(),
  })
  const text = await res.text()
  if (!res.ok) throw errorFromResponse(res, text)
  return JSON.parse(text) as SwarmHealthResponse
}

/** `GET /personas` — 10 stable persona definitions */
export async function fetchSwarmPersonas(): Promise<SwarmPersonasResponse> {
  const base = getSwarmBaseUrl()
  if (!base) throw new Error("Swarm API URL is not configured (VITE_SWARM_API_URL)")
  const res = await fetch(`${base}/personas`, {
    method: "GET",
    headers: swarmHeaders(),
  })
  const text = await res.text()
  if (!res.ok) throw errorFromResponse(res, text)
  return JSON.parse(text) as SwarmPersonasResponse
}

export type AnalyzeVideoOptions = {
  /** Pass to cancel the request (e.g. timeout via AbortController). */
  signal?: AbortSignal
}

/**
 * `POST /analyze` — body `{ youtube_url: string }` per Swarm contract.
 * Latency ~15–25s; all requests include the ngrok skip header when using ngrok.
 */
export async function analyzeVideo(
  youtubeUrl: string,
  options?: AnalyzeVideoOptions
): Promise<SwarmAnalyzeResponse> {
  const base = getSwarmBaseUrl()
  if (!base) throw new Error("Swarm API URL is not configured (VITE_SWARM_API_URL)")

  const res = await fetch(`${base}/analyze`, {
    method: "POST",
    mode: "cors",
    credentials: "omit",
    headers: swarmHeaders(),
    body: JSON.stringify({ youtube_url: youtubeUrl.trim() }),
    signal: options?.signal,
  })

  const text = await res.text()
  if (!res.ok) throw errorFromResponse(res, text)
  if (!text) {
    throw new Error("Empty response from /analyze")
  }
  return JSON.parse(text) as SwarmAnalyzeResponse
}
