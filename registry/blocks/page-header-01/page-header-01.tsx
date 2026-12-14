import type { ReactNode } from "react"
import { SectionShell } from "@/registry/blocks/section-shell/section-shell"

export type PageHeader01Props = {
  id?: string
  title?: string
  description?: string
  actions?: ReactNode
}
export function PageHeader01({
  id = "overview",
  title = "Overview",
  description = "Production · Last 24 hours",
  actions,
}: PageHeader01Props) {
  return (
    <SectionShell spacing="none" id={id} className="pt-7 pb-6 sm:pt-9">
      <div className="col-span-full flex flex-wrap items-center justify-between gap-4">
        <div className="grid gap-1.5">
          <h1 className="font-heading text-3xl font-semibold tracking-heading">
            {title}
          </h1>
          {description && (
            <p className="text-sm tracking-copy text-muted-foreground">
              {description}
            </p>
          )}
        </div>
        {actions}
      </div>
    </SectionShell>
  )
}
