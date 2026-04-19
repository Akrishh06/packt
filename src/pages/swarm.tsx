import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"

import { Badge } from "@/components/ui/badge"
import { PageHeader } from "@/components/layout/page-header"
import { ChartCard } from "@/components/dashboard/chart-card"
import { PersonaCard } from "@/components/dashboard/persona-card"
import { PersonaReactionCard } from "@/components/dashboard/persona-reaction-card"
import { ScrollSection } from "@/components/dashboard/scroll-section"
import { useSwarmAnalysisOptional } from "@/context/swarm-analysis-context"
import { personaVotes, swarmConsensus } from "@/data/swarm"
import type { SwarmVerdict } from "@/lib/api/swarm-types"

function verdictSplitFromLive(personas: { verdict: SwarmVerdict }[]) {
  const counts: Record<SwarmVerdict, number> = {
    hooked: 0,
    stayed: 0,
    bounced: 0,
    skipped: 0,
  }
  for (const p of personas) {
    counts[p.verdict]++
  }
  return [
    { label: "Hooked", pct: counts.hooked * 10 },
    { label: "Stayed", pct: counts.stayed * 10 },
    { label: "Bounced", pct: counts.bounced * 10 },
    { label: "Skipped", pct: counts.skipped * 10 },
  ].filter((d) => d.pct > 0)
}

export function SwarmPage() {
  const live = useSwarmAnalysisOptional()?.lastAnalysis

  const consensusPct = live
    ? live.consensus.percent_hooked
    : swarmConsensus.consensusScore * 100

  const disagreementItems = live
    ? live.consensus.disagreement_signals
    : swarmConsensus.disagreementTopics

  const chartData = live ? verdictSplitFromLive(live.persona_reactions) : swarmConsensus.splitBreakdown

  return (
    <div className="space-y-12">
      <PageHeader
        title="Swarm consensus"
        description="AI Swarm API: personas vote on hook, title, and thumbnail concept. Consensus and disagreement are surfaced without human voting."
      />

      {live ? (
        <div className="rounded-2xl border border-primary/25 bg-primary/5 px-5 py-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">Live analysis</p>
          <p className="mt-1 text-sm font-medium text-foreground">{live.video.title}</p>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {live.video.channel} · {live.video.duration_label}
            {!live.video.transcript_available ? (
              <Badge variant="outline" className="ml-2 border-amber-500/40 text-amber-100">
                Limited analysis (no transcript)
              </Badge>
            ) : null}
          </p>
        </div>
      ) : null}

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-2xl border border-border/80 bg-card/50 p-6 shadow-card">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">Consensus</p>
          <p className="mt-3 text-4xl font-semibold tabular-nums text-foreground">{consensusPct.toFixed(0)}%</p>
          <p className="mt-2 text-sm text-muted-foreground">
            {live ? "Percent hooked across the swarm (API)." : "Weighted agreement across simulated personas."}
          </p>
        </div>
        <div className="rounded-2xl border border-border/80 bg-card/50 p-6 shadow-card lg:col-span-2">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            Disagreement signals
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {disagreementItems.map((t) => (
              <Badge key={t} variant="outline" className="font-normal text-muted-foreground">
                {t}
              </Badge>
            ))}
          </div>
        </div>
      </div>

      <ScrollSection>
        <ChartCard
          title={live ? "Verdict split (10 personas)" : "Split decision breakdown"}
          description={live ? "Distribution of persona verdicts from the latest /analyze run." : "Where the swarm landed on hook variants."}
        >
          <div className="h-72 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} layout="vertical" margin={{ left: 8, right: 16 }}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border/40" horizontal={false} />
                <XAxis type="number" domain={[0, 100]} tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                <YAxis
                  type="category"
                  dataKey="label"
                  width={160}
                  tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }}
                />
                <Tooltip
                  contentStyle={{
                    background: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                />
                <Bar dataKey="pct" fill="hsl(var(--primary))" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      </ScrollSection>

      <section>
        <h2 className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-muted-foreground">
          {live ? "Persona reactions (API)" : "Personas"}
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {live
            ? live.persona_reactions.map((r) => <PersonaReactionCard key={r.id} reaction={r} />)
            : personaVotes.map((p) => <PersonaCard key={p.id} persona={p} />)}
        </div>
      </section>
    </div>
  )
}
