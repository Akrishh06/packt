import { useLocation } from "react-router-dom"

import { NewAnalysisPage } from "@/pages/new-analysis"

/** Remount when `?url=` changes so URL state stays in sync without syncing in an effect. */
export function NewAnalysisRoute() {
  const { search } = useLocation()
  return <NewAnalysisPage key={search} />
}
