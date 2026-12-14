"use client"

import { useState } from "react"
import { Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SectionShell } from "@/registry/blocks/section-shell/section-shell"
import { SectionHeader } from "@/registry/blocks/section-header/section-header"

type Update = { stage: string; time: string; subject: string; message: string }
export type FeatureSplit02Props = {
  id?: string
  eyebrow?: string
  title?: string
  description?: string
  label?: string
  sender?: string
  updates?: readonly Update[]
}
export function FeatureSplit02({
  id = "updates",
  eyebrow = "Incident updates",
  title = "Keep customers in the loop",
  description = "Show subscribers what changed, which services are affected and when the next update is due.",
  label = "Incident stage",
  sender = "Relayline Status",
  updates = [
    {
      stage: "Investigating",
      time: "09:12 UTC",
      subject: "Checkout requests are timing out",
      message:
        "Some customers in Europe can’t complete a purchase. We’re checking the payment gateway and will report back in 15 minutes.",
    },
    {
      stage: "Monitoring",
      time: "09:24 UTC",
      subject: "Checkout traffic has moved",
      message:
        "We’ve switched to a backup gateway. Payments are going through again and we’re watching response times across Europe.",
    },
    {
      stage: "Resolved",
      time: "09:38 UTC",
      subject: "Checkout is back to normal",
      message:
        "All regions are processing payments normally. If your order didn’t go through, you can now try again.",
    },
  ],
}: FeatureSplit02Props) {
  const [index, setIndex] = useState(0)
  const update = updates[index] ?? updates[0]
  if (!update) return null
  return (
    <SectionShell id={id} contentClassName="items-center">
      <div className="col-span-full lg:col-span-5">
        <SectionHeader
          title={title}
          eyebrow={eyebrow}
          description={description}
        />
        <div
          role="group"
          aria-label={label}
          className="mt-6 flex flex-wrap gap-2"
        >
          {updates.map((item, i) => (
            <Button
              type="button"
              key={item.stage}
              aria-pressed={item === update}
              onClick={() => setIndex(i)}
              variant={item === update ? "default" : "outline"}
              className="h-10 px-3 aria-pressed:hover:bg-primary motion-reduce:transition-none"
            >
              {item.stage}
            </Button>
          ))}
        </div>
      </div>
      <div className="col-span-full grid place-items-center rounded-xl border bg-muted/50 p-4 sm:p-8 lg:col-span-6 lg:col-start-7 lg:p-10">
        <div
          className="grid w-full max-w-md rounded-xl border bg-card p-5 text-card-foreground shadow-card sm:p-7"
          aria-live="polite"
          aria-atomic="true"
        >
          {updates.map((item) => (
            <div
              key={item.stage}
              className="col-start-1 row-start-1 min-w-0 wrap-anywhere aria-hidden:invisible aria-hidden:opacity-0 motion-safe:transition-opacity motion-safe:duration-200 motion-safe:ease-out"
              aria-hidden={item !== update}
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-4">
                <span className="flex items-center gap-2 text-sm font-medium tracking-copy">
                  <Mail aria-hidden="true" className="size-4 text-primary" />
                  {sender}
                </span>
                <span className="font-mono text-xs text-muted-foreground tabular-nums">
                  {item.time}
                </span>
              </div>
              <h3 className="mt-5 font-heading text-xl font-semibold tracking-heading text-balance">
                {item.subject}
              </h3>
              <p className="mt-3 leading-relaxed tracking-copy text-pretty text-muted-foreground">
                {item.message}
              </p>
            </div>
          ))}
        </div>
      </div>
    </SectionShell>
  )
}
