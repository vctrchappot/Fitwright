import { ArrowRight, Check } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import type { PresetName } from "@/lib/presets"

// Class names are written out in full so Tailwind can see them.
const surfaces = [
  { token: "background", swatch: "bg-background", text: "text-foreground" },
  { token: "card", swatch: "bg-card", text: "text-card-foreground" },
  { token: "muted", swatch: "bg-muted", text: "text-muted-foreground" },
  {
    token: "secondary",
    swatch: "bg-secondary",
    text: "text-secondary-foreground",
  },
  { token: "accent", swatch: "bg-accent", text: "text-accent-foreground" },
  { token: "primary", swatch: "bg-primary", text: "text-primary-foreground" },
  { token: "destructive", swatch: "bg-destructive", text: "text-background" },
  { token: "sidebar", swatch: "bg-sidebar", text: "text-sidebar-foreground" },
] as const

const lines = [
  { token: "border", className: "bg-border" },
  { token: "input", className: "bg-input" },
  { token: "ring", className: "bg-ring" },
] as const

const charts = [
  "bg-chart-1",
  "bg-chart-2",
  "bg-chart-3",
  "bg-chart-4",
  "bg-chart-5",
] as const

const radii = [
  { name: "sm", className: "rounded-sm" },
  { name: "md", className: "rounded-md" },
  { name: "lg", className: "rounded-lg" },
  { name: "xl", className: "rounded-xl" },
  { name: "2xl", className: "rounded-2xl" },
] as const

function Label({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-[0.6875rem] tracking-label text-muted-foreground uppercase">
      {children}
    </p>
  )
}

function Group({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <section className="flex flex-col gap-3 border-t pt-5">
      <Label>{label}</Label>
      {children}
    </section>
  )
}

export function SpecimenPanel({
  preset,
  mode,
}: {
  preset: PresetName
  mode: "light" | "dark"
}) {
  return (
    <div className={mode === "dark" ? "dark" : undefined}>
      <div
        data-preset={preset}
        data-testid={`specimen-${preset}-${mode}`}
        className="flex h-full flex-col gap-6 rounded-xl border p-6 shadow-card sm:p-8"
      >
        <div className="flex items-center justify-between gap-4">
          <Label>
            {preset} · {mode}
          </Label>
          <Badge variant="outline">v0.1</Badge>
        </div>

        <Group label="Type">
          <div className="flex flex-col gap-3">
            <h1 className="font-heading text-4xl font-medium tracking-heading text-balance sm:text-5xl">
              Blocks that fit together
            </h1>
            <h2 className="font-heading text-2xl font-medium tracking-heading">
              From landing page to dashboard
            </h2>
            <h3 className="font-heading text-lg font-medium tracking-heading">
              One design language, thirty blocks
            </h3>
            <p className="max-w-prose text-base leading-relaxed tracking-copy text-pretty">
              Install the source into your own repo, restyle everything from one
              token file, and pass content in through typed props.
            </p>
            <p className="text-sm text-muted-foreground">
              Muted text for captions, hints and secondary detail.
            </p>
            <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
              <span className="font-mono text-3xl font-medium tabular-nums">
                $48,210
              </span>
              <span className="font-mono text-sm text-primary tabular-nums">
                +12.4%
              </span>
              <span className="font-mono text-sm text-destructive tabular-nums">
                −3.1%
              </span>
            </div>
          </div>
        </Group>

        <Group label="Surfaces">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {surfaces.map((s) => (
              <div
                key={s.token}
                className={`flex h-16 items-end rounded-md border p-2 ${s.swatch}`}
              >
                <span className={`font-mono text-[0.6875rem] ${s.text}`}>
                  {s.token}
                </span>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-2">
            {lines.map((l) => (
              <div key={l.token} className="flex flex-col gap-1.5">
                <div className={`h-2 rounded-full ${l.className}`} />
                <span className="font-mono text-[0.6875rem] text-muted-foreground">
                  {l.token}
                </span>
              </div>
            ))}
          </div>
          <div className="flex h-6 overflow-hidden rounded-md">
            {charts.map((c) => (
              <div key={c} className={`flex-1 ${c}`} />
            ))}
          </div>
        </Group>

        <Group label="Controls">
          <div className="flex flex-wrap items-center gap-2">
            <Button>
              Start free <ArrowRight data-icon="inline-end" />
            </Button>
            <Button variant="outline">Book a demo</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="link">Link</Button>
            <Button variant="destructive">Delete</Button>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge>New</Badge>
            <Badge variant="secondary">Beta</Badge>
            <Badge variant="outline">
              <Check /> Verified
            </Badge>
            <Badge variant="destructive">Failed</Badge>
          </div>
          <div className="flex max-w-sm gap-2">
            <Input
              aria-label="Work email"
              placeholder="you@company.com"
              type="email"
            />
            <Button variant="outline">Join</Button>
          </div>
        </Group>

        <Group label="Radius and elevation">
          <div className="flex flex-wrap items-end gap-3">
            {radii.map((r) => (
              <div key={r.name} className="flex flex-col items-center gap-1.5">
                <div className={`size-12 border bg-muted ${r.className}`} />
                <span className="font-mono text-[0.6875rem] text-muted-foreground">
                  {r.name}
                </span>
              </div>
            ))}
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border bg-card p-4 text-card-foreground shadow-card">
              <p className="text-sm font-medium">Card</p>
              <p className="text-sm text-muted-foreground">
                Resting surfaces: a border and shadow-card.
              </p>
            </div>
            <div className="rounded-lg border bg-popover p-4 text-popover-foreground shadow-float">
              <p className="text-sm font-medium">Floating layer</p>
              <p className="text-sm text-muted-foreground">
                Popovers and menus use shadow-float.
              </p>
            </div>
          </div>
        </Group>
      </div>
    </div>
  )
}
