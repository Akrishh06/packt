/** `fetch()` often throws these when there is no HTTP response (CORS edge cases, offline, blockers). */
function isLikelyBrowserNetworkFailure(message: string): boolean {
  const m = message.toLowerCase()
  return (
    m === "failed to fetch" ||
    m.includes("failed to fetch") ||
    m.includes("load failed") ||
    m.includes("networkerror") ||
    m.includes("network request failed") ||
    m.includes("the internet connection appears to be offline")
  )
}

/**
 * Short toast copy for Swarm / Main Engine failures.
 * Network: browser never got a response. Engine-only: yt-dlp / YouTube issues.
 */
export function humanizeApiAnalysisError(raw: string, kind: "swarm" | "engine"): string {
  const m = raw.toLowerCase()
  if (m.includes("abort") || m.includes("aborted")) {
    return kind === "swarm"
      ? "Swarm analyze stopped (timeout after several minutes or cancelled). Keep ngrok/backend running; POST /analyze needs a live server."
      : "Request was cancelled or timed out."
  }
  if (isLikelyBrowserNetworkFailure(raw)) {
    return "No response from the server (offline, VPN/firewall, ad/tracker blocker, or unreachable host). Try Settings → API status, disable blockers for this site, wait ~30s after a Render cold start, then retry."
  }
  if (kind === "engine") return describeMainEngineError(raw)
  return raw.length > 360 ? `${raw.slice(0, 360)}…` : raw
}

/**
 * Turns long yt-dlp / YouTube errors into short copy for toasts.
 * Bot/cookie blocks must be fixed on the Main Engine host (not the SPA).
 */
export function describeMainEngineError(message: string): string {
  const lower = message.toLowerCase()
  if (
    lower.includes("sign in to confirm") ||
    lower.includes("not a bot") ||
    lower.includes("cookies-from-browser") ||
    lower.includes("exporting youtube cookies")
  ) {
    return "YouTube blocked the server (bot check). Fix on the API: configure yt-dlp with cookies or a proxy on Render—not from this app. Try another video or use Swarm if it succeeds."
  }
  return message.length > 360 ? `${message.slice(0, 360)}…` : message
}
