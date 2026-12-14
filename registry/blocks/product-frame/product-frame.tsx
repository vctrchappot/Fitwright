import type { ComponentProps, ReactNode } from "react"

import { cn } from "@/lib/utils"

export type ProductFrameProps = ComponentProps<"figure"> & {
  /** Browser chrome with an address, a titled window for code, or a phone. */
  variant?: "browser" | "window" | "phone"
  /** Address shown in the browser bar or the window title. */
  label?: ReactNode
  /** Lean the frame back on wide screens. */
  tilt?: boolean
  /** Fade the bottom edge into the page, for frames cut off by the section. */
  fade?: boolean
  contentClassName?: string
}

// A device or browser around a product view. The outer bezel and the inner
// surface are both bordered; shadow-card lifts the frame just off the page.
export function ProductFrame({
  variant = "browser",
  label,
  tilt = false,
  fade = false,
  className,
  contentClassName,
  children,
  ...props
}: ProductFrameProps) {
  const phone = variant === "phone"
  return (
    <figure
      data-slot="product-frame"
      data-variant={variant}
      className={cn(
        "relative min-w-0 border bg-muted/60 p-1.5 shadow-card backdrop-blur-sm",
        phone ? "mx-auto w-full max-w-72 rounded-2xl p-2" : "rounded-2xl",
        tilt &&
          "lg:origin-top lg:transform-[perspective(2400px)_rotateX(14deg)]",
        fade && "mask-b-from-50% mask-b-to-100%",
        className
      )}
      {...props}
    >
      {!phone && (
        <div
          aria-hidden={label ? undefined : true}
          className="flex h-9 items-center gap-3 px-2.5"
        >
          <span aria-hidden="true" className="flex gap-1.5">
            {[0, 1, 2].map((dot) => (
              <span key={dot} className="size-2.5 rounded-lg bg-border" />
            ))}
          </span>
          {label && (
            <span
              className={cn(
                "min-w-0 truncate font-mono text-xs text-muted-foreground",
                variant === "browser"
                  ? "mx-auto w-full max-w-72 rounded-md border bg-background px-3 py-1 text-center"
                  : "mx-auto"
              )}
            >
              {label}
            </span>
          )}
          <span aria-hidden="true" className="w-11.5 shrink-0" />
        </div>
      )}
      <div
        className={cn(
          "relative overflow-hidden border bg-background text-foreground",
          phone ? "aspect-[9/19] rounded-xl" : "rounded-xl",
          contentClassName
        )}
      >
        {phone && (
          <span
            aria-hidden="true"
            className="absolute top-2 left-1/2 z-10 h-5 w-20 -translate-x-1/2 rounded-2xl bg-foreground"
          />
        )}
        {children}
      </div>
    </figure>
  )
}
