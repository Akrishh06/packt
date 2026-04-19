import type { AnalyzeVideoOptions } from "@/lib/api/swarm-api"
import type { SubmitAnalysisPayload } from "@/lib/api/types"
import type { SwarmAnalyzeResponse } from "@/lib/api/swarm-types"
import { analyzeVideo } from "@/lib/api/swarm-api"

export {
  type AnalyzeVideoOptions,
  SWARM_ANALYZE_TIMEOUT_MS,
  analyzeVideo,
  getPacktApiBaseUrl,
  getSwarmBaseUrl,
} from "@/lib/api/swarm-api"
export { fetchSwarmHealth, fetchSwarmPersonas } from "@/lib/api/swarm-api"

/**
 * Runs Swarm `POST /analyze` with `{ youtube_url }` only.
 * Optional niche/audience/tone/outcome stay on the client until the Main Engine accepts them.
 */
export async function submitAnalysis(
  payload: SubmitAnalysisPayload,
  options?: AnalyzeVideoOptions
): Promise<SwarmAnalyzeResponse> {
  return analyzeVideo(payload.youtubeUrl.trim(), options)
}
