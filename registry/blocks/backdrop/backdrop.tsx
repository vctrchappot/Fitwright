import { cn } from "@/lib/utils"

export type BackdropProps = {
  /** Grid and dots give structure; glow adds a soft pool of the brand colour. */
  pattern?: "grid" | "dots" | "glow" | "grid-glow"
  /** Where the pattern is strongest. */
  focus?: "top" | "center" | "bottom"
  className?: string
}

const fades = {
  top: "mask-radial-[70%_60%] mask-radial-at-top mask-radial-from-0% mask-radial-to-100%",
  center:
    "mask-radial-[60%_60%] mask-radial-at-center mask-radial-from-0% mask-radial-to-100%",
  bottom:
    "mask-radial-[70%_60%] mask-radial-at-bottom mask-radial-from-0% mask-radial-to-100%",
}

const pools = {
  top: "bg-radial-[ellipse_60%_45%_at_50%_0%]",
  center: "bg-radial-[ellipse_50%_45%_at_50%_50%]",
  bottom: "bg-radial-[ellipse_60%_45%_at_50%_100%]",
}

// Decorative layer for SectionShell's `backdrop` slot. Every line and pool is
// drawn from theme tokens, so presets and dark mode repaint it.
export function Backdrop({
  pattern = "grid",
  focus = "top",
  className,
}: BackdropProps) {
  const lines = pattern === "grid" || pattern === "grid-glow"
  const glow = pattern === "glow" || pattern === "grid-glow"
  return (
    <div
      aria-hidden="true"
      data-slot="backdrop"
      className={cn("pointer-events-none absolute inset-0 -z-10", className)}
    >
      {glow && (
        <div
          className={cn(
            "absolute inset-0 from-chart-1/22 via-chart-1/6 via-45% to-transparent to-70%",
            pools[focus]
          )}
        />
      )}
      {lines && (
        <div
          className={cn(
            "absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-size-[56px_56px] bg-center",
            fades[focus]
          )}
        />
      )}
      {pattern === "dots" && (
        <div
          className={cn(
            "absolute inset-0 bg-[radial-gradient(var(--border)_1.25px,transparent_1.25px)] bg-size-[20px_20px] bg-center",
            fades[focus]
          )}
        />
      )}
    </div>
  )
}
