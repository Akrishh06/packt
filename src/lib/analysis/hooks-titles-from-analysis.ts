import type { MainEngineAnalyzeResponse } from "@/lib/api/main-engine-types"
import type { SwarmAnalyzeResponse } from "@/lib/api/swarm-types"
import type { HookRow, OptionTag, TitleRow } from "@/types"

/** Label for the video last analyzed (Main Engine preferred, then Swarm). */
export function getAnalyzedVideoHeadline(
  me: MainEngineAnalyzeResponse | null,
  swarm: SwarmAnalyzeResponse | null
): { title: string; url?: string } | null {
  if (me) {
    const meta = me.metadata
    if (meta && typeof meta === "object" && "title" in meta) {
      const title = String((meta as { title: unknown }).title ?? "").trim()
      const url = typeof me.url === "string" ? me.url : undefined
      if (title) return { title, url }
    }
  }
  if (swarm?.video?.title) {
    return { title: swarm.video.title, url: swarm.video.url }
  }
  return null
}

function clamp(n: number, lo = 55, hi = 99): number {
  return Math.min(hi, Math.max(lo, Math.round(n)))
}

/** Swarm scores are typically 0–10; engine scores are 0–100. */
function toDisplay0to100(n: number | undefined, fallback = 75): number {
  if (n == null || Number.isNaN(n)) return fallback
  if (n <= 10) return clamp(n * 10)
  return clamp(n)
}

function tagFromFinal(final: number): OptionTag {
  if (final >= 90) return "viral"
  if (final >= 84) return "bold"
  if (final >= 76) return "safe"
  return "experimental"
}

function getMainEngineSubScores(data: MainEngineAnalyzeResponse): Record<string, number> {
  const raw = data.sub_scores
  if (!raw || typeof raw !== "object") return {}
  const out: Record<string, number> = {}
  for (const [k, v] of Object.entries(raw)) {
    if (typeof v === "number" && !Number.isNaN(v)) out[k] = v
  }
  return out
}

/** Collect narrative lines from insights + heuristic evidence (deduped). */
function collectMainEngineHookLines(data: MainEngineAnalyzeResponse): string[] {
  const lines: string[] = []
  const seen = new Set<string>()

  const push = (s: string) => {
    const t = s.trim()
    if (t.length < 12) return
    const key = t.slice(0, 120)
    if (seen.has(key)) return
    seen.add(key)
    lines.push(t)
  }

  const insights = data.insights
  if (Array.isArray(insights)) {
    for (const x of insights) {
      if (typeof x === "string") push(x)
    }
  }

  const hb = data.heuristic_breakdown
  if (hb && typeof hb === "object") {
    for (const val of Object.values(hb as Record<string, unknown>)) {
      if (!val || typeof val !== "object") continue
      const ev = (val as Record<string, unknown>).evidence
      if (!Array.isArray(ev)) continue
      for (const e of ev) {
        if (typeof e === "string") push(e)
      }
    }
  }

  return lines.slice(0, 14)
}

export function buildHookRowsFromMainEngine(data: MainEngineAnalyzeResponse): HookRow[] {
  const lines = collectMainEngineHookLines(data)
  const sub = getMainEngineSubScores(data)
  const virality = typeof data.virality_score === "number" ? data.virality_score : 70
  const tq = sub.title_quality ?? virality
  const eh = sub.engagement_health ?? virality
  const tm = sub.timing ?? virality

  if (lines.length === 0) {
    const title =
      typeof (data.metadata as Record<string, unknown> | undefined)?.title === "string"
        ? String((data.metadata as { title: string }).title)
        : typeof data.title === "string"
          ? data.title
          : ""
    if (title) {
      const final = clamp((tq + eh + tm) / 3)
      return [
        {
          id: "me-hook-fallback",
          text: `Angle based on your title: “${title.slice(0, 120)}${title.length > 120 ? "…" : ""}”`,
          curiosity: clamp(eh),
          clarity: clamp(tq),
          pace: clamp(tm),
          final,
          tag: tagFromFinal(final),
        },
      ]
    }
    return []
  }

  return lines.map((text, i) => {
    const jitter = (seed: number) => ((i * 7 + seed * 3) % 9) - 4
    const curiosity = clamp(eh + jitter(1))
    const clarity = clamp(tq + jitter(2))
    const pace = clamp(tm + jitter(3))
    const final = clamp((curiosity + clarity + pace) / 3)
    return {
      id: `me-hook-${i}`,
      text,
      curiosity,
      clarity,
      pace,
      final,
      tag: tagFromFinal(final),
    }
  })
}

