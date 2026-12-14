"use client"

import { BellRing, Globe, History } from "lucide-react"
import type { ReactNode } from "react"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  AlertCard,
  IncidentTimeline,
  LatencyChart,
  OnCallRota,
  RegionBars,
  UptimeStrip,
} from "@/registry/blocks/micro-ui/micro-ui"
import { ProductFrame } from "@/registry/blocks/product-frame/product-frame"
import { SectionHeader } from "@/registry/blocks/section-header/section-header"
import { SectionShell } from "@/registry/blocks/section-shell/section-shell"

export type FeatureTab = {
  value: string
  icon?: ReactNode
  title: string
  description: string
  address?: string
  preview: ReactNode
}

export type FeatureTabs01Props = {
  id?: string
  eyebrow?: string | null
  title?: string
  description?: string | null
  tabs?: readonly FeatureTab[]
}

const defaultTabs: FeatureTab[] = [
  {
    value: "checks",
    icon: <Globe aria-hidden="true" />,
    title: "Check from everywhere",
    description: "Request each endpoint from 24 regions every 30 seconds.",
    address: "app.relayline.dev/checks/api",
    preview: (
      <div className="divide-y">
        <LatencyChart />
        <RegionBars />
      </div>
    ),
  },
  {
    value: "alerts",
    icon: <BellRing aria-hidden="true" />,
    title: "Alert the right person",
    description: "Page whoever is on call, then escalate if nobody answers.",
    address: "app.relayline.dev/on-call",
    preview: (
      <div className="flex flex-col gap-1 pb-4">
        <OnCallRota />
        <AlertCard className="mx-4" />
      </div>
    ),
  },
  {
    value: "history",
    icon: <History aria-hidden="true" />,
    title: "Learn from every incident",
    description: "Keep a timeline and 30 days of uptime for each service.",
    address: "app.relayline.dev/incidents/412",
    preview: (
      <div className="divide-y">
        <IncidentTimeline />
        <UptimeStrip />
      </div>
    ),
  },
]

export function FeatureTabs01({
  id = "how-it-works",
  eyebrow = "How it works",
  title = "Three steps from a failed request to a fix",
  description = "Pick a step to see the part of Relayline that handles it.",
  tabs = defaultTabs,
}: FeatureTabs01Props) {
  return (
    <SectionShell id={id} contentClassName="md:gap-y-12">
      <SectionHeader align="center" eyebrow={eyebrow} title={title} description={description} />
      <Tabs
        defaultValue={tabs[0]?.value}
        orientation="vertical"
        className="col-span-full grid items-start gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-10"
      >
        <TabsList className="h-auto w-full flex-col gap-2 bg-transparent p-0">
          {tabs.map((tab) => (
            <TabsTrigger
              key={tab.value}
              value={tab.value}
              className="h-auto w-full items-start justify-start gap-4 rounded-xl border p-4 text-left whitespace-normal text-foreground hover:bg-accent data-active:border-border data-active:bg-card data-active:shadow-none dark:data-active:bg-card [&_svg:not([class*='size-'])]:size-4"
            >
              <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg border bg-background text-muted-foreground in-data-active:border-primary in-data-active:bg-primary in-data-active:text-primary-foreground">
                {tab.icon}
              </span>
              <span className="flex min-w-0 flex-col gap-1">
                <span className="font-heading text-base font-semibold tracking-heading">
                  {tab.title}
                </span>
                <span className="text-sm font-normal tracking-copy text-muted-foreground">
                  {tab.description}
                </span>
              </span>
            </TabsTrigger>
          ))}
        </TabsList>
        {tabs.map((tab) => (
          <TabsContent
            key={tab.value}
            value={tab.value}
            className="min-w-0 rounded-2xl border bg-muted/40 p-4 sm:p-8 data-ending-style:hidden motion-safe:transition-opacity motion-safe:duration-200 motion-safe:starting:opacity-0"
          >
            <ProductFrame label={tab.address} className="mx-auto max-w-lg bg-background/70">
              {tab.preview}
            </ProductFrame>
          </TabsContent>
        ))}
      </Tabs>
    </SectionShell>
  )
}
