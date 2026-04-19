import { NavLink } from "react-router-dom"
import {
  Anchor,
  BarChart3,
  Cpu,
  Image,
  LayoutDashboard,
  Settings,
  Sparkles,
  Type,
  Users,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Separator } from "@/components/ui/separator"

const nav = [
  { to: "/", label: "Overview", icon: LayoutDashboard },
  { to: "/analysis/new", label: "New Analysis", icon: Sparkles },
  { to: "/engine", label: "Engine Output", icon: Cpu },
  { to: "/swarm", label: "Swarm Consensus", icon: Users },
  { to: "/thumbnails", label: "Thumbnail Lab", icon: Image },
  { to: "/hooks", label: "Hooks", icon: Anchor },
  { to: "/titles", label: "Titles", icon: Type },
  { to: "/analytics", label: "Analytics", icon: BarChart3 },
  { to: "/settings", label: "Settings", icon: Settings },
]

export function Sidebar({ className, onNavigate }: { className?: string; onNavigate?: () => void }) {
  return (
    <aside
      className={cn(
        "flex h-full w-full flex-col border-r border-sidebar-border bg-sidebar px-3 py-4",
        className
      )}
    >
      <div className="mb-6 flex items-center gap-2 px-2">
        <div className="flex size-8 items-center justify-center rounded-lg border border-border bg-card shadow-sm">
          <span className="text-xs font-semibold tracking-tight text-primary">P</span>
        </div>
        <div className="flex flex-col">
          <span className="text-sm font-semibold tracking-tight">Packt</span>
          <span className="text-[10px] font-medium uppercase tracking-widest text-muted-foreground">
            Intelligence
          </span>
        </div>
      </div>
      <nav className="flex flex-1 flex-col gap-0.5" aria-label="Main">
        {nav.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            onClick={onNavigate}
            className={({ isActive }) =>
              cn(
                "group flex items-center gap-3 rounded-lg px-2.5 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-muted-foreground hover:bg-sidebar-accent/50 hover:text-foreground"
              )
            }
          >
            <Icon className="size-4 shrink-0 opacity-90" />
            {label}
          </NavLink>
        ))}
      </nav>
      <Separator className="my-4 bg-sidebar-border" />
      <p className="px-2 text-[11px] leading-relaxed text-muted-foreground">
        YouTube link in. Transcript context out. Engine + Swarm. No uploads.
      </p>
    </aside>
  )
}
