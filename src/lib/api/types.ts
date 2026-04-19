import type { SwarmAnalyzeResponse } from "@/lib/api/swarm-types"

/** Form payload from New Analysis — only `youtubeUrl` is sent to Swarm today. */
export type SubmitAnalysisPayload = {
  youtubeUrl: string
  niche?: string
  audience?: string
  tone?: string
  outcome?: string
}

export type SubmitAnalysisResponse = SwarmAnalyzeResponse
