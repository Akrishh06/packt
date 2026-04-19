import { Award } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import type { ThumbnailConcept } from "@/types"
import { cn } from "@/lib/utils"

export function ThumbnailConceptCard({ concept }: { concept: ThumbnailConcept }) {
  return (
    <Card
      className={cn(
        "overflow-hidden border-border/80 bg-card/40 transition-all hover:border-border hover:shadow-soft",
        concept.isWinner && "ring-1 ring-primary/40"
      )}
    >
      <div className="relative aspect-video w-full overflow-hidden border-b border-border/60 bg-gradient-to-br from-slate-900 via-slate-950 to-zinc-950">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(45,212,191,0.12),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_80%,rgba(56,189,248,0.08),transparent_45%)]" />
        <div className="absolute inset-0 flex flex-col justify-between p-4">
          <div className="flex items-start justify-between gap-2">
            <span className="rounded-md border border-white/10 bg-black/30 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-white/70">
              Concept
            </span>
            {concept.isWinner ? (
              <Badge className="gap-1 border-amber-500/30 bg-amber-500/15 text-amber-100">
                <Award className="size-3" />
                Winner
              </Badge>
            ) : null}
          </div>
          <p className="line-clamp-3 text-sm font-medium leading-snug text-white/95 drop-shadow-sm">
            {concept.concept}
          </p>
        </div>
      </div>
      <CardContent className="space-y-3 p-4">
        <div className="grid grid-cols-2 gap-3 text-xs">
          <div>
            <p className="text-muted-foreground">CTR prediction</p>
            <p className="mt-0.5 font-semibold tabular-nums text-foreground">{concept.ctrPrediction}%</p>
          </div>
          <div>
            <p className="text-muted-foreground">Swarm pref.</p>
            <p className="mt-0.5 font-semibold tabular-nums text-foreground">{concept.swarmPreferencePct}%</p>
          </div>
          <div>
            <p className="text-muted-foreground">Trigger</p>
            <p className="mt-0.5 text-foreground">{concept.emotionalTrigger}</p>
          </div>
          <div>
            <p className="text-muted-foreground">Contrast</p>
            <p className="mt-0.5 capitalize text-foreground">{concept.contrastStrength}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
