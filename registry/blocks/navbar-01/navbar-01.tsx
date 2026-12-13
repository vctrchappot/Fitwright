import type { ReactNode } from "react"

import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { SectionShell } from "@/registry/blocks/section-shell/section-shell"

type Link = { label: string; href: string }

export type Navbar01Props = {
  id?: string
  label?: string
  brand?: Link
  mark?: ReactNode
  links?: readonly Link[]
  action?: Link | null
  tools?: ReactNode
}

export function Navbar01({
  id,
  label = "Main",
  brand = { label: "Relayline", href: "/" },
  mark = (
    <svg
      viewBox="0 0 32 32"
      className="size-7 text-primary"
      fill="currentColor"
    >
      <path d="M0 22 10 5h6L6 22zm8 5L21 5h6L14 27zm9 0 9-15 6 10h-6l-3 5z" />
    </svg>
  ),
  links = [
    { label: "Overview", href: "#hero" },
    { label: "How it works", href: "#method" },
    { label: "Sample report", href: "#report" },
  ],
  action = { label: "Get started", href: "/signup" },
  tools,
}: Navbar01Props) {
  return (
    <SectionShell
      as="nav"
      spacing="none"
      id={id}
      aria-label={label}
      className="border-b py-3"
      contentClassName="items-center gap-x-2 gap-y-2"
    >
      <a
        className="col-span-6 flex w-fit items-center gap-2 font-heading text-xl font-semibold tracking-heading md:col-span-3"
        href={brand.href}
      >
        {mark && <span aria-hidden="true">{mark}</span>}
        {brand.label}
      </a>
      <ul className="order-last col-span-full flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-sm font-medium tracking-copy text-muted-foreground md:order-none md:col-span-6 lg:gap-x-8">
        {links.map(({ label, href }) => (
          <li key={href}>
            <a
              className="inline-flex min-h-8 items-center underline-offset-4 hover:text-foreground hover:underline"
              href={href}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
      <div className="col-span-6 flex flex-wrap items-center justify-end gap-2 md:col-span-3">
        {tools}
        {action && (
          <a
            href={action.href}
            className={cn(
              buttonVariants({
                className:
                  "h-10 px-4 underline-offset-4 hover:bg-primary hover:underline motion-reduce:transition-none",
              })
            )}
          >
            {action.label}
          </a>
        )}
      </div>
    </SectionShell>
  )
}
