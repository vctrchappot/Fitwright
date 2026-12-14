import { ArrowRight, BookOpen } from "lucide-react"
import type { ReactNode } from "react"

import { buttonVariants } from "@/components/ui/button"
import { Backdrop } from "@/registry/blocks/backdrop/backdrop"
import { Terminal } from "@/registry/blocks/micro-ui/micro-ui"
import { ProductFrame } from "@/registry/blocks/product-frame/product-frame"
import { Reveal } from "@/registry/blocks/reveal/reveal"
import { SectionHeader } from "@/registry/blocks/section-header/section-header"
import { SectionShell } from "@/registry/blocks/section-shell/section-shell"

type Action = { label: string; href: string }

export type Hero06Props = {
  id?: string
  eyebrow?: string | null
  title?: string
  description?: string
  primary?: Action | null
  secondary?: Action | null
  install?: { label: string; command: string } | null
  windowTitle?: string
  code?: ReactNode
}

export function Hero06({
  id = "hero",
  eyebrow = "Relayline CLI",
  title = "Monitoring you can keep in the repository",
  description = "Define checks next to your code, run them from 24 regions in one command and review alert rules in a pull request.",
  primary = { label: "Get started", href: "/docs/cli" },
  secondary = { label: "Read the docs", href: "/docs" },
  install = { label: "Install with npm", command: "npm install -g @relayline/cli" },
  windowTitle = "relay — zsh",
  code = <Terminal />,
}: Hero06Props) {
  return (
    <SectionShell
      id={id}
      className="overflow-clip"
      contentClassName="items-center lg:gap-x-12"
      backdrop={<Backdrop pattern="dots" focus="center" />}
    >
      <div className="col-span-full flex flex-col gap-7 lg:col-span-5">
        <Reveal>
          <SectionHeader
            heading="h1"
            eyebrow={eyebrow}
            title={title}
            description={description}
            className="[&_h1]:text-[clamp(2.375rem,5vw,4rem)]"
          />
        </Reveal>
        <Reveal step={1} className="flex flex-col gap-5">
          {install && (
            <div className="flex max-w-md flex-col gap-2">
              <span className="font-mono text-[0.6875rem] tracking-label text-muted-foreground uppercase">
                {install.label}
              </span>
              <code className="block overflow-x-auto rounded-lg border bg-muted/60 px-3.5 py-2.5 font-mono text-sm whitespace-nowrap">
                <span aria-hidden="true" className="text-muted-foreground select-none">
                  {"$ "}
                </span>
                {install.command}
              </code>
            </div>
          )}
          {(primary || secondary) && (
            <div className="flex flex-wrap gap-3 max-[380px]:flex-col">
              {primary && (
                <a
                  href={primary.href}
                  className={buttonVariants({ className: "group h-11 gap-2.5 px-5" })}
                >
                  {primary.label}
                  <ArrowRight
                    aria-hidden="true"
                    className="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5"
                  />
                </a>
              )}
              {secondary && (
                <a
                  href={secondary.href}
                  className={buttonVariants({
                    variant: "ghost",
                    className: "h-11 gap-2 px-4",
                  })}
                >
                  <BookOpen aria-hidden="true" className="size-4" />
                  {secondary.label}
                </a>
              )}
            </div>
          )}
        </Reveal>
      </div>
      {code && (
        <Reveal step={2} from="none" className="col-span-full min-w-0 lg:col-span-7">
          <ProductFrame variant="window" label={windowTitle} contentClassName="bg-card">
            {code}
          </ProductFrame>
        </Reveal>
      )}
    </SectionShell>
  )
}
