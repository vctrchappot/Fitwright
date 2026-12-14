"use client"

import { useId, useState } from "react"
import { Button } from "@/components/ui/button"
import { SectionShell } from "@/registry/blocks/section-shell/section-shell"

type Series = { label: string; values: readonly number[] }
export type ChartCard01Props = {
  id?: string
  title?: string
  unit?: string
  axis?: readonly string[]
  series?: readonly Series[]
  controlLabel?: string
  dataLabel?: string
}

const median = [
  172, 164, 165, 168, 152, 160, 142, 148, 162, 155, 164, 160, 170, 159, 178,
  172, 180, 208, 191, 220, 194, 204, 187, 202, 232, 246, 219, 225, 191, 212,
  196, 205, 260, 314, 222, 210, 218, 202, 195, 208, 184, 195, 188, 162, 170,
  152, 164, 177,
]
const times = median.map(
  (_, i) => String(Math.floor(i / 2)).padStart(2, "0") + (i % 2 ? ":30" : ":00")
)

export function ChartCard01({
  id = "performance",
  title = "Response time",
  unit = "ms",
  axis = times,
  controlLabel = "Percentile",
  dataLabel = "View readings",
  series = [
    { label: "Median", values: median },
    { label: "P95", values: median.map((n, i) => n + 60 + ((i * 13) % 41)) },
  ],
}: ChartCard01Props) {
  const [index, setIndex] = useState(0)
  const [cursor, setCursor] = useState<number | null>(null)
  const gradient = useId()
  const selected = series[index] ?? series[0]
  if (!selected || !axis.length) return null
  const values = selected.values.slice(0, axis.length)
  if (!values.length) return null
  const step = Math.max(1, Math.ceil(Math.max(...values) / 40) * 10)
  const last = values.length - 1
  const x = (i: number) => (last ? (i / last) * 1000 : 500)
  const y = (v: number) => 200 - (v / step) * 50
  const path = values.map((v, i) => `${i ? "L" : "M"}${x(i)} ${y(v)}`).join(" ")
  const focus = Math.min(cursor ?? last, last)
  const ticks = Array.from(
    new Set(
      [0, 1, 2, 3, 4].map((i) =>
        Math.min(last, Math.round((values.length * i) / 4))
      )
    )
  )
  return (
    <SectionShell spacing="none" id={id} className="pb-5">
      <div className="col-span-full min-w-0 rounded-xl border bg-card p-5 text-card-foreground shadow-card xl:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="font-heading text-lg font-semibold tracking-heading">
              {title}
            </h2>
            <p className="mt-1.5 flex flex-wrap items-baseline gap-2 font-mono text-sm tabular-nums">
              <strong className="font-medium text-chart-1">
                {values[focus]} {unit}
              </strong>
              <span className="text-xs text-muted-foreground">
                {axis[focus]}
              </span>
            </p>
          </div>
          <div
            role="group"
            aria-label={controlLabel}
            className="flex flex-wrap gap-1 rounded-lg bg-muted p-1"
          >
            {series.map((item, i) => (
              <Button
                type="button"
                key={item.label}
                variant="ghost"
                aria-pressed={item === selected}
                onClick={() => {
                  setIndex(i)
                  setCursor(null)
                }}
                className="h-7 rounded-md px-3 text-xs text-muted-foreground aria-pressed:border-border aria-pressed:bg-card aria-pressed:text-foreground motion-reduce:transition-none"
              >
                {item.label}
              </Button>
            ))}
          </div>
        </div>
        <div
          aria-hidden="true"
          className="mt-7 flex gap-3 font-mono text-xs text-muted-foreground tabular-nums"
        >
          <div className="flex h-48 flex-col justify-between text-right leading-none">
            {[4, 3, 2, 1, 0].map((n) => (
              <span key={n}>{n * step}</span>
            ))}
          </div>
          <div className="min-w-0 grow">
            <div
              className="relative my-1.5 h-[11.25rem] cursor-crosshair"
              onPointerLeave={() => setCursor(null)}
              onPointerMove={(event) => {
                const rect = event.currentTarget.getBoundingClientRect()
                setCursor(
                  Math.max(
                    0,
                    Math.round(
                      (last * (event.clientX - rect.left)) / rect.width
                    )
                  )
                )
              }}
            >
              <svg
                viewBox="0 0 1000 200"
                preserveAspectRatio="none"
                className="size-full overflow-visible text-chart-1"
                fill="none"
              >
                <defs>
                  <linearGradient id={gradient} x1="0" x2="0" y1="0" y2="1">
                    <stop stopColor="currentColor" stopOpacity=".19" />
                    <stop
                      offset="1"
                      stopColor="currentColor"
                      stopOpacity=".015"
                    />
                  </linearGradient>
                </defs>
                {[0, 50, 100, 150, 200].map((n) => (
                  <path
                    key={n}
                    d={`M0 ${n}h1000`}
                    className="stroke-border"
                    strokeDasharray="4 4"
                    vectorEffect="non-scaling-stroke"
                  />
                ))}
                <path d={path + " L1000 200 H0Z"} fill={`url(#${gradient})`} />
                <path
                  d={path}
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinejoin="round"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
              <span
                className="absolute inset-y-0 border-l border-dashed border-chart-1/50"
                style={{ left: x(focus) / 10 + "%" }}
              />
              <span
                className="absolute size-3 -translate-x-1/2 -translate-y-1/2 rounded-lg border-2 border-card bg-chart-1"
                style={{
                  left: x(focus) / 10 + "%",
                  top: y(values[focus]) / 2 + "%",
                }}
              />
            </div>
            <div className="relative mt-3 h-4 text-[0.6875rem]">
              {ticks.map((i) => (
                <span
                  key={i}
                  className="absolute -translate-x-1/2 first:translate-x-0 last:-translate-x-full"
                  style={{ left: x(i) / 10 + "%" }}
                >
                  {axis[i]}
                </span>
              ))}
            </div>
          </div>
        </div>
        <details className="mt-4 text-xs tracking-copy">
          <summary className="w-fit cursor-pointer text-muted-foreground hover:text-foreground">
            {dataLabel}
          </summary>
          <dl className="mt-3 grid gap-x-6 font-mono tabular-nums sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, i) => (
              <div key={i} className="flex justify-between gap-2 border-t py-2">
                <dt>{axis[i]}</dt>
                <dd>
                  {value} {unit}
                </dd>
              </div>
            ))}
          </dl>
        </details>
      </div>
    </SectionShell>
  )
}
