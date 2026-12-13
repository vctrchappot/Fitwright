import type { ComponentProps, ReactNode } from "react"

import { cn } from "@/lib/utils"

export type SectionShellProps = ComponentProps<"section"> & {
  backdrop?: ReactNode
  contentClassName?: string
}

export function SectionShell({
  backdrop,
  children,
  className,
  contentClassName,
  ...props
}: SectionShellProps) {
  return (
    <section
      data-slot="section-shell"
      className={cn("relative isolate px-gutter py-section", className)}
      {...props}
    >
      {backdrop}
      <div
        className={cn(
          "mx-auto grid max-w-page grid-cols-12 gap-y-8",
          contentClassName
        )}
      >
        {children}
      </div>
    </section>
  )
}
