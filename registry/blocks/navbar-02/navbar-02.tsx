"use client"

import { useId, useRef, useState, type ReactNode } from "react"
import { Menu, X } from "lucide-react"
import { Button, buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { SectionShell } from "@/registry/blocks/section-shell/section-shell"

type Link = { label: string; href: string }
export type Navbar02Props = {
  id?: string
  label?: string
  brand?: Link
  mark?: ReactNode
  links?: readonly Link[]
  action?: Link | null
  menuLabel?: string
}

export function Navbar02({
  id = "navigation",
  label = "Main",
  brand = { label: "Relayline", href: "/" },
  mark = (
    <svg viewBox="0 0 32 32" className="size-7 fill-primary">
      <path d="M0 22 10 5h6L6 22zm8 5L21 5h6L14 27zm9 0 9-15 6 10h-6l-3 5z" />
    </svg>
  ),
  links = [
    { label: "Features", href: "#features" },
    { label: "Coverage", href: "#coverage" },
    { label: "Updates", href: "#updates" },
  ],
  action = { label: "Get started", href: "/signup" },
  menuLabel = "Menu",
}: Navbar02Props) {
  const [open, setOpen] = useState(false)
  const list = useId()
  const toggle = useRef<HTMLButtonElement>(null)
  return (
    <SectionShell
      as="nav"
      spacing="none"
      id={id}
      aria-label={label}
      className="py-4"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false)
          toggle.current?.focus()
        }
      }}
    >
      <div className="col-span-full flex flex-wrap items-center gap-x-2 gap-y-2 rounded-xl border bg-card p-2 text-card-foreground shadow-card sm:gap-x-5 sm:pl-4 lg:gap-x-8">
        <a
          href={brand.href}
          onClick={() => setOpen(false)}
          className="mr-auto flex items-center gap-2 font-heading text-base font-semibold tracking-heading sm:text-xl"
        >
          <span aria-hidden="true">{mark}</span>
          {brand.label}
        </a>
        <Button
          ref={toggle}
          type="button"
          variant="outline"
          aria-label={menuLabel}
          aria-expanded={open}
          aria-controls={list}
          onClick={() => setOpen(!open)}
          className="order-1 size-10 motion-reduce:transition-none md:hidden"
        >
          {open ? <X /> : <Menu />}
        </Button>
        <ul
          id={list}
          className={cn(
            "order-2 w-full flex-col border-t pt-2 md:order-none md:flex md:w-auto md:flex-row md:flex-wrap md:gap-x-4 md:border-0 md:pt-0 lg:gap-x-7",
            open ? "flex" : "hidden"
          )}
        >
          {links.map((link) => (
            <li key={link.href}>
              <a
                className="flex min-h-10 items-center rounded-md px-3 text-sm font-medium tracking-copy text-muted-foreground hover:bg-muted hover:text-foreground md:px-1"
                onClick={() => setOpen(false)}
                href={link.href}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        {action && (
          <a
            onClick={() => setOpen(false)}
            className={cn(
              buttonVariants(),
              "h-10 px-2 hover:bg-primary hover:brightness-95 motion-safe:transition-[background-color,filter] motion-reduce:transition-none sm:px-5"
            )}
            href={action.href}
          >
            {action.label}
          </a>
        )}
      </div>
    </SectionShell>
  )
}
