"use client"

import Link from "next/link"
import { useState } from "react"
import { ArrowUpRight, Search, X, LayoutGrid } from "lucide-react"
import type { Item } from "@/lib/catalog"
import { CopyButton } from "./copy"
import { Frame } from "./frame"

// Size the live examples by composition so compact controls stay legible.
const previewWidths: Record<string, number> = {
  "empty-state-01": 720,
  "settings-form-01": 1440,
  "page-header-01": 540,
  "navbar-01": 540,
  "navbar-02": 540,
  "footer-01": 540,
  "logo-cloud-01": 540,
  "stats-01": 540,
  "chart-card-01": 760,
  "kpi-row-01": 780,
  "sidebar-01": 1280,
  "sign-up-01": 1200,
  "hero-01": 1200,
  "bento-01": 1200,
  "bento-02": 1200,
  "feature-grid-02": 1200,
  "data-table-01": 860,
}

const compact = new Set([
  "page-header-01",
  "navbar-01",
  "navbar-02",
  "logo-cloud-01",
  "kpi-row-01",
  "footer-01",
])

export function Gallery({ items }: { items: Item[] }) {
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState("All blocks")
  const ordered = [
    ...items.filter((i) => !compact.has(i.name)),
    ...items.filter((i) => compact.has(i.name)),
  ]
  const visible = ordered.filter(
    (i) =>
      (category === "All blocks" || category === i.category) &&
      [i.name, i.title, i.description, i.category]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase())
  )
  return (
    <>
      <div className="mb-6 flex flex-col-reverse justify-between gap-4 border-t pt-6 xl:flex-row xl:items-center">
        <div className="flex flex-wrap gap-1">
          {["All blocks", ...new Set(items.map((i) => i.category))].map(
            (label) => (
              <button
                key={label}
                aria-pressed={label === category}
                onClick={() => setCategory(label)}
                className="flex h-9 cursor-pointer items-center gap-2 rounded-lg px-2 text-sm font-medium text-muted-foreground hover:bg-muted aria-pressed:bg-foreground aria-pressed:text-background sm:px-2.5"
              >
                {label === "All blocks" && (
                  <LayoutGrid className="hidden size-4 sm:block" />
                )}
                {label}
              </button>
            )
          )}
        </div>
        <div className="flex h-10 items-center gap-2 rounded-lg border px-3 text-sm text-muted-foreground focus-within:ring-2 focus-within:ring-ring xl:w-52">
          <Search className="size-4" />
          <input
            type="search"
            aria-label="Search blocks"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="min-w-0 flex-1 text-foreground outline-none placeholder:text-muted-foreground"
            placeholder="Search blocks…"
          />
          {query && (
            <button onClick={() => setQuery("")} aria-label="Clear search">
              <X className="size-4" />
            </button>
          )}
        </div>
      </div>
      <div className="grid gap-x-6 gap-y-8 md:grid-cols-2 lg:gap-x-8 lg:gap-y-10">
        {ordered.map((i) => (
          <article
            hidden={!visible.includes(i)}
            key={i.name}
            className="group relative min-w-0 rounded-xl"
          >
            <div
              inert
              aria-hidden="true"
              className={`gallery-canvas pointer-events-none flex items-center overflow-hidden rounded-xl border px-[4%] transition-colors group-hover:border-primary/50 ${compact.has(i.name) ? "aspect-[2.5]" : "aspect-[1.55]"}`}
            >
              <Frame
                name={i.name}
                title={i.title}
                thumbnail
                width={previewWidths[i.name] ?? 1120}
              />
            </div>
            <div className="flex items-center justify-between gap-2 pt-3">
              <div>
                <h2 className="font-semibold tracking-copy">
                  <Link
                    className="flex items-center gap-2 group-hover:text-primary after:absolute after:inset-0 after:rounded-xl focus-visible:after:ring-2"
                    href={i.path}
                  >
                    {i.title}
                    <ArrowUpRight className="size-4 opacity-0 group-hover:opacity-100" />
                  </Link>
                </h2>
                <p className="mt-0.5 text-sm tracking-copy text-muted-foreground">
                  {i.category} · {i.name}
                </p>
              </div>
              <CopyButton
                compact
                label={`Copy install command for ${i.name}`}
                value={i.command}
              />
            </div>
          </article>
        ))}
        {visible.length === items.length && (
          <div className="flex flex-col items-start justify-center gap-4 rounded-xl border bg-muted/40 p-6 md:col-span-2 md:items-center md:py-12">
            <p className="font-mono text-xs tracking-label text-primary uppercase">
              Templates
            </p>
            <h2 className="font-heading text-3xl font-semibold tracking-heading">
              See how the blocks fit together
            </h2>
            <div className="flex flex-wrap gap-5 text-sm font-medium">
              <Link
                href="/templates"
                className="inline-flex items-center gap-1 text-primary hover:underline"
              >
                View templates <ArrowUpRight className="size-4" />
              </Link>
              <Link className="underline underline-offset-4" href="/demo">
                Open demo
              </Link>
            </div>
          </div>
        )}
      </div>
      {!visible.length && (
        <div className="rounded-xl border border-dashed py-20 text-center">
          <p>No blocks found.</p>
          <button
            className="mt-3 cursor-pointer text-primary underline"
            onClick={() => {
              setQuery("")
              setCategory("All blocks")
            }}
          >
            Clear filters
          </button>
        </div>
      )}
    </>
  )
}