export function buildTitleRowsFromMainEngine(data: MainEngineAnalyzeResponse): TitleRow[] {
  const sub = getMainEngineSubScores(data)
  const virality = typeof data.virality_score === "number" ? data.virality_score : 72
  const tq = sub.title_quality ?? virality
  const tr = sub.tag_relevance ?? virality * 0.85
  const eh = sub.engagement_health ?? virality
  const dq = sub.description_quality ?? tq

  const rows: TitleRow[] = []

  const meta = data.metadata && typeof data.metadata === "object" ? (data.metadata as Record<string, unknown>) : null
  const actualTitle = typeof meta?.title === "string" ? meta.title.trim() : ""
  if (actualTitle) {
    rows.push({
      id: "me-title-actual",
      text: actualTitle,
      clickStrength: clamp(tq),
      clarity: clamp(dq),
      specificity: clamp(tr),
      intrigue: clamp(eh),
      final: clamp((tq + dq + tr + eh) / 4),
    })
  }

  const suggestions = data.suggestions
  if (Array.isArray(suggestions)) {
    let i = 0
    for (const raw of suggestions) {
      if (!raw || typeof raw !== "object") continue
      const s = raw as Record<string, unknown>
      const suggestion = typeof s.suggestion === "string" ? s.suggestion.trim() : ""
      if (suggestion.length < 8) continue
      if (actualTitle && suggestion === actualTitle) continue
      const priority = typeof s.priority === "string" ? s.priority.toLowerCase() : ""
      const boost = priority === "high" ? 6 : priority === "medium" ? 3 : 0
      rows.push({
        id: `me-title-sugg-${i++}`,
        text: suggestion,
        clickStrength: clamp(tq + boost - 2),
        clarity: clamp(dq + boost - 4),
        specificity: clamp(tr + boost),
        intrigue: clamp(eh + boost - 3),
        final: clamp((tq + tr + eh) / 3 + boost * 0.4),
      })
    }
  }

  const insights = data.insights
  if (Array.isArray(insights) && rows.length < 4) {
    let j = 0
    for (const x of insights) {
      if (typeof x !== "string") continue
      const t = x.trim()
      if (t.length < 20 || t.length > 100) continue
      if (rows.some((r) => r.text === t)) continue
      rows.push({
        id: `me-title-insight-${j++}`,
        text: t,
        clickStrength: clamp(tq - 4),
        clarity: clamp(dq),
        specificity: clamp(tr - 2),
        intrigue: clamp(eh - 2),
        final: clamp((tq + eh) / 2 - 3),
      })
      if (rows.length >= 8) break
    }
  }

  return rows
}

export function buildHookRowsFromSwarm(data: SwarmAnalyzeResponse): HookRow[] {
  const { scores, persona_reactions: reactions } = data
  if (!Array.isArray(reactions) || reactions.length === 0) return []

  return reactions.map((p, i) => {
    const text =
      typeof p.reaction === "string" && p.reaction.trim().length > 0
        ? p.reaction.trim()
        : (p.what_worked?.[0] ?? `Persona ${p.name}: no reaction text`)
    const hookBase = toDisplay0to100(scores?.hook_strength, 75)
    const paceBase = toDisplay0to100(scores?.pacing, 72)
    const clarityBase = toDisplay0to100(scores?.retention_potential, 78)
    const conf = typeof p.confidence === "number" ? p.confidence : 0.75
    const curiosity = clamp(hookBase + conf * 12 + (i % 4))
    const clarity = clamp(clarityBase + conf * 8)
    const pace = clamp(paceBase + (i % 5))
    const final = clamp((curiosity + clarity + pace) / 3)
    return {
      id: `sw-hook-${p.id ?? i}`,
      text: text.length > 220 ? `${text.slice(0, 217)}…` : text,
      curiosity,
      clarity,
      pace,
      final,
      tag: tagFromFinal(final),
    }
  })
}

export function buildTitleRowsFromSwarm(data: SwarmAnalyzeResponse): TitleRow[] {
  const rows: TitleRow[] = []
  const { video, scores } = data
  const v = toDisplay0to100(scores?.virality, 75)
  const hook = toDisplay0to100(scores?.hook_strength, 72)
  const share = toDisplay0to100(scores?.shareability, 70)

  if (video?.title) {
    rows.push({
      id: "sw-title-actual",
      text: video.title,
      clickStrength: clamp(v),
      clarity: clamp(hook),
      specificity: clamp(share),
      intrigue: clamp((v + hook) / 2),
      final: clamp((v + hook + share) / 3),
    })
  }

  const beyond = data.beyond_analytics_insights
  if (Array.isArray(beyond)) {
    let i = 0
    for (const item of beyond) {
      if (!item || typeof item !== "object") continue
      const headline = typeof item.headline === "string" ? item.headline.trim() : ""
      if (headline.length < 12) continue
      rows.push({
        id: `sw-title-beyond-${i++}`,
        text: headline,
        clickStrength: clamp(v - 3 + (i % 5)),
        clarity: clamp(hook + 2),
        specificity: clamp(share - 2),
        intrigue: clamp(v),
        final: clamp((v + hook) / 2),
      })
    }
  }

  const playbook = data.replication_playbook
  if (Array.isArray(playbook) && rows.length < 6) {
    let j = 0
    for (const line of playbook) {
      if (typeof line !== "string") continue
      const t = line.trim()
      if (t.length < 15 || t.length > 120) continue
      rows.push({
        id: `sw-title-play-${j++}`,
        text: t,
        clickStrength: clamp(v - 5),
        clarity: clamp(hook),
        specificity: clamp(share + 3),
        intrigue: clamp(hook - 2),
        final: clamp((v + share) / 2 - 2),
      })
      if (rows.length >= 8) break
    }
  }

  return rows
}
