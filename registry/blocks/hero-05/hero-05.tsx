import { ArrowRight } from "lucide-react"
import type { ReactNode } from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Backdrop } from "@/registry/blocks/backdrop/backdrop"
import {
  AlertCard,
  LatencyChart,
  UptimeStrip,
} from "@/registry/blocks/micro-ui/micro-ui"
import { Reveal } from "@/registry/blocks/reveal/reveal"
import { SectionHeader } from "@/registry/blocks/section-header/section-header"
import { SectionShell } from "@/registry/blocks/section-shell/section-shell"

export type Hero05Props = {
  id?: string
  eyebrow?: string | null
  title?: string
  description?: string
  form?: {
    action: string
    name: string
    label: string
    placeholder: string
    submit: string
    note?: string
  } | null
  facts?: readonly { value: string; label: string }[] | null
  /** Describes the artwork for assistive technology. */
  artworkLabel?: string
  artwork?: ReactNode
}

function Readout() {
  return (
    <div className="relative mx-auto w-full max-w-md pt-6 pb-16 sm:pt-16 sm:pb-20">
      <div className="overflow-hidden rounded-xl border bg-card text-card-foreground shadow-card">
        <LatencyChart
          label="api.example.com · 1 h"
          value="91 ms"
          change="−8%"
        />
        <UptimeStrip className="border-t" />
      </div>
      <AlertCard
        tone="resolved"
        title="Checkout API recovered"
        detail="Back under 100 ms in every region after 3 minutes."
        time="09:15"
        className="absolute -right-2 bottom-0 w-[min(20rem,90%)] shadow-float sm:-right-8"
      />
      <AlertCard
        className="absolute top-0 -left-2 w-[min(17rem,75%)] shadow-float max-sm:hidden sm:-left-10"
        title="Checkout API is slow"
        detail="640 ms from Singapore."
        time="09:12"
      />
    </div>
  )
}

export function Hero05({
  id = "hero",
  eyebrow = "Free website check",
  title = "See how fast your site loads around the world",
  description = "Enter an address and we’ll request it from 24 regions. You get response times, certificate expiry and a shareable report in about 30 seconds.",
  form = {
    action: "/signup",
    name: "url",
    label: "Website address",
    placeholder: "https://example.com",
    submit: "Run free check",
    note: "No account needed. We only request the page you enter.",
  },
  facts = [
    { value: "24", label: "regions" },
    { value: "30 s", label: "check interval" },
    { value: "4 min", label: "median alert time" },
  ],
  artworkLabel = "A response-time chart with a slow-response alert and a recovery notice.",
  artwork = <Readout />,
}: Hero05Props) {
  return (
    <SectionShell
      id={id}
      className="overflow-clip"
      contentClassName="items-center lg:gap-x-12"
      backdrop={
        <Backdrop pattern="glow" focus="center" className="lg:left-1/2" />
      }
    >
      <div className="col-span-full flex flex-col gap-7 lg:col-span-6">
        <Reveal>
          <SectionHeader
            heading="h1"
            eyebrow={eyebrow}
            title={title}
            description={description}
          />
        </Reveal>
        {form && (
          <Reveal step={1}>
            <form
              action={form.action}
              className="flex max-w-lg flex-col gap-2.5"
            >
              <label
                htmlFor={`${id}-${form.name}`}
                className="text-sm font-medium tracking-copy"
              >
                {form.label}
              </label>
              <div className="flex gap-2 max-sm:flex-col">
                <Input
                  id={`${id}-${form.name}`}
                  name={form.name}
                  type="url"
                  required
                  autoComplete="url"
                  placeholder={form.placeholder}
                  className="h-11 bg-background px-3.5 font-mono"
                />
                <Button type="submit" className="group h-11 gap-2.5 px-5">
                  {form.submit}
                  <ArrowRight
                    aria-hidden="true"
                    className="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5"
                  />
                </Button>
              </div>
              {form.note && (
                <p className="text-sm tracking-copy text-muted-foreground">
                  {form.note}
                </p>
              )}
            </form>
          </Reveal>
        )}
        {facts && (
          <Reveal step={2}>
            <dl className="flex flex-wrap gap-x-8 gap-y-4 border-t pt-6">
              {facts.map((fact) => (
                <div key={fact.label} className="flex flex-col-reverse gap-1">
                  <dt className="text-sm tracking-copy text-muted-foreground">
                    {fact.label}
                  </dt>
                  <dd className="font-mono text-xl font-medium tabular-nums">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        )}
      </div>
      {artwork && (
        <Reveal
          step={2}
          from="none"
          role="img"
          aria-label={artworkLabel}
          className="col-span-full px-2 sm:px-10 lg:col-span-6 lg:px-6"
        >
          {artwork}
        </Reveal>
      )}
    </SectionShell>
  )
}
