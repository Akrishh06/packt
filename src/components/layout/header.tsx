import { Link, useNavigate } from "react-router-dom"
import {
  Bell,
  Check,
  ChevronDown,
  LogOut,
  Search,
  Settings,
  User,
} from "lucide-react"
import { toast } from "sonner"

import { buttonVariants } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { workspaces } from "@/data/settings"
import { useWorkspace } from "@/hooks/use-workspace"
import { cn } from "@/lib/utils"

export function Header() {
  const navigate = useNavigate()
  const { workspace, setWorkspace } = useWorkspace()

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-4 border-b border-border/80 bg-background/80 px-4 backdrop-blur-md md:px-6">
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <DropdownMenu>
          <DropdownMenuTrigger
            className={buttonVariants({
              variant: "ghost",
              size: "sm",
              className: cn(
                "h-8 gap-1 px-2 text-muted-foreground hover:text-foreground",
                "data-[popup-open]:bg-muted"
              ),
            })}
          >
            <span className="max-w-[140px] truncate text-sm font-medium text-foreground">{workspace}</span>
            <ChevronDown className="size-3.5 opacity-60" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-56">
            <DropdownMenuLabel className="text-xs font-normal text-muted-foreground">
              Switch workspace
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            {workspaces.map((w) => (
              <DropdownMenuItem
                key={w}
                className="gap-2"
                onClick={() => {
                  setWorkspace(w)
                  toast.success("Workspace switched", { description: w })
                }}
              >
                <span className="flex-1">{w}</span>
                {w === workspace ? <Check className="size-4 shrink-0 text-primary" /> : null}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
        <div className="relative hidden max-w-md flex-1 md:block">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search analyses, concepts…"
            className="h-9 border-border/80 bg-muted/30 pl-9 text-sm"
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                const q = (e.target as HTMLInputElement).value.trim()
                if (q) toast.message("Search", { description: `Looking for “${q}” (connect API to search).` })
                else toast.message("Search", { description: "Enter a query to search once the API is connected." })
              }
            }}
          />
        </div>
      </div>
      <div className="flex items-center gap-1.5">
        <DropdownMenu>
          <DropdownMenuTrigger
            className={buttonVariants({
              variant: "ghost",
              size: "icon",
              className: "text-muted-foreground data-[popup-open]:bg-muted",
            })}
            aria-label="Notifications"
          >
            <Bell className="size-4" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80">
            <DropdownMenuLabel>Notifications</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={() => {
                toast.info("Swarm consensus ready", {
                  description: "Persona votes are available for your last analysis.",
                })
              }}
            >
              Swarm finished — review personas
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => {
                toast.info("Engine scored new hooks", {
                  description: "Open Engine output to compare options.",
                })
              }}
            >
              Engine output updated
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={() => {
                navigate("/")
                toast.message("Activity", { description: "Showing recent analyses on Overview." })
              }}
            >
              View recent activity
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger
            className={cn(
              "rounded-full outline-none ring-offset-background focus-visible:ring-2 focus-visible:ring-ring",
              "data-[popup-open]:ring-2 data-[popup-open]:ring-ring"
            )}
            aria-label="Account menu"
          >
            <Avatar className="size-8 border border-border">
              <AvatarFallback className="bg-secondary text-xs font-medium">AK</AvatarFallback>
            </Avatar>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-52">
            <DropdownMenuLabel className="font-normal">
              <span className="text-xs text-muted-foreground">Signed in</span>
              <span className="block truncate text-sm text-foreground">you@packt.app</span>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              className="gap-2"
              onClick={() => toast.message("Profile", { description: "Profile settings when backend is connected." })}
            >
              <User className="size-4" />
              Profile
            </DropdownMenuItem>
            <DropdownMenuItem
              className="gap-2"
              onClick={() => {
                navigate("/settings")
              }}
            >
              <Settings className="size-4" />
              Settings
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              className="gap-2 text-muted-foreground focus:text-foreground"
              onClick={() => toast.message("Signed out", { description: "Demo only — no session yet." })}
            >
              <LogOut className="size-4" />
              Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <Link
          to="/analysis/new"
          className={buttonVariants({ size: "sm", className: "hidden sm:inline-flex" })}
        >
          New Analysis
        </Link>
      </div>
    </header>
  )
}
