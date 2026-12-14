import type { ComponentProps, ReactNode } from "react"

import { cn } from "@/lib/utils"

export type SectionShellProps = ComponentProps<"section"> & {
  fullWidth?: boolean
  spacing?: "section" | "compact" | "none"
  as?: "section" | "nav" | "footer"
  backdrop?: ReactNode
  contentClassName?: string
}

export function SectionShell({
  fullWidth = false,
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
        "relative isolate antialiased [&_.lucide]:stroke-[1.75]",
        "motion-safe:[&_a]:transition-[color,background-color,filter]",
        !fullWidth && "px-gutter",
        spacing === "section" && "py-section",
        spacing === "compact" && "py-8 sm:py-10",
        className
      )}
      {...props}
    >
      {backdrop}
      <div
        className={cn(
          !fullWidth &&
            "mx-auto grid max-w-page grid-cols-12 gap-x-4 gap-y-7 md:gap-x-6 md:gap-y-9",
          contentClassName
        )}
      >
        {children}
      </div>
    </Tag>
  )
}
