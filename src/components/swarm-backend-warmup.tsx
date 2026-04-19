import { useEffect } from "react"

import { fetchSwarmHealth, fetchSwarmPersonas, getSwarmBaseUrl } from "@/lib/api/swarm-api"

/**
 * Per Swarm API guide: hit /health and /personas on dashboard load so ngrok is warm
 * and persona definitions are available; does not replace POST /analyze on "Analyze video".
 */
export function SwarmBackendWarmup() {
  useEffect(() => {
    if (!getSwarmBaseUrl()) return
    void Promise.all([fetchSwarmHealth().catch(() => {}), fetchSwarmPersonas().catch(() => {})])
  }, [])
  return null
}
