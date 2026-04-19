import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"

import { PageHeader } from "@/components/layout/page-header"
import { ChartCard } from "@/components/dashboard/chart-card"
import { ScrollSection } from "@/components/dashboard/scroll-section"
import { conceptTrends, hookTypes, viralityHistory } from "@/data/analytics"

const tooltipProps = {
  contentStyle: {
    background: "hsl(var(--card))",
    border: "1px solid hsl(var(--border))",
    borderRadius: "8px",
    fontSize: "12px",
  },
}

export function AnalyticsPage() {
  return (
    <div className="space-y-10">
      <PageHeader
        title="Analytics"
        description="Pre-publish signals: virality trajectory, predicted lift, concept trends, and swarm alignment—no post-publish vanity metrics."
      />

      <div className="grid gap-6 xl:grid-cols-2">
        <ScrollSection>
          <ChartCard title="Virality score history" description="Rolling composite from engine outputs.">
            <div className="h-72 pt-2">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={viralityHistory} margin={{ left: 0, right: 8 }}>
                  <defs>
                    <linearGradient id="fillVirality" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.35} />
                      <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border/40" vertical={false} />
                  <XAxis dataKey="date" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                  <YAxis tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} width={32} />
                  <Tooltip {...tooltipProps} />
                  <Area
                    type="monotone"
                    dataKey="virality"
                    stroke="hsl(var(--primary))"
                    fill="url(#fillVirality)"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </ChartCard>
        </ScrollSection>

        <ScrollSection delay={0.05}>
          <ChartCard title="Predicted CTR lift" description="Modeled lift vs your channel baseline.">
            <div className="h-72 pt-2">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={viralityHistory} margin={{ left: 0, right: 8 }}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border/40" vertical={false} />
                  <XAxis dataKey="date" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                  <YAxis tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} width={36} />
                  <Tooltip {...tooltipProps} />
                  <Line
                    type="monotone"
                    dataKey="ctrLift"
                    stroke="hsl(var(--accent))"
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </ChartCard>
        </ScrollSection>

        <ScrollSection delay={0.08}>
          <ChartCard title="Concept trends" description="Average concept score over recent cycles.">
            <div className="h-64 pt-2">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={conceptTrends} margin={{ left: 0, right: 8 }}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border/40" vertical={false} />
                  <XAxis dataKey="month" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                  <YAxis tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} width={28} />
                  <Tooltip {...tooltipProps} />
                  <Bar dataKey="score" fill="hsl(var(--chart-3))" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </ChartCard>
        </ScrollSection>

        <ScrollSection delay={0.1}>
          <ChartCard title="Highest scoring hook types" description="Engine clustering across your workspace.">
            <div className="h-64 pt-2">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={hookTypes} layout="vertical" margin={{ left: 8, right: 16 }}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border/40" horizontal={false} />
                  <XAxis type="number" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                  <YAxis
                    type="category"
                    dataKey="type"
                    width={120}
                    tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }}
                  />
                  <Tooltip {...tooltipProps} />
                  <Bar dataKey="score" fill="hsl(var(--chart-4))" radius={[0, 6, 6, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </ChartCard>
        </ScrollSection>

        <ScrollSection delay={0.12}>
          <ChartCard title="Swarm agreement trend" description="How often personas converged on the same hook family.">
            <div className="h-64 pt-2">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={viralityHistory} margin={{ left: 0, right: 8 }}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border/40" vertical={false} />
                  <XAxis dataKey="date" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                  <YAxis
                    domain={[0.6, 0.9]}
                    tickFormatter={(v) => `${(v * 100).toFixed(0)}%`}
                    tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }}
                    width={40}
                  />
                  <Tooltip {...tooltipProps} />
                  <Line
                    type="monotone"
                    dataKey="swarmAgreement"
                    stroke="hsl(var(--chart-5))"
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </ChartCard>
        </ScrollSection>

        <ScrollSection delay={0.14}>
          <ChartCard title="Recommendation confidence trend" description="Engine certainty on final picks.">
            <div className="h-64 pt-2">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={viralityHistory} margin={{ left: 0, right: 8 }}>
                  <defs>
                    <linearGradient id="fillConf" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="hsl(var(--accent))" stopOpacity={0.25} />
                      <stop offset="100%" stopColor="hsl(var(--accent))" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border/40" vertical={false} />
                  <XAxis dataKey="date" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                  <YAxis
                    domain={[0.65, 0.9]}
                    tickFormatter={(v) => `${(v * 100).toFixed(0)}%`}
                    tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }}
                    width={40}
                  />
                  <Tooltip {...tooltipProps} />
                  <Area
                    type="monotone"
                    dataKey="confidence"
                    stroke="hsl(var(--accent))"
                    fill="url(#fillConf)"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </ChartCard>
        </ScrollSection>
      </div>
    </div>
  )
}
