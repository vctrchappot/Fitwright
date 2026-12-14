"use client"

import Link from "next/link"
import { useEffect, useRef } from "react"
import { filterSuffix, updateOptions, useViewOptions } from "./view-options"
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
  "hero-04": 1200,
  "hero-05": 1200,
  "hero-06": 1200,
  "hero-07": 1200,
  "hero-08": 1200,
  "bento-03": 1200,
  "bento-04": 1200,
  "feature-split-03": 1200,
  "feature-tabs-01": 1200,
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
  const options = useViewOptions()
  const query = options.get("q") ?? ""
  const categories = ["All blocks", ...new Set(items.map((i) => i.category))]
  const category =
    categories.find((label) => label === options.get("category")) ??
    "All blocks"
  const suffix = filterSuffix(query, category === "All blocks" ? "" : category)
  const search = useRef<HTMLInputElement>(null)
  function filter(changes: Record<string, string>) {
    const grid = document.getElementById("blocks")
    if (grid && grid.getBoundingClientRect().top < 0) grid.scrollIntoView()
    updateOptions(changes)
  }
  function reset() {
    filter({ q: "", category: "" })
    search.current?.focus()
  }
  useEffect(() => {
    function focusSearch(event: KeyboardEvent) {
      if (
        event.key !== "/" ||
        event.ctrlKey ||
        event.metaKey ||
        event.altKey ||
        event.defaultPrevented
      )
        return
      if (
        event.target instanceof HTMLElement &&
        (event.target.isContentEditable ||
          event.target.closest("input,textarea,select"))
      )
        return
      event.preventDefault()
      document.getElementById("blocks")?.scrollIntoView()
      search.current?.focus({ preventScroll: true })
      search.current?.select()
    }
    window.addEventListener("keydown", focusSearch)
    return () => window.removeEventListener("keydown", focusSearch)
  }, [])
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
      <div id="blocks" className="scroll-mt-5" />
      <div className="mb-6 border-t bg-background xl:sticky xl:top-0 xl:z-20 xl:mb-1">
        <div className="flex flex-col-reverse justify-between gap-3 pt-5 xl:flex-row xl:items-center xl:pb-5">
          <div
            role="group"
            aria-label="Filter by category"
            className="grid grid-cols-4 gap-1 sm:flex sm:flex-wrap"
          >
            {categories.map((label) => (
              <button
                key={label}
                aria-pressed={label === category}
                onClick={() =>
                  filter({ category: label === "All blocks" ? "" : label })
                }
                className="flex min-h-10 cursor-pointer items-center justify-center gap-2 rounded-lg text-[0.8125rem] font-medium tracking-copy text-muted-foreground hover:bg-muted aria-pressed:bg-secondary aria-pressed:text-foreground max-[360px]:text-xs sm:min-h-9 sm:px-2.5 sm:text-sm"
              >
                {label === "All blocks" && (
                  <LayoutGrid className="hidden size-4 sm:block" />
                )}
                {label}
              </button>
            ))}
          </div>
          <div className="flex h-9 items-center gap-2 rounded-lg border bg-card px-3 text-sm text-muted-foreground focus-within:ring-2 focus-within:ring-ring xl:w-52">
            <Search className="size-4" />
            <input
              type="search"
              ref={search}
              aria-keyshortcuts="/"
              aria-label="Search blocks"
              value={query}
              onChange={(e) => filter({ q: e.target.value })}
              className="min-w-0 flex-1 text-foreground outline-none placeholder:text-muted-foreground [&::-webkit-search-cancel-button]:hidden"
              placeholder="Search blocks…"
            />
            {query ? (
              <button
                onClick={() => {
                  filter({ q: "" })
                  search.current?.focus()
                }}
                aria-label="Clear search"
              >
                <X className="size-4" />
              </button>
            ) : (
              <kbd
                aria-hidden="true"
                className="hidden rounded-sm border px-1.5 font-mono text-xs sm:block"
              >
                /
              </kbd>
            )}
          </div>
        </div>
        <div
          role="status"
          className={
            suffix
              ? "flex items-center gap-3 pt-3 text-sm text-muted-foreground xl:pt-0 xl:pb-4"
              : "sr-only"
          }
        >
          <span>
            {visible.length} {visible.length === 1 ? "block" : "blocks"}
          </span>
          {suffix && (
            <button
              type="button"
              className="cursor-pointer text-foreground hover:underline"
              onClick={reset}
            >
              Clear filters
            </button>
          )}
        </div>
      </div>
      <div className="grid gap-x-6 gap-y-8 md:grid-cols-2 lg:gap-x-8 lg:gap-y-10">
        {ordered.map((i) => (
          <article
            hidden={!visible.includes(i)}
            key={i.name}
            className="group relative min-w-0 scroll-mt-32 rounded-xl"
          >
            <div
              inert
              aria-hidden="true"
              className={`gallery-canvas pointer-events-none flex items-center overflow-hidden rounded-xl border px-[4%] group-hover:border-primary/30 motion-safe:transition-colors ${compact.has(i.name) ? "aspect-[2.5]" : "aspect-[1.55]"}`}
            >
              <Frame
                name={i.name}
                title={i.title}
                thumbnail
                width={previewWidths[i.name] ?? 1120}
              />
            </div>
            <div className="flex items-center justify-between gap-2 pt-4">
              <div>
                <h2 className="font-medium tracking-copy">
                  <Link
                    className="flex items-center gap-2 group-hover:text-primary after:absolute after:inset-0 after:rounded-xl focus-visible:after:ring-2"
                    href={i.path + suffix}
                  >
                    {i.title}
                    <ArrowUpRight className="size-4 text-muted-foreground opacity-0 group-focus-within:opacity-100 group-hover:opacity-100 motion-safe:-translate-x-1 motion-safe:transition-[opacity,translate] motion-safe:group-hover:translate-x-0" />
                  </Link>
                </h2>
                <p className="mt-1 text-[0.8125rem] tracking-copy text-muted-foreground">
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
          <Search
            aria-hidden="true"
            className="mx-auto mb-4 size-6 text-muted-foreground"
          />
          <h2 className="font-heading text-xl font-medium tracking-heading">
            No blocks found
          </h2>
          <p className="mx-auto mt-2 max-w-sm px-4 text-sm leading-6 text-muted-foreground">
            Try a shorter search or choose another category.
          </p>
          <button
            className="mt-5 cursor-pointer rounded-lg border bg-card px-4 py-2 text-sm font-medium hover:bg-muted"
            onClick={reset}
          >
            Show all blocks
          </button>
        </div>
      )}
    </>
  )
}
