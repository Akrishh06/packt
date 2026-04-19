import { motion } from "framer-motion"

import { Card, CardContent } from "@/components/ui/card"
import type { FinalRecommendation } from "@/types"

export function FinalRecommendationCard({ data }: { data: FinalRecommendation }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <Card className="relative overflow-hidden border-primary/30 bg-gradient-to-br from-primary/10 via-card to-card shadow-card">
        <div className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-primary/10 blur-3xl" />
        <CardContent className="relative space-y-6 p-8">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
              Final recommendation
            </p>
            <div className="mt-4 grid gap-6 md:grid-cols-2">
              <div>
                <p className="text-xs font-medium text-muted-foreground">Hook</p>
                <p className="mt-1 text-lg font-medium leading-snug text-foreground">{data.hook}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-muted-foreground">Title</p>
                <p className="mt-1 text-lg font-medium leading-snug text-foreground">{data.title}</p>
              </div>
            </div>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">{data.summary}</p>
          <div className="flex flex-wrap gap-8 border-t border-border/50 pt-6">
            <div>
              <p className="text-[11px] uppercase tracking-widest text-muted-foreground">Virality</p>
              <p className="mt-1 text-3xl font-semibold tabular-nums text-foreground">{data.viralityScore}</p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-widest text-muted-foreground">Confidence</p>
              <p className="mt-1 text-3xl font-semibold tabular-nums text-foreground">
                {(data.confidence * 100).toFixed(0)}%
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
