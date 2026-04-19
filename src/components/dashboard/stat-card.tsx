import { motion } from "framer-motion"

import { Card, CardContent } from "@/components/ui/card"
import type { StatMetric } from "@/types"
import { cn } from "@/lib/utils"

export function StatCard({ metric, index = 0 }: { metric: StatMetric; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
    >
      <Card className="border-border/80 bg-card/50 shadow-card transition-all hover:border-border hover:shadow-soft">
        <CardContent className="p-5">
          <p className="text-[11px] font-medium uppercase tracking-widest text-muted-foreground">
            {metric.label}
          </p>
          <p className="mt-2 text-2xl font-semibold tracking-tight text-foreground">{metric.value}</p>
          {(metric.delta ?? metric.hint) && (
            <p className={cn("mt-2 text-xs", metric.delta ? "text-primary" : "text-muted-foreground")}>
              {metric.delta ?? metric.hint}
            </p>
          )}
        </CardContent>
      </Card>
    </motion.div>
  )
}
