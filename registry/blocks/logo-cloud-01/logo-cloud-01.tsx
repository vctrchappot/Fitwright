import type { ReactNode } from "react"

import { customerMarks } from "@/registry/blocks/customer-marks/customer-marks"
import { SectionShell } from "@/registry/blocks/section-shell/section-shell"

export type LogoCloud01Props = {
  id?: string
  caption?: string
  logos?: readonly { name: string; mark: ReactNode }[]
}

const customers = Object.entries(customerMarks).map(([name, mark]) => ({
  name,
  mark,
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
      contentClassName="items-center gap-y-5"
    >
      <p className="col-span-full text-center font-mono text-xs tracking-label text-muted-foreground uppercase lg:col-span-3 lg:text-left">
        {caption}
      </p>
      <ul className="col-span-full grid grid-cols-2 gap-x-3 gap-y-5 sm:flex sm:flex-wrap sm:justify-evenly sm:gap-x-5 lg:col-span-9 lg:justify-between">
        {logos.map(({ name, mark }) => (
          <li
            key={name}
            className="flex items-center justify-center gap-2 font-heading text-base font-semibold tracking-heading text-foreground/80 sm:text-xl"
          >
            <span aria-hidden="true">{mark}</span>
            {name}
          </li>
        ))}
      </ul>
    </SectionShell>
  )
}
