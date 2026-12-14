import { ArrowRight } from "lucide-react"
import type { ReactNode } from "react"

import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import {
  AlertCard,
  LatencyChart,
  MonitorList,
  UptimeStrip,
} from "@/registry/blocks/micro-ui/micro-ui"
import { Reveal } from "@/registry/blocks/reveal/reveal"
import { SectionShell } from "@/registry/blocks/section-shell/section-shell"

type Action = { label: string; href: string }
type Tile = { label: string; content: ReactNode; className?: string }

export type Hero08Props = {
  id?: string
  eyebrow?: string | null
  title?: string
  description?: string
  primary?: Action | null
  secondary?: Action | null
  /** Describes the tiles for assistive technology. */
  tilesLabel?: string
  tiles?: readonly Tile[] | null
}

const defaultTiles: Tile[] = [
  {
    label: "Response time",
    content: <LatencyChart label="p95 · all regions" value="118 ms" />,
    className: "sm:col-span-2",
  },
  {
    label: "Monitors",
    content: (
      <MonitorList
        title="Production"
        monitors={[
          {
            name: "Checkout API",
            url: "api.example.com/pay",
            status: "up",
            latency: "84 ms",
          },
          {
            name: "Dashboard",
            url: "app.example.com",
            status: "up",
            latency: "96 ms",
          },
          {
            name: "Search",
            url: "search.example.com",
            status: "slow",
            latency: "640 ms",
          },
          {
            name: "Webhooks",
            url: "hooks.example.com",
            status: "up",
            latency: "71 ms",
          },
          {
            name: "Docs",
            url: "docs.example.com",
            status: "up",
            latency: "58 ms",
          },
        ]}
      />
    ),
    className: "lg:row-span-2",
  },
  { label: "Uptime", content: <UptimeStrip incidents={[17]} value="99.99%" /> },
  {
    label: "Alerts",
    content: (
      <div className="flex h-full flex-col justify-center bg-muted/40 p-3">
        <AlertCard
          tone="resolved"
          title="Search is back to normal"
          detail="p95 under 200 ms for 10 minutes."
          time="11:42"
        />
      </div>
    ),
  },
]

export function Hero08({
  id = "hero",
  eyebrow = "Uptime and performance",
  title = "Every endpoint, one calm overview",
  description = "Response times, uptime and incidents for all your services, sorted so the problem is always at the top.",
  primary = { label: "Start free trial", href: "/signup" },
  secondary = { label: "Explore the product", href: "/product" },
  tilesLabel = "Overview tiles: response time chart, five production monitors, 30-day uptime and a resolved alert.",
  tiles = defaultTiles,
}: Hero08Props) {
  return (
    <SectionShell id={id} contentClassName="gap-y-10 md:gap-y-12">
      <Reveal className="col-span-full flex flex-col gap-4 lg:col-span-7">
        {eyebrow && (
          <p className="font-mono text-[0.6875rem] leading-4 tracking-label text-muted-foreground uppercase">
            {eyebrow}
          </p>
        )}
        <h1 className="max-w-[14ch] font-heading text-[clamp(2.5rem,6vw,4.75rem)] leading-[1.02] font-medium tracking-heading text-balance">
          {title}
        </h1>
      </Reveal>
      <Reveal
        step={1}
        className="col-span-full flex flex-col gap-6 self-end lg:col-span-5"
      >
        <p className="max-w-[46ch] text-base leading-[1.6] tracking-copy text-pretty text-muted-foreground sm:text-[1.0625rem]">
          {description}
        </p>
        {(primary || secondary) && (
          <div className="flex flex-wrap gap-3 max-[380px]:flex-col">
            {primary && (
              <a
                href={primary.href}
                className={buttonVariants({
                  className: "group h-11 gap-2.5 px-5",
                })}
              >
                {primary.label}
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5"
                />
              </a>
            )}
            {secondary && (
              <a
                href={secondary.href}
                className={buttonVariants({
                  variant: "outline",
                  className: "h-11 px-5",
                })}
              >
                {secondary.label}
              </a>
            )}
          </div>
        )}
      </Reveal>
      {tiles && (
        <Reveal
          step={2}
          from="none"
          role="img"
          aria-label={tilesLabel}
          className="col-span-full grid gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4"
        >
          {tiles.map((tile) => (
            <div
              key={tile.label}
              className={cn(
                "flex min-w-0 flex-col overflow-hidden rounded-xl border bg-card text-card-foreground shadow-card",
                tile.className
              )}
            >
              {tile.content}
            </div>
          ))}
        </Reveal>
      )}
    </SectionShell>
  )
}
