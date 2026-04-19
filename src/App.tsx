import { Route, Routes } from "react-router-dom"

import { AppShell } from "@/components/layout/app-shell"
import { AnalyticsPage } from "@/pages/analytics"
import { EnginePage } from "@/pages/engine"
import { HooksPage } from "@/pages/hooks"
import { NewAnalysisRoute } from "@/pages/new-analysis-route"
import { NotFoundPage } from "@/pages/not-found"
import { OverviewPage } from "@/pages/overview"
import { SettingsPage } from "@/pages/settings"
import { SwarmPage } from "@/pages/swarm"
import { ThumbnailsPage } from "@/pages/thumbnails"
import { TitlesPage } from "@/pages/titles"

export default function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<OverviewPage />} />
        <Route path="analysis/new" element={<NewAnalysisRoute />} />
        <Route path="engine" element={<EnginePage />} />
        <Route path="swarm" element={<SwarmPage />} />
        <Route path="thumbnails" element={<ThumbnailsPage />} />
        <Route path="hooks" element={<HooksPage />} />
        <Route path="titles" element={<TitlesPage />} />
        <Route path="analytics" element={<AnalyticsPage />} />
        <Route path="settings" element={<SettingsPage />} />
      </Route>
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}
