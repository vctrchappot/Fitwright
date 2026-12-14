"use client"

import { useState, useSyncExternalStore } from "react"
import Link from "next/link"
import {
  ArrowLeft,
  ExternalLink,
  Monitor,
  Tablet,
  Smartphone,
} from "lucide-react"

import type { Item } from "@/lib/catalog"
import { presets } from "@/lib/presets"
import { CopyButton, Snippet, useOrigin } from "./copy"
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
  const [selectedWidth, setWidth] = useState<number>()
  const width = selectedWidth ?? autoWidth
  const [preset, setPreset] = useState("default")
  const [state, setState] = useState("ready")
  const table = item.name === "data-table-01" || item.name === "dashboard"
  const origin = useOrigin()
  const template = item.category === "Template"
  const prompt = `Add Fitwright's ${item.title} to this project. Read ${origin}/docs and ${origin}${item.source}. Check for Tailwind v4 and shadcn Base UI. Merge "@fitwright": "${origin}/r/{name}.json" into components.json registries. If no Fitwright preset is installed, review global CSS changes before adding @fitwright/preset-${preset}. Run ${item.command}. Import ${item.component} from "@/components/fitwright/${item.name}/${item.name}". Adapt the typed props, replace demo links and content, preserve semantic tokens and check mobile and dark mode.`
  return (
    <main className="mx-auto max-w-page px-gutter py-7 sm:py-10">
      <Link
        href={template ? "/templates" : "/"}
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        {template ? "Templates" : "All blocks"}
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
        <div className="flex flex-wrap gap-2">
          <CopyButton prompt value={prompt} label="Copy prompt" />
          <CopyButton value={item.command} label="Copy install command" />
        </div>
      </div>
      <div className="rounded-xl border">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b p-3">
          <select
            aria-label="Preview preset"
            className="h-9 rounded-md border bg-background px-2 text-sm"
            value={preset}
            onChange={(e) => setPreset(e.target.value)}
          >
            {presets.map((p) => (
              <option key={p.name} value={p.name}>
                {p.name === "default" ? "Default" : p.title}
              </option>
            ))}
          </select>
          {table && (
            <select
              aria-label="Monitor table state"
              className="h-9 rounded-md border bg-background px-2 text-sm"
              value={state}
              onChange={(e) => setState(e.target.value)}
            >
              <option value="ready">Populated</option>
              <option value="loading">Loading</option>
              <option value="empty">Empty</option>
              <option value="error">Error</option>
            </select>
          )}
          <div className="flex items-center gap-1">
            {sizes.map(({ icon: Icon, width: w, label }) => (
              <button
                key={w}
                title={label}
                aria-label={label}
                aria-pressed={width === w}
                onClick={() => setWidth(w)}
                className="grid size-9 cursor-pointer place-items-center rounded-md text-muted-foreground hover:bg-muted aria-pressed:bg-muted aria-pressed:text-foreground"
              >
                <Icon className="size-4" />
              </button>
            ))}
            <span className="ml-2 hidden w-16 font-mono text-xs text-muted-foreground sm:inline">
              {width}px
            </span>
          </div>
          <a
            href={`/preview/${item.name}?preset=${preset}${table ? "&state=" + state : ""}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex size-9 items-center justify-center rounded-lg hover:bg-muted"
            aria-label="Open full preview"
          >
            <ExternalLink className="size-4" />
          </a>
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
      <section className="my-8 grid min-w-0 grid-cols-1 gap-6 sm:my-12 lg:grid-cols-[1fr_2fr]">
        <div>
          <h2 className="font-heading text-2xl font-semibold tracking-heading">
            Installation
          </h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            First time here?{" "}
            <Link className="text-primary underline" href="/docs">
              Set up the registry
            </Link>{" "}
            and install a preset first.
          </p>
          <a href={item.source} className="mt-3 inline-block text-sm underline">
            View registry JSON
          </a>
        </div>
        <div className="grid min-w-0 grid-cols-1 gap-3">
          <Snippet value={item.command} label="Copy command" />
          <Snippet value={item.usage} label="Copy usage" />
        </div>
      </section>
    </main>
  )
}
