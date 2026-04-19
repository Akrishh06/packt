import { useEffect, useRef, useState } from "react"
import { useSearchParams } from "react-router-dom"
import { motion } from "framer-motion"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { PageHeader } from "@/components/layout/page-header"
import { LoadingAnalysis } from "@/components/dashboard/loading-analysis"
import { PipelineFlow } from "@/components/dashboard/pipeline-flow"
import { useMainEngineAnalysis } from "@/context/main-engine-analysis-context"
import { useSwarmAnalysis } from "@/context/swarm-analysis-context"
import { humanizeApiAnalysisError } from "@/lib/api/main-engine-errors"
import {
  analyzeUrlWithMainEngine,
  fetchMainEngineHealth,
  getMainEngineBaseUrl,
} from "@/lib/api/main-engine-api"
import type { MainEngineAnalyzeResponse } from "@/lib/api/main-engine-types"
import { SWARM_ANALYZE_TIMEOUT_MS, fetchSwarmHealth } from "@/lib/api/swarm-api"
import { getPacktApiBaseUrl, submitAnalysis } from "@/lib/api/submit-analysis"
import type { SwarmAnalyzeResponse } from "@/lib/api/swarm-types"

const niches = ["Productivity", "Tech reviews", "Finance", "Fitness", "Education"]
const audiences = ["Broad", "Niche experts", "Beginners", "Pros"]
const tones = ["Calm", "Direct", "Playful", "Authoritative"]
const outcomes = ["Max CTR", "Subscriber fit", "Watch time", "Shareability"]

