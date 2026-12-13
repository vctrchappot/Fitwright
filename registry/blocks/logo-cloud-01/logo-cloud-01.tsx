import type { ReactNode } from "react"

import { SectionShell } from "@/registry/blocks/section-shell/section-shell"

export type LogoCloud01Props = {
  id?: string
  caption?: string
  logos?: readonly { name: string; mark: ReactNode }[]
}

const customers = [
  { name: "Formlane", path: "M2 4h28l-6 6H2zm0 9h20l-6 6H2zm0 9h12l-6 6H2z" },
  {
    name: "Orbitalis",
    path: "M16 1a15 15 0 1 0 0 30 15 15 0 0 0 0-30Zm0 6a9 9 0 1 1 0 18 9 9 0 0 1 0-18Zm0 4 5 5-5 5-5-5Z",
  },
  { name: "Northrill", path: "M2 28V4h6l16 14V4h6v24h-6L8 14v14z" },
  {
    name: "Tessera",
    path: "m16 0 7 7-7 7-7-7zM7 9l7 7-7 7-7-7zm18 0 7 7-7 7-7-7zm-9 9 7 7-7 7-7-7z",
  },
].map(({ name, path }) => ({
  name,
  mark: (
    <svg
      viewBox="0 0 32 32"
      className="size-6 sm:size-7"
      fill="currentColor"
      fillRule="evenodd"
    >
      <path d={path} />
    </svg>
  ),
}))

export function LogoCloud01({
  id,
  caption = "Teams monitoring with Relayline",
  logos = customers,
}: LogoCloud01Props) {
  return (
    <SectionShell
      id={id}
      spacing="compact"
      className="border-y"
      contentClassName="items-center gap-y-6"
    >
      <p className="col-span-full text-center font-mono text-xs tracking-label text-muted-foreground uppercase lg:col-span-3 lg:text-left">
        {caption}
      </p>
      <ul className="col-span-full grid grid-cols-2 gap-y-6 sm:flex sm:flex-wrap sm:justify-evenly sm:gap-x-5 lg:col-span-9 lg:justify-between">
        {logos.map(({ name, mark }) => (
          <li
            key={name}
            className="flex items-center justify-center gap-2 font-heading text-lg font-semibold tracking-heading text-foreground/80 sm:text-xl"
          >
            <span aria-hidden="true">{mark}</span>
            {name}
          </li>
        ))}
      </ul>
    </SectionShell>
  )
}
