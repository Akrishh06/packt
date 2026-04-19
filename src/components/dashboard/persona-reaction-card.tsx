import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import type { SwarmPersonaReaction, SwarmVerdict } from "@/lib/api/swarm-types"
import { cn } from "@/lib/utils"

const verdictStyles: Record<SwarmVerdict, string> = {
  hooked: "border-emerald-500/30 bg-emerald-500/10 text-emerald-200",
  stayed: "border-sky-500/30 bg-sky-500/10 text-sky-200",
  bounced: "border-amber-500/30 bg-amber-500/10 text-amber-100",
  skipped: "border-rose-500/30 bg-rose-500/10 text-rose-100",
}

export function PersonaReactionCard({ reaction }: { reaction: SwarmPersonaReaction }) {
  return (
    <Card className="border-border/80 bg-card/50 transition-all hover:border-border hover:shadow-soft">
      <CardContent className="space-y-4 p-5">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <p className="text-sm font-semibold text-foreground">{reaction.name}</p>
            <p className="text-xs text-muted-foreground">{reaction.descriptor}</p>
          </div>
          <Badge
            variant="outline"
            className={cn(
              "font-normal capitalize",
              verdictStyles[reaction.verdict] ?? "border-border text-muted-foreground"
            )}
          >
            {reaction.verdict}
          </Badge>
        </div>
        <p className="text-sm leading-relaxed text-foreground/95">{reaction.reaction}</p>
        <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
          <span>
            Confidence <strong className="text-foreground">{reaction.confidence}%</strong>
          </span>
          {reaction.bounce_label ? (
            <span>
              Bounce <strong className="text-foreground">{reaction.bounce_label}</strong>
            </span>
          ) : null}
          {reaction.favourite_moment_label ? (
            <span>
              Peak <strong className="text-foreground">{reaction.favourite_moment_label}</strong>
            </span>
          ) : null}
        </div>
        {reaction.what_worked.length > 0 ? (
          <p className="text-xs text-muted-foreground">
            <span className="font-medium text-foreground/90">Worked · </span>
            {reaction.what_worked.join(" · ")}
          </p>
        ) : null}
        {reaction.what_didnt.length > 0 ? (
          <p className="text-xs text-muted-foreground">
            <span className="font-medium text-foreground/90">Didn&apos;t · </span>
            {reaction.what_didnt.join(" · ")}
          </p>
        ) : null}
      </CardContent>
    </Card>
  )
}
