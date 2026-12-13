import type { Metadata } from "next"

import { presets } from "@/lib/presets"

import { SpecimenPanel } from "./specimen"

export const metadata: Metadata = {
  title: "Theme specimen · Fitwright",
}

// Every preset in light and dark, side by side. The screenshot harness reads
// this page, so keep each panel's data-testid stable.
export default function SpecimenPage() {
  return (
    <main className="mx-auto flex max-w-page flex-col gap-section px-gutter py-section">
      <header className="flex max-w-2xl flex-col gap-3">
        <p className="font-mono text-xs tracking-wider text-muted-foreground uppercase">
          Theme specimen
        </p>
        <h1 className="font-heading text-4xl font-semibold tracking-heading">
          Three presets, light and dark
        </h1>
        <p className="text-muted-foreground">
          Generated from <code className="font-mono text-sm">registry/themes/presets.mjs</code>.
          Every text and button colour pair is checked for WCAG AA contrast at
          build time.
        </p>
      </header>

      {presets.map((preset) => (
        <section
          key={preset.name}
          aria-labelledby={`preset-${preset.name}`}
          className="flex flex-col gap-5"
        >
          <div className="flex flex-col gap-1">
            <h2
              id={`preset-${preset.name}`}
              className="font-heading text-2xl font-semibold tracking-heading"
            >
              {preset.title}
            </h2>
            <p className="max-w-2xl text-sm text-muted-foreground">
              {preset.description}
            </p>
          </div>
          <div className="grid gap-4 lg:grid-cols-2">
            <SpecimenPanel preset={preset.name} mode="light" />
            <SpecimenPanel preset={preset.name} mode="dark" />
          </div>
        </section>
      ))}
    </main>
  )
}
