import type { ReactNode } from "react"

import { cn } from "@/lib/utils"
import {
  AlertCard,
  IncidentTimeline,
  OnCallRota,
  RegionBars,
  UptimeStrip,
} from "@/registry/blocks/micro-ui/micro-ui"
import { SectionHeader } from "@/registry/blocks/section-header/section-header"
import { SectionShell } from "@/registry/blocks/section-shell/section-shell"

export type Bento03Tile = {
  title: string
  description: string
  visual?: ReactNode
  /** Wide tiles span two thirds of the row on large screens. */
  wide?: boolean
}

export type Bento03Props = {
  id?: string
  eyebrow?: string | null
  title?: string
  description?: string | null
  tiles?: readonly Bento03Tile[]
}

export function Bento03({
  id = "product",
  eyebrow = "One place for every check",
  title = "From the first slow request to the all-clear",
  description = "Each part of Relayline answers one question during an incident, so nobody has to piece the story together.",
  tiles = [
    {
      title: "Find the slow region",
      description:
        "Compare the 95th percentile from every region and spot a local routing problem at once.",
      visual: <RegionBars className="w-full max-w-lg" />,
      wide: true,
    },
    {
      title: "Alerts that say what broke",
      description: "Each page names the endpoint, the regions and the error.",
      visual: <AlertCard className="w-full max-w-xs" />,
    },
    {
      title: "Know who is on call",
      description: "Rotas follow time zones and hand over automatically.",
      visual: <OnCallRota className="w-full max-w-xs" />,
    },
    {
      title: "Follow the incident",
      description: "Every alert, acknowledgement and recovery on one timeline.",
      visual: <IncidentTimeline className="w-full max-w-xs" />,
    },
    {
      title: "Thirty days at a glance",
      description:
        "A day with an incident stands out without opening a report.",
      visual: <UptimeStrip className="w-full max-w-xs" />,
    },
  ],
}: Bento03Props) {
  return (
    <SectionShell id={id} contentClassName="md:gap-y-12">
      <SectionHeader
        align="center"
        eyebrow={eyebrow}
        title={title}
        description={description}
      />
      <div className="col-span-full grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {tiles.map((tile) => (
          <article
            key={tile.title}
            className={cn(
              "flex min-w-0 flex-col overflow-hidden rounded-xl border bg-card text-card-foreground shadow-card",
              tile.wide && "md:col-span-2"
            )}
          >
            {tile.visual && (
              <div
                aria-hidden="true"
                className="flex min-h-48 grow items-center justify-center border-b bg-muted/50 bg-[radial-gradient(var(--border)_1px,transparent_1px)] bg-size-[16px_16px] p-4 [&>*]:rounded-xl [&>*]:border [&>*]:bg-background"
              >
                {tile.visual}
              </div>
            )}
            <div className="p-5 lg:p-6">
              <h3 className="font-heading text-lg font-semibold tracking-heading">
                {tile.title}
              </h3>
              <p className="mt-1.5 leading-relaxed tracking-copy text-pretty text-muted-foreground">
                {tile.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </SectionShell>
  )
}
