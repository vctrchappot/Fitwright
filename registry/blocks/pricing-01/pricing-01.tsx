"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import { SectionHeader } from "@/registry/blocks/section-header/section-header"
import { SectionShell } from "@/registry/blocks/section-shell/section-shell"

type Plan = {
  name: string
  monthly: string
  annual: string
  features: readonly string[]
  badge?: string
  action?: { label: string; href: string; annualHref?: string }
}

export type Pricing01Props = {
  id?: string
  eyebrow?: string
  title?: string
  billing?: {
    label: string
    monthly: string
    annual: string
    monthUnit: string
    yearUnit: string
  }
  plans?: readonly Plan[]
}

export function Pricing01({
  id = "pricing",
  eyebrow = "Pricing",
  title = "Choose your coverage",
  billing = {
    label: "Billing period",
    monthly: "Monthly",
    annual: "Yearly",
    monthUnit: "/ month",
    yearUnit: "/ year",
  },
  plans = [
    {
      name: "Starter",
      monthly: "$0",
      annual: "$0",
      features: ["5 monitors", "5-minute checks", "Email alerts"],
    },
    {
      name: "Team",
      monthly: "$24",
      annual: "$240",
      badge: "Most popular",
      features: ["50 monitors", "30-second checks", "Email and chat alerts"],
    },
    {
      name: "Scale",
      monthly: "$79",
      annual: "$790",
      features: [
        "250 monitors",
        "15-second checks",
        "On-call routing and webhooks",
      ],
    },
  ],
}: Pricing01Props) {
  const [annual, setAnnual] = useState(false)
  return (
    <SectionShell id={id}>
      <SectionHeader align="center" eyebrow={eyebrow} title={title} />
      <div
        role="group"
        aria-label={billing.label}
        className="col-span-full flex gap-1 justify-self-center rounded-xl border bg-muted p-1"
      >
        {[billing.monthly, billing.annual].map((period, index) => (
          <Button
            key={period}
            variant="ghost"
            aria-pressed={annual === (index === 1)}
            onClick={() => setAnnual(index === 1)}
            className="min-w-24 border-transparent text-muted-foreground aria-pressed:border-border aria-pressed:bg-background aria-pressed:text-foreground motion-reduce:transition-none"
          >
            {period}
          </Button>
        ))}
      </div>
      <div className="col-span-full grid gap-4 md:grid-cols-3">
        {plans.map(
          ({ name, monthly, annual: yearly, badge, features, action }) => (
            <article
              key={name}
              data-featured={!!badge}
              className="flex min-w-0 flex-col gap-6 rounded-xl border bg-card p-6 text-card-foreground data-[featured=true]:border-primary lg:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-heading text-xl font-semibold tracking-heading">
                  {name}
                </h3>
                {badge && (
                  <span className="rounded-md bg-primary px-2 py-1 font-mono text-xs text-primary-foreground">
                    {badge}
                  </span>
                )}
              </div>
              <p
                className="flex flex-wrap items-baseline gap-2"
                aria-live="polite"
              >
                <span className="font-mono text-4xl font-medium tracking-heading tabular-nums">
                  {annual ? yearly : monthly}
                </span>
                <span className="text-sm text-muted-foreground">
                  {annual ? billing.yearUnit : billing.monthUnit}
                </span>
              </p>
              <ul className="grow space-y-3 border-t pt-6 text-sm tracking-copy">
                {features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 20 20"
                      className="size-5 shrink-0 text-primary"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                    >
                      <path d="M4 10l4 4 8-9" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
              {action && (
                <Button
                  nativeButton={false}
                  variant={badge ? "default" : "outline"}
                  render={
                    <a
                      href={
                        annual
                          ? (action.annualHref ?? action.href)
                          : action.href
                      }
                    />
                  }
                  className={
                    badge
                      ? "h-10 underline-offset-4 hover:bg-primary hover:underline motion-reduce:transition-none"
                      : "h-10 motion-reduce:transition-none"
                  }
                >
                  {action.label}
                </Button>
              )}
            </article>
          )
        )}
      </div>
    </SectionShell>
  )
}
