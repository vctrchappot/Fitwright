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
        "col-span-full flex min-w-0 flex-col gap-3 wrap-anywhere sm:gap-3.5",
        align === "center" && "items-center text-center",
        className
      )}
    >
      {eyebrow && (
        <div className="flex items-center gap-2 font-mono text-[0.6875rem] leading-4 tracking-label text-muted-foreground uppercase">
          {eyebrow}
        </div>
      )}
      <Heading
        id={id}
        className={cn(
          "font-heading tracking-heading text-balance",
          Heading === "h1"
            ? "max-w-[18ch] text-[clamp(2.5rem,6vw,4.5rem)] leading-[1.05] font-medium"
            : "max-w-2xl text-[clamp(1.875rem,3.5vw,2.75rem)] leading-[1.12] font-medium"
        )}
      >
        {title}
      </Heading>
      {description && (
        <p
          className={cn(
            "max-w-[50ch] text-base leading-[1.6] tracking-copy text-muted-foreground sm:text-[1.0625rem]",
            align === "center" ? "text-balance" : "text-pretty"
          )}
        >
          {description}
        </p>
      )}
    </header>
  )
}
