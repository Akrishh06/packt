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
import { ScrollSection } from "@/components/dashboard/scroll-section"
import { useMainEngineAnalysis } from "@/context/main-engine-analysis-context"
import { useSwarmAnalysis } from "@/context/swarm-analysis-context"
import {
  buildTitleRowsFromMainEngine,
  buildTitleRowsFromSwarm,
  getAnalyzedVideoHeadline,
} from "@/lib/analysis/hooks-titles-from-analysis"
import { titleRows } from "@/data/titles"

type SortKey = "final" | "clickStrength" | "clarity" | "specificity" | "intrigue"

export function TitlesPage() {
  const { lastAnalysis: me } = useMainEngineAnalysis()
  const { lastAnalysis: swarm } = useSwarmAnalysis()

  const [sort, setSort] = useState<SortKey>("final")

  const sourceRows = useMemo(() => {
    if (me) {
      const r = buildTitleRowsFromMainEngine(me)
      if (r.length) return r
    }
    if (swarm) {
      const r = buildTitleRowsFromSwarm(swarm)
      if (r.length) return r
    }
    return titleRows
  }, [me, swarm])

  const isLive = sourceRows !== titleRows

  const headline = useMemo(() => getAnalyzedVideoHeadline(me, swarm), [me, swarm])

  const rows = useMemo(() => {
    const r = [...sourceRows]
    r.sort((a, b) => b[sort] - a[sort])
    return r
  }, [sourceRows, sort])

  return (
    <div className="space-y-8">
      <PageHeader
        title="Titles"
        description={
          isLive
            ? "Includes your real video title and engine suggestions from the last run. Scores map from Main Engine sub-scores or Swarm virality signals."
            : "Click strength, clarity, specificity, and intrigue—weighted into a single final score. Run New analysis to load from your YouTube URL."
        }
        actions={
          <Select value={sort} onValueChange={(v) => v != null && setSort(v as SortKey)}>
            <SelectTrigger className="h-9 w-[180px] min-w-[180px] border-border/80">
              <ArrowDownUp className="mr-1 size-3.5 opacity-60" />
              <SelectValue placeholder="Sort" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="final">Final score</SelectItem>
              <SelectItem value="clickStrength">Click strength</SelectItem>
              <SelectItem value="clarity">Clarity</SelectItem>
              <SelectItem value="specificity">Specificity</SelectItem>
              <SelectItem value="intrigue">Intrigue</SelectItem>
            </SelectContent>
          </Select>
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
          <div className="min-w-[560px]">
            <div className="grid grid-cols-[1fr_repeat(4,76px)_72px] gap-2 border-b border-border/60 px-4 py-3 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground lg:grid-cols-[1fr_repeat(4,88px)_88px]">
              <span>Title</span>
              <span className="text-right">Click</span>
              <span className="text-right">Clarity</span>
              <span className="text-right">Spec.</span>
              <span className="text-right">Intrigue</span>
              <span className="text-right">Final</span>
            </div>
            <ul>
              {rows.map((row) => (
                <li
                  key={row.id}
                  className="grid grid-cols-[1fr_repeat(4,76px)_72px] items-center gap-2 border-b border-border/40 px-4 py-4 text-sm last:border-0 lg:grid-cols-[1fr_repeat(4,88px)_88px]"
                >
                  <p className="font-medium leading-snug text-foreground">{row.text}</p>
                  <span className="text-right tabular-nums text-muted-foreground">{row.clickStrength}</span>
                  <span className="text-right tabular-nums text-muted-foreground">{row.clarity}</span>
                  <span className="text-right tabular-nums text-muted-foreground">{row.specificity}</span>
                  <span className="text-right tabular-nums text-muted-foreground">{row.intrigue}</span>
                  <span className="text-right font-semibold tabular-nums text-foreground">{row.final}</span>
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
