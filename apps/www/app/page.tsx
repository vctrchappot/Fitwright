import Link from "next/link"
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Code2,
  Palette,
  ShieldCheck,
} from "lucide-react"

import { Footer } from "@/components/site/footer"
import { Frame } from "@/components/site/frame"
import { Header } from "@/components/site/header"
import { CommandSnippet } from "@/components/site/package-manager"
import { blocks, categories, templates } from "@/lib/catalog"
import { presets } from "@/lib/presets"
import { Backdrop } from "@/registry/blocks/backdrop/backdrop"

export const metadata = { title: "Fitwright · Blocks that fit together" }

// One recognisable block per category, sized so the thumbnail stays legible.
const covers: Record<string, { name: string; width: number }> = {
  New: { name: "hero-08", width: 1200 },
  Hero: { name: "hero-04", width: 1200 },
  Features: { name: "bento-03", width: 1200 },
  Conversion: { name: "pricing-01", width: 1120 },
  "Social proof": { name: "testimonials-01", width: 1120 },
  Navigation: { name: "navbar-02", width: 540 },
  Auth: { name: "sign-in-01", width: 1000 },
  Application: { name: "chart-card-01", width: 760 },
}

const principles = [
  {
    icon: Code2,
    title: "The code is yours",
    text: "Blocks install as plain React files through the shadcn CLI. No runtime package, no lock-in.",
  },
  {
    icon: Palette,
    title: "Tokens, not colours",
    text: "Every block reads semantic tokens, so three presets and dark mode work without edits.",
  },
  {
    icon: ShieldCheck,
    title: "Checked in a browser",
    text: "Each block is rendered at three widths and audited with axe before it ships.",
  },
  {
    icon: Bot,
    title: "Ready for agents",
    text: "llms.txt, a JSON catalogue and a copyable prompt on every block page.",
  },
]

const newCount = blocks.filter((block) => block.isNew).length

