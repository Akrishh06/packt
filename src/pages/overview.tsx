import { useState } from "react"
import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { ScrollSection } from "@/components/dashboard/scroll-section"
import { PipelineFlow } from "@/components/dashboard/pipeline-flow"
import { StatCard } from "@/components/dashboard/stat-card"
import { recentAnalyses } from "@/data/analyses"
import { overviewStats } from "@/data/stats"

function formatTime(iso: string) {
  const d = new Date(iso)
  return d.toLocaleString(undefined, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })
}

export function OverviewPage() {
  const [heroUrl, setHeroUrl] = useState("")
  const analysisHref =
    heroUrl.trim().length > 0
      ? `/analysis/new?url=${encodeURIComponent(heroUrl.trim())}`
      : "/analysis/new"

  return (
    <div className="space-y-16">
      <section className="relative overflow-hidden rounded-3xl border border-border/60 bg-card/30 px-6 py-14 shadow-card md:px-12 md:py-20">
        <motion.div
          className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-primary/15 blur-3xl"
          animate={{ opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-accent/10 blur-3xl"
          animate={{ opacity: [0.35, 0.65, 0.35] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="relative mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-muted-foreground">
            Packt
          </p>
          <p className="mx-auto mt-6 max-w-lg text-sm leading-relaxed text-muted-foreground">
            Paste a link. We pull transcript context, run the engine and swarm in parallel, and return a
            scored recommendation—no uploads, no file storage.
          </p>
          <div className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row sm:items-center">
            <Input
              value={heroUrl}
              onChange={(e) => setHeroUrl(e.target.value)}
              placeholder="https://youtube.com/watch?v=…"
              className="h-11 border-border/80 bg-background/60"
            />
            <Link to={analysisHref} className={buttonVariants({ className: "h-11 shrink-0 px-6" })}>
              Run Analysis
            </Link>
          </div>
        </div>
      </section>

      <ScrollSection>
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <PipelineFlow />
          </div>
          <div className="rounded-2xl border border-border/80 bg-muted/10 p-4 text-sm leading-relaxed text-muted-foreground">
            <p className="text-xs font-medium text-foreground">Same link, dual signal</p>
            <p className="mt-2">
              Your backend forwards the YouTube URL and transcript context to the Main Engine API and AI
              Swarm API. Packt surfaces both outputs so you can ship with confidence.
            </p>
          </div>
        </div>
      </ScrollSection>

      <section>
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold tracking-tight">Signals at a glance</h2>
            <p className="mt-1 text-sm text-muted-foreground">Rolling view of model performance on your workspace.</p>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {overviewStats.map((m, i) => (
            <StatCard key={m.id} metric={m} index={i} />
          ))}
        </div>
      </section>

      <ScrollSection delay={0.08}>
        <div className="mb-6">
          <h2 className="text-lg font-semibold tracking-tight">Recent analyses</h2>
          <p className="mt-1 text-sm text-muted-foreground">Latest runs across your workspace.</p>
        </div>
        <div className="overflow-x-auto rounded-2xl border border-border/80 bg-card/40 shadow-card">
          <div className="min-w-[520px]">
          <div className="grid grid-cols-[1fr_100px_120px] gap-4 border-b border-border/60 px-5 py-3 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground md:grid-cols-[1fr_140px_100px_120px]">
            <span>Video</span>
            <span className="hidden md:inline">URL</span>
            <span>Status</span>
            <span className="text-right">Virality</span>
          </div>
          <ul>
            {recentAnalyses.map((a) => (
              <li
                key={a.id}
                className="grid grid-cols-[1fr_100px_120px] items-center gap-4 border-b border-border/40 px-5 py-4 last:border-0 md:grid-cols-[1fr_140px_100px_120px]"
              >
                <div>
                  <p className="text-sm font-medium text-foreground">{a.title}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{formatTime(a.ranAt)}</p>
                </div>
                <span className="hidden truncate font-mono text-[11px] text-muted-foreground md:inline">
                  {a.videoUrl.replace("https://", "")}
                </span>
                <div>
                  {a.status === "complete" ? (
                    <Badge variant="secondary" className="font-normal">
                      Complete
                    </Badge>
                  ) : a.status === "processing" ? (
                    <Badge variant="outline" className="border-accent/40 text-accent">
                      Processing
                    </Badge>
                  ) : (
                    <Badge variant="outline" className="text-muted-foreground">
                      Queued
                    </Badge>
                  )}
                </div>
                <div className="text-right text-sm font-medium tabular-nums text-foreground">
                  {a.status === "complete" ? `${a.viralityScore}` : "—"}
                </div>
              </li>
            ))}
          </ul>
          </div>
        </div>
        <div className="mt-4 flex justify-end">
          <Link
            to="/analysis/new"
            className={buttonVariants({
              variant: "ghost",
              size: "sm",
              className: "gap-1 text-muted-foreground",
            })}
          >
            New analysis
            <ArrowUpRight className="size-4" />
          </Link>
        </div>
      </ScrollSection>
    </div>
  )
}
