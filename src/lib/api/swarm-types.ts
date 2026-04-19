/** AI Swarm backend — matches API_FOR_FRONTEND_SWARM_FINAL.md v1.1 */

export type SwarmVerdict = "hooked" | "stayed" | "bounced" | "skipped"

export interface SwarmPersonaDefinition {
  id: string
  name: string
  descriptor: string
  personality: string
  biases: string[]
}

export interface SwarmPersonasResponse {
  personas: SwarmPersonaDefinition[]
}

export interface SwarmHealthResponse {
  status: string
  gemini_configured?: boolean
  youtube_configured?: boolean
}

export interface SwarmVideoInfo {
  url: string
  video_id: string
  title: string
  channel: string
  thumbnail_url: string
  duration_seconds: number
  duration_label: string
  views: number
  likes: number
  format: string
  transcript_available: boolean
}

export interface SwarmScores {
  virality: number
  hook_strength: number
  pacing: number
  retention_potential: number
  rewatchability: number
  shareability: number
  replicability: number
}

export interface SwarmPersonaReaction {
  id: string
  name: string
  descriptor: string
  verdict: SwarmVerdict
  bounce_timestamp_seconds: number | null
  bounce_label: string | null
  favourite_moment_seconds: number | null
  favourite_moment_label: string | null
  favourite_moment_reason: string | null
  reaction: string
  what_worked: string[]
  what_didnt: string[]
  confidence: number
}

export interface SwarmConsensus {
  percent_hooked: number
  percent_finished: number
  agreement_signals: string[]
  disagreement_signals: string[]
}

export interface SwarmAnalyzeResponse {
  video: SwarmVideoInfo
  scores: SwarmScores
  benchmarks?: Record<string, unknown>
  persona_reactions: SwarmPersonaReaction[]
  retention_curve?: Record<string, unknown>
  emotional_arc?: Record<string, unknown>
  success_factors?: { factor: string; weight: number; supporting_personas: string[] }[]
  weakness_map?: {
    weakness: string
    severity: number
    affected_personas: string[]
    timestamp_seconds?: number
  }[]
  consensus: SwarmConsensus
  disagreement_matrix?: Record<string, unknown>
  replication_playbook?: string[]
  beyond_analytics_insights?: { headline: string; detail: string; action: string }[]
  meta?: {
    analysis_version?: string
    personas_used?: number
    analysis_duration_ms?: number
    transcript_source?: string
    dataset_calibrated?: boolean
  }
}

export interface SwarmApiErrorBody {
  error?: string
  message?: string
}
