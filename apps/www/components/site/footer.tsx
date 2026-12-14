import Link from "next/link"

import { Logo } from "./header"

const columns: Record<string, [string, string][]> = {
  Library: [
    ["Blocks", "/blocks"],
    ["Templates", "/templates"],
    ["Theme presets", "/specimen"],
    ["Live demo", "/demo"],
  ],
  Docs: [
    ["Get started", "/docs"],
    ["Styling", "/docs#styling"],
    ["AI tools", "/docs#agents"],
  ],
  "For agents": [
    ["llms.txt", "/llms.txt"],
    ["Catalogue JSON", "/catalog.json"],
    ["shadcn registry", "/r/registry.json"],
  ],
}

export function Footer() {
  return (
    <footer className="mt-24 border-t bg-muted/30">
      <div className="mx-auto grid max-w-[90rem] gap-10 px-gutter py-12 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
        <div className="flex max-w-xs flex-col gap-3">
          <Logo />
          <p className="text-sm leading-relaxed tracking-copy text-muted-foreground">
            Editable React blocks for shadcn/ui. Installed with the shadcn CLI,
            styled with your tokens, owned by you.
          </p>
        </div>
        {Object.entries(columns).map(([title, links]) => (
          <div
            key={title}
            className="flex flex-col gap-3 text-sm tracking-copy"
          >
            <h2 className="font-mono text-[0.6875rem] tracking-label text-muted-foreground uppercase">
              {title}
            </h2>
            <ul className="flex flex-col gap-2">
              {links.map(([label, href]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="hover:underline hover:underline-offset-4"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </footer>
  )
}
