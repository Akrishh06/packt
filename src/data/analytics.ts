import type {
  AnalyticsSeriesPoint,
  ConceptTrendPoint,
  HookTypePoint,
} from "@/types"

export const viralityHistory: AnalyticsSeriesPoint[] = [
  { date: "Jan", virality: 62, ctrLift: 8, swarmAgreement: 0.72, confidence: 0.71 },
  { date: "Feb", virality: 65, ctrLift: 10, swarmAgreement: 0.75, confidence: 0.74 },
  { date: "Mar", virality: 71, ctrLift: 12, swarmAgreement: 0.78, confidence: 0.76 },
  { date: "Apr", virality: 74, ctrLift: 14, swarmAgreement: 0.81, confidence: 0.79 },
  { date: "May", virality: 78, ctrLift: 16, swarmAgreement: 0.83, confidence: 0.82 },
  { date: "Jun", virality: 80, ctrLift: 17, swarmAgreement: 0.84, confidence: 0.84 },
]

export const conceptTrends: ConceptTrendPoint[] = [
  { month: "M1", score: 68 },
  { month: "M2", score: 71 },
  { month: "M3", score: 74 },
  { month: "M4", score: 77 },
  { month: "M5", score: 79 },
  { month: "M6", score: 82 },
]

export const hookTypes: HookTypePoint[] = [
  { type: "Contrarian open", score: 86 },
  { type: "Personal stake", score: 84 },
  { type: "Mechanism / how", score: 79 },
  { type: "Proof / data", score: 77 },
  { type: "Story beat", score: 81 },
]
