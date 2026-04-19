import type {
  MainEngineAnalyzeRequest,
  MainEngineAnalyzeResponse,
  MainEngineHealthResponse,
  MainEngineRootResponse,
  BenchmarksListResponse,
} from "@/lib/api/main-engine-types"

/** Default from your Main Engine deploy — override with `VITE_MAIN_ENGINE_API_URL`. */
export const MAIN_ENGINE_DEFAULT_BASE = "https://datahack-api.onrender.com"

function errorFromResponse(res: Response, text: string): Error {
  try {
    const j = JSON.parse(text) as { message?: string; error?: string; detail?: string }
    return new Error(j.message || j.detail || j.error || text.slice(0, 400))
  } catch {
    return new Error(text.slice(0, 400) || `HTTP ${res.status}`)
  }
}

/** Base URL with no trailing slash. Returns `null` if Main Engine calls are disabled. */
export function getMainEngineBaseUrl(): string | null {
  if (import.meta.env.VITE_MAIN_ENGINE_DISABLED === "true") return null
  const raw = import.meta.env.VITE_MAIN_ENGINE_API_URL?.trim()
  return raw || MAIN_ENGINE_DEFAULT_BASE
}

async function parseJson<T>(res: Response): Promise<T> {
  const text = await res.text()
  if (!res.ok) throw errorFromResponse(res, text)
  if (!text) return {} as T
  return JSON.parse(text) as T
}

/** `GET /` — service info */
export async function fetchMainEngineRoot(): Promise<MainEngineRootResponse> {
  const base = getMainEngineBaseUrl()
  if (!base) throw new Error("Main Engine API is disabled")
  const res = await fetch(`${base}/`, { headers: { Accept: "application/json" } })
  return parseJson<MainEngineRootResponse>(res)
}

/** `GET /health` — warm the Render instance before demos */
export async function fetchMainEngineHealth(): Promise<MainEngineHealthResponse> {
  const base = getMainEngineBaseUrl()
  if (!base) throw new Error("Main Engine API is disabled")
  const res = await fetch(`${base}/health`, { headers: { Accept: "application/json" } })
  return parseJson<MainEngineHealthResponse>(res)
}

/** `GET /benchmarks` */
export async function fetchMainEngineBenchmarks(): Promise<BenchmarksListResponse> {
  const base = getMainEngineBaseUrl()
  if (!base) throw new Error("Main Engine API is disabled")
  const res = await fetch(`${base}/benchmarks`, { headers: { Accept: "application/json" } })
  return parseJson<BenchmarksListResponse>(res)
}

/** `GET /benchmarks/{category_id}` */
export async function fetchMainEngineBenchmarkCategory(categoryId: number): Promise<Record<string, unknown>> {
  const base = getMainEngineBaseUrl()
  if (!base) throw new Error("Main Engine API is disabled")
  const res = await fetch(`${base}/benchmarks/${categoryId}`, {
    headers: { Accept: "application/json" },
  })
  return parseJson<Record<string, unknown>>(res)
}

/**
 * `POST /analyze` — body `{ url?, video_id?, use_gemini? }` (one of url / video_id required).
 * CORS is open on the deployed service.
 */
export async function postMainEngineAnalyze(
  body: MainEngineAnalyzeRequest
): Promise<MainEngineAnalyzeResponse> {
  const base = getMainEngineBaseUrl()
  if (!base) throw new Error("Main Engine API is disabled")

  const res = await fetch(`${base}/analyze`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(body),
  })
  return parseJson<MainEngineAnalyzeResponse>(res)
}

/** Convenience: analyze by watch URL */
export async function analyzeUrlWithMainEngine(url: string, useGemini?: boolean) {
  return postMainEngineAnalyze({ url, use_gemini: useGemini })
}
