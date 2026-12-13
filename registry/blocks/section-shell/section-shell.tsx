import type { ComponentProps, ReactNode } from "react"

import { cn } from "@/lib/utils"

export type SectionShellProps = ComponentProps<"section"> & {
  spacing?: "section" | "compact" | "none"
  as?: "section" | "nav" | "footer"
  backdrop?: ReactNode
  contentClassName?: string
}

export function SectionShell({
  spacing = "section",
  as: Tag = "section",
  backdrop,
  children,
  className,
  contentClassName,
  ...props
}: SectionShellProps) {
  return (
    <Tag
      data-slot="section-shell"
      className={cn(
        "relative isolate px-gutter",
        spacing === "section" && "py-section",
        spacing === "compact" && "py-10 sm:py-12",
        className
      )}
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
    </Tag>
  )
}
