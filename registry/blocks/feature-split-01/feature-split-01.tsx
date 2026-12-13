import type { ReactNode } from "react"

import { SectionHeader } from "@/registry/blocks/section-header/section-header"
import { SectionShell } from "@/registry/blocks/section-shell/section-shell"

type Report = {
  endpoint: string
  timestamp: string
  unit: string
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

function LatencyReport({ endpoint, timestamp, unit, regions }: Report) {
  const max = Math.max(1, ...regions.map(({ latency }) => latency))
  return (
    <figure className="rounded-xl border bg-card text-card-foreground">
      <figcaption className="flex flex-wrap items-center justify-between gap-2 border-b px-5 py-4 font-mono text-xs tabular-nums sm:px-6 lg:px-8">
        <span className="wrap-anywhere">{endpoint}</span>
        <span className="text-muted-foreground">{timestamp}</span>
      </figcaption>
      <dl className="space-y-5 p-5 sm:p-6 lg:p-8">
        {regions.map(({ name, latency }) => (
          <div key={name} className="relative pb-4">
            <dt className="pr-24 text-sm font-medium tracking-copy">{name}</dt>
            <dd>
              <span className="absolute top-0 right-0 font-mono text-xs tabular-nums">
                {latency} {unit}
              </span>
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-2 overflow-hidden rounded-sm bg-muted"
              >
                <div
                  className="h-full rounded-sm bg-primary"
                  style={{ width: `${(100 * latency) / max}%` }}
                />
              </div>
            </dd>
          </div>
        ))}
      </dl>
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
