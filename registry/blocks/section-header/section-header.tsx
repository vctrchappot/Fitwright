import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

export type SectionHeaderProps = {
  eyebrow?: ReactNode
  title: ReactNode
  description?: ReactNode
  heading?: "h1" | "h2" | "h3"
  id?: string
  align?: "start" | "center"
  className?: string
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  heading: Heading = "h2",
  id,
  align = "start",
  className,
}: SectionHeaderProps) {
  return (
    <header
      data-slot="section-header"
      className={cn(
        "col-span-full flex min-w-0 flex-col gap-3 wrap-anywhere sm:gap-4",
        align === "center" && "items-center text-center",
        className
      )}
    >
      {eyebrow && (
        <div className="flex items-center gap-2 font-mono text-xs tracking-label text-primary uppercase">
          {eyebrow}
        </div>
      )}
      <Heading
        id={id}
        className={cn(
          "font-heading font-semibold tracking-heading text-balance",
          Heading === "h1"
            ? "max-w-[18ch] text-[clamp(2.75rem,9vw,5.25rem)] leading-[1.06]"
            : "max-w-2xl text-[clamp(1.875rem,4vw,3rem)] leading-[1.12]"
        )}
      >
        {title}
      </Heading>
      {description && (
        <p
          className={cn(
            "max-w-[51ch] text-base leading-relaxed tracking-copy text-muted-foreground sm:text-lg",
            align === "center" ? "text-balance" : "text-pretty"
          )}
        >
          {description}
        </p>
      )}
    </header>
  )
}
