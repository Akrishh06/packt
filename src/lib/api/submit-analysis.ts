import type { SubmitAnalysisPayload } from "@/lib/api/types"
import type { SwarmAnalyzeResponse } from "@/lib/api/swarm-types"
import { analyzeVideo } from "@/lib/api/swarm-api"

export { getPacktApiBaseUrl, getSwarmBaseUrl, analyzeVideo } from "@/lib/api/swarm-api"
export { fetchSwarmHealth, fetchSwarmPersonas } from "@/lib/api/swarm-api"

/**
 * Runs Swarm `POST /analyze` with `{ youtube_url }` only.
 * Optional niche/audience/tone/outcome stay on the client until the Main Engine accepts them.
 */
export async function submitAnalysis(payload: SubmitAnalysisPayload): Promise<SwarmAnalyzeResponse> {
  return analyzeVideo(payload.youtubeUrl.trim())
}
