"use client"
import type { ComponentProps } from "react"
import { ArrowDownToLine } from "lucide-react"
import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"
import { Sidebar01 } from "@/registry/blocks/sidebar-01/sidebar-01"
import { PageHeader01 } from "@/registry/blocks/page-header-01/page-header-01"
import { KpiRow01 } from "@/registry/blocks/kpi-row-01/kpi-row-01"
import { ChartCard01 } from "@/registry/blocks/chart-card-01/chart-card-01"
import {
  DataTable01,
  sampleMonitors,
} from "@/registry/blocks/data-table-01/data-table-01"

export type DashboardProps = {
  sidebar?: Omit<ComponentProps<typeof Sidebar01>, "children">
  header?: Omit<ComponentProps<typeof PageHeader01>, "id">
  metrics?: ComponentProps<typeof KpiRow01>
  chart?: Omit<ComponentProps<typeof ChartCard01>, "id">
  monitors?: Omit<ComponentProps<typeof DataTable01>, "id">
  exportLabel?: string
}

export function Dashboard({
  sidebar,
  header,
  metrics,
  chart,
  monitors,
  exportLabel = "Export report",
}: DashboardProps) {
  const rows = monitors?.rows ?? sampleMonitors
  const report =
    (!monitors?.state || monitors.state === "ready") && rows.length
      ? JSON.stringify(rows, null, 2)
      : null
  return (
    <Sidebar01 {...sidebar}>
      <PageHeader01
        actions={
          report && (
            <a
              className={cn(
                buttonVariants({ variant: "outline" }),
                "h-9 gap-2 px-3 text-sm motion-reduce:transition-none"
              )}
              download="monitors.json"
              href={
                "data:application/json;charset=utf-8," +
                encodeURIComponent(report)
              }
            >
              <ArrowDownToLine />
              {exportLabel}
            </a>
          )
        }
        {...header}
        id="overview"
      />
      <KpiRow01 {...metrics} />
      <ChartCard01 {...chart} id="performance" />
      <DataTable01 {...monitors} rows={rows} id="monitors" />
    </Sidebar01>
  )
}
