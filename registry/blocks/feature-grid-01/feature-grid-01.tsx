import type { ReactNode } from "react"

import { SectionHeader } from "@/registry/blocks/section-header/section-header"
import { SectionShell } from "@/registry/blocks/section-shell/section-shell"

export type FeatureGrid01Props = {
  id?: string
  eyebrow?: string
  title?: string
  features?: readonly {
    title: string
    description: string
    illustration?: ReactNode
  }[]
}

function Diagram({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 240 120"
      fill="none"
      stroke="currentColor"
      className="h-32 w-full text-primary"
    >
      <path d="M0 60h240M120 0v120" strokeDasharray="2 5" opacity=".35" />
      {children}
    </svg>
  )
}

const steps = [
  {
    title: "Check every region",
    description:
      "Every 30 seconds, probes in 24 regions request your site and measure how long it takes to respond.",
    illustration: (
      <Diagram>
        <g transform="rotate(-24 120 60)">
          {[12, 24, 34, 41, 44].map((rx) => (
            <ellipse key={rx} cx="120" cy="60" rx={rx} ry="44" opacity=".65" />
          ))}
          <ellipse cx="120" cy="60" rx="78" ry="16" strokeWidth="1.5" />
          <circle cx="181" cy="70" r="4" fill="currentColor" />
        </g>
      </Diagram>
    ),
  },
  {
    title: "Confirm the outage",
    description:
      "If a check fails, a second region retries the request to rule out a local connection problem.",
    illustration: (
      <Diagram>
        {[16, 24, 32, 40, 48].map((r, i) => (
          <circle key={r} cx="120" cy="60" r={r} opacity={1 - i * 0.18} />
        ))}
        <path
          d="M24 60h48l9-14 9 27 10-13h4m32 0h80M113 60l5 5 10-11"
          strokeWidth="2"
        />
      </Diagram>
    ),
  },
  {
    title: "Alert the team",
    description:
      "Send one alert to the on-call engineer with the failing endpoint, status code and affected regions.",
    illustration: (
      <Diagram>
        {[-36, -18, 0, 18, 36].map((offset) => (
          <path
            key={offset}
            d={`M40 ${60 + offset} C100 ${60 + offset} 95 60 150 60 H194`}
            opacity={offset ? 0.55 : 1}
          />
        ))}
        <circle cx="194" cy="60" r="12" />
        <circle cx="194" cy="60" r="5" fill="currentColor" />
      </Diagram>
    ),
  },
]

export function FeatureGrid01({
  id = "method",
  eyebrow = "How it works",
  title = "From a failed check to one alert",
  features = steps,
}: FeatureGrid01Props) {
  return (
    <SectionShell id={id} contentClassName="gap-y-12">
      <SectionHeader align="center" eyebrow={eyebrow} title={title} />
      <ul className="col-span-full grid gap-x-6 gap-y-12 md:grid-cols-3 lg:gap-x-10">
        {features.map(({ title, description, illustration }) => (
          <li key={title} className="min-w-0 wrap-anywhere">
            {illustration && (
              <div
                aria-hidden="true"
                className="mb-6 flex items-center justify-center rounded-xl border bg-muted/30 py-6"
              >
                {illustration}
              </div>
            )}
            <h3 className="font-heading text-xl font-semibold tracking-heading text-balance">
              {title}
            </h3>
            <p className="mt-2 max-w-prose text-base leading-relaxed tracking-copy text-pretty text-muted-foreground">
              {description}
            </p>
          </li>
        ))}
      </ul>
    </SectionShell>
  )
}
