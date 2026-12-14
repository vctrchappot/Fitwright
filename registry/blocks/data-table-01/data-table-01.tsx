"use client"

import { useState, type ReactNode } from "react"
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  CheckCircle2,
  PauseCircle,
  Search,
  CircleAlert,
  Globe,
} from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { SectionShell } from "@/registry/blocks/section-shell/section-shell"

export type Monitor = {
  name: string
  host: string
  latency: number
  uptime: string
  paused?: boolean
}
export type DataTable01Props = {
  id?: string
  title?: string
  rows?: readonly Monitor[]
  search?: string
  empty?: string
  state?: "ready" | "loading" | "error"
  loadingLabel?: string
  errorLabel?: string
  noRows?: string
  clearLabel?: string
  recovery?: ReactNode
  columns?: readonly [string, string, string, string]
  healthy?: string
  paused?: string
  unit?: string
}
export const sampleMonitors: readonly Monitor[] = [
  { name: "Checkout", host: "pay.example.com", latency: 206, uptime: "99.92%" },
  {
    name: "Public API",
    host: "api.example.com",
    latency: 184,
    uptime: "99.98%",
  },
  { name: "Website", host: "www.example.com", latency: 112, uptime: "100%" },
  {
    name: "Account portal",
    host: "app.example.com",
    latency: 221,
    uptime: "100%",
  },
  {
    name: "Documentation",
    host: "docs.example.com",
    latency: 97,
    uptime: "100%",
  },
]
export function DataTable01({
  id = "monitors",
  title = "Monitors",
  search = "Find a monitor",
  empty = "No matching monitors",
  state = "ready",
  loadingLabel = "Loading monitors",
  errorLabel = "Monitors couldn’t be loaded",
  noRows = "No monitors yet",
  clearLabel = "Clear search",
  recovery,
  columns = ["Endpoint", "Status", "Uptime", "Latency"],
  healthy = "Online",
  paused = "Paused",
  unit = "ms",
  rows = sampleMonitors,
}: DataTable01Props) {
  const [query, setQuery] = useState("")
  const [sort, setSort] = useState<"ascending" | "descending" | "none">("none")
  const visible = rows.filter((r) =>
    (r.name + " " + r.host).toLowerCase().includes(query.trim().toLowerCase())
  )
  if (sort !== "none")
    visible.sort(
      (a, b) => (a.latency - b.latency) * (sort === "ascending" ? 1 : -1)
    )
  const ready = state === "ready"
  const Icon =
    sort === "none" ? ArrowUpDown : sort === "ascending" ? ArrowUp : ArrowDown
  return (
    <SectionShell spacing="none" id={id} className="pb-8">
      <div className="col-span-full min-w-0 overflow-hidden rounded-xl border bg-card text-card-foreground shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-3 p-5 xl:px-6">
          <h2 className="flex items-center gap-2 font-heading text-lg font-semibold tracking-heading">
            {title}
            <span className="rounded-md bg-muted px-2 py-0.5 font-mono text-xs font-medium text-muted-foreground tabular-nums">
              {ready ? visible.length : "—"}
            </span>
          </h2>
          <div className="relative w-full sm:w-52">
            <Search
              aria-hidden="true"
              className="absolute top-2.5 left-3 size-4 text-muted-foreground"
            />
            <Input
              type="search"
              aria-label={search}
              placeholder={search}
              disabled={!ready || rows.length === 0}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="h-9 pl-9 motion-reduce:transition-none"
            />
          </div>
        </div>
        <table
          aria-label={title}
          className="w-full text-left text-sm tracking-copy"
        >
          <thead className="border-y bg-muted/40 text-xs text-muted-foreground">
            <tr>
              <th scope="col" className="px-4 font-medium xl:px-6">
                {columns[0]}
              </th>
              <th scope="col" className="font-medium">
                {columns[1]}
              </th>
              <th
                scope="col"
                className="hidden text-right font-medium sm:table-cell"
              >
                {columns[2]}
              </th>
              <th
                scope="col"
                aria-sort={sort}
                className="pr-2 text-right font-medium xl:pr-4"
              >
                <Button
                  disabled={!ready || !visible.length}
                  type="button"
                  variant="ghost"
                  className="my-1 h-8 gap-1 px-2 text-xs motion-reduce:transition-none"
                  onClick={() =>
                    setSort(sort === "ascending" ? "descending" : "ascending")
                  }
                >
                  {columns[3]}
                  <Icon className="size-3.5" />
                </Button>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {ready &&
              visible.map((row) => (
                <tr key={row.host} className="hover:bg-muted/30">
                  <th
                    scope="row"
                    className="max-w-32 px-4 py-3.5 font-medium wrap-anywhere xl:px-6"
                  >
                    {row.name}
                    <span className="block text-xs font-normal text-muted-foreground">
                      {row.host}
                    </span>
                    <span className="block font-mono text-xs font-normal text-muted-foreground tabular-nums sm:hidden">
                      {columns[2]} {row.uptime}
                    </span>
                  </th>
                  <td>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium">
                      {row.paused ? (
                        <PauseCircle className="size-4 text-muted-foreground" />
                      ) : (
                        <CheckCircle2 className="size-4 text-chart-2" />
                      )}
                      {row.paused ? paused : healthy}
                    </span>
                  </td>
                  <td className="hidden text-right font-mono text-xs tabular-nums sm:table-cell">
                    {row.uptime}
                  </td>
                  <td className="pr-4 text-right font-mono text-xs tabular-nums xl:pr-6">
                    {row.latency} {unit}
                  </td>
                </tr>
              ))}
            {(!ready || !visible.length) && (
              <tr>
                <td colSpan={4} className="p-0">
                  {state === "loading" ? (
                    <div role="status">
                      <span className="sr-only">{loadingLabel}</span>
                      {Array.from({ length: 5 }, (_, i) => (
                        <div
                          key={i}
                          aria-hidden="true"
                          className="flex h-16 items-center justify-between gap-4 border-b px-5 last:border-0 motion-safe:animate-pulse"
                        >
                          <span className="h-3 w-1/4 rounded-md bg-muted" />
                          <span className="h-3 w-1/6 rounded-md bg-muted" />
                          <span className="hidden h-3 w-1/6 rounded-md bg-muted sm:block" />
                          <span className="h-3 w-1/6 rounded-md bg-muted" />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="flex min-h-80 flex-col items-center justify-center gap-3 p-6 text-center">
                      <span
                        className="grid size-11 place-items-center rounded-xl border bg-muted/40 text-muted-foreground"
                        aria-hidden="true"
                      >
                        {state === "error" ? (
                          <CircleAlert />
                        ) : rows.length ? (
                          <Search />
                        ) : (
                          <Globe />
                        )}
                      </span>
                      <p
                        role={state === "error" ? "alert" : "status"}
                        className="font-medium tracking-copy"
                      >
                        {state === "error"
                          ? errorLabel
                          : rows.length
                            ? empty
                            : noRows}
                      </p>
                      {ready && rows.length > 0 ? (
                        <Button
                          variant="outline"
                          type="button"
                          onClick={() => setQuery("")}
                          className="motion-reduce:transition-none"
                        >
                          {clearLabel}
                        </Button>
                      ) : (
                        recovery
                      )}
                    </div>
                  )}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </SectionShell>
  )
}
