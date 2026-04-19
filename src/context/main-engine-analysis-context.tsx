import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react"

import type { MainEngineAnalyzeResponse } from "@/lib/api/main-engine-types"

const STORAGE_KEY = "packt_main_engine_last_analysis_v1"

type Value = {
  lastAnalysis: MainEngineAnalyzeResponse | null
  setLastAnalysis: (data: MainEngineAnalyzeResponse | null) => void
}

const Ctx = createContext<Value | null>(null)

function loadStored(): MainEngineAnalyzeResponse | null {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    return JSON.parse(raw) as MainEngineAnalyzeResponse
  } catch {
    return null
  }
}

export function MainEngineAnalysisProvider({ children }: { children: ReactNode }) {
  const [lastAnalysis, setLastAnalysisState] = useState<MainEngineAnalyzeResponse | null>(loadStored)

  const setLastAnalysis = useCallback((data: MainEngineAnalyzeResponse | null) => {
    setLastAnalysisState(data)
    try {
      if (data) sessionStorage.setItem(STORAGE_KEY, JSON.stringify(data))
      else sessionStorage.removeItem(STORAGE_KEY)
    } catch {
      /* quota */
    }
  }, [])

  const value = useMemo(() => ({ lastAnalysis, setLastAnalysis }), [lastAnalysis, setLastAnalysis])

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useMainEngineAnalysis(): Value {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error("useMainEngineAnalysis must be used within MainEngineAnalysisProvider")
  return ctx
}

export function useMainEngineAnalysisOptional(): Value | null {
  return useContext(Ctx)
}
