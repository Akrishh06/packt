import { PageHeader } from "@/components/layout/page-header"
import { FinalRecommendationCard } from "@/components/dashboard/final-recommendation-card"
import { MainEngineLivePanel } from "@/components/dashboard/main-engine-live-panel"
import { OptionCard } from "@/components/dashboard/option-card"
import { ScrollSection } from "@/components/dashboard/scroll-section"
import { useMainEngineAnalysis } from "@/context/main-engine-analysis-context"
import {
  finalRecommendation,
  hookOptions,
  thumbnailConcepts,
  titleOptions,
} from "@/data/engine"

export function EnginePage() {
  const { lastAnalysis } = useMainEngineAnalysis()
  const showSamples = !lastAnalysis

  return (
    <div className="space-y-12">
      <PageHeader
        title="Engine output"
        description={
          lastAnalysis
            ? "Results from your latest Main Engine run. Sample cards are hidden while live data is shown."
            : "Main Engine API: hooks, titles, thumbnail concepts, scores, and the recommended combination."
        }
      />

      {lastAnalysis ? (
        <ScrollSection>
          <MainEngineLivePanel data={lastAnalysis} />
        </ScrollSection>
      ) : null}

      {showSamples ? (
        <>
          <ScrollSection>
            <FinalRecommendationCard data={finalRecommendation} />
          </ScrollSection>

          <section className="space-y-4">
            <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-muted-foreground">Hook options</h2>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {hookOptions.map((o) => (
                <OptionCard key={o.id} option={o} />
              ))}
            </div>
          </section>

          <ScrollSection delay={0.05}>
            <section className="space-y-4">
              <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-muted-foreground">Title options</h2>
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {titleOptions.map((o) => (
                  <OptionCard key={o.id} option={o} />
                ))}
              </div>
            </section>
          </ScrollSection>

          <ScrollSection delay={0.08}>
            <section className="space-y-4">
              <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                Thumbnail concepts
              </h2>
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {thumbnailConcepts.map((c) => (
                  <OptionCard
                    key={c.id}
                    option={{
                      id: c.id,
                      text: c.concept,
                      score: Math.round(72 + c.swarmPreferencePct * 0.22),
                      confidence: Math.min(0.94, 0.62 + c.swarmPreferencePct / 220),
                      reasoning: `${c.emotionalTrigger} · contrast ${c.contrastStrength}; CTR est. ${c.ctrPrediction}%.`,
                      tag: c.isWinner ? "viral" : "experimental",
                    }}
                  />
                ))}
              </div>
            </section>
          </ScrollSection>
        </>
      ) : null}
    </div>
  )
}