export function NewAnalysisPage() {
  const { setLastAnalysis: setSwarmLastAnalysis } = useSwarmAnalysis()
  const { setLastAnalysis: setMainEngineLastAnalysis } = useMainEngineAnalysis()
  const [searchParams] = useSearchParams()
  const [url, setUrl] = useState(() => searchParams.get("url")?.trim() ?? "")

  const [niche, setNiche] = useState(niches[0])
  const [audience, setAudience] = useState(audiences[0])
  const [tone, setTone] = useState(tones[0])
  const [outcome, setOutcome] = useState(outcomes[0])
  const [loading, setLoading] = useState(false)
  const [step, setStep] = useState(0)
  const [done, setDone] = useState(false)

  const swarmOn = Boolean(getPacktApiBaseUrl())
  const engineOn = getMainEngineBaseUrl() !== null
  const liveApis = swarmOn || engineOn

  const progressRef = useRef<ReturnType<typeof setInterval> | null>(null)

  /** Demo mode: fake multi-step progress when no backend is configured. */
  useEffect(() => {
    if (liveApis) return
    if (!loading) return
    if (step >= 4) {
      const doneTimer = window.setTimeout(() => {
        setLoading(false)
        setDone(true)
      }, 0)
      return () => window.clearTimeout(doneTimer)
    }
    const t = window.setTimeout(() => setStep((s) => s + 1), 1100)
    return () => window.clearTimeout(t)
  }, [liveApis, loading, step])

  useEffect(() => {
    if (!done) return
    if (liveApis) return
    toast.success("Analysis complete", {
      id: "analysis-complete",
      description: "Review Engine output and Swarm consensus (demo).",
    })
  }, [done, liveApis])

  useEffect(() => {
    return () => {
      if (progressRef.current) window.clearInterval(progressRef.current)
    }
  }, [])

  async function handleAnalyze() {
    const trimmed = url.trim()
    if (!trimmed) {
      toast.error("Add a YouTube URL", { description: "Paste a valid watch or youtu.be link." })
      return
    }

    if (!liveApis) {
      setDone(false)
      setStep(0)
      setLoading(true)
      return
    }

    setDone(false)
    setLoading(true)
    setStep(0)
    if (progressRef.current) window.clearInterval(progressRef.current)
    progressRef.current = window.setInterval(() => {
      setStep((s) => (s < 3 ? s + 1 : s))
    }, 750)

    let swarmTimeoutId: ReturnType<typeof setTimeout> | undefined
    try {
      if (swarmOn) {
        void fetchSwarmHealth().catch(() => {})
      }
      if (engineOn) {
        void fetchMainEngineHealth().catch(() => {})
      }

      const labels: ("swarm" | "engine")[] = []
      const promises: Promise<unknown>[] = []

      if (swarmOn) {
        const swarmAbort = new AbortController()
        swarmTimeoutId = window.setTimeout(() => swarmAbort.abort(), SWARM_ANALYZE_TIMEOUT_MS)
        labels.push("swarm")
        promises.push(
          submitAnalysis(
            {
              youtubeUrl: trimmed,
              niche,
              audience,
              tone,
              outcome,
            },
            { signal: swarmAbort.signal }
          )
        )
      }
      if (engineOn) {
        labels.push("engine")
        promises.push(analyzeUrlWithMainEngine(trimmed))
      }

      const settled = await Promise.allSettled(promises)

      const failures: string[] = []
      let swarmOk = false
      let engineOk = false

      settled.forEach((result, i) => {
        const label = labels[i]
        if (result.status === "fulfilled") {
          if (label === "swarm") {
            setSwarmLastAnalysis(result.value as SwarmAnalyzeResponse)
            swarmOk = true
          } else {
            setMainEngineLastAnalysis(result.value as MainEngineAnalyzeResponse)
            engineOk = true
          }
        } else {
          const raw = result.reason instanceof Error ? result.reason.message : String(result.reason)
          const msg = humanizeApiAnalysisError(raw, label === "swarm" ? "swarm" : "engine")
          failures.push(`${label === "swarm" ? "Swarm" : "Main Engine"}: ${msg}`)
        }
      })

      const got = (swarmOk ? 1 : 0) + (engineOk ? 1 : 0)
      if (got === 0) {
        toast.error("Analysis failed", { description: failures.join(" · ") })
        setStep(0)
        setLoading(false)
        return
      }

      if (failures.length) {
        toast.warning("Partial success", { description: failures.join(" · ") })
      } else {
        toast.success("Analysis complete", {
          id: "analysis-complete",
          description:
            swarmOk && engineOk
              ? "Swarm and Main Engine finished."
              : swarmOk
                ? "Swarm finished."
                : "Main Engine finished.",
        })
      }

      setStep(4)
      setLoading(false)
      setDone(true)
    } catch (err) {
      const message = err instanceof Error ? err.message : "Request failed"
      toast.error("Analysis request failed", { description: message })
      setStep(0)
      setLoading(false)
    } finally {
      if (swarmTimeoutId) window.clearTimeout(swarmTimeoutId)
      if (progressRef.current) {
        window.clearInterval(progressRef.current)
        progressRef.current = null
      }
    }
  }

  const showPipeline = loading || done

  return (
    <div className="space-y-10">
      <PageHeader
        title="New analysis"
        description="Submit a YouTube URL. Packt retrieves transcript context and runs the engine and swarm—nothing is uploaded or stored as a raw file."
      />

      {!liveApis ? (
        <p className="rounded-xl border border-border/60 bg-muted/20 px-4 py-3 text-xs text-muted-foreground">
          <span className="font-medium text-foreground">Demo mode.</span> Set{" "}
          <code className="rounded bg-muted px-1 py-0.5 font-mono text-[11px]">VITE_SWARM_API_URL</code> for
          Swarm, or rely on the default Main Engine at{" "}
          <code className="rounded bg-muted px-1 py-0.5 font-mono text-[11px]">datahack-api.onrender.com</code>.
          Set <code className="rounded bg-muted px-1 py-0.5 font-mono text-[11px]">VITE_MAIN_ENGINE_DISABLED=true</code>{" "}
          to turn off Main Engine calls. First request after idle may be slow (Render);{" "}
          <code className="rounded bg-muted px-1 py-0.5 font-mono text-[11px]">GET /health</code> warms the instance.
        </p>
      ) : (
        <div className="space-y-2 rounded-xl border border-primary/25 bg-primary/5 px-4 py-3 text-xs text-muted-foreground">
          {liveApis && !swarmOn ? (
            <p className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-amber-100/95">
              <span className="font-medium text-amber-50">Swarm is off in this build.</span>{" "}
              <code className="rounded bg-muted/80 px-1 py-0.5 font-mono text-[11px] text-foreground">
                VITE_SWARM_API_URL
              </code>{" "}
              is unset, so the dashboard will not{" "}
              <code className="rounded bg-muted/80 px-1 py-0.5 font-mono text-[11px]">POST /analyze</code>{" "}
              to your Swarm backend. Set it and rebuild (Vite bakes env at build time).
            </p>
          ) : null}
          {swarmOn ? (
            <p>
              <span className="font-medium text-foreground">Swarm API.</span> POST{" "}
              <code className="rounded bg-muted px-1 py-0.5 font-mono text-[11px]">
                {getPacktApiBaseUrl()}/analyze
              </code>{" "}
              with <code className="rounded bg-muted px-1 py-0.5 font-mono text-[11px]">youtube_url</code>{" "}
              (sent when you click Analyze video).
            </p>
          ) : null}
          {engineOn ? (
            <p>
              <span className="font-medium text-foreground">Main Engine.</span> POST{" "}
              <code className="rounded bg-muted px-1 py-0.5 font-mono text-[11px]">
                {getMainEngineBaseUrl()}/analyze
              </code>{" "}
              with <code className="rounded bg-muted px-1 py-0.5 font-mono text-[11px]">url</code>.{" "}
              <a
                className="text-primary underline-offset-4 hover:underline"
                href={`${getMainEngineBaseUrl()}/docs`}
                target="_blank"
                rel="noreferrer"
              >
                Docs
              </a>
            </p>
          ) : null}
        </div>
      )}

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
        <motion.div
          className="relative overflow-hidden rounded-3xl border border-border/80 bg-card/40 p-8 shadow-card md:p-10"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(45,212,191,0.08),transparent_55%)]" />
          <div className="relative space-y-8">
            <div className="space-y-3">
              <Label htmlFor="yt" className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                YouTube URL
              </Label>
              <Input
                id="yt"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://www.youtube.com/watch?v=…"
                className="h-12 border-border/80 bg-background/50 text-base"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Niche">
                <Select value={niche} onValueChange={(v) => v != null && setNiche(v)}>
                  <SelectTrigger className="w-full border-border/80 bg-background/40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {niches.map((n) => (
                      <SelectItem key={n} value={n}>
                        {n}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
              <Field label="Audience type">
                <Select value={audience} onValueChange={(v) => v != null && setAudience(v)}>
                  <SelectTrigger className="w-full border-border/80 bg-background/40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {audiences.map((n) => (
                      <SelectItem key={n} value={n}>
                        {n}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
              <Field label="Tone / style">
                <Select value={tone} onValueChange={(v) => v != null && setTone(v)}>
                  <SelectTrigger className="w-full border-border/80 bg-background/40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {tones.map((n) => (
                      <SelectItem key={n} value={n}>
                        {n}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
              <Field label="Target outcome">
                <Select value={outcome} onValueChange={(v) => v != null && setOutcome(v)}>
                  <SelectTrigger className="w-full border-border/80 bg-background/40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {outcomes.map((n) => (
                      <SelectItem key={n} value={n}>
                        {n}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Button
                type="button"
                size="lg"
                className="h-11 px-8"
                onClick={() => void handleAnalyze()}
                disabled={loading}
              >
                Analyze video
              </Button>
              {done ? (
                <span className="text-sm text-primary">Recommendation ready — open Engine Output.</span>
              ) : null}
            </div>
          </div>
        </motion.div>

        <div className="space-y-4">
          {showPipeline ? <LoadingAnalysis activeStep={loading ? step : 4} /> : null}
          <PipelineFlow compact />
        </div>
      </div>
    </div>
  )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <Label className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">{label}</Label>
      {children}
    </div>
  )
}
