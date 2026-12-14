"use client"

import { useSyncExternalStore, useState } from "react"
import Link from "next/link"
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  Code2,
  ExternalLink,
  Eye,
  FileCode2,
  Monitor,
  Smartphone,
  Tablet,
} from "lucide-react"

import type { Item } from "@/lib/catalog"
import { catalog } from "@/lib/catalog"
import { presets } from "@/lib/presets"
import { CopyButton, Snippet, useOrigin } from "./copy"
import { Frame } from "./frame"
import { CommandSnippet } from "./package-manager"
import { Setup } from "./setup"
import { filterSuffix, updateOptions, useViewOptions } from "./view-options"

export type SourceFile = {
  path: string
  code: string
  html: string
  lines: number
}
type Neighbour = { title: string; path: string } | null

const sizes = [
  { width: 1440, icon: Monitor, label: "Desktop" },
  { width: 768, icon: Tablet, label: "Tablet" },
  { width: 390, icon: Smartphone, label: "Mobile" },
]

function subscribe(callback: () => void) {
  window.addEventListener("resize", callback)
  return () => window.removeEventListener("resize", callback)
}

function CodeView({ files }: { files: SourceFile[] }) {
  const [current, setCurrent] = useState(0)
  const file = files[current] ?? files[0]
  if (!file) return null
  return (
    <div className="grid min-h-0 md:grid-cols-[15rem_minmax(0,1fr)]">
      {files.length > 1 && (
        <ul
          aria-label="Files"
          className="flex gap-1 overflow-x-auto border-b p-2 md:flex-col md:border-r md:border-b-0"
        >
          {files.map((f, index) => (
            <li key={f.path}>
              <button
                type="button"
                aria-pressed={index === current}
                onClick={() => setCurrent(index)}
                className="flex w-full cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-left font-mono text-xs whitespace-nowrap text-muted-foreground hover:bg-muted hover:text-foreground aria-pressed:bg-muted aria-pressed:text-foreground"
              >
                <FileCode2 aria-hidden="true" className="size-3.5 shrink-0" />
                {f.path.split("/").pop()}
              </button>
            </li>
          ))}
        </ul>
      )}
      <div className={files.length > 1 ? "min-w-0" : "min-w-0 md:col-span-2"}>
        <div className="flex h-11 items-center justify-between gap-3 border-b bg-muted/40 pr-1.5 pl-4">
          <span className="truncate font-mono text-xs text-muted-foreground">
            {file.path}
          </span>
          <span className="flex items-center gap-2">
            <span className="font-mono text-xs text-muted-foreground max-sm:hidden">
              {file.lines} lines
            </span>
            <CopyButton
              compact
              value={file.code}
              label={`Copy ${file.path.split("/").pop()}`}
            />
          </span>
        </div>
        <div
          tabIndex={0}
          aria-label={`Source of ${file.path}`}
          data-line-numbers
          className="max-h-[70vh] overflow-auto bg-card py-4 font-mono text-[13px] leading-6 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
          dangerouslySetInnerHTML={{ __html: file.html }}
        />
      </div>
    </div>
  )
}

