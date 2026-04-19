import { useEffect, useState } from "react"
import { toast } from "sonner"

import { PageHeader } from "@/components/layout/page-header"
import { PipelineFlow } from "@/components/dashboard/pipeline-flow"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Switch } from "@/components/ui/switch"
import { Input } from "@/components/ui/input"
import { fetchMainEngineHealth, getMainEngineBaseUrl } from "@/lib/api/main-engine-api"
import { fetchSwarmHealth, getPacktApiBaseUrl } from "@/lib/api/submit-analysis"
import { useWorkspace } from "@/hooks/use-workspace"

const nicheOptions = [
  { value: "productivity", label: "Productivity" },
  { value: "tech", label: "Tech" },
  { value: "finance", label: "Finance" },
] as const

const toneOptions = [
  { value: "calm", label: "Calm" },
  { value: "direct", label: "Direct" },
  { value: "authoritative", label: "Authoritative" },
] as const

export function SettingsPage() {
  const { workspace, setWorkspace } = useWorkspace()
  const [niche, setNiche] = useState("productivity")
  const [tone, setTone] = useState("calm")

  return (
    <div className="space-y-10">
      <PageHeader title="Settings" description="Workspace defaults, notifications, and API status." />

      <div className="grid gap-8 lg:grid-cols-2">
        <section className="rounded-2xl border border-border/80 bg-card/40 p-6 shadow-card">
          <h2 className="text-sm font-semibold text-foreground">Workspace</h2>
          <p className="mt-1 text-xs text-muted-foreground">Name appears in the header switcher.</p>
          <div className="mt-4 space-y-2">
            <Label htmlFor="ws">Workspace name</Label>
            <Input
              id="ws"
              value={workspace}
              onChange={(e) => setWorkspace(e.target.value)}
              className="border-border/80"
            />
          </div>
        </section>

        <section className="rounded-2xl border border-border/80 bg-card/40 p-6 shadow-card">
          <h2 className="text-sm font-semibold text-foreground">Defaults</h2>
          <div className="mt-4 space-y-4">
            <div className="space-y-2">
              <Label>Default niche</Label>
              <Select
                value={niche}
                onValueChange={(v) => {
                  if (v == null) return
                  setNiche(v)
                  toast.message("Default niche saved", { description: v })
                }}
              >
                <SelectTrigger className="w-full border-border/80">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {nicheOptions.map((o) => (
                    <SelectItem key={o.value} value={o.value}>
                      {o.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Default tone</Label>
              <Select
                value={tone}
                onValueChange={(v) => {
                  if (v == null) return
                  setTone(v)
                  toast.message("Default tone saved", { description: v })
                }}
              >
                <SelectTrigger className="w-full border-border/80">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {toneOptions.map((o) => (
                    <SelectItem key={o.value} value={o.value}>
                      {o.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-border/80 bg-card/40 p-6 shadow-card lg:col-span-2">
          <h2 className="text-sm font-semibold text-foreground">Notifications</h2>
          <div className="mt-6 space-y-4">
            <NotifRow
              key="packt_notif_analysis"
              label="Analysis complete"
              description="Email when a run finishes."
              storageKey="packt_notif_analysis"
              defaultOn
            />
            <Separator className="bg-border/60" />
            <NotifRow
              key="packt_notif_swarm"
              label="Swarm disagreement"
              description="When personas diverge beyond threshold."
              storageKey="packt_notif_swarm"
              defaultOn
            />
            <Separator className="bg-border/60" />
            <NotifRow
              key="packt_notif_digest"
              label="Weekly digest"
              description="Summary of concept performance."
              storageKey="packt_notif_digest"
            />
          </div>
        </section>

        <section className="space-y-4 lg:col-span-2">
          <h2 className="text-sm font-semibold text-foreground">API status</h2>
          <ApiStatusCards />
        </section>

        <section className="lg:col-span-2">
          <PipelineFlow compact />
        </section>
      </div>
    </div>
  )
}

function ApiStatusCards() {
  const [mainEngine, setMainEngine] = useState<{
    loading: boolean
    label: string
    detail?: string
  }>({ loading: true, label: "Main Engine API" })
  const [swarm, setSwarm] = useState<{
    loading: boolean
    label: string
    detail?: string
  }>({ loading: true, label: "AI Swarm API" })

  useEffect(() => {
    let cancelled = false
    void (async () => {
      const meBase = getMainEngineBaseUrl()
      if (!meBase) {
        if (!cancelled)
          setMainEngine({
            loading: false,
            label: "Main Engine API",
            detail: "Disabled (VITE_MAIN_ENGINE_DISABLED)",
          })
      } else {
        try {
          const h = await fetchMainEngineHealth()
          if (cancelled) return
          const ok = h.ok !== false
          setMainEngine({
            loading: false,
            label: "Main Engine API",
            detail: ok ? `${meBase} · healthy` : `${meBase} · check response`,
          })
        } catch (e: unknown) {
          if (cancelled) return
          const msg = e instanceof Error ? e.message : "Unreachable"
          setMainEngine({ loading: false, label: "Main Engine API", detail: `${meBase} · ${msg}` })
        }
      }

      const swarmBase = getPacktApiBaseUrl()
      if (!swarmBase) {
        if (!cancelled)
          setSwarm({ loading: false, label: "AI Swarm API", detail: "Not configured (set VITE_SWARM_API_URL)" })
      } else {
        try {
          await fetchSwarmHealth()
          if (!cancelled) setSwarm({ loading: false, label: "AI Swarm API", detail: `${swarmBase} · healthy` })
        } catch (e: unknown) {
          if (cancelled) return
          const msg = e instanceof Error ? e.message : "Unreachable"
          setSwarm({ loading: false, label: "AI Swarm API", detail: `${swarmBase} · ${msg}` })
        }
      }
    })()
    return () => {
      cancelled = true
    }
  }, [])

  const cards = [
    { key: "me", ...mainEngine },
    { key: "swarm", ...swarm },
  ] as const

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {cards.map((api) => (
        <button
          key={api.key}
          type="button"
          className="flex w-full flex-col gap-1 rounded-2xl border border-border/80 bg-muted/10 px-5 py-4 text-left transition-colors hover:bg-muted/20"
          onClick={() =>
            toast.message(api.label, {
              description: api.loading ? "Checking…" : api.detail ?? "—",
            })
          }
        >
          <div className="flex w-full items-center justify-between gap-3">
            <p className="text-sm font-medium">{api.label}</p>
            <span
              className={
                api.loading
                  ? "shrink-0 rounded-full border border-border/60 bg-muted/30 px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground"
                  : "shrink-0 rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-[11px] font-medium text-primary"
              }
            >
              {api.loading ? "Checking…" : "Live"}
            </span>
          </div>
          <p className="text-xs text-muted-foreground">
            {api.loading ? "Probing GET /health…" : api.detail}
          </p>
        </button>
      ))}
    </div>
  )
}

function NotifRow({
  label,
  description,
  defaultOn,
  storageKey,
}: {
  label: string
  description: string
  defaultOn?: boolean
  storageKey: string
}) {
  const [on, setOn] = useState(() => {
    try {
      const raw = sessionStorage.getItem(storageKey)
      if (raw === "0") return false
      if (raw === "1") return true
    } catch {
      /* ignore */
    }
    return !!defaultOn
  })

  return (
    <div className="flex items-center justify-between gap-4">
      <div>
        <p className="text-sm font-medium">{label}</p>
        <p className="text-xs text-muted-foreground">{description}</p>
      </div>
      <Switch
        checked={on}
        onCheckedChange={(next) => {
          setOn(next)
          try {
            sessionStorage.setItem(storageKey, next ? "1" : "0")
          } catch {
            /* ignore */
          }
          toast.message(next ? "Notifications on" : "Notifications off", { description: label })
        }}
      />
    </div>
  )
}
