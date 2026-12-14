import type { ReactNode } from "react"
import { Clock3, Radio, ShieldCheck } from "lucide-react"
import { SectionShell } from "@/registry/blocks/section-shell/section-shell"

type Metric = {
  label: string
  value: string
  detail: string
  icon?: ReactNode
  trend?: readonly number[]
}
export type KpiRow01Props = { label?: string; metrics?: readonly Metric[] }

function Sparkline({ values }: { values: readonly number[] }) {
  const low = Math.min(...values),
    span = Math.max(...values) - low
  const points = values
    .map((v, i) =>
      [
        (i * 96) / (values.length - 1),
        span ? 35 - (30 * (v - low)) / span : 20,
      ].join(",")
    )
    .join(" ")
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 96 40"
      className="w-24 max-w-[36%] shrink-0 text-chart-1"
    >
      <polyline
        points={points}
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  )
}
export function KpiRow01({
  label = "Key metrics",
  metrics = [
    {
      label: "Uptime",
      value: "99.98%",
      detail: "Up 0.03 points",
      icon: <ShieldCheck />,
      trend: [
        16, 16, 16, 15, 16, 16, 13, 12, 15, 16, 16, 16, 15, 16, 16, 16, 16,
      ],
    },
    {
      label: "Median latency",
      value: "184 ms",
      detail: "Down 12 ms",
      icon: <Clock3 />,
      trend: [16, 18, 12, 14, 10, 13, 12, 22, 13, 16, 9, 11, 7, 11, 8, 9, 6],
    },
    {
      label: "Checks run",
      value: "14,400",
      detail: "Across 5 monitors",
      icon: <Radio />,
      trend: [4, 5, 3, 7, 7, 5, 9, 8, 12, 11, 10, 15, 12, 15, 16, 15, 19],
    },
  ],
}: KpiRow01Props) {
  return (
    <SectionShell spacing="none" aria-label={label} className="pb-5">
      <dl className="col-span-full grid overflow-hidden rounded-xl border bg-card text-card-foreground shadow-card sm:grid-cols-3">
        {metrics.map((metric) => (
          <div
            key={metric.label}
            className="relative grid content-start gap-3 border-b p-5 last:border-0 sm:border-r sm:border-b-0 sm:px-4 xl:p-6 sm:[&:nth-child(3n)]:border-r-0"
          >
            <dt className="flex items-center gap-2 text-sm font-medium tracking-copy text-muted-foreground">
              <span aria-hidden="true" className="[&_svg]:size-4">
                {metric.icon}
              </span>
              {metric.label}
            </dt>
            <dd className="flex items-center justify-between gap-1">
              <div className="min-w-0 wrap-anywhere">
                <p className="font-mono text-2xl font-medium tracking-heading tabular-nums sm:text-xl md:text-2xl xl:text-3xl">
                  {metric.value}
                </p>
                <p className="mt-1 text-xs tracking-copy text-muted-foreground">
                  {metric.detail}
                </p>
              </div>
              {metric.trend && metric.trend.length > 1 && (
                <Sparkline values={metric.trend} />
              )}
            </dd>
          </div>
        ))}
      </dl>
    </SectionShell>
  )
}