export function Detail({
  item,
  files,
  previous,
  next,
}: {
  item: Item
  files: SourceFile[]
  previous: Neighbour
  next: Neighbour
}) {
  const autoWidth = useSyncExternalStore(
    subscribe,
    () => (innerWidth < 640 ? 390 : innerWidth < 1024 ? 768 : 1440),
    () => 1440
  )
  const options = useViewOptions()
  const view = options.get("view") === "code" ? "code" : "preview"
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
  const dependencies = item.registryDependencies.map((dep) => {
    const name = dep.replace("@fitwright/", "")
    const listed = catalog.find((i) => i.name === name)
    return {
      label: name,
      href: listed
        ? listed.path
        : dep.startsWith("@fitwright/")
          ? `/r/${name}.json`
          : `https://ui.shadcn.com/docs/components/${name}`,
      kind: dep.startsWith("@fitwright/") ? "Fitwright" : "shadcn/ui",
    }
  })
  const tabs = [
    { value: "preview", label: "Preview", icon: Eye },
    { value: "code", label: "Code", icon: Code2 },
  ] as const

  return (
    <main className="mx-auto max-w-[90rem] px-gutter py-6 sm:py-8">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm tracking-copy text-muted-foreground">
        {suffix && !template && (
          <Link
            href={"/blocks" + suffix}
            className="inline-flex items-center gap-1.5 text-foreground hover:underline"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            Back to results
          </Link>
        )}
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link
                className="hover:text-foreground"
                href={template ? "/templates" : "/blocks"}
              >
                {template ? "All templates" : "Blocks"}
              </Link>
            </li>
            {!template && (
              <>
                <ChevronRight aria-hidden="true" className="size-3.5" />
                <li>
                  <Link
                    className="hover:text-foreground"
                    href={`/blocks?category=${encodeURIComponent(item.category)}`}
                  >
                    {item.category}
                  </Link>
                </li>
              </>
            )}
            <ChevronRight aria-hidden="true" className="size-3.5" />
            <li aria-current="page" className="text-foreground">
              {item.title}
            </li>
          </ol>
        </nav>
      </div>

      <div className="mt-5 mb-7 flex flex-wrap items-end justify-between gap-5">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="font-heading text-3xl font-[550] tracking-heading sm:text-4xl">
              {item.title}
            </h1>
            {item.isNew && (
              <span className="rounded-md bg-primary px-2 py-0.5 text-xs font-medium text-primary-foreground">
                New
              </span>
            )}
          </div>
          <p className="mt-2 max-w-2xl tracking-copy text-pretty text-muted-foreground">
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

      <div className="overflow-hidden rounded-xl border shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b bg-card p-2 sm:p-2.5">
          <div className="flex flex-wrap items-center gap-2 max-sm:grow">
            <div
              role="tablist"
              aria-label="View"
              className="flex rounded-lg bg-muted p-0.5"
              onKeyDown={(event) => {
                if (event.key !== "ArrowLeft" && event.key !== "ArrowRight")
                  return
                const target = view === "preview" ? "code" : "preview"
                updateOptions({ view: target === "preview" ? "" : target })
                document.getElementById(`tab-${target}`)?.focus()
              }}
            >
              {tabs.map(({ value, label, icon: Icon }) => (
                <button
                  key={value}
                  id={`tab-${value}`}
                  type="button"
                  role="tab"
                  aria-selected={view === value}
                  aria-controls={`panel-${value}`}
                  tabIndex={view === value ? 0 : -1}
                  onClick={() =>
                    updateOptions({ view: value === "preview" ? "" : value })
                  }
                  className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-md px-3 text-sm font-medium text-muted-foreground hover:text-foreground aria-selected:bg-background aria-selected:text-foreground aria-selected:ring-1 aria-selected:ring-border"
                >
                  <Icon aria-hidden="true" className="size-4" />
                  {label}
                </button>
              ))}
            </div>
            {view === "preview" && (
              <select
                aria-label="Preview preset"
                className="h-9 cursor-pointer rounded-lg border bg-background px-2.5 text-sm tracking-copy shadow-card max-sm:grow"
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
            )}
            {view === "preview" && table && (
              <select
                aria-label="Monitor table state"
                className="h-9 cursor-pointer rounded-lg border bg-background px-2.5 text-sm tracking-copy shadow-card max-sm:grow"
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
          {view === "preview" ? (
            <div className="flex items-center justify-between gap-3 max-sm:grow">
              <div className="flex items-center gap-1">
                {sizes.map(({ icon: Icon, width: w, label }) => (
                  <button
                    key={w}
                    type="button"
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
          ) : (
            <span className="pr-2 font-mono text-xs text-muted-foreground">
              {files.length} {files.length === 1 ? "file" : "files"}
            </span>
          )}
        </div>
        <div
          id="panel-preview"
          role="tabpanel"
          aria-labelledby="tab-preview"
          hidden={view !== "preview"}
          tabIndex={0}
          className="gallery-canvas grid max-h-[78vh] min-h-52 items-center overflow-y-auto p-3 sm:p-6"
        >
          <Frame
            name={item.name}
            title={item.title}
            width={width}
            preset={preset}
            state={table ? state : undefined}
          />
        </div>
        <div
          id="panel-code"
          role="tabpanel"
          aria-labelledby="tab-code"
          hidden={view !== "code"}
        >
          <CodeView files={files} />
        </div>
      </div>

      <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-16">
        <section id="install" className="min-w-0 scroll-mt-24">
          <h2 className="font-heading text-2xl font-semibold tracking-heading">
            Installation
          </h2>
          <p className="mt-2 text-sm leading-6 tracking-copy text-muted-foreground">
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
          <ol className="mt-6 flex flex-col gap-8 border-l pl-6 [counter-reset:step]">
            <li className="relative flex min-w-0 flex-col gap-3 [counter-increment:step] before:absolute before:top-0 before:-left-[2.3rem] before:grid before:size-6 before:place-items-center before:rounded-lg before:border before:bg-background before:font-mono before:text-xs before:content-[counter(step)]">
              <h3 className="text-sm font-medium">Set up Fitwright once</h3>
              <details className="rounded-xl border bg-card text-sm shadow-card">
                <summary className="cursor-pointer px-4 py-3 font-medium">
                  First install? Set up Fitwright
                </summary>
                <div className="grid min-w-0 grid-cols-1 gap-3 px-4 pb-4 text-muted-foreground">
                  <p>
                    Merge the registry entry into <code>components.json</code>.
                  </p>
                  <Setup />
                  <p>
                    Install the preview preset once. Review changes to your
                    global styles and fonts.
                  </p>
                  <CommandSnippet
                    args={`@fitwright/preset-${preset}`}
                    label="Copy preset command"
                  />
                </div>
              </details>
            </li>
            <li className="relative flex min-w-0 flex-col gap-3 [counter-increment:step] before:absolute before:top-0 before:-left-[2.3rem] before:grid before:size-6 before:place-items-center before:rounded-lg before:border before:bg-background before:font-mono before:text-xs before:content-[counter(step)]">
              <h3 className="text-sm font-medium">Install {item.name}</h3>
              <CommandSnippet
                args={`@fitwright/${item.name}`}
                label="Copy install command"
              />
            </li>
            <li className="relative flex min-w-0 flex-col gap-3 [counter-increment:step] before:absolute before:top-0 before:-left-[2.3rem] before:grid before:size-6 before:place-items-center before:rounded-lg before:border before:bg-background before:font-mono before:text-xs before:content-[counter(step)]">
              <h3 className="text-sm font-medium">Use in your page</h3>
              <Snippet
                value={item.usage}
                label="Copy usage"
                title="app/page.tsx"
              />
            </li>
          </ol>
        </section>
        <aside className="flex min-w-0 flex-col gap-6 text-sm tracking-copy lg:pt-11">
          <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 rounded-xl border p-5 shadow-card">
            <dt className="text-muted-foreground">Category</dt>
            <dd>{item.category}</dd>
            <dt className="text-muted-foreground">Component</dt>
            <dd className="truncate font-mono text-xs leading-5">
              {item.component}
            </dd>
            <dt className="text-muted-foreground">Files</dt>
            <dd>{files.length}</dd>
            <dt className="text-muted-foreground">Registry</dt>
            <dd>
              <a href={item.source} className="underline underline-offset-4">
                View registry JSON
              </a>
            </dd>
          </dl>
          {dependencies.length > 0 && (
            <div className="flex flex-col gap-3">
              <h2 className="font-mono text-[0.6875rem] tracking-label text-muted-foreground uppercase">
                Installs with it
              </h2>
              <ul className="flex flex-wrap gap-2">
                {dependencies.map((dep) => (
                  <li key={dep.label}>
                    <a
                      href={dep.href}
                      title={dep.kind}
                      className="inline-flex items-center gap-1.5 rounded-md border bg-card px-2 py-1 font-mono text-xs hover:bg-muted"
                    >
                      {dep.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>

      {(previous || next) && (
        <nav
          aria-label="More blocks"
          className="mt-16 grid gap-4 border-t pt-8 sm:grid-cols-2"
        >
          {previous ? (
            <Link
              href={previous.path}
              className="group flex flex-col gap-1 rounded-xl border p-4 shadow-card hover:bg-muted/50"
            >
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <ArrowLeft aria-hidden="true" className="size-3.5" /> Previous
              </span>
              <span className="font-medium">{previous.title}</span>
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link
              href={next.path}
              className="group flex flex-col items-end gap-1 rounded-xl border p-4 text-right shadow-card hover:bg-muted/50"
            >
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                Next <ArrowRight aria-hidden="true" className="size-3.5" />
              </span>
              <span className="font-medium">{next.title}</span>
            </Link>
          )}
        </nav>
      )}
    </main>
  )
}
