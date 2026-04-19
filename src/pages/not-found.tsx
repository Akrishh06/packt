import { Link } from "react-router-dom"

import { buttonVariants } from "@/components/ui/button"

export function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4 text-center">
      <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-muted-foreground">Packt</p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight text-foreground">404</h1>
      <p className="mt-2 max-w-sm text-sm text-muted-foreground">This view does not exist in your workspace.</p>
      <Link to="/" className={buttonVariants({ className: "mt-8" })}>
        Back to overview
      </Link>
    </div>
  )
}
