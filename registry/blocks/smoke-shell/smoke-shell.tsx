import type { ComponentProps } from "react"

import { cn } from "@/lib/utils"

export function SmokeShell({ className, ...props }: ComponentProps<"section">) {
  return (
    <section
      data-slot="smoke-shell"
      className={cn("px-6 py-16", className)}
      {...props}
    />
  )
}
