"use client"

import Link from "next/link"
import { useState } from "react"
import { ArrowUpRight, Search, X, LayoutGrid } from "lucide-react"
import type { Item } from "@/lib/catalog"
import { CopyButton } from "./copy"
import { Frame } from "./frame"

export function Gallery({ items }: { items: Item[] }) {
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState("All blocks")
  const visible = items.filter(
    (i) =>
      (category === "All blocks" || category === i.category) &&
      [i.name, i.title, i.description, i.category]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase())
  )
  return (
    <>
      <div className="mb-6 flex flex-col-reverse justify-between gap-4 lg:flex-row lg:items-center">
        <div className="flex flex-wrap gap-1.5">
          {["All blocks", ...new Set(items.map((i) => i.category))].map(
            (label) => (
              <button
                key={label}
                aria-pressed={label === category}
                onClick={() => setCategory(label)}
                className="flex h-9 cursor-pointer items-center gap-2 rounded-lg px-3 text-sm font-medium text-muted-foreground hover:bg-muted aria-pressed:bg-foreground aria-pressed:text-background"
              >
                {label === "All blocks" && <LayoutGrid className="size-4" />}
                {label}
              </button>
            )
          )}
        </div>
        <div className="flex h-10 items-center gap-2 rounded-lg border px-3 text-sm text-muted-foreground focus-within:ring-2 focus-within:ring-ring lg:w-60">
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
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {items.map((i) => (
          <article
            hidden={!visible.includes(i)}
            key={i.name}
            className="group relative min-w-0 rounded-xl border transition-colors hover:border-primary/60"
          >
            <div
              inert
              aria-hidden="true"
              className="gallery-canvas pointer-events-none flex aspect-[1.55] items-center overflow-hidden rounded-t-xl border-b px-[7%]"
            >
              <Frame
                name={i.name}
                title={i.title}
                thumbnail
                width={
                  [
                    "sign-up-01",
                    "hero-01",
                    "bento-01",
                    "bento-02",
                    "feature-grid-02",
                  ].includes(i.name)
                    ? 1200
                    : [
                          "navbar-01",
                          "navbar-02",
                          "footer-01",
                          "logo-cloud-01",
                          "stats-01",
                        ].includes(i.name)
                      ? 540
                      : 1120
                }
              />
            </div>
            <div className="flex items-center justify-between gap-2 py-4 pr-4 pl-5">
              <div>
                <h2 className="font-medium tracking-copy">
                  <Link
                    className="flex items-center gap-2 group-hover:text-primary after:absolute after:inset-0 after:rounded-xl focus-visible:after:ring-2"
                    href={i.path}
                  >
                    {i.title}
                    <ArrowUpRight className="size-4 opacity-0 group-hover:opacity-100" />
                  </Link>
                </h2>
                <p className="mt-1 font-mono text-xs text-muted-foreground">
                  {i.name}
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
          <div className="flex flex-col items-start justify-center gap-4 rounded-xl border bg-muted/40 p-6 lg:col-span-1 xl:p-8">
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
