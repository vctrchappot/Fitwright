import type { ReactNode } from "react"

import { SectionHeader } from "@/registry/blocks/section-header/section-header"
import { SectionShell } from "@/registry/blocks/section-shell/section-shell"

export type FeatureGrid01Props = {
  id?: string
  eyebrow?: string
  title?: string
  features?: readonly {
    title: string
    description: string
    illustration?: ReactNode
  }[]
}

const steps = [
  {
    title: "Check every region",
    description:
      "Every 30 seconds, probes in 24 regions request your site and measure response time.",
    illustration: (
      <div className="grid w-full max-w-64 gap-2">
        {[
          ["Frankfurt", "42 ms", "M0 17h10l8-4 8 5 8-7 10 5 8-2h12"],
          ["London", "57 ms", "M0 15h8l8 3 7-6 6 4 9-9 10 8 8-3h8"],
          ["Singapore", "86 ms", "M0 17h8l8-6 8 4 5-11 8 15 7-9 9 5h11"],
        ].map(([city, ms, line]) => (
          <div
            key={city}
            className="flex items-center justify-between gap-2 rounded-lg border bg-card px-3 py-2 text-xs font-medium tracking-copy shadow-card"
          >
            {city}
            <svg
              viewBox="0 0 64 24"
              className="h-5 w-12 shrink text-chart-1"
              fill="none"
            >
              <path d={line} stroke="currentColor" strokeWidth="1.5" />
            </svg>
            <span className="shrink-0 font-mono text-muted-foreground tabular-nums">
              {ms}
            </span>
          </div>
        ))}
      </div>
    ),
  },
  {
    title: "Confirm the outage",
    description:
      "A second region retries the request to rule out a local connection problem.",
    illustration: (
      <div className="w-full max-w-60 rounded-xl border bg-card p-4 shadow-card">
        <div className="flex items-center justify-between text-xs font-medium tracking-copy">
          <span>Checkout</span>
          <span className="font-mono text-muted-foreground tabular-nums">
            09:12 UTC
          </span>
        </div>
        <div className="my-4 flex h-10 items-end gap-1">
          {[
            8, 9, 11, 12, 10, 9, 12, 9, 10, 13, 8, 14, 11, 13, 14, 28, 36, 38,
            37, 39,
          ].map((h, i) => (
            <span
              key={i}
              data-failed={i >= 15}
              className="flex-1 rounded-sm bg-chart-1/25 data-[failed=true]:bg-chart-1"
              style={{ height: h }}
            />
          ))}
        </div>
        <div className="flex items-center gap-2 text-xs tracking-copy text-muted-foreground">
          <span className="size-2 rounded-lg bg-chart-1" />
          Timeout in 2 regions
        </div>
      </div>
    ),
  },
  {
    title: "Alert the team",
    description:
      "Send one alert with the failing endpoint, status code and affected regions.",
    illustration: (
      <div className="relative w-full max-w-60">
        <div className="absolute inset-x-5 -bottom-4 h-12 rounded-xl border bg-background" />
        <div className="absolute inset-x-2.5 -bottom-2 h-12 rounded-xl border bg-background" />
        <div className="relative space-y-3 rounded-xl border bg-card p-3 text-xs tracking-copy shadow-card lg:p-4">
          <div className="flex items-center gap-2 font-medium">
            <svg
              viewBox="0 0 24 24"
              className="size-6 rounded-md bg-primary p-1 text-primary-foreground"
              stroke="currentColor"
              strokeWidth="2"
              fill="none"
            >
              <path d="M1 12h6l3-9 4 18 3-9h6" />
            </svg>
            Relayline{" "}
            <span className="ml-auto font-normal text-muted-foreground">
              Now
            </span>
          </div>
          <div>
            <p className="font-medium">Checkout is down</p>
            <p className="mt-1 font-mono text-muted-foreground">
              504 · pay.example.com
            </p>
          </div>
        </div>
      </div>
    ),
  },
]

export function FeatureGrid01({
  id = "method",
  eyebrow = "How it works",
  title = "From a failed check to one alert",
  features = steps,
}: FeatureGrid01Props) {
  return (
    <SectionShell id={id} contentClassName="md:gap-y-10">
      <SectionHeader align="center" eyebrow={eyebrow} title={title} />
      <ul className="col-span-full grid gap-x-5 gap-y-8 md:grid-cols-3">
        {features.map(({ title, description, illustration }) => (
          <li key={title} className="min-w-0 wrap-anywhere">
            {illustration && (
              <div
                aria-hidden="true"
                className="mb-5 flex min-h-56 items-center justify-center rounded-xl border bg-linear-to-b from-muted/20 to-muted/80 px-3 py-6"
              >
                {illustration}
              </div>
            )}
            <h3 className="font-heading text-xl font-semibold tracking-heading text-balance">
              {title}
            </h3>
            <p className="mt-2 max-w-prose text-[0.9375rem] leading-6 tracking-copy text-pretty text-muted-foreground">
              {description}
            </p>
          </li>
        ))}
      </ul>
    </SectionShell>
  )
}
