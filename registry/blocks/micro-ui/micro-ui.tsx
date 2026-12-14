import { BellRing, CircleCheck } from "lucide-react"
import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

// Small, self-contained product views for frames, bento cells and hero art.
// Each takes its data as props and draws only with theme tokens.

export type MonitorStatus = "up" | "slow" | "down"
export type Monitor = {
  name: string
  url: string
  status: MonitorStatus
  latency: string
}

const statusStyles: Record<MonitorStatus, { label: string; dot: string }> = {
  up: { label: "Up", dot: "bg-chart-2" },
  slow: { label: "Slow", dot: "bg-chart-1" },
  down: { label: "Down", dot: "bg-destructive" },
}

export function StatusDot({
  status,
  className,
}: {
  status: MonitorStatus
  className?: string
}) {
  return (
    <span className={cn("relative flex size-2", className)}>
      {status === "down" && (
        <span className="absolute inset-0 rounded-lg bg-destructive opacity-60 motion-safe:animate-ping" />
      )}
      <span
        className={cn("relative size-2 rounded-lg", statusStyles[status].dot)}
      />
    </span>
  )
}

export function MonitorList({
  title = "Monitors",
  monitors = [
    {
      name: "Checkout API",
      url: "api.example.com/pay",
      status: "up",
      latency: "84 ms",
    },
    {
      name: "Marketing site",
      url: "www.example.com",
      status: "up",
      latency: "112 ms",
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
      status: "down",
      latency: "Timeout",
    },
  ],
  className,
}: {
  title?: string
  monitors?: readonly Monitor[]
  className?: string
}) {
  return (
    <div className={cn("min-w-0 text-sm tracking-copy", className)}>
      <div className="flex items-center justify-between border-b px-4 py-2.5 font-mono text-[0.6875rem] tracking-label text-muted-foreground uppercase">
        <span>{title}</span>
        <span>Latency</span>
      </div>
      <ul className="divide-y">
        {monitors.map((monitor) => (
          <li
            key={monitor.name}
            className="flex items-center gap-3 px-4 py-2.5 data-[status=down]:bg-destructive/5"
            data-status={monitor.status}
          >
            <StatusDot status={monitor.status} />
            <span className="min-w-0 flex-1">
              <span className="block truncate font-medium">{monitor.name}</span>
              <span className="block truncate font-mono text-xs text-muted-foreground">
                {monitor.url}
              </span>
            </span>
            <span
              className={cn(
                "rounded-sm border px-1.5 font-mono text-[0.6875rem] leading-4.5 tracking-label uppercase",
                monitor.status === "up" && "sr-only"
              )}
            >
              {statusStyles[monitor.status].label}
            </span>
            <span
              className={cn(
                "font-mono text-xs tabular-nums",
                monitor.status === "down"
                  ? "text-destructive"
                  : "text-muted-foreground"
              )}
            >
              {monitor.latency}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

/** Turn readings into an SVG path scaled to a 320 × 96 box. */
function trace(points: readonly number[]) {
  const max = Math.max(...points) * 1.15
  const step = 320 / (points.length - 1)
  return points
    .map((value, i) => {
      const x = Math.round(i * step * 10) / 10
      const y = Math.round((96 - (value / max) * 88) * 10) / 10
      return `${i === 0 ? "M" : "L"}${x} ${y}`
    })
    .join(" ")
}

export function LatencyChart({
  label = "Response time · 24 h",
  value = "86 ms",
  change = "−12%",
  points = [
    62, 70, 66, 74, 69, 81, 77, 92, 140, 118, 88, 80, 76, 71, 74, 68, 72, 66,
    70, 64,
  ],
  className,
}: {
  label?: string
  value?: string | null
  change?: string | null
  points?: readonly number[]
  className?: string
}) {
  const line = trace(points)
  return (
    <div className={cn("flex min-w-0 flex-col gap-3 p-4", className)}>
      <div className="flex items-end justify-between gap-3">
        <div>
          <p className="font-mono text-[0.6875rem] tracking-label text-muted-foreground uppercase">
            {label}
          </p>
          {value && (
            <p className="mt-1 font-mono text-2xl font-medium tabular-nums">
              {value}
            </p>
          )}
        </div>
        {change && (
          <span className="rounded-md bg-chart-2/12 px-1.5 py-0.5 font-mono text-xs text-foreground tabular-nums">
            {change}
          </span>
        )}
      </div>
      <svg
        aria-hidden="true"
        viewBox="0 0 320 96"
        preserveAspectRatio="none"
        className="h-20 w-full overflow-visible text-chart-1"
      >
        {[24, 48, 72].map((y) => (
          <path
            key={y}
            d={`M0 ${y}H320`}
            stroke="var(--border)"
            strokeDasharray="2 4"
            vectorEffect="non-scaling-stroke"
          />
        ))}
        <path d={`${line} L320 96 L0 96 Z`} fill="currentColor" opacity=".1" />
        <path
          d={line}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  )
}

export function UptimeStrip({
  label = "Uptime · 30 days",
  value = "99.98%",
  incidents = [11, 12, 24],
  days = 30,
  className,
}: {
  label?: string
  value?: string
  /** Zero-based days that had an incident. */
  incidents?: readonly number[]
  days?: number
  className?: string
}) {
  return (
    <div className={cn("flex min-w-0 flex-col gap-3 p-4", className)}>
      <div className="flex items-baseline justify-between gap-3">
        <p className="font-mono text-[0.6875rem] tracking-label text-muted-foreground uppercase">
          {label}
        </p>
        <p className="font-mono text-sm font-medium tabular-nums">{value}</p>
      </div>
      <div aria-hidden="true" className="flex h-6 gap-0.75">
        {Array.from({ length: days }, (_, day) => (
          <span
            key={day}
            data-incident={incidents.includes(day)}
            className="flex-1 rounded-sm bg-chart-2 data-[incident=true]:bg-destructive"
          />
        ))}
      </div>
    </div>
  )
}

export function AlertCard({
  title = "Webhooks is down",
  detail = "Timed out from 6 of 24 regions. Paging the on-call engineer.",
  time = "09:12",
  icon = <BellRing aria-hidden="true" className="size-4" />,
  tone = "alert",
  className,
}: {
  title?: string
  detail?: string
  time?: string
  icon?: ReactNode
  tone?: "alert" | "resolved"
  className?: string
}) {
  return (
    <div
      className={cn(
        "flex min-w-0 gap-3 rounded-xl border bg-popover p-3.5 text-sm tracking-copy text-popover-foreground shadow-card",
        className
      )}
    >
      <span
        className={cn(
          "grid size-8 shrink-0 place-items-center rounded-lg",
          tone === "alert"
            ? "bg-destructive/10 text-destructive"
            : "bg-chart-2/15 text-foreground"
        )}
      >
        {tone === "resolved" ? (
          <CircleCheck aria-hidden="true" className="size-4" />
        ) : (
          icon
        )}
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-baseline justify-between gap-3">
          <span className="truncate font-medium">{title}</span>
          <span className="font-mono text-xs text-muted-foreground tabular-nums">
            {time}
          </span>
        </span>
        <span className="mt-0.5 block text-pretty text-muted-foreground">
          {detail}
        </span>
      </span>
    </div>
  )
}

export type TerminalLine = {
  kind: "command" | "output" | "success" | "comment"
  text: string
}

export function Terminal({
  lines = [
    { kind: "comment", text: "# Watch an endpoint from every region" },
    { kind: "command", text: "relay check https://api.example.com/health" },
    { kind: "output", text: "FRA  200  41 ms    SFO  200  118 ms" },
    { kind: "output", text: "SIN  200  87 ms    GRU  200  152 ms" },
    { kind: "success", text: "Healthy from 24 of 24 regions" },
    { kind: "command", text: "relay alert add --on-call payments" },
    { kind: "success", text: "Alerts go to #payments-oncall" },
  ],
  className,
}: {
  lines?: readonly TerminalLine[]
  className?: string
}) {
  return (
    <pre
      className={cn(
        "p-4 font-mono text-[0.8125rem] leading-6 sm:p-5",
        className
      )}
    >
      <code>
        {lines.map((line, i) => (
          <span
            key={i}
            data-kind={line.kind}
            className="block wrap-anywhere whitespace-pre-wrap text-muted-foreground data-[kind=command]:text-foreground data-[kind=success]:text-foreground"
          >
            {line.kind === "command" && (
              <span aria-hidden="true" className="text-chart-1 select-none">
                {"$ "}
              </span>
            )}
            {line.kind === "success" && (
              <span aria-hidden="true" className="text-chart-2 select-none">
                {"✓ "}
              </span>
            )}
            {line.text}
          </span>
        ))}
      </code>
    </pre>
  )
}

export type RegionReading = { code: string; name: string; ms: number }

export function RegionBars({
  label = "p95 by region",
  unit = "ms",
  threshold = 300,
  regions = [
    { code: "FRA", name: "Frankfurt", ms: 42 },
    { code: "IAD", name: "Virginia", ms: 96 },
    { code: "SFO", name: "San Francisco", ms: 118 },
    { code: "GRU", name: "São Paulo", ms: 152 },
    { code: "SIN", name: "Singapore", ms: 410 },
  ],
  className,
}: {
  label?: string
  unit?: string
  /** Readings above this value are marked slow. */
  threshold?: number
  regions?: readonly RegionReading[]
  className?: string
}) {
  const max = Math.max(...regions.map((region) => region.ms), threshold)
  return (
    <div className={cn("flex min-w-0 flex-col gap-3 p-4", className)}>
      <p className="font-mono text-[0.6875rem] tracking-label text-muted-foreground uppercase">
        {label}
      </p>
      <ul className="flex flex-col gap-2">
        {regions.map((region) => {
          const slow = region.ms > threshold
          return (
            <li
              key={region.code}
              className="grid grid-cols-[2.5rem_1fr_4.5rem] items-center gap-3 text-sm"
            >
              <span className="font-mono text-xs" title={region.name}>
                {region.code}
              </span>
              <span className="relative h-2 overflow-hidden rounded-sm bg-muted">
                <span
                  data-slow={slow}
                  className="absolute inset-y-0 left-0 rounded-sm bg-chart-1 data-[slow=true]:bg-destructive"
                  style={{ width: `${Math.max(4, (region.ms / max) * 100)}%` }}
                />
              </span>
              <span
                className={cn(
                  "text-right font-mono text-xs tabular-nums",
                  slow ? "text-destructive" : "text-muted-foreground"
                )}
              >
                {region.ms} {unit}
                {slow && <span className="sr-only"> (slow)</span>}
              </span>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export type RotaShift = {
  initials: string
  name: string
  hours: string
  now?: boolean
}

export function OnCallRota({
  label = "On call · this week",
  shifts = [
    { initials: "AM", name: "Amira Mansour", hours: "Mon–Tue" },
    { initials: "JK", name: "Jonas Keller", hours: "Wed–Thu", now: true },
    { initials: "LP", name: "Lea Perrin", hours: "Fri–Sun" },
  ],
  className,
}: {
  label?: string
  shifts?: readonly RotaShift[]
  className?: string
}) {
  return (
    <div className={cn("flex min-w-0 flex-col gap-3 p-4", className)}>
      <p className="font-mono text-[0.6875rem] tracking-label text-muted-foreground uppercase">
        {label}
      </p>
      <ul className="flex flex-col gap-1.5">
        {shifts.map((shift) => (
          <li
            key={shift.name}
            data-now={shift.now ?? false}
            className="flex items-center gap-3 rounded-lg border border-transparent px-2 py-1.5 text-sm tracking-copy data-[now=true]:border-border data-[now=true]:bg-background"
          >
            <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-secondary font-mono text-[0.6875rem] text-secondary-foreground">
              {shift.initials}
            </span>
            <span className="min-w-0 flex-1 truncate">{shift.name}</span>
            {shift.now ? (
              <span className="flex items-center gap-1.5 font-mono text-[0.6875rem] tracking-label uppercase">
                <StatusDot status="up" />
                Now
              </span>
            ) : (
              <span className="font-mono text-xs text-muted-foreground">
                {shift.hours}
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}

export type TimelineEvent = {
  time: string
  title: string
  status: MonitorStatus
}

export function IncidentTimeline({
  label = "Incident · Webhooks",
  events = [
    { time: "09:12", title: "Timeouts from 6 regions", status: "down" },
    { time: "09:13", title: "Jonas acknowledged", status: "slow" },
    { time: "09:16", title: "Retries delivered, back to normal", status: "up" },
  ],
  className,
}: {
  label?: string
  events?: readonly TimelineEvent[]
  className?: string
}) {
  return (
    <div className={cn("flex min-w-0 flex-col gap-3 p-4", className)}>
      <p className="font-mono text-[0.6875rem] tracking-label text-muted-foreground uppercase">
        {label}
      </p>
      <ol className="flex flex-col">
        {events.map((event, i) => (
          <li key={event.time + event.title} className="flex gap-3">
            <span className="flex flex-col items-center">
              <StatusDot status={event.status} className="mt-1.5" />
              {i < events.length - 1 && (
                <span className="my-1 w-px flex-1 bg-border" />
              )}
            </span>
            <span className="flex min-w-0 flex-1 items-baseline justify-between gap-3 pb-3 text-sm tracking-copy">
              <span className="truncate">{event.title}</span>
              <span className="font-mono text-xs text-muted-foreground tabular-nums">
                {event.time}
              </span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  )
}
