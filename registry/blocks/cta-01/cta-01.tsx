import { ArrowRight } from "lucide-react"
import type { ReactNode } from "react"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { SectionHeader } from "@/registry/blocks/section-header/section-header"
import { SectionShell } from "@/registry/blocks/section-shell/section-shell"

export type Cta01Props = {
  id?: string
  title?: string
  description?: string
  backdrop?: ReactNode
  action?: { label: string; href: string }
}

function Signal() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 360"
      preserveAspectRatio="none"
      fill="none"
      stroke="currentColor"
      className="pointer-events-none absolute inset-y-0 -left-[10%] -z-10 h-full w-[120%] text-primary sm:left-0 sm:w-full"
    >
      {[0, 1].map((side) => (
        <g
          key={side}
          transform={side ? "translate(1200 360) rotate(180)" : undefined}
        >
          {Array.from({ length: 32 }, (_, i) => (
            <path
              key={i}
              opacity={0.2 + i / 80}
              d={`M-10 ${40 + i * 7} C140 ${20 + i * 4} ${125 + i * 2} ${430 - i * 7} ${375 + i * 4} 380`}
            />
          ))}
        </g>
      ))}
    </svg>
  )
}

export function Cta01({
  id = "start",
  backdrop = <Signal />,
  title = "Monitor your first endpoint",
  description = "Start with five free monitors. No credit card required.",
  action = { label: "Get started free", href: "/signup" },
}: Cta01Props) {
  return (
    <SectionShell
      id={id}
      className="overflow-clip border-y bg-muted/30"
      backdrop={backdrop}
    >
      <SectionHeader
        align="center"
        title={title}
        description={description}
        className="mx-auto max-w-[80%] sm:max-w-[68%]"
      />
      <a
        href={action.href}
        className={cn(
          buttonVariants({
            className:
              "group col-span-full h-11 justify-self-center px-5 hover:bg-primary hover:brightness-95 motion-safe:transition-[background-color,filter] motion-reduce:transition-none",
          })
        )}
      >
        {action.label}
        <ArrowRight
          aria-hidden="true"
          className="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5"
        />
      </a>
    </SectionShell>
  )
}
