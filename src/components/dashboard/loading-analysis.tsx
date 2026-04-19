import { Check, Loader2 } from "lucide-react"
import { motion } from "framer-motion"

import { cn } from "@/lib/utils"

const steps = [
  "Fetching transcript",
  "Sending to engine",
  "Running swarm",
  "Generating recommendation",
]

export function LoadingAnalysis({ activeStep }: { activeStep: number }) {
  return (
    <div className="space-y-4 rounded-2xl border border-border/80 bg-card/50 p-6 shadow-card">
      <p className="text-sm font-medium text-foreground">Processing your video</p>
      <ul className="space-y-3">
        {steps.map((label, i) => {
          const done = i < activeStep
          const current = i === activeStep && activeStep < steps.length
          const pending = i > activeStep
          return (
            <motion.li
              key={label}
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.06 }}
              className="flex items-center gap-3 text-sm"
            >
              <span
                className={cn(
                  "flex size-7 items-center justify-center rounded-full border text-xs",
                  done && "border-primary/40 bg-primary/15 text-primary",
                  current && "border-accent/50 bg-accent/10 text-accent",
                  pending && "border-border bg-transparent text-transparent"
                )}
              >
                {done ? (
                  <Check className="size-3.5" />
                ) : current ? (
                  <Loader2 className="size-3.5 animate-spin" />
                ) : (
                  <span className="size-1.5 rounded-full bg-muted-foreground/30" />
                )}
              </span>
              <span
                className={cn(done || current ? "text-foreground" : "text-muted-foreground")}
              >
                {label}
              </span>
            </motion.li>
          )
        })}
      </ul>
    </div>
  )
}
