import { Bookmark, GitCompare, Sparkles } from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import type { EngineOption } from "@/types"

import { TagBadge } from "./tag-badge"

export function OptionCard({ option }: { option: EngineOption }) {
  return (
    <Card className="group border-border/80 bg-card/40 transition-all hover:border-border hover:shadow-soft">
      <CardContent className="space-y-4 p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <p className="text-[15px] font-medium leading-snug tracking-tight text-foreground">
            {option.text}
          </p>
          <TagBadge tag={option.tag} />
        </div>
        <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
          <span>
            Score <strong className="text-foreground">{option.score}</strong>
          </span>
          <span>
            Confidence{" "}
            <strong className="text-foreground">{(option.confidence * 100).toFixed(0)}%</strong>
          </span>
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">{option.reasoning}</p>
        <div className="flex flex-wrap gap-2 border-t border-border/60 pt-4">
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="gap-1.5"
            onClick={() =>
              toast.message("Compare", {
                description: `Queued “${option.text.slice(0, 48)}…” for side-by-side when the API is wired.`,
              })
            }
          >
            <GitCompare className="size-3.5" />
            Compare
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="gap-1.5"
            onClick={() =>
              toast.success("Saved to workspace", {
                description: `Option ${option.id} bookmarked locally.`,
              })
            }
          >
            <Bookmark className="size-3.5" />
            Save
          </Button>
          <Button
            type="button"
            size="sm"
            className="gap-1.5"
            onClick={() =>
              toast.success("Marked as active concept", {
                description: "This will sync to publish workflows when backend is connected.",
              })
            }
          >
            <Sparkles className="size-3.5" />
            Use
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
