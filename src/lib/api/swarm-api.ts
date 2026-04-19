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

function swarmHeaders(includeJson = true): HeadersInit {
  const h: Record<string, string> = {
    [NGROK_SKIP_HEADER]: "true",
  }
  if (includeJson) {
    h["Content-Type"] = "application/json"
  }
  return h
}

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
    headers: swarmHeaders(false),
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
    headers: swarmHeaders(false),
  })
  const text = await res.text()
  if (!res.ok) throw errorFromResponse(res, text)
  return JSON.parse(text) as SwarmPersonasResponse
}

/**
 * `POST /analyze` — body `{ youtube_url: string }` per Swarm contract.
 * Latency ~15–25s; all requests include the ngrok skip header when using ngrok.
 */
export async function analyzeVideo(youtubeUrl: string): Promise<SwarmAnalyzeResponse> {
  const base = getSwarmBaseUrl()
  if (!base) throw new Error("Swarm API URL is not configured (VITE_SWARM_API_URL)")

  const res = await fetch(`${base}/analyze`, {
    method: "POST",
    headers: swarmHeaders(true),
    body: JSON.stringify({ youtube_url: youtubeUrl }),
  })

  const text = await res.text()
  if (!res.ok) throw errorFromResponse(res, text)
  if (!text) {
    throw new Error("Empty response from /analyze")
  }
  return JSON.parse(text) as SwarmAnalyzeResponse
}
