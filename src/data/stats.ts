import type { StatMetric } from "@/types"

export const overviewStats: StatMetric[] = [
  { id: "avg-virality", label: "Avg Virality Score", value: "78.4", delta: "+2.1 vs last week" },
  { id: "total", label: "Total Analyses", value: "142", hint: "Last 30 days" },
  { id: "consensus", label: "Swarm Consensus Rate", value: "84%", delta: "Strong alignment" },
  { id: "ctr", label: "Predicted CTR Lift", value: "+18%", hint: "vs channel baseline" },
  { id: "best", label: "Best Performing Concept", value: "Contrast + curiosity" },
  { id: "last", label: "Last Analysis Status", value: "Complete", hint: "2m ago" },
]
