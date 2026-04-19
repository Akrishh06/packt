import { PageHeader } from "@/components/layout/page-header"
import { ThumbnailConceptCard } from "@/components/dashboard/thumbnail-concept-card"
import { ScrollSection } from "@/components/dashboard/scroll-section"
import { thumbnailConcepts } from "@/data/thumbnails"

export function ThumbnailsPage() {
  return (
    <div className="space-y-10">
      <PageHeader
        title="Thumbnail lab"
        description="High-fidelity concept cards with predicted CTR, emotional trigger, and swarm preference—visuals are composited placeholders until renders land."
      />
      <ScrollSection>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {thumbnailConcepts.map((c) => (
            <ThumbnailConceptCard key={c.id} concept={c} />
          ))}
        </div>
      </ScrollSection>
    </div>
  )
}
