import { useCallback, useEffect, useState } from "react"

import { workspaces } from "@/data/settings"

const KEY = "packt_workspace"
const EVENT = "packt-workspace"

function readWorkspace(): string {
  try {
    const v = sessionStorage.getItem(KEY)
    if (v && v.trim().length > 0) return v
  } catch {
    /* ignore */
  }
  return workspaces[0]
}

export function useWorkspace() {
  const [workspace, setWorkspaceState] = useState(readWorkspace)

  useEffect(() => {
    const onSync = () => setWorkspaceState(readWorkspace())
    window.addEventListener(EVENT, onSync)
    return () => window.removeEventListener(EVENT, onSync)
  }, [])

  const setWorkspace = useCallback((next: string) => {
    const value = next.trim() || workspaces[0]
    try {
      sessionStorage.setItem(KEY, value)
    } catch {
      /* ignore */
    }
    setWorkspaceState(value)
    window.dispatchEvent(new Event(EVENT))
  }, [])

  return { workspace, setWorkspace }
}
