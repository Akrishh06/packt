import {
  BarChart3,
  Clock,
  ExternalLink,
  Eye,
  Lightbulb,
  Sparkles,
  Target,
  ThumbsUp,
  Video,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import type { MainEngineAnalyzeResponse } from "@/lib/api/main-engine-types"
import { cn } from "@/lib/utils"

function pickNumber(data: MainEngineAnalyzeResponse, ...paths: string[]): number | undefined {
  for (const path of paths) {
    const parts = path.split(".")
    let cur: unknown = data
    for (const p of parts) {
      if (cur && typeof cur === "object" && p in (cur as object)) cur = (cur as Record<string, unknown>)[p]
      else {
        cur = undefined
        break
      }
    }
    if (typeof cur === "number" && !Number.isNaN(cur)) return cur
  }
  return undefined
}

function pickString(data: MainEngineAnalyzeResponse, ...paths: string[]): string | undefined {
  for (const path of paths) {
    const parts = path.split(".")
    let cur: unknown = data
    for (const p of parts) {
      if (cur && typeof cur === "object" && p in (cur as object)) cur = (cur as Record<string, unknown>)[p]
      else {
        cur = undefined
        break
      }
    }
    if (typeof cur === "string" && cur.length > 0) return cur
  }
  return undefined
}

function asStringList(v: unknown, max = 10): string[] {
  if (!Array.isArray(v)) return []
  return v.filter((x): x is string => typeof x === "string").slice(0, max)
}

type SuggestionRow = {
  area?: string
  priority?: string
  suggestion?: string
  examples?: unknown
}

function asSuggestions(v: unknown): SuggestionRow[] {
  if (!Array.isArray(v)) return []
  return v
    .filter((x): x is Record<string, unknown> => x != null && typeof x === "object")
    .map((x) => ({
      area: typeof x.area === "string" ? x.area : undefined,
      priority: typeof x.priority === "string" ? x.priority : undefined,
      suggestion: typeof x.suggestion === "string" ? x.suggestion : undefined,
      examples: x.examples,
    }))
    .filter((r) => r.suggestion)
    .slice(0, 8)
}

const SUB_SCORE_LABELS: Record<string, string> = {
  title_quality: "Title quality",
  tag_relevance: "Tag relevance",
  engagement_health: "Engagement",
  audience_traction: "Audience traction",
  timing: "Timing",
  description_quality: "Description",
}

function getSubScores(data: MainEngineAnalyzeResponse): { key: string; label: string; value: number }[] {
  const raw = data.sub_scores
  if (!raw || typeof raw !== "object") return []
  return Object.entries(raw as Record<string, unknown>)
    .filter(([, v]) => typeof v === "number" && !Number.isNaN(v as number))
    .map(([k, v]) => ({
      key: k,
      label: SUB_SCORE_LABELS[k] ?? k.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
      value: v as number,
    }))
}

function formatDuration(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "—"
  const h = Math.floor(seconds / 3600)
  const m = Math.floor((seconds % 3600) / 60)
  const s = Math.floor(seconds % 60)
  if (h > 0) return `${h}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`
  return `${m}:${s.toString().padStart(2, "0")}`
}

function formatCount(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`
  return n.toLocaleString()
}

function priorityStyles(priority?: string): string {
  const p = priority?.toLowerCase() ?? ""
  if (p === "high")
    return "border-amber-500/35 bg-gradient-to-br from-amber-500/10 to-card text-amber-100/95"
  if (p === "medium")
    return "border-sky-500/35 bg-gradient-to-br from-sky-500/10 to-card text-sky-100/95"
  return "border-border/80 bg-card/80 text-foreground"
}

function ScoreBar({ value, className }: { value: number; className?: string }) {
  const pct = Math.min(100, Math.max(0, value))
  return (
    <div className={cn("h-2 w-full overflow-hidden rounded-full bg-muted/60", className)}>
      <div
        className="h-full rounded-full bg-gradient-to-r from-primary/80 to-primary transition-[width] duration-500"
        style={{ width: `${pct}%` }}
      />
    </div>
  )
}

export function MainEngineLivePanel({
  data,
  className,
}: {
  data: MainEngineAnalyzeResponse
  className?: string
}) {
  const virality = pickNumber(
    data,
    "virality_score",
    "virality",
    "scores.virality",
    "overall_score",
    "score"
  )
  const viralityLabel = pickString(data, "virality_label")
  const title =
    pickString(data, "metadata.title", "video.title", "title", "video_title") ??
    pickString(data, "snippet.title") ??
    "Latest engine run"
  const channel = pickString(data, "metadata.channel_title", "channel_title")
  const thumb = pickString(data, "metadata.thumbnail_url", "thumbnail_url")
  const videoId = pickString(data, "video_id")
  const watchUrl = pickString(data, "url") ?? (videoId ? `https://www.youtube.com/watch?v=${videoId}` : undefined)

  const views = pickNumber(data, "metadata.views", "views")
  const likes = pickNumber(data, "metadata.likes", "likes")
  const durationSec = pickNumber(data, "metadata.duration_seconds", "duration_seconds")

  const categoryName = pickString(data, "category.name", "metadata.category")
  const insights = asStringList(data.insights)
  const suggestions = asSuggestions(data.suggestions)
  const subScores = getSubScores(data)

  const v = typeof virality === "number" ? virality : null
  const ringDeg = v != null ? (v / 100) * 360 : 0

  return (
    <div className={cn("space-y-6", className)}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="flex size-9 items-center justify-center rounded-xl bg-primary/15 ring-1 ring-primary/25">
            <Sparkles className="size-4 text-primary" />
          </span>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">Main Engine</p>
            <p className="text-xs text-muted-foreground">Live analysis</p>
          </div>
        </div>
        {categoryName ? (
          <Badge variant="secondary" className="font-normal">
            {categoryName}
          </Badge>
        ) : null}
      </div>

      <div className="grid gap-4 lg:grid-cols-5">
        {/* Video spotlight */}
        <Card className="group relative overflow-hidden border-border/70 bg-card/50 ring-1 ring-foreground/5 lg:col-span-3">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(45,212,191,0.12),transparent)]" />
          {thumb ? (
            <div className="relative aspect-video w-full overflow-hidden border-b border-border/50 bg-muted">
              <img
                src={thumb}
                alt=""
                className="size-full object-cover transition duration-500 group-hover:scale-[1.02]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
            </div>
          ) : (
            <div className="flex aspect-video items-center justify-center border-b border-border/50 bg-muted/30">
              <Video className="size-14 text-muted-foreground/40" />
            </div>
          )}
          <CardHeader className="relative gap-3 pb-2">
            <CardTitle className="text-pretty text-lg font-semibold leading-snug tracking-tight md:text-xl">
              {title}
            </CardTitle>
            {channel ? <CardDescription className="text-sm font-medium text-foreground/80">{channel}</CardDescription> : null}
            <div className="flex flex-wrap gap-3 pt-1 text-xs text-muted-foreground">
              {typeof views === "number" ? (
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-muted/50 px-2 py-1">
                  <Eye className="size-3.5 shrink-0 text-primary/80" />
                  {formatCount(views)} views
                </span>
              ) : null}
              {typeof likes === "number" ? (
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-muted/50 px-2 py-1">
                  <ThumbsUp className="size-3.5 shrink-0 text-primary/80" />
                  {formatCount(likes)}
                </span>
              ) : null}
              {typeof durationSec === "number" ? (
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-muted/50 px-2 py-1">
                  <Clock className="size-3.5 shrink-0 text-primary/80" />
                  {formatDuration(durationSec)}
                </span>
              ) : null}
            </div>
            {watchUrl ? (
              <a
                href={watchUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-fit items-center gap-1.5 text-sm font-medium text-primary hover:underline"
              >
                Open on YouTube
                <ExternalLink className="size-3.5" />
              </a>
            ) : null}
          </CardHeader>
        </Card>

        {/* Virality ring card */}
        <Card className="relative overflow-hidden border-primary/30 bg-gradient-to-b from-primary/10 via-card to-card ring-1 ring-primary/20 lg:col-span-2">
          <div className="pointer-events-none absolute -right-10 top-0 size-40 rounded-full bg-primary/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-8 -left-8 size-32 rounded-full bg-primary/10 blur-2xl" />
          <CardHeader className="relative">
            <div className="flex items-center gap-2 text-primary">
              <BarChart3 className="size-4" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em]">Virality</span>
            </div>
            <CardTitle className="sr-only">Virality score</CardTitle>
          </CardHeader>
          <CardContent className="relative flex flex-col items-center justify-center gap-4 pb-8 pt-0">
            {v != null ? (
              <>
                <div
                  className="relative flex size-40 items-center justify-center"
                  style={{
                    background: `conic-gradient(from -90deg, hsl(var(--primary)) ${ringDeg}deg, hsl(var(--muted) / 0.45) 0deg)`,
                    borderRadius: "9999px",
                  }}
                >
                  <div className="flex size-[calc(100%-10px)] flex-col items-center justify-center rounded-full bg-card shadow-inner ring-1 ring-border/60">
                    <span className="text-4xl font-bold tabular-nums tracking-tight text-foreground">{v.toFixed(1)}</span>
                    <span className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">/ 100</span>
                  </div>
                </div>
                {viralityLabel ? (
                  <Badge className="px-3 py-1 text-xs font-semibold">{viralityLabel}</Badge>
                ) : null}
              </>
            ) : (
              <p className="text-sm text-muted-foreground">No score in response</p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Sub-scores */}
      {subScores.length > 0 ? (
        <div>
          <div className="mb-3 flex items-center gap-2">
            <Target className="size-4 text-primary" />
            <h3 className="text-sm font-semibold tracking-tight text-foreground">Score breakdown</h3>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {subScores.map((s) => (
              <Card
                key={s.key}
                className="border-border/70 bg-card/40 ring-1 ring-foreground/5 transition-colors hover:border-border"
              >
                <CardContent className="space-y-3 p-4">
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="text-xs font-medium leading-snug text-muted-foreground">{s.label}</p>
                    <span className="text-lg font-semibold tabular-nums text-foreground">{s.value.toFixed(1)}</span>
                  </div>
                  <ScoreBar value={s.value} />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      ) : null}

      {/* Insights */}
      {insights.length > 0 ? (
        <Card className="overflow-hidden border-border/70 bg-gradient-to-br from-card via-card to-muted/20 ring-1 ring-foreground/5">
          <CardHeader className="border-b border-border/50 bg-muted/20 pb-4">
            <div className="flex items-center gap-2">
              <Lightbulb className="size-5 text-amber-400/90" />
              <CardTitle className="text-base">Key insights</CardTitle>
            </div>
            <CardDescription>Signals the engine surfaced from metadata and benchmarks.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2 pt-5">
            {insights.map((line, i) => (
              <div
                key={i}
                className="flex gap-3 rounded-xl border border-border/40 bg-background/40 px-4 py-3 text-sm leading-relaxed text-foreground/95"
              >
                <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-md bg-primary/15 text-[11px] font-bold text-primary">
                  {i + 1}
                </span>
                <p className="min-w-0 flex-1">{line}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      ) : null}

      {/* Suggestions */}
      {suggestions.length > 0 ? (
        <div>
          <div className="mb-3 flex items-center gap-2">
            <Sparkles className="size-4 text-primary" />
            <h3 className="text-sm font-semibold tracking-tight text-foreground">Action items</h3>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {suggestions.map((s, i) => (
              <Card
                key={i}
                className={cn(
                  "border bg-card/60 shadow-sm ring-1 ring-foreground/5 transition-transform hover:-translate-y-0.5",
                  priorityStyles(s.priority)
                )}
              >
                <CardContent className="space-y-2 p-4">
                  <div className="flex flex-wrap items-center gap-2">
                    {s.area ? (
                      <Badge variant="outline" className="font-normal capitalize">
                        {s.area}
                      </Badge>
                    ) : null}
                    {s.priority ? (
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                        {s.priority} priority
                      </span>
                    ) : null}
                  </div>
                  <p className="text-sm leading-relaxed text-foreground/95">{s.suggestion}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      ) : null}

      {/* Raw JSON */}
      <details className="group rounded-2xl border border-border/60 bg-muted/15 ring-1 ring-foreground/5">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3.5 text-sm font-medium outline-none marker:content-none [&::-webkit-details-marker]:hidden">
          <span className="flex items-center gap-2 text-muted-foreground group-open:text-foreground">
            <span className="rounded-md bg-muted/50 px-2 py-0.5 font-mono text-[11px] text-foreground/80">JSON</span>
            Technical details
          </span>
          <span className="text-xs text-muted-foreground transition group-open:rotate-90">▸</span>
        </summary>
        <div className="border-t border-border/50 px-2 pb-3 pt-1">
          <pre className="max-h-[min(16rem,40vh)] overflow-auto overscroll-contain rounded-xl bg-background/90 p-4 font-mono text-[11px] leading-relaxed text-muted-foreground ring-1 ring-border/40">
            {JSON.stringify(data, null, 2)}
          </pre>
        </div>
      </details>

      <p className="text-center text-xs text-muted-foreground">
        API docs:{" "}
        <a
          className="text-primary underline-offset-4 hover:underline"
          href="https://datahack-api.onrender.com/docs"
          target="_blank"
          rel="noreferrer"
        >
          Swagger
        </a>
        {" · "}
        <a
          className="text-primary underline-offset-4 hover:underline"
          href="https://datahack-api.onrender.com/openapi.json"
          target="_blank"
          rel="noreferrer"
        >
          OpenAPI
        </a>
      </p>
    </div>
  )
}
