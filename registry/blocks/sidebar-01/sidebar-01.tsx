"use client"

import { useState, useRef, useId, type ReactNode } from "react"
import {
  Activity,
  LayoutDashboard,
  Globe,
  Menu,
  PanelLeft,
  X,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { SectionShell } from "@/registry/blocks/section-shell/section-shell"

export type Sidebar01Props = {
  brand?: string
  mark?: ReactNode
  label?: string
  menuLabel?: string
  collapseLabel?: string
  expandLabel?: string
  links?: readonly { label: string; href: string; icon?: ReactNode }[]
  account?: { name: string; email: string; initials: string } | null
  children?: ReactNode
}
export function Sidebar01({
  brand = "Relayline",
  mark = (
    <svg viewBox="0 0 32 32" className="size-7 fill-primary">
      <path d="M0 22 10 5h6L6 22zm8 5L21 5h6L14 27zm9 0 9-15 6 10h-6l-3 5z" />
    </svg>
  ),
  label = "Workspace",
  menuLabel = "Navigation",
  collapseLabel = "Collapse sidebar",
  expandLabel = "Expand sidebar",
  links = [
    { label: "Overview", href: "#overview", icon: <LayoutDashboard /> },
    { label: "Performance", href: "#performance", icon: <Activity /> },
    { label: "Monitors", href: "#monitors", icon: <Globe /> },
  ],
  account = { name: "Maya Chen", email: "maya@example.com", initials: "MC" },
  children,
}: Sidebar01Props) {
  const [open, setOpen] = useState(false)
  const [compact, setCompact] = useState(false)
  const [selected, setSelected] = useState(links[0]?.href)
  const id = useId()
  const toggle = useRef<HTMLButtonElement>(null)
  return (
    <SectionShell
      spacing="none"
      fullWidth
      contentClassName="flex flex-col lg:flex-row"
    >
      <nav
        aria-label={label}
        className={cn(
          "flex shrink-0 flex-col border-b bg-sidebar text-sidebar-foreground lg:border-r lg:border-b-0 motion-safe:lg:transition-[width] motion-safe:lg:duration-200 motion-safe:lg:ease-out",
          compact ? "lg:w-20" : "lg:w-56"
        )}
        onKeyDown={(e) => {
          if (e.key === "Escape" && open) {
            setOpen(false)
            toggle.current?.focus()
          }
        }}
      >
        <div
          className={cn(
            "flex items-center justify-between gap-2 px-5 py-4 lg:py-6",
            compact && "lg:flex-col"
          )}
        >
          <span className="flex items-center gap-2 font-heading text-xl font-semibold tracking-heading">
            <span aria-hidden="true">{mark}</span>
            <span className={compact ? "lg:sr-only" : undefined}>{brand}</span>
          </span>
          <Button
            variant="ghost"
            size="icon"
            className="hidden text-muted-foreground motion-reduce:transition-none lg:inline-flex"
            aria-label={compact ? expandLabel : collapseLabel}
            onClick={() => setCompact(!compact)}
          >
            <PanelLeft />
          </Button>
          <Button
            ref={toggle}
            variant="outline"
            size="icon"
            className="size-10 motion-reduce:transition-none lg:hidden"
            aria-label={menuLabel}
            aria-controls={id}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
        <div
          id={id}
          className={cn(
            "grow flex-col px-3 pb-4 lg:flex lg:pt-4",
            open ? "flex" : "hidden"
          )}
        >
          <p
            className={cn(
              "mb-3 px-3 font-mono text-xs tracking-label text-muted-foreground uppercase",
              compact && "lg:sr-only"
            )}
          >
            {label}
          </p>
          <ul className="mb-6 grid gap-1">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  title={link.label}
                  aria-current={selected === link.href ? "location" : undefined}
                  onClick={() => {
                    setOpen(false)
                    setSelected(link.href)
                  }}
                  className={cn(
                    "flex min-h-10 items-center gap-2.5 rounded-lg px-3 text-sm font-medium tracking-copy text-muted-foreground hover:bg-sidebar-accent hover:text-foreground aria-[current]:bg-sidebar-accent aria-[current]:text-sidebar-accent-foreground",
                    compact && "lg:justify-center"
                  )}
                >
                  <span aria-hidden="true" className="[&_svg]:size-4">
                    {link.icon ?? link.label.slice(0, 1)}
                  </span>
                  <span className={compact ? "lg:sr-only" : undefined}>
                    {link.label}
                  </span>
                </a>
              </li>
            ))}
          </ul>
          {account && (
            <div className="mt-auto flex items-center gap-3 border-t p-2 pt-4">
              <span
                aria-hidden="true"
                className="grid size-9 shrink-0 place-items-center rounded-lg border bg-card text-xs font-semibold shadow-card"
              >
                {account.initials}
              </span>
              <div
                className={cn("min-w-0 tracking-copy", compact && "lg:sr-only")}
              >
                <p className="truncate text-sm font-medium">{account.name}</p>
                <p className="truncate text-xs text-muted-foreground">
                  {account.email}
                </p>
              </div>
            </div>
          )}
        </div>
      </nav>
      <main className="min-w-0 grow">{children}</main>
    </SectionShell>
  )
}
