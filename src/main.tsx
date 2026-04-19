import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { BrowserRouter } from "react-router-dom"
import { Toaster } from "sonner"

import "./index.css"
import App from "./App.tsx"
import { MainEngineAnalysisProvider } from "@/context/main-engine-analysis-context"
import { SwarmAnalysisProvider } from "@/context/swarm-analysis-context"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <SwarmAnalysisProvider>
        <MainEngineAnalysisProvider>
          <App />
        </MainEngineAnalysisProvider>
      </SwarmAnalysisProvider>
      <Toaster
        theme="dark"
        position="top-center"
        closeButton
        toastOptions={{
          classNames: {
            toast: "border-border bg-card text-foreground shadow-card",
            title: "text-foreground",
            description: "text-muted-foreground",
            closeButton: "text-muted-foreground",
          },
        }}
      />
    </BrowserRouter>
  </StrictMode>
)
