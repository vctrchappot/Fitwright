"use client"

import Link from "next/link"
import { useEffect, useRef } from "react"
import { filterSuffix, updateOptions, useViewOptions } from "./view-options"
import { ArrowUpRight, Search, X, LayoutGrid, Sparkles } from "lucide-react"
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
  const groups = [...new Set(items.map((i) => i.category))]
  const categories = [
    { label: "All blocks", count: items.length },
    { label: "New", count: items.filter((i) => i.isNew).length },
    ...groups.map((label) => ({
      label,
      count: items.filter((i) => i.category === label).length,
    })),
  ]
  const category =
    categories.find(({ label }) => label === options.get("category"))?.label ??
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
      search.current?.focus()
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
      (category === "All blocks" ||
        category === i.category ||
        (category === "New" && i.isNew)) &&
      [i.name, i.title, i.description, i.category]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase())
  )
  const searchBox = (
    <div className="flex h-9 items-center gap-2 rounded-lg border bg-card px-3 text-sm text-muted-foreground shadow-card focus-within:ring-2 focus-within:ring-ring">
      <Search aria-hidden="true" className="size-4 shrink-0" />
      <input
        type="search"
        ref={search}
        aria-keyshortcuts="/"
        aria-label="Search blocks"
        value={query}
        onChange={(e) => filter({ q: e.target.value })}
        className="min-w-0 flex-1 bg-transparent text-foreground outline-none placeholder:text-muted-foreground [&::-webkit-search-cancel-button]:hidden"
        placeholder="Filter blocks…"
      />
      {query ? (
        <button
          type="button"
          className="cursor-pointer"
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
          className="rounded-sm border bg-background px-1.5 font-mono text-xs"
        >
          /
        </kbd>
      )}
    </div>
  )
  return (
    <div
      id="blocks"
      className="scroll-mt-20 lg:grid lg:grid-cols-[13.5rem_minmax(0,1fr)] lg:gap-12"
    >
      <aside className="mb-6 lg:sticky lg:top-20 lg:mb-0 lg:self-start">
        <div className="flex flex-col gap-4">
          {searchBox}
          <div
            role="group"
            aria-label="Filter by category"
            className="-mx-gutter flex gap-1 overflow-x-auto px-gutter pb-1 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0"
          >
            {categories.map(({ label, count }) => (
              <button
                key={label}
                type="button"
                aria-pressed={label === category}
                onClick={() =>
                  filter({ category: label === "All blocks" ? "" : label })
                }
                className="flex h-9 shrink-0 cursor-pointer items-center gap-2.5 rounded-lg px-3 text-sm font-medium tracking-copy whitespace-nowrap text-muted-foreground hover:bg-muted hover:text-foreground aria-pressed:bg-secondary aria-pressed:text-foreground max-lg:border max-lg:aria-pressed:border-transparent lg:px-2.5"
              >
                {label === "All blocks" && (
                  <LayoutGrid aria-hidden="true" className="size-4" />
                )}
                {label === "New" && (
                  <Sparkles aria-hidden="true" className="size-4" />
                )}
                {label}
                <span
                  aria-hidden="true"
                  className="ml-auto font-mono text-xs text-muted-foreground tabular-nums"
                >
                  {count}
                </span>
              </button>
            ))}
          </div>
          <div className="hidden rounded-xl border bg-muted/40 p-4 text-sm tracking-copy lg:block">
            <p className="font-medium">Need a whole page?</p>
            <p className="mt-1 text-muted-foreground">
              Five templates combine these blocks into finished pages.
            </p>
            <Link
              href="/templates"
              className="mt-3 inline-flex items-center gap-1 font-medium hover:underline"
            >
              Browse templates{" "}
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </div>
      </aside>
      <div className="min-w-0">
        <div
          role="status"
          className="mb-5 flex min-h-6 items-center gap-3 text-sm tracking-copy text-muted-foreground"
        >
          <span>
            {visible.length} {visible.length === 1 ? "block" : "blocks"}
            {category !== "All blocks" && ` in ${category}`}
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
        <div className="grid gap-x-6 gap-y-9 md:grid-cols-2 lg:gap-x-8">
          {ordered.map((i) => (
            <article
              hidden={!visible.includes(i)}
              key={i.name}
              className="group relative min-w-0 scroll-mt-32 rounded-xl"
            >
              <div
                inert
                aria-hidden="true"
                className={`gallery-canvas pointer-events-none flex items-center overflow-hidden rounded-xl border px-[4%] shadow-card group-hover:border-foreground/20 motion-safe:transition-colors ${compact.has(i.name) ? "aspect-[2.5]" : "aspect-[1.55]"}`}
              >
                <Frame
                  name={i.name}
                  title={i.title}
                  thumbnail
                  width={previewWidths[i.name] ?? 1120}
                />
              </div>
              <div className="flex items-start justify-between gap-2 pt-3.5">
                <div className="min-w-0">
                  <h2 className="font-medium tracking-copy">
                    <Link
                      className="flex items-center gap-2 after:absolute after:inset-0 after:rounded-xl focus-visible:after:ring-2"
                      href={i.path + suffix}
                    >
                      {i.title}
                      {i.isNew && (
                        <span className="rounded-md bg-primary px-1.5 py-px text-[0.6875rem] font-medium text-primary-foreground">
                          New
                        </span>
                      )}
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-4 text-muted-foreground opacity-0 group-focus-within:opacity-100 group-hover:opacity-100 motion-safe:-translate-x-1 motion-safe:transition-[opacity,translate] motion-safe:group-hover:translate-x-0"
                      />
                    </Link>
                  </h2>
                  <p className="mt-0.5 truncate font-mono text-xs text-muted-foreground">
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
              type="button"
              className="mt-5 cursor-pointer rounded-lg border bg-card px-4 py-2 text-sm font-medium shadow-card hover:bg-muted"
              onClick={reset}
            >
              Show all blocks
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
