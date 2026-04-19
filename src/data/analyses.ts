import type { RecentAnalysis } from "@/types"

export const recentAnalyses: RecentAnalysis[] = [
  {
    id: "a1",
    title: "Why your editing workflow is silently hurting retention",
    videoUrl: "https://youtube.com/watch?v=dQw4w9WgXcQ",
    status: "complete",
    viralityScore: 82,
    ranAt: "2026-04-19T12:40:00Z",
  },
  {
    id: "a2",
    title: "I tracked 200 thumbnails — here is what actually wins",
    videoUrl: "https://youtube.com/watch?v=abc123",
    status: "complete",
    viralityScore: 76,
    ranAt: "2026-04-18T09:15:00Z",
  },
  {
    id: "a3",
    title: "The script structure behind 10M view essays",
    videoUrl: "https://youtube.com/watch?v=xyz789",
    status: "processing",
    viralityScore: 0,
    ranAt: "2026-04-19T14:02:00Z",
  },
  {
    id: "a4",
    title: "Minimal desk setup tour — calm productivity",
    videoUrl: "https://youtube.com/watch?v=desk01",
    status: "queued",
    viralityScore: 0,
    ranAt: "2026-04-19T14:05:00Z",
  },
]
