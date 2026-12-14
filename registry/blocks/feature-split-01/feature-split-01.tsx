import type { ReactNode } from "react"

import { SectionHeader } from "@/registry/blocks/section-header/section-header"
import { SectionShell } from "@/registry/blocks/section-shell/section-shell"

type Report = {
  endpoint: string
  timestamp: string
  unit: string
  summaryLabel?: string
  regions: readonly { name: string; latency: number }[]
}

export type FeatureSplit01Props = {
  id?: string
  eyebrow?: string
  title?: string
  description?: string
  report?: Report
  media?: ReactNode
  action?: { label: string; href: string } | null
}

function LatencyReport({
  endpoint,
  timestamp,
  unit,
  regions,
  summaryLabel = "Regional spread",
}: Report) {
  const max = Math.max(1, ...regions.map(({ latency }) => latency))
  const readings = regions.map((r) => r.latency)
  const spread = readings.length
    ? Math.max(...readings) - Math.min(...readings)
    : 0
  return (
    <figure className="overflow-hidden rounded-xl border bg-card text-card-foreground shadow-card">
      <figcaption className="flex flex-wrap items-center justify-between gap-2 border-b px-5 py-4 font-mono text-xs tabular-nums sm:px-6 lg:px-8">
        <span className="flex items-center gap-2 wrap-anywhere">
          <svg
            aria-hidden="true"
            className="size-4 text-primary"
            stroke="currentColor"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="2"
          >
            <path d="M1 12h6l3-9 4 18 3-9h6" />
          </svg>
          {endpoint}
        </span>
        <span className="text-muted-foreground">{timestamp}</span>
      </figcaption>
      <dl className="divide-y px-5 sm:px-6 lg:px-8">
        {regions.map(({ name, latency }) => (
          <div
            key={name}
            className="grid grid-cols-[minmax(0,1fr)_1fr] items-center gap-3 py-4 sm:grid-cols-[minmax(0,1fr)_2fr]"
          >
            <dt className="text-sm font-medium tracking-copy">{name}</dt>
            <dd className="flex items-center justify-between gap-3">
              <div aria-hidden="true" className="flex h-5 flex-1 gap-0.5">
                {Array.from({ length: 24 }, (_, i) => (
                  <span
                    key={i}
                    data-active={i < Math.round((latency / max) * 24)}
                    className="flex-1 rounded-sm bg-muted data-[active=true]:bg-chart-1"
                  />
                ))}
              </div>
              <span className="w-12 text-right font-mono text-xs tabular-nums">
                {latency} {unit}
              </span>
            </dd>
          </div>
        ))}
      </dl>
      {regions.length > 1 && (
        <div className="flex items-center justify-between border-t bg-muted/40 px-5 py-4 text-sm tracking-copy text-muted-foreground sm:px-6 lg:px-8">
          <span>{summaryLabel}</span>
          <span className="font-mono font-medium text-foreground tabular-nums">
            {Number(spread.toFixed(2))} {unit}
          </span>
        </div>
      )}
    </figure>
  )
}

export function FeatureSplit01({
  id = "report",
  eyebrow = "Sample report",
  title = "See where your site slows down",
  description = "Compare response times for the same request across regions. A slow route to San Francisco can disappear in a global average.",
  report = {
    endpoint: "api.example.com",
    timestamp: "09:30 UTC",
    unit: "ms",
    regions: [
      { name: "Frankfurt", latency: 42 },
      { name: "London", latency: 57 },
      { name: "Singapore", latency: 86 },
      { name: "San Francisco", latency: 115 },
    ],
  },
  media = <LatencyReport {...report} />,
  action = null,
}: FeatureSplit01Props) {
  return (
    <SectionShell
      id={id}
      className="border-t bg-muted/30"
      contentClassName="items-center"
    >
      <div className="col-span-full lg:col-span-5">
        <SectionHeader
          eyebrow={eyebrow}
          title={title}
          description={description}
        />
        {action && (
          <a
            className="mt-5 inline-block text-sm font-medium text-primary underline underline-offset-4 hover:text-foreground"
            href={action.href}
          >
            {action.label}
          </a>
        )}
      </div>
      <div className="col-span-full min-w-0 lg:col-span-6 lg:col-start-7">
        {media}
      </div>
    </SectionShell>
  )
}
