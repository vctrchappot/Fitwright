import type { Metadata } from "next"

import { Footer } from "@/components/site/footer"
import { Header } from "@/components/site/header"
import { CommandSnippet } from "@/components/site/package-manager"
import { presets } from "@/lib/presets"

import { SpecimenPanel } from "./specimen"

export const metadata: Metadata = {
  title: "Theme specimen · Fitwright",
}

// Every preset in light and dark, side by side. The screenshot harness reads
// this page, so keep each panel's data-testid stable.
export default function SpecimenPage() {
  return (
    <>
      <Header />
      <main className="mx-auto flex max-w-[90rem] flex-col gap-section px-gutter py-section">
        <header className="flex max-w-2xl flex-col gap-3">
          <p className="font-mono text-[0.6875rem] tracking-label text-muted-foreground uppercase">
            Theme presets
          </p>
          <h1 className="font-heading text-4xl font-[550] tracking-heading sm:text-5xl">
            Three presets, light and dark
          </h1>
          <p className="text-muted-foreground">
            Generated from{" "}
            <code className="font-mono text-sm">
              registry/themes/presets.mjs
            </code>
            . Every text and button colour pair is checked for WCAG AA contrast
            at build time.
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
              <div className="mt-3 max-w-xl">
                <CommandSnippet
                  args={`@fitwright/preset-${preset.name}`}
                  label={`Copy ${preset.title} command`}
                />
              </div>
            </div>
            <div className="grid gap-4 lg:grid-cols-2">
              <SpecimenPanel preset={preset.name} mode="light" />
              <SpecimenPanel preset={preset.name} mode="dark" />
            </div>
          </section>
        ))}
      </main>
      <Footer />
    </>
  )
}
