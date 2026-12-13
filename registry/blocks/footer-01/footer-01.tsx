import type { ReactNode } from "react"

import { SectionShell } from "@/registry/blocks/section-shell/section-shell"

type Link = { label: string; href: string }

export type Footer01Props = {
  id?: string
  brand?: Link
  mark?: ReactNode
  links?: readonly Link[]
  notice?: string
}

export function Footer01({
  id = "footer",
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
    { label: "How it works", href: "#method" },
    { label: "Pricing", href: "#pricing" },
    { label: "FAQ", href: "#faq" },
    { label: "Back to top", href: "#hero" },
  ],
  notice = "© 2026 Relayline",
}: Footer01Props) {
  return (
    <SectionShell
      id={id}
      as="footer"
      spacing="compact"
      contentClassName="items-center gap-y-4"
    >
      <a
        className="col-span-full flex w-fit items-center gap-2 font-heading text-xl font-semibold tracking-heading lg:col-span-3"
        href={brand.href}
      >
        {mark && <span aria-hidden="true">{mark}</span>}
        {brand.label}
      </a>
      <ul className="col-span-full flex flex-wrap gap-x-5 gap-y-2 text-sm tracking-copy text-muted-foreground lg:col-span-6 lg:justify-center">
        {links.map(({ label, href }) => (
          <li key={href}>
            <a
              className="inline-flex min-h-7 items-center underline-offset-4 hover:text-foreground hover:underline"
              href={href}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
      <p className="col-span-full text-sm text-muted-foreground lg:col-span-3 lg:text-right">
        {notice}
      </p>
    </SectionShell>
  )
}
