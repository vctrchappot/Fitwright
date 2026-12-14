import { ArrowRight, Check } from "lucide-react"
import type { ReactNode } from "react"

import { cn } from "@/lib/utils"
import { Backdrop } from "@/registry/blocks/backdrop/backdrop"
import {
  AlertCard,
  IncidentTimeline,
  LatencyChart,
  OnCallRota,
  RegionBars,
} from "@/registry/blocks/micro-ui/micro-ui"
import { ProductFrame } from "@/registry/blocks/product-frame/product-frame"
import { SectionHeader } from "@/registry/blocks/section-header/section-header"
import { SectionShell } from "@/registry/blocks/section-shell/section-shell"

export type FeatureSplit03Row = {
  eyebrow: string
  title: string
  description: string
  points?: readonly string[]
  link?: { label: string; href: string } | null
  /** Address shown above the product view. */
  address?: string
  /** Describes the product view for assistive technology. */
  previewLabel: string
  preview: ReactNode
}

export type FeatureSplit03Props = {
  id?: string
  rows?: readonly FeatureSplit03Row[]
}

const defaultRows: FeatureSplit03Row[] = [
  {
    eyebrow: "Global checks",
    title: "See every region at once",
    description: "A slowdown in one region looks different from an outage everywhere. Relayline shows both side by side.",
    points: ["24 regions on five continents", "p50, p95 and p99 for every check"],
    link: { label: "How checks work", href: "/docs/checks" },
    address: "app.relayline.dev/checks/api",
    previewLabel: "Response time chart above a bar per region; Singapore is marked slow.",
    preview: (
      <div className="divide-y">
        <LatencyChart />
        <RegionBars />
      </div>
    ),
  },
  {
    eyebrow: "On-call",
    title: "Page the person who can fix it",
    description: "Route each monitor to a team rota. If nobody acknowledges in five minutes, the next person is paged.",
    points: ["Rotas that follow time zones", "Escalation after a set delay"],
    link: { label: "Set up on-call", href: "/docs/on-call" },
    address: "app.relayline.dev/on-call",
    previewLabel: "This week's on-call rota with Jonas on call now, above a down alert for Webhooks.",
    preview: (
      <div className="flex flex-col gap-1 pb-4">
        <OnCallRota />
        <AlertCard className="mx-4" />
      </div>
    ),
  },
  {
    eyebrow: "Incidents",
    title: "Close the loop with a timeline",
    description: "Every alert, acknowledgement and recovery lands on one timeline you can share after the fact.",
    points: ["Export to your post-mortem", "Link it from your status page"],
    link: { label: "Read about incidents", href: "/docs/incidents" },
    address: "app.relayline.dev/incidents/412",
    previewLabel: "Incident timeline: timeouts at 09:12, acknowledged at 09:13, resolved at 09:16.",
    preview: <IncidentTimeline className="p-5" />,
  },
]

export function FeatureSplit03({
  id = "features",
  rows = defaultRows,
}: FeatureSplit03Props) {
  return (
    <SectionShell id={id} contentClassName="gap-y-16 md:gap-y-24">
      {rows.map((row, index) => (
        <div
          key={row.title}
          className="col-span-full grid items-center gap-8 lg:grid-cols-2 lg:gap-16"
        >
          <div className={cn("flex flex-col gap-6", index % 2 === 1 && "lg:order-last")}>
            <SectionHeader
              heading="h3"
              eyebrow={row.eyebrow}
              title={row.title}
              description={row.description}
              className="[&_h3]:text-[clamp(1.625rem,3vw,2.25rem)]"
            />
            {row.points && (
              <ul className="flex flex-col gap-2.5 tracking-copy">
                {row.points.map((point) => (
                  <li key={point} className="flex items-center gap-3">
                    <Check aria-hidden="true" className="size-4 shrink-0 text-chart-1" />
                    {point}
                  </li>
                ))}
              </ul>
            )}
            {row.link && (
              <a
                href={row.link.href}
                className="group inline-flex w-fit items-center gap-2 text-sm font-medium tracking-copy underline-offset-4 hover:underline"
              >
                {row.link.label}
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5"
                />
              </a>
            )}
          </div>
          <div className="relative isolate overflow-hidden rounded-2xl border bg-muted/40 p-4 sm:p-10">
            <Backdrop pattern="dots" focus="center" />
            <ProductFrame
              label={row.address}
              role="img"
              aria-label={row.previewLabel}
              className="mx-auto max-w-md bg-background/70"
            >
              {row.preview}
            </ProductFrame>
          </div>
        </div>
      ))}
    </SectionShell>
  )
}
