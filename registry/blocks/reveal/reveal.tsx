import type { ComponentProps } from "react"

import { cn } from "@/lib/utils"

export type RevealProps = ComponentProps<"div"> & {
  /** Position in a sequence. Each step waits 80 ms longer. */
  step?: 0 | 1 | 2 | 3 | 4 | 5
  /** Rise into place, or only fade for large media. */
  from?: "below" | "none"
}

const delays = [
  "delay-0",
  "delay-80",
  "delay-160",
  "delay-240",
  "delay-320",
  "delay-400",
]

// Entrance on first paint through @starting-style: no script, no observer.
// Content is visible from the start where the browser lacks support, and with
// reduced motion it appears immediately.
export function Reveal({
  step = 0,
  from = "below",
  className,
  ...props
}: RevealProps) {
  return (
    <div
      data-slot="reveal"
      className={cn(
        "motion-safe:transition-[opacity,translate] motion-safe:duration-700 motion-safe:ease-out motion-safe:starting:opacity-0",
        from === "below" && "motion-safe:starting:translate-y-3",
        delays[step],
        className
      )}
      {...props}
    />
  )
}
