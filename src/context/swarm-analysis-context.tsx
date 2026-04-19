import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react"

import type { SwarmAnalyzeResponse } from "@/lib/api/swarm-types"

const STORAGE_KEY = "packt_swarm_last_analysis_v1"

type SwarmAnalysisContextValue = {
  lastAnalysis: SwarmAnalyzeResponse | null
  setLastAnalysis: (data: SwarmAnalyzeResponse | null) => void
}

const SwarmAnalysisContext = createContext<SwarmAnalysisContextValue | null>(null)

function loadStored(): SwarmAnalyzeResponse | null {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    return JSON.parse(raw) as SwarmAnalyzeResponse
  } catch {
    return null
  }
}

export function SwarmAnalysisProvider({ children }: { children: ReactNode }) {
  const [lastAnalysis, setLastAnalysisState] = useState<SwarmAnalyzeResponse | null>(loadStored)

  const setLastAnalysis = useCallback((data: SwarmAnalyzeResponse | null) => {
    setLastAnalysisState(data)
    try {
      if (data) sessionStorage.setItem(STORAGE_KEY, JSON.stringify(data))
      else sessionStorage.removeItem(STORAGE_KEY)
    } catch {
      /* ignore quota */
    }
  }, [])

  const value = useMemo(
    () => ({ lastAnalysis, setLastAnalysis }),
    [lastAnalysis, setLastAnalysis]
  )

  return <SwarmAnalysisContext.Provider value={value}>{children}</SwarmAnalysisContext.Provider>
}

export function useSwarmAnalysis(): SwarmAnalysisContextValue {
  const ctx = useContext(SwarmAnalysisContext)
  if (!ctx) {
    throw new Error("useSwarmAnalysis must be used within SwarmAnalysisProvider")
  }
  return ctx
}

/** Safe variant for optional UI (no throw when provider missing). */
export function useSwarmAnalysisOptional(): SwarmAnalysisContextValue | null {
  return useContext(SwarmAnalysisContext)
}
