export type OptionTag = "safe" | "bold" | "viral" | "experimental"

export interface StatMetric {
  id: string
  label: string
  value: string
  hint?: string
  delta?: string
}

export interface RecentAnalysis {
  id: string
  title: string
  videoUrl: string
  status: "complete" | "processing" | "queued"
  viralityScore: number
  ranAt: string
}

export interface EngineOption {
  id: string
  text: string
  score: number
  confidence: number
  reasoning: string
  tag: OptionTag
}

export interface ThumbnailConcept {
  id: string
  concept: string
  ctrPrediction: number
  emotionalTrigger: string
  contrastStrength: "low" | "medium" | "high"
  swarmPreferencePct: number
  isWinner?: boolean
}

export interface FinalRecommendation {
  hook: string
  title: string
  thumbnailConceptId: string
  viralityScore: number
  confidence: number
  summary: string
}

export interface PersonaVote {
  id: string
  name: string
  archetype: string
  prefers: string
  hook: string
  title: string
  thumbnailConcept: string
  confidence: number
  reasoning: string
}

export interface SwarmConsensus {
  consensusScore: number
  disagreementTopics: string[]
  splitBreakdown: { label: string; pct: number }[]
}

export interface HookRow {
  id: string
  text: string
  curiosity: number
  clarity: number
  pace: number
  final: number
  tag: OptionTag
}

export interface TitleRow {
  id: string
  text: string
  clickStrength: number
  clarity: number
  specificity: number
  intrigue: number
  final: number
}

export interface AnalyticsSeriesPoint {
  date: string
  virality: number
  ctrLift: number
  swarmAgreement: number
  confidence: number
}

export interface ConceptTrendPoint {
  month: string
  score: number
}

export interface HookTypePoint {
  type: string
  score: number
}

export interface ApiStatus {
  name: string
  status: "operational" | "degraded"
  lastSync: string
}
