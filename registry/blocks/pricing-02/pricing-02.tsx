"use client"

import { useState } from "react"
import { Button, buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { SectionShell } from "@/registry/blocks/section-shell/section-shell"

type Tier = {
  range: string
  name: string
  monthly: string
  annual: string
  annualNote?: string
  features: readonly string[]
  action?: { label: string; href: string; annualHref?: string }
}
export type Pricing02Props = {
  id?: string
  title?: string
  billingLabel?: string
  periods?: readonly [string, string]
  units?: readonly [string, string]
  recommendation?: string
  tiers?: readonly Tier[]
  attached?: boolean
  enquiryEmail?: string
  enquiryLabel?: string
}

const defaultTiers: readonly Tier[] = [
  {
    range: "1–5",
    name: "Starter",
    monthly: "$0",
    annual: "$0",
    features: ["5 monitors", "5-minute checks", "Email alerts"],
    action: { label: "Start free", href: "/signup?plan=starter" },
  },
  {
    range: "6–50",
    name: "Team",
    monthly: "$24",
    annual: "$240",
    annualNote: "Save $48 per year",
    features: ["50 monitors", "30-second checks", "Email and chat alerts"],
    action: {
      label: "Choose Team",
      href: "/signup?plan=team",
      annualHref: "/signup?plan=team&billing=annual",
    },
  },
  {
    range: "51–250",
    name: "Scale",
    monthly: "$79",
    annual: "$790",
    annualNote: "Save $158 per year",
    features: [
      "250 monitors",
      "15-second checks",
      "On-call routing and webhooks",
    ],
    action: {
      label: "Choose Scale",
      href: "/signup?plan=scale",
      annualHref: "/signup?plan=scale&billing=annual",
    },
  },
]

export function Pricing02({
  id = "plans",
  title = "How many URLs do you monitor?",
  billingLabel = "Billing period",
  periods = ["Monthly", "Yearly"],
  units = ["/ month", "/ year"],
  recommendation = "Recommended plan",
  tiers = defaultTiers,
  attached = false,
  enquiryEmail,
  enquiryLabel = "Enquire about this plan",
}: Pricing02Props) {
  const [index, setIndex] = useState(0)
  const [period, setPeriod] = useState(0)
  const activeIndex = index < tiers.length ? index : 0
  const tier = tiers[activeIndex]
  if (!tier) return null
  const action = enquiryEmail
    ? {
        label: enquiryLabel,
        href: `mailto:${enquiryEmail}?subject=${encodeURIComponent(tier.name + " " + periods[period])}`,
      }
    : tier.action
  const option = (selected: boolean) =>
    cn(
      "h-11 min-w-0 flex-1 px-3 motion-reduce:transition-none",
      selected && "hover:bg-primary"
    )
  return (
    <SectionShell id={id} className={attached ? "pt-0" : undefined}>
      <div className="col-span-full mx-auto grid w-full max-w-5xl overflow-hidden rounded-2xl border md:grid-cols-2">
        <div className="flex flex-col justify-center gap-7 p-6 lg:gap-9 lg:p-10">
          <div>
            <h2 className="max-w-[20ch] font-heading text-2xl font-semibold tracking-heading text-balance lg:text-3xl">
              {title}
            </h2>
            <div
              role="group"
              aria-label={title}
              className="mt-5 flex flex-wrap gap-2"
            >
              {tiers.map((item, i) => (
                <Button
                  key={item.range}
                  type="button"
                  variant={item === tier ? "default" : "outline"}
                  aria-pressed={item === tier}
                  onClick={() => setIndex(i)}
                  className={cn(
                    option(item === tier),
                    "basis-16 font-mono tabular-nums"
                  )}
                >
                  {item.range}
                </Button>
              ))}
            </div>
          </div>
          <div>
            <p className="text-sm font-medium tracking-copy">{billingLabel}</p>
            <div
              role="group"
              aria-label={billingLabel}
              className="mt-3 flex flex-wrap gap-2"
            >
              {periods.map((label, i) => (
                <Button
                  key={label}
                  type="button"
                  variant={period === i ? "default" : "outline"}
                  aria-pressed={period === i}
                  onClick={() => setPeriod(i)}
                  className={cn(option(period === i), "basis-24")}
                >
                  {label}
                </Button>
              ))}
            </div>
          </div>
        </div>
        <div
          aria-live="polite"
          aria-atomic="true"
          className="flex min-w-0 flex-col gap-4 border-t bg-linear-to-br from-primary/5 to-muted/40 p-6 wrap-anywhere md:border-t-0 md:border-l lg:p-10"
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono text-xs tracking-label text-muted-foreground uppercase">
                {recommendation}
              </p>
              <span aria-hidden="true" className="flex h-5 items-end gap-1">
                {tiers.map((item, i) => (
                  <span
                    key={item.range}
                    data-selected={i <= activeIndex}
                    style={{ height: ((i + 1) / tiers.length) * 100 + "%" }}
                    className="w-1.5 rounded-sm bg-border data-[selected=true]:bg-primary"
                  />
                ))}
              </span>
            </div>
            <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-heading text-2xl font-semibold tracking-heading lg:text-3xl">
                {tier.name}
              </h3>
              <p className="flex flex-wrap items-baseline gap-2">
                <span className="font-mono text-3xl font-medium tracking-heading tabular-nums lg:text-4xl">
                  {period ? tier.annual : tier.monthly}
                </span>
                <span className="text-sm tracking-copy text-muted-foreground">
                  {units[period]}
                </span>
              </p>
            </div>
            <p className="mt-1 min-h-5 text-right text-sm font-medium tracking-copy">
              {period === 1 ? tier.annualNote : null}
            </p>
          </div>
          <ul className="grid flex-1 content-start gap-2 border-t pt-5 text-sm leading-6 tracking-copy">
            {tier.features.map((feature) => (
              <li key={feature} className="flex gap-3">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  fill="none"
                  className="mt-1 size-4 shrink-0 text-primary"
                >
                  <path
                    d="m3 10 5 5 9-10"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                </svg>
                {feature}
              </li>
            ))}
          </ul>
          {action && (
            <a
              href={period ? (action.annualHref ?? action.href) : action.href}
              className={cn(
                buttonVariants(),
                "h-11 hover:bg-primary hover:brightness-95 motion-safe:transition-[background-color,filter] motion-reduce:transition-none"
              )}
            >
              {action.label}
            </a>
          )}
        </div>
      </div>
    </SectionShell>
  )
}
