import { useMemo, useState } from "react"
import { ArrowDownUp, Link2 } from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { PageHeader } from "@/components/layout/page-header"
import { TagBadge } from "@/components/dashboard/tag-badge"
import { ScrollSection } from "@/components/dashboard/scroll-section"
import { useMainEngineAnalysis } from "@/context/main-engine-analysis-context"
import { useSwarmAnalysis } from "@/context/swarm-analysis-context"
import {
  buildHookRowsFromMainEngine,
  buildHookRowsFromSwarm,
  getAnalyzedVideoHeadline,
} from "@/lib/analysis/hooks-titles-from-analysis"
import { hookRows } from "@/data/hooks"
import type { OptionTag } from "@/types"

type SortKey = "final" | "curiosity" | "clarity" | "pace"

export function HooksPage() {
  const { lastAnalysis: me } = useMainEngineAnalysis()
  const { lastAnalysis: swarm } = useSwarmAnalysis()

  const [tag, setTag] = useState<string>("all")
  const [sort, setSort] = useState<SortKey>("final")

  const sourceRows = useMemo(() => {
    if (me) {
      const r = buildHookRowsFromMainEngine(me)
      if (r.length) return r
    }
    if (swarm) {
      const r = buildHookRowsFromSwarm(swarm)
      if (r.length) return r
    }
    return hookRows
  }, [me, swarm])

  const isLive = sourceRows !== hookRows

  const headline = useMemo(() => getAnalyzedVideoHeadline(me, swarm), [me, swarm])

  const rows = useMemo(() => {
    let r = [...sourceRows]
    if (tag !== "all") {
      r = r.filter((x) => x.tag === tag)
    }
    r.sort((a, b) => b[sort] - a[sort])
    return r
  }, [sourceRows, tag, sort])

  return (
    <div className="space-y-8">
      <PageHeader
        title="Hooks"
        description={
          isLive
            ? "Scores are derived from your last analysis (Main Engine insights or Swarm persona reactions)."
            : "Testing lab for hook copy—scores are engine-derived from curiosity, clarity, and pace. Run New analysis to populate from your YouTube URL."
        }
        actions={
          <div className="flex flex-wrap gap-2">
            <Select value={tag} onValueChange={(v) => v != null && setTag(v)}>
              <SelectTrigger className="h-9 w-[130px] min-w-[130px] border-border/80">
                <SelectValue placeholder="Tag" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All tags</SelectItem>
                <SelectItem value="safe">Safe</SelectItem>
                <SelectItem value="bold">Bold</SelectItem>
                <SelectItem value="viral">Viral</SelectItem>
                <SelectItem value="experimental">Experimental</SelectItem>
              </SelectContent>
            </Select>
            <Select value={sort} onValueChange={(v) => v != null && setSort(v as SortKey)}>
              <SelectTrigger className="h-9 w-[160px] min-w-[160px] border-border/80">
                <ArrowDownUp className="mr-1 size-3.5 opacity-60" />
                <SelectValue placeholder="Sort" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="final">Final score</SelectItem>
                <SelectItem value="curiosity">Curiosity</SelectItem>
                <SelectItem value="clarity">Clarity</SelectItem>
                <SelectItem value="pace">Pace</SelectItem>
              </SelectContent>
            </Select>
          </div>
        }
      />

      {headline ? (
        <p className="flex flex-wrap items-center gap-2 rounded-xl border border-primary/25 bg-primary/5 px-4 py-3 text-xs text-muted-foreground">
          <Link2 className="size-3.5 shrink-0 text-primary" />
          <span>
            <span className="font-medium text-foreground">Video:</span> {headline.title}
          </span>
          {headline.url ? (
            <a
              href={headline.url}
              target="_blank"
              rel="noreferrer"
              className="text-primary underline-offset-4 hover:underline"
            >
              Open link
            </a>
          ) : null}
        </p>
      ) : null}

      <ScrollSection>
        <div className="overflow-x-auto rounded-2xl border border-border/80 bg-card/40 shadow-card">
          <div className="min-w-[640px]">
            <div className="grid grid-cols-[1fr_repeat(4,72px)_80px] gap-3 border-b border-border/60 px-4 py-3 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground md:grid-cols-[1fr_repeat(4,88px)_100px]">
              <span>Hook</span>
              <span className="text-right">Curiosity</span>
              <span className="text-right">Clarity</span>
              <span className="text-right">Pace</span>
              <span className="text-right">Final</span>
              <span className="text-right">Tag</span>
            </div>
            <ul>
              {rows.map((row) => (
                <li
                  key={row.id}
                  className="grid grid-cols-[1fr_repeat(4,72px)_80px] items-center gap-3 border-b border-border/40 px-4 py-4 text-sm last:border-0 md:grid-cols-[1fr_repeat(4,88px)_100px]"
                >
                  <p className="font-medium leading-snug text-foreground">{row.text}</p>
                  <span className="text-right tabular-nums text-muted-foreground">{row.curiosity}</span>
                  <span className="text-right tabular-nums text-muted-foreground">{row.clarity}</span>
                  <span className="text-right tabular-nums text-muted-foreground">{row.pace}</span>
                  <span className="text-right font-semibold tabular-nums text-foreground">{row.final}</span>
                  <div className="flex justify-end">
                    <TagBadge tag={row.tag as OptionTag} />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-4 flex justify-end">
          <Button
            variant="outline"
            size="sm"
            type="button"
            onClick={() =>
              toast.promise(new Promise((resolve) => setTimeout(resolve, 600)), {
                loading: "Preparing export…",
                success: "CSV ready (demo — hook up API for a real file).",
                error: "Export failed",
              })
            }
          >
            Export CSV
          </Button>
        </div>
      </ScrollSection>
    </div>
  )
}
