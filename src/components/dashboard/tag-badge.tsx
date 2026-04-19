import { Badge } from "@/components/ui/badge"
import type { OptionTag } from "@/types"
import { cn } from "@/lib/utils"

const styles: Record<OptionTag, string> = {
  safe: "border-emerald-500/25 bg-emerald-500/10 text-emerald-200",
  bold: "border-sky-500/25 bg-sky-500/10 text-sky-200",
  viral: "border-amber-500/25 bg-amber-500/10 text-amber-100",
  experimental: "border-violet-500/25 bg-violet-500/10 text-violet-200",
}

export function TagBadge({ tag }: { tag: OptionTag }) {
  return (
    <Badge variant="outline" className={cn("font-normal capitalize", styles[tag])}>
      {tag}
    </Badge>
  )
}