export default function Home() {
  const tiles = [
    { label: "New", count: newCount, slug: "New" },
    ...categories.map((c) => ({ ...c, slug: c.label })),
  ]
  return (
    <>
      <Header />
      <main>
        <section className="relative isolate overflow-hidden border-b">
          <Backdrop pattern="grid-glow" focus="top" />
          <div className="mx-auto grid max-w-[90rem] items-center gap-12 px-gutter py-16 sm:py-20 lg:grid-cols-[5fr_7fr] lg:gap-16 lg:py-24">
            <div className="flex flex-col items-start gap-6">
              <Link
                href="/blocks?category=New"
                className="group inline-flex items-center gap-2 rounded-2xl border bg-background/80 py-1 pr-3 pl-1 text-sm tracking-copy shadow-card backdrop-blur-sm hover:bg-accent"
              >
                <span className="rounded-xl bg-primary px-2 py-0.5 text-xs font-medium text-primary-foreground">
                  New
                </span>
                {newCount} showcase blocks with product mockups
                <ArrowRight
                  aria-hidden="true"
                  className="size-3.5 text-muted-foreground motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5"
                />
              </Link>
              <h1 className="max-w-[12ch] font-heading text-[clamp(2.75rem,5.5vw,4.5rem)] leading-[1.02] font-medium tracking-[-0.045em] text-balance">
                Blocks that fit together.
              </h1>
              <p className="max-w-md text-base leading-relaxed tracking-copy text-pretty text-muted-foreground sm:text-lg">
                Landing pages, sign-in flows and dashboards built from one set
                of editable React components for shadcn/ui.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/blocks"
                  className="group inline-flex h-11 items-center gap-2 rounded-lg bg-primary px-5 text-sm font-medium tracking-copy text-primary-foreground hover:opacity-90"
                >
                  Browse blocks
                  <ArrowRight
                    aria-hidden="true"
                    className="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5"
                  />
                </Link>
                <Link
                  href="/docs"
                  className="inline-flex h-11 items-center gap-2 rounded-lg border bg-background px-5 text-sm font-medium tracking-copy shadow-card hover:bg-muted"
                >
                  Get started
                </Link>
              </div>
              <div className="w-full max-w-md">
                <CommandSnippet
                  args="@fitwright/hero-04"
                  label="Copy example command"
                />
              </div>
              <dl className="flex flex-wrap gap-x-6 gap-y-2 text-sm tracking-copy text-muted-foreground">
                {[
                  [blocks.length, "blocks"],
                  [templates.length, "templates"],
                  [presets.length, "presets"],
                ].map(([value, label]) => (
                  <div key={label} className="flex items-baseline gap-1.5">
                    <dt className="sr-only">{label}</dt>
                    <dd className="font-mono font-medium text-foreground tabular-nums">
                      {value}
                    </dd>
                    <dd aria-hidden="true">{label}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <Link
              href="/blocks/dashboard"
              aria-label="Open the monitoring dashboard template"
              className="group relative block min-w-0 rounded-2xl border bg-muted/60 p-1.5 shadow-card backdrop-blur-sm focus-visible:ring-2 focus-visible:ring-ring"
            >
              <div
                className="flex h-8 items-center gap-1.5 px-2.5"
                aria-hidden="true"
              >
                {[0, 1, 2].map((dot) => (
                  <span key={dot} className="size-2.5 rounded-lg bg-border" />
                ))}
                <span className="ml-auto flex items-center gap-1 text-xs font-medium tracking-copy text-muted-foreground group-hover:text-foreground">
                  Dashboard template
                  <ArrowUpRight className="size-3.5" />
                </span>
              </div>
              <div
                inert
                aria-hidden="true"
                className="pointer-events-none overflow-hidden rounded-xl border bg-background"
              >
                <Frame
                  thumbnail
                  name="dashboard"
                  title="Dashboard preview"
                  width={1160}
                />
              </div>
            </Link>
          </div>
        </section>

        <section className="mx-auto max-w-[90rem] px-gutter py-section">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div className="flex flex-col gap-2">
              <h2 className="font-heading text-3xl font-medium tracking-heading sm:text-4xl">
                Browse by category
              </h2>
              <p className="max-w-xl tracking-copy text-muted-foreground">
                From the first screen to the settings page, every section shares
                one layout shell.
              </p>
            </div>
            <Link
              href="/blocks"
              className="inline-flex items-center gap-1 text-sm font-medium hover:underline"
            >
              All {blocks.length} blocks{" "}
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {tiles.map((tile) => {
              const cover = covers[tile.label]
              return (
                <li key={tile.label} className="group relative min-w-0">
                  <div
                    inert
                    aria-hidden="true"
                    className="gallery-canvas pointer-events-none flex aspect-[1.4] items-center overflow-hidden rounded-xl border px-[5%] shadow-card group-hover:border-foreground/20 motion-safe:transition-colors"
                  >
                    {cover && (
                      <Frame
                        thumbnail
                        name={cover.name}
                        title={tile.label}
                        width={cover.width}
                      />
                    )}
                  </div>
                  <div className="flex items-baseline justify-between gap-2 pt-3">
                    <h3 className="font-medium tracking-copy">
                      <Link
                        href={`/blocks?category=${encodeURIComponent(tile.slug)}`}
                        className="after:absolute after:inset-0 after:rounded-xl focus-visible:after:ring-2"
                      >
                        {tile.label}
                      </Link>
                    </h3>
                    <span className="font-mono text-xs text-muted-foreground tabular-nums">
                      {tile.count} {tile.count === 1 ? "block" : "blocks"}
                    </span>
                  </div>
                </li>
              )
            })}
          </ul>
        </section>

        <section className="border-y bg-muted/30">
          <div className="mx-auto max-w-[90rem] px-gutter py-section">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div className="flex flex-col gap-2">
                <h2 className="font-heading text-3xl font-medium tracking-heading sm:text-4xl">
                  Start from a finished page
                </h2>
                <p className="max-w-xl tracking-copy text-muted-foreground">
                  Templates install every block they need in one command.
                </p>
              </div>
              <Link
                href="/templates"
                className="inline-flex items-center gap-1 text-sm font-medium hover:underline"
              >
                All templates{" "}
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
            <ul className="grid gap-6 md:grid-cols-2">
              {templates
                .filter(
                  (t) => t.name === "saas-landing" || t.name === "pricing-page"
                )
                .map((t) => (
                  <li key={t.name} className="group relative min-w-0">
                    <div
                      inert
                      aria-hidden="true"
                      className="pointer-events-none overflow-hidden rounded-xl border bg-background p-4 shadow-card group-hover:border-foreground/20 motion-safe:transition-colors"
                    >
                      <div className="h-80 overflow-hidden rounded-md mask-b-from-70% mask-b-to-100%">
                        <Frame
                          thumbnail
                          name={t.name}
                          title={t.title}
                          width={1280}
                        />
                      </div>
                    </div>
                    <h3 className="mt-3.5 font-medium tracking-copy">
                      <Link
                        href={t.path}
                        className="after:absolute after:inset-0 after:rounded-xl focus-visible:after:ring-2"
                      >
                        {t.title}
                      </Link>
                    </h3>
                    <p className="mt-1 text-sm tracking-copy text-muted-foreground">
                      {t.description}
                    </p>
                  </li>
                ))}
            </ul>
          </div>
        </section>

        <section className="mx-auto max-w-[90rem] px-gutter py-section">
          <h2 className="sr-only">Why Fitwright</h2>
          <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex flex-col gap-3">
                <span className="grid size-10 place-items-center rounded-lg border bg-card shadow-card">
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <h3 className="font-heading text-lg font-semibold tracking-heading">
                  {title}
                </h3>
                <p className="leading-relaxed tracking-copy text-pretty text-muted-foreground">
                  {text}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mx-auto max-w-[90rem] px-gutter">
          <div className="relative isolate flex flex-col items-center gap-6 overflow-hidden rounded-2xl border px-6 py-14 text-center sm:py-20">
            <Backdrop pattern="dots" focus="center" />
            <h2 className="max-w-[20ch] font-heading text-3xl font-medium tracking-heading text-balance sm:text-4xl">
              Add your first block in under a minute
            </h2>
            <p className="max-w-md tracking-copy text-muted-foreground">
              Register Fitwright once in components.json, pick a preset, then
              install any block by name.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                href="/docs"
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-primary px-5 text-sm font-medium tracking-copy text-primary-foreground hover:opacity-90"
              >
                Read the guide{" "}
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
              <Link
                href="/demo"
                className="inline-flex h-11 items-center gap-2 rounded-lg border bg-background px-5 text-sm font-medium tracking-copy shadow-card hover:bg-muted"
              >
                Open live demo
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
