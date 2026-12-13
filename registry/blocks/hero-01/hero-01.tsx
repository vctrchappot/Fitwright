import type { ReactNode } from "react"

import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { SectionHeader } from "@/registry/blocks/section-header/section-header"
import { SectionShell } from "@/registry/blocks/section-shell/section-shell"

type Action = { label: string; href: string }

export type Hero01Props = {
  id?: string
  eyebrow?: string | null
  title?: string
  description?: string
  primary?: Action | null
  secondary?: Action | null
  readings?: readonly [string, string, string] | null
  artwork?: ReactNode
}

// Interpolate between two ridge lines. The paths share the same control
// points along x, so the contours bunch together on the steep slopes.
function Ridges({ readings }: Pick<Hero01Props, "readings">) {
  const far = [42, 182, 42, 202, 226, 158, -22, 92]
  const near = [174, -64, 294, 228, 332, 246, 195, 52]

  return (
    <>
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        className="absolute inset-0 size-full text-primary"
        fill="none"
        stroke="currentColor"
      >
        {Array.from({ length: 57 }, (_, i) => {
          const t = i / 56
          const [a, b, c, d, e, f, g, h] = far.map((y, n) =>
            Math.round(y + (near[n] - y) * t + 96 * t ** 3)
          )
          return (
            <path
              key={i}
              opacity={0.24 + t * 0.64}
              d={`M0 ${a} C160 ${b} 280 ${c} 480 ${d} S790 ${e} 960 ${f} S1250 ${g} 1440 ${h}`}
            />
          )
        })}
      </svg>
      {readings && (
        <div className="absolute inset-0 grid grid-cols-3 justify-items-center">
          {readings.map((reading, index) => (
            <div
              key={index}
              className="flex flex-col items-center justify-end gap-1 first:h-[48%] last:h-[39%] even:h-[88%]"
            >
              <span className="rounded-md border bg-background px-2 py-1 font-mono text-xs tabular-nums">
                {reading}
              </span>
              <span className="h-7 border-l border-dashed border-primary/60 sm:h-16" />
              <span className="size-3 rounded-2xl border-2 border-background bg-primary outline outline-primary/40" />
            </div>
          ))}
        </div>
      )}
    </>
  )
}

export function Hero01({
  id = "hero",
  eyebrow = "Global uptime monitoring",
  title = "Catch outages before your users do.",
  description = "Check your site every 30 seconds from 24 regions. Get one clear alert when something breaks.",
  primary = { label: "Start monitoring", href: "/signup" },
  secondary = { label: "View demo", href: "/demo" },
  readings = ["SFO 115 ms", "FRA 42 ms", "SIN 86 ms"],
  artwork = <Ridges readings={readings} />,
}: Hero01Props) {
  return (
    <SectionShell
      id={id}
      className={artwork ? "overflow-clip pb-52 sm:pb-64 lg:pb-72" : undefined}
      backdrop={
        artwork && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-44 sm:h-56 lg:h-72"
          >
            {artwork}
          </div>
        )
      }
    >
      <SectionHeader
        align="center"
        heading="h1"
        eyebrow={
          eyebrow && (
            <>
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="size-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M1 12h6l3-9 4 18 3-9h6" />
              </svg>
              {eyebrow}
            </>
          )
        }
        title={title}
        description={description}
      />
      {(primary || secondary) && (
        <div className="col-span-full flex flex-wrap justify-center gap-3 max-[380px]:flex-col">
          {primary && (
            <a
              href={primary.href}
              className={cn(
                buttonVariants({
                  className:
                    "h-11 gap-3 px-5 underline-offset-4 hover:bg-primary hover:underline motion-reduce:transition-none",
                })
              )}
            >
              {primary.label}
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M4 12h16m-7-7 7 7-7 7" />
              </svg>
            </a>
          )}
          {secondary && (
            <a
              href={secondary.href}
              className={cn(
                buttonVariants({
                  variant: "outline",
                  className: "h-11 px-5 motion-reduce:transition-none",
                })
              )}
            >
              {secondary.label}
            </a>
          )}
        </div>
      )}
    </SectionShell>
  )
}
