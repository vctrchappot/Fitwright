import { ArrowRight } from "lucide-react"
import type { ReactNode } from "react"

import { buttonVariants } from "@/components/ui/button"
import { Backdrop } from "@/registry/blocks/backdrop/backdrop"
import {
  AlertCard,
  LatencyChart,
  MonitorList,
  UptimeStrip,
} from "@/registry/blocks/micro-ui/micro-ui"
import { ProductFrame } from "@/registry/blocks/product-frame/product-frame"
import { Reveal } from "@/registry/blocks/reveal/reveal"
import { SectionHeader } from "@/registry/blocks/section-header/section-header"
import { SectionShell } from "@/registry/blocks/section-shell/section-shell"

type Action = { label: string; href: string }

export type Hero04Props = {
  id?: string
  announcement?: { badge?: string; label: string; href: string } | null
  title?: string
  description?: string
  primary?: Action | null
  secondary?: Action | null
  note?: string | null
  /** Address in the browser bar. */
  address?: string
  /** Describes the product view for assistive technology. */
  previewLabel?: string
  preview?: ReactNode
}

function Overview() {
  return (
    <div className="relative grid text-left md:grid-cols-[1.35fr_1fr] md:divide-x">
      <MonitorList />
      <div className="hidden divide-y md:block">
        <LatencyChart />
        <UptimeStrip />
      </div>
      <AlertCard className="absolute top-40 right-6 hidden w-80 shadow-float lg:flex" />
    </div>
  )
}

export function Hero04({
  id = "hero",
  announcement = {
    badge: "New",
    label: "Status pages for every team",
    href: "/changelog",
  },
  title = "Know it’s down before your customers do",
  description = "Relayline checks your sites and APIs every 30 seconds from 24 regions and pages the right person the moment something breaks.",
  primary = { label: "Start free trial", href: "/signup" },
  secondary = { label: "Book a demo", href: "/demo" },
  note = "14-day trial · No card required",
  address = "app.relayline.dev/overview",
  previewLabel = "Relayline overview: four monitors, one of them down, with response time and 30-day uptime.",
  preview = <Overview />,
}: Hero04Props) {
  return (
    <SectionShell
      id={id}
      className="overflow-clip pb-0 sm:pb-0"
      backdrop={<Backdrop pattern="grid-glow" focus="top" />}
    >
      <Reveal className="col-span-full flex flex-col items-center gap-6">
        {announcement && (
          <a
            href={announcement.href}
            className="group inline-flex max-w-full items-center gap-2 rounded-2xl border bg-background/80 py-1 pr-3 pl-1 text-sm tracking-copy backdrop-blur-sm hover:bg-accent"
          >
            {announcement.badge && (
              <span className="rounded-xl bg-primary px-2 py-0.5 text-xs font-medium text-primary-foreground">
                {announcement.badge}
              </span>
            )}
            <span className="truncate">{announcement.label}</span>
            <ArrowRight
              aria-hidden="true"
              className="size-3.5 shrink-0 text-muted-foreground motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5"
            />
          </a>
        )}
        <SectionHeader
          align="center"
          heading="h1"
          title={title}
          description={description}
          className="[&_h1]:max-w-[16ch]"
        />
      </Reveal>
      {(primary || secondary || note) && (
        <Reveal
          step={1}
          className="col-span-full flex flex-col items-center gap-4"
        >
          <div className="flex flex-wrap justify-center gap-3 max-[380px]:w-full max-[380px]:flex-col">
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
          {note && (
            <p className="text-sm tracking-copy text-muted-foreground">
              {note}
            </p>
          )}
        </Reveal>
      )}
      {preview && (
        <Reveal
          step={2}
          from="none"
          className="col-span-full mt-4 h-[22rem] overflow-hidden sm:mt-8 sm:h-[26rem] lg:h-[30rem]"
        >
          <ProductFrame
            tilt
            label={address}
            role="img"
            aria-label={previewLabel}
            className="mx-auto max-w-5xl mask-b-from-55% mask-b-to-100%"
          >
            {preview}
          </ProductFrame>
        </Reveal>
      )}
    </SectionShell>
  )
}
