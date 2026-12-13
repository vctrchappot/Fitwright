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
        "col-span-full flex min-w-0 flex-col gap-5 wrap-anywhere",
        align === "center" && "items-center text-center",
        className
      )}
    >
      {eyebrow && (
        <div className="flex items-center gap-2 font-mono text-xs tracking-widest text-primary uppercase">
          {eyebrow}
        </div>
      )}
      <Heading
        id={id}
        className={cn(
          "font-heading font-semibold tracking-heading text-balance",
          Heading === "h1"
            ? "max-w-[18ch] text-5xl leading-[1.04] sm:text-7xl lg:text-[5.5rem]"
            : "max-w-2xl text-3xl sm:text-5xl"
        )}
      >
        {title}
      </Heading>
      {description && (
        <p className="max-w-xl text-base leading-relaxed text-pretty text-muted-foreground sm:text-xl">
          {description}
        </p>
      )}
    </header>
  )
}
