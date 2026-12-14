import type { ReactNode } from "react"

import { cn } from "@/lib/utils"
import { LatencyChart } from "@/registry/blocks/micro-ui/micro-ui"
import { SectionHeader } from "@/registry/blocks/section-header/section-header"
import { SectionShell } from "@/registry/blocks/section-shell/section-shell"

export type Bento04Metric = {
  value: string
  label: string
  description: string
}

export type Bento04Props = {
  id?: string
  eyebrow?: string | null
  title?: string
  description?: string | null
  feature?: { value: string; label: string; visual?: ReactNode } | null
  metrics?: readonly Bento04Metric[]
  /** The metric drawn on the brand colour. */
  highlight?: number | null
}

export function Bento04({
  id = "numbers",
  eyebrow = "In numbers",
  title = "Fast enough to matter",
  description = "Relayline runs 2.6 billion checks a month. These are the numbers our customers ask about first.",
  feature = {
    value: "86 ms",
    label: "Median check time, all regions, last 30 days",
    visual: (
      <LatencyChart
        label="Daily median · last 30 days"
        value={null}
        change={null}
        className="p-0"
      />
    ),
  },
  metrics = [
    {
      value: "24",
      label: "regions",
      description: "On five continents, with at least three per continent.",
    },
    {
      value: "30 s",
      label: "between checks",
      description: "On every plan, including the free one.",
    },
    {
      value: "47 s",
      label: "median time to alert",
      description: "From the first failed check to the page.",
    },
    {
      value: "99.995%",
      label: "Relayline uptime",
      description: "Our own status page shows every minute since 2021.",
    },
  ],
  highlight = 2,
}: Bento04Props) {
  return (
    <SectionShell id={id} contentClassName="md:gap-y-12">
      <SectionHeader
        eyebrow={eyebrow}
        title={title}
        description={description}
      />
      <div className="col-span-full grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {feature && (
          <figure className="flex min-w-0 flex-col justify-between gap-8 rounded-xl border bg-card p-6 text-card-foreground shadow-card sm:col-span-2 lg:row-span-2">
            <div>
              <p className="font-mono text-5xl font-medium tracking-heading tabular-nums sm:text-6xl">
                {feature.value}
              </p>
              <figcaption className="mt-2 max-w-[32ch] tracking-copy text-muted-foreground">
                {feature.label}
              </figcaption>
            </div>
            {feature.visual && <div aria-hidden="true">{feature.visual}</div>}
          </figure>
        )}
        {metrics.map((metric, index) => (
          <article
            key={metric.label}
            data-highlight={index === highlight}
            className={cn(
              "group flex min-w-0 flex-col justify-between gap-6 rounded-xl border bg-card p-6 text-card-foreground shadow-card",
              "data-[highlight=true]:border-primary data-[highlight=true]:bg-primary data-[highlight=true]:text-primary-foreground"
            )}
          >
            <h3 className="flex flex-col gap-1">
              <span className="font-mono text-4xl font-medium tracking-heading tabular-nums">
                {metric.value}
              </span>
              <span className="text-sm font-medium tracking-copy">
                {metric.label}
              </span>
            </h3>
            <p className="text-sm leading-relaxed tracking-copy text-pretty text-muted-foreground group-data-[highlight=true]:text-primary-foreground">
              {metric.description}
            </p>
          </article>
        ))}
      </div>
    </SectionShell>
  )
}
