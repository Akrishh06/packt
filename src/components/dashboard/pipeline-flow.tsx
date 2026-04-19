import { ArrowRight } from "lucide-react"

import { cn } from "@/lib/utils"

const steps = [
  "YouTube link",
  "Transcript context",
  "Engine API + Swarm API",
  "Final recommendation",
]

export function PipelineFlow({ compact }: { compact?: boolean }) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-border/80 bg-card/40 p-4 shadow-card backdrop-blur-sm",
        compact && "p-3"
      )}
    >
      <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
        Architecture
      </p>
      <div
        className={cn(
          "flex flex-wrap items-center gap-2 text-sm text-foreground/90",
          compact && "text-xs"
        )}
      >
        {steps.map((s, i) => (
          <span key={s} className="flex items-center gap-2">
            {i > 0 ? <ArrowRight className="size-3.5 shrink-0 text-muted-foreground" /> : null}
            <span className="rounded-md border border-border/60 bg-muted/30 px-2.5 py-1 font-medium">
              {s}
            </span>
          </span>
        ))}
      </div>
    </div>
  )
}
