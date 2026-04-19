import type { PersonaVote, SwarmConsensus } from "@/types"

import { hookOptions, titleOptions } from "./engine"

export const personaVotes: PersonaVote[] = [
  {
    id: "p1",
    name: "Casual learner",
    archetype: "Skimmer / low commitment",
    prefers: "Clear payoff in title; minimal jargon",
    hook: hookOptions[1].text,
    title: titleOptions[0].text,
    thumbnailConcept: "Bold text + single face",
    confidence: 0.82,
    reasoning: "Wants immediate understanding; avoids abstract metaphors.",
  },
  {
    id: "p2",
    name: "Obsessive optimizer",
    archetype: "Data-curious creator",
    prefers: "Specific mechanisms; proof language",
    hook: hookOptions[0].text,
    title: titleOptions[2].text,
    thumbnailConcept: "Analytics dip + annotation",
    confidence: 0.79,
    reasoning: "Drawn to causal claims and measurable framing.",
  },
  {
    id: "p3",
    name: "Story-first viewer",
    archetype: "Narrative driven",
    prefers: "Stakes, characters, transformation",
    hook: hookOptions[2].text,
    title: titleOptions[1].text,
    thumbnailConcept: "Split frame tension",
    confidence: 0.85,
    reasoning: "Responds to conflict setup and personal arc in title.",
  },
  {
    id: "p4",
    name: "Skeptical pro",
    archetype: "Industry insider",
    prefers: "No hype; credibility cues",
    hook: hookOptions[0].text,
    title: titleOptions[0].text,
    thumbnailConcept: "Restrained typography, proof-led",
    confidence: 0.77,
    reasoning: "Pushes back on viral wording; rewards precision.",
  },
]

export const swarmConsensus: SwarmConsensus = {
  consensusScore: 0.84,
  disagreementTopics: ["Abstract vs literal thumbnail metaphor", "Personal failure vs analytical title"],
  splitBreakdown: [
    { label: "Hook A (contrarian)", pct: 42 },
    { label: "Hook B (utility)", pct: 28 },
    { label: "Hook C (visual metaphor)", pct: 30 },
  ],
}
