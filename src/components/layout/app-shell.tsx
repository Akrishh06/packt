import { useState } from "react"
import { Menu } from "lucide-react"
import { Outlet } from "react-router-dom"

import { Button } from "@/components/ui/button"
import { Sheet, SheetContent } from "@/components/ui/sheet"
import { TooltipProvider } from "@/components/ui/tooltip"

import { AnimatedOutlet } from "@/components/dashboard/animated-outlet"
import { SwarmBackendWarmup } from "@/components/swarm-backend-warmup"
import { Header } from "./header"
import { Sidebar } from "./sidebar"

export function AppShell() {
  const [open, setOpen] = useState(false)

  return (
    <TooltipProvider delay={200}>
      <SwarmBackendWarmup />
      <div className="flex min-h-screen bg-background">
        <div className="hidden lg:fixed lg:inset-y-0 lg:z-40 lg:flex lg:w-56 lg:flex-col">
          <Sidebar />
        </div>
        <div className="flex flex-1 flex-col lg:pl-56">
          <div className="flex items-center gap-2 border-b border-border px-4 py-2 lg:hidden">
            <Button variant="ghost" size="icon" onClick={() => setOpen(true)} aria-label="Open menu">
              <Menu className="size-5" />
            </Button>
            <span className="text-sm font-semibold tracking-tight">Packt</span>
          </div>
          <Header />
          <main className="flex-1 px-4 py-8 md:px-8">
            <div className="mx-auto max-w-6xl">
              <AnimatedOutlet>
                <Outlet />
              </AnimatedOutlet>
            </div>
          </main>
        </div>
      </div>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="left" className="w-64 border-sidebar-border bg-sidebar p-0">
          <Sidebar onNavigate={() => setOpen(false)} />
        </SheetContent>
      </Sheet>
    </TooltipProvider>
  )
}
