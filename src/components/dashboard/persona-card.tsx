import { Card, CardContent } from "@/components/ui/card"
import type { PersonaVote } from "@/types"

export function PersonaCard({ persona }: { persona: PersonaVote }) {
  return (
    <Card className="border-border/80 bg-card/50 transition-all hover:border-border hover:shadow-soft">
      <CardContent className="space-y-4 p-5">
        <div>
          <p className="text-sm font-semibold text-foreground">{persona.name}</p>
          <p className="text-xs text-muted-foreground">{persona.archetype}</p>
        </div>
        <p className="text-xs leading-relaxed text-muted-foreground">
          <span className="font-medium text-foreground/90">Prefers: </span>
          {persona.prefers}
        </p>
        <div className="space-y-2 rounded-xl border border-border/60 bg-muted/20 p-3 text-xs">
          <p>
            <span className="text-muted-foreground">Hook · </span>
            <span className="text-foreground">{persona.hook}</span>
          </p>
          <p>
            <span className="text-muted-foreground">Title · </span>
            <span className="text-foreground">{persona.title}</span>
          </p>
          <p>
            <span className="text-muted-foreground">Thumbnail · </span>
            <span className="text-foreground">{persona.thumbnailConcept}</span>
          </p>
        </div>
        <div className="flex items-center justify-between text-xs">
          <span className="text-muted-foreground">
            Confidence{" "}
            <span className="font-medium text-foreground">{(persona.confidence * 100).toFixed(0)}%</span>
          </span>
        </div>
        <p className="text-xs leading-relaxed text-muted-foreground">{persona.reasoning}</p>
      </CardContent>
    </Card>
  )
}
