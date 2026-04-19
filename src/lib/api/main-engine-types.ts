/** Main Engine (datahack-api) — see /docs on the deployed service for full schema. */

export type MainEngineAnalyzeRequest = {
  url?: string
  video_id?: string
  use_gemini?: boolean
}

/** Loose JSON from POST /analyze — map to UI as the OpenAPI spec evolves. */
export type MainEngineAnalyzeResponse = Record<string, unknown>

export type MainEngineHealthResponse = {
  ok?: boolean
  gemini_configured?: boolean
  benchmarks_rows?: number
  categories_available?: number
  [key: string]: unknown
}

export type MainEngineRootResponse = Record<string, unknown>

export type BenchmarkCategory = {
  id?: number
  name?: string
  median_views?: number
  [key: string]: unknown
}

export type BenchmarksListResponse = {
  categories?: BenchmarkCategory[]
  [key: string]: unknown
}
