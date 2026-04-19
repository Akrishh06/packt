import type { EngineOption, FinalRecommendation, ThumbnailConcept } from "@/types"

export const hookOptions: EngineOption[] = [
  {
    id: "h1",
    text: "Most creators fix audio last — and it costs them the first 30 seconds.",
    score: 91,
    confidence: 0.88,
    reasoning: "Opens with a contrarian pattern interrupt; strong curiosity loop without clickbait tone.",
    tag: "bold",
  },
  {
    id: "h2",
    text: "Here is the one cut that saves watch time (without fancy gear).",
    score: 86,
    confidence: 0.81,
    reasoning: "Clear utility promise; aligns with how-to intent in transcript.",
    tag: "safe",
  },
  {
    id: "h3",
    text: "If your retention graph looks like this, your hook is lying to you.",
    score: 89,
    confidence: 0.79,
    reasoning: "Visual metaphor implied; higher risk but strong for analytical audiences.",
    tag: "experimental",
  },
]

export const titleOptions: EngineOption[] = [
  {
    id: "t1",
    text: "The First 30 Seconds Decide Everything (Editing Breakdown)",
    score: 88,
    confidence: 0.85,
    reasoning: "Specific frame + outcome; avoids vague superlatives.",
    tag: "safe",
  },
  {
    id: "t2",
    text: "I Ruined 40 Videos Before Learning This One Cut",
    score: 92,
    confidence: 0.87,
    reasoning: "Personal stake + curiosity; matches swarm bold persona lean.",
    tag: "viral",
  },
  {
    id: "t3",
    text: "Retention Is Not a Mystery — It Is a Signal Problem",
    score: 84,
    confidence: 0.78,
    reasoning: "Thought-leader tone; better for subscribers than cold traffic.",
    tag: "bold",
  },
]

export const thumbnailConcepts: ThumbnailConcept[] = [
  {
    id: "th1",
    concept: "Split frame: waveform vs silent face; caption “first 30s”",
    ctrPrediction: 6.8,
    emotionalTrigger: "Tension / curiosity",
    contrastStrength: "high",
    swarmPreferencePct: 38,
  },
  {
    id: "th2",
    concept: "Single subject, oversized text: “RETENTION” with subtle graph line",
    ctrPrediction: 7.4,
    emotionalTrigger: "Authority",
    contrastStrength: "medium",
    swarmPreferencePct: 44,
    isWinner: true,
  },
  {
    id: "th3",
    concept: "Dark background, small UI mock of analytics with red dip",
    ctrPrediction: 6.1,
    emotionalTrigger: "Fear of missing growth",
    contrastStrength: "high",
    swarmPreferencePct: 18,
  },
]

export const finalRecommendation: FinalRecommendation = {
  hook: hookOptions[0].text,
  title: titleOptions[1].text,
  thumbnailConceptId: "th2",
  viralityScore: 87,
  confidence: 0.86,
  summary:
    "Combines a bold narrative hook with a personal-title frame and a high-contrast thumbnail that telegraphs the payoff in one glance. Engine scores align with swarm consensus on clarity and curiosity balance.",
}
