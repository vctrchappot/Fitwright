"use client"

import { useSyncExternalStore } from "react"
import Link from "next/link"
import {
  ArrowLeft,
  ArrowDown,
  ExternalLink,
  Monitor,
  Tablet,
  Smartphone,
} from "lucide-react"

import type { Item } from "@/lib/catalog"
import { presets } from "@/lib/presets"
import { CopyButton, Snippet, useOrigin } from "./copy"
import { Setup } from "./setup"
import { filterSuffix, updateOptions, useViewOptions } from "./view-options"
import { Frame } from "./frame"

const sizes = [
  { width: 1440, icon: Monitor, label: "Desktop" },
  { width: 768, icon: Tablet, label: "Tablet" },
  { width: 390, icon: Smartphone, label: "Mobile" },
]

function subscribe(callback: () => void) {
  window.addEventListener("resize", callback)
  return () => window.removeEventListener("resize", callback)
}
export function Detail({ item }: { item: Item }) {
  const autoWidth = useSyncExternalStore(
    subscribe,
    () => (innerWidth < 640 ? 390 : innerWidth < 1024 ? 768 : 1440),
    () => 1440
  )
  const options = useViewOptions()
  const width =
    sizes.find((size) => String(size.width) === options.get("width"))?.width ??
    autoWidth
  const preset =
    presets.find((p) => p.name === options.get("preset"))?.name ?? "default"
  const state =
    ["loading", "empty", "error"].find(
      (value) => value === options.get("state")
    ) ?? "ready"
  const suffix = filterSuffix(
    options.get("q") ?? "",
    options.get("category") ?? ""
  )
  const table = item.name === "data-table-01" || item.name === "dashboard"
  const origin = useOrigin()
  const template = item.category === "Template"
  const prompt = `Add Fitwright's ${item.title} to this project. Read ${origin}/docs and ${origin}${item.source}. Check for Tailwind v4 and shadcn Base UI. Merge "@fitwright": "${origin}/r/{name}.json" into components.json registries. If no Fitwright preset is installed, review global CSS changes before adding @fitwright/preset-${preset}. Run ${item.command}. Import ${item.component} from "@/components/fitwright/${item.name}/${item.name}". Adapt the typed props, replace demo links and content, preserve semantic tokens and check mobile and dark mode.`
  return (
    <main className="mx-auto max-w-page px-gutter py-7 sm:py-10">
      <Link
        href={template ? "/templates" : "/" + suffix + "#blocks"}
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        {template ? "Templates" : suffix ? "Back to results" : "All blocks"}
      </Link>
      <div className="mt-5 mb-7 flex flex-wrap items-center justify-between gap-5">
        <div>
          <h1 className="font-heading text-3xl font-semibold tracking-heading sm:text-4xl">
            {item.title}
          </h1>
          <p className="mt-2 max-w-xl tracking-copy text-muted-foreground">
            {item.description}
          </p>
        </div>
        <div className="flex flex-wrap gap-2 max-sm:[&_button]:gap-1.5 max-sm:[&_button]:px-2 max-sm:[&_svg]:hidden">
          <CopyButton prompt value={prompt} label="Copy prompt" />
          <CopyButton value={item.command} label="Copy command" />
          <a
            href="#install"
            className="inline-flex h-9 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground hover:opacity-90"
          >
            Install <ArrowDown className="size-4" />
          </a>
        </div>
      </div>
      <div className="rounded-xl border">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-t-xl border-b bg-card p-3">
          <div className="flex flex-wrap items-center gap-2 max-sm:grow">
            <select
              aria-label="Preview preset"
              className="h-9 cursor-pointer rounded-lg border bg-background px-2.5 text-sm tracking-copy max-sm:grow"
              value={preset}
              onChange={(e) =>
                updateOptions({
                  preset: e.target.value === "default" ? "" : e.target.value,
                })
              }
            >
              {presets.map((p) => (
                <option key={p.name} value={p.name}>
                  {p.title}
                </option>
              ))}
            </select>
            {table && (
              <select
                aria-label="Monitor table state"
                className="h-9 cursor-pointer rounded-lg border bg-background px-2.5 text-sm tracking-copy max-sm:grow"
                value={state}
                onChange={(e) =>
                  updateOptions({
                    state: e.target.value === "ready" ? "" : e.target.value,
                  })
                }
              >
                <option value="ready">Populated</option>
                <option value="loading">Loading</option>
                <option value="empty">Empty</option>
                <option value="error">Error</option>
              </select>
            )}
          </div>
          <div className="flex items-center justify-between gap-3 max-sm:grow">
            <div className="flex items-center gap-1">
              {sizes.map(({ icon: Icon, width: w, label }) => (
                <button
                  key={w}
                  title={label}
                  aria-label={label}
                  aria-pressed={width === w}
                  onClick={() => updateOptions({ width: String(w) })}
                  className="grid size-9 cursor-pointer place-items-center rounded-md text-muted-foreground hover:bg-muted aria-pressed:bg-muted aria-pressed:text-foreground"
                >
                  <Icon className="size-4" />
                </button>
              ))}
              <span className="ml-1 w-14 font-mono text-xs text-muted-foreground">
                {width}px
              </span>
            </div>
            <a
              href={`/preview/${item.name}?preset=${preset}${table ? "&state=" + state : ""}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-9 items-center justify-center gap-2 rounded-lg px-2 text-sm font-medium hover:bg-muted"
              aria-label="Open full preview"
            >
              <span className="max-[370px]:hidden sm:hidden lg:inline">
                Full preview
              </span>
              <ExternalLink className="size-4" />
            </a>
          </div>
        </div>
        <div
          tabIndex={0}
          className="gallery-canvas grid max-h-[75vh] min-h-52 items-center overflow-y-auto rounded-b-xl p-3 sm:p-6"
        >
          <Frame
            name={item.name}
            title={item.title}
            width={width}
            preset={preset}
            state={table ? state : undefined}
          />
        </div>
      </div>
      <section
        id="install"
        className="my-8 grid min-w-0 scroll-mt-8 grid-cols-1 gap-6 sm:my-12 lg:grid-cols-[1fr_2fr]"
      >
        <div>
          <h2 className="font-heading text-2xl font-semibold tracking-heading">
            Installation
          </h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Using shadcn with Base UI? Add this{" "}
            {template ? "template" : "block"} to your project, then edit the
            installed files.{" "}
            <Link
              className="text-foreground underline underline-offset-4"
              href="/docs"
            >
              Read the guide
            </Link>
          </p>
          <a href={item.source} className="mt-3 inline-block text-sm underline">
            View registry JSON
          </a>
        </div>
        <div className="grid min-w-0 grid-cols-1 gap-3">
          <details className="rounded-lg border bg-card text-sm">
            <summary className="cursor-pointer px-4 py-3 font-medium">
              First install? Set up Fitwright
            </summary>
            <div className="grid min-w-0 grid-cols-1 gap-3 px-4 pb-4 text-muted-foreground">
              <p>
                Merge the registry entry into <code>components.json</code>.
              </p>
              <Setup />
              <p>
                Install the preview preset once. Review changes to your global
                styles and fonts.
              </p>
              <Snippet
                label="Copy preset command"
                value={`pnpm dlx shadcn add @fitwright/preset-${preset}`}
              />
            </div>
          </details>
          <h3 className="mt-3 text-sm font-medium">Install {item.name}</h3>
          <Snippet value={item.command} label="Copy install command" />
          <h3 className="mt-3 text-sm font-medium">Use in your page</h3>
          <Snippet value={item.usage} label="Copy usage" />
        </div>
      </section>
    </main>
  )
}
