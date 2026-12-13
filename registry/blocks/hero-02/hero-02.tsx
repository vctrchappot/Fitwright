import type { ReactNode } from "react"

import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { SectionHeader } from "@/registry/blocks/section-header/section-header"
import { SectionShell } from "@/registry/blocks/section-shell/section-shell"

export type Hero02Props = {
  id?: string
  eyebrow?: string
  title?: string
  description?: string
  action?: { label: string; href: string } | null
  media?: ReactNode
}

// A courtyard house drawn in parallel projection.
function Courtyard() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 540 420"
      fill="none"
      stroke="currentColor"
      strokeLinejoin="round"
      className="w-full text-primary"
    >
      <g opacity=".16">
        {Array.from({ length: 23 }, (_, i) => (
          <path
            key={i}
            d={`M0 ${i * 24 - 140}l540 270 M0 ${i * 24 + 130}l540 -270`}
          />
        ))}
      </g>
      <path
        d="M38 260 270 144 502 260 270 376Z"
        fill="currentColor"
        fillOpacity=".12"
      />
      <path d="M38 252 270 136 502 252 270 368Z" className="fill-background" />
      <path d="M38 252v8l232 116 232-116v-8M270 368v8" />
      <g strokeDasharray="4 5" opacity=".6">
        <path d="M70 286V104M270 396V28M470 286V104" />
      </g>
      <g className="fill-background" strokeWidth="1.5">
        <path d="M70 252V164L270 64 470 164V252L406 284 270 216 134 284Z" />
        <path d="M134 284V196L270 128V216Z" />
        <path d="M270 128 406 196V284L270 216Z" />
        <path d="M70 164 270 64 470 164 406 196 270 128 134 196Z" />
      </g>
      <path
        d="M70 164 134 196V284L70 252ZM270 128 406 196V284L270 216Z"
        fill="currentColor"
        fillOpacity=".18"
      />
      <path
        d="M134 196 270 128V216L134 284Z"
        fill="currentColor"
        fillOpacity=".68"
      />
      <g className="stroke-background">
        {Array.from({ length: 7 }, (_, i) => (
          <path key={i} d={`M${151 + i * 17} ${187.5 - i * 8.5}v88`} />
        ))}
      </g>
      {Array.from({ length: 15 }, (_, i) => (
        <path
          key={i}
          d={`M${74 + i * 4} ${166 + i * 2}v88 M${410 + i * 4} ${194 - i * 2}v88`}
          opacity=".7"
        />
      ))}
      <path d="M270 128 406 196V210L270 142Z" fill="currentColor" />
      {Array.from({ length: 7 }, (_, i) => (
        <path key={i} d={`M${287 + i * 17} ${150.5 + i * 8.5}v74`} />
      ))}
      <path
        d="M55 162 270 54 485 162 406 202 270 134 134 202Z"
        className="fill-background"
        strokeWidth="2"
      />
      <path
        d="M55 162V154L270 46 485 154V162L406 202V194L270 126 134 194V202Z"
        fill="currentColor"
      />
      <path
        d="M55 154 270 46 485 154 406 194 270 126 134 194Z"
        className="fill-background"
        strokeWidth="1.5"
      />
      <path
        d="M81 154 270 59 459 154 406 181 270 113 134 181Z"
        fill="currentColor"
        fillOpacity=".07"
      />
      <path
        d="M178 133 236 104 216 94 158 123Z M310 101 330 91 388 120 368 130Z"
        fill="currentColor"
      />
      <path
        d="M192 285 269 247 347 286 270 324Z"
        fill="currentColor"
        fillOpacity=".1"
      />
      <path d="M192 285 270 324 347 286M192 293 270 332 347 294M192 301 270 340 347 302" />
    </svg>
  )
}

export function Hero02({
  id = "studio",
  eyebrow = "Residential architecture",
  title = "Homes shaped by light",
  description = "We design houses and extensions around the way daylight moves through your rooms, from the first sketch to the final fitting.",
  action = { label: "Explore our services", href: "#services" },
  media = <Courtyard />,
}: Hero02Props) {
  return (
    <SectionShell id={id} contentClassName="items-center">
      <div className="col-span-full min-w-0 lg:col-span-6">
        <SectionHeader
          heading="h1"
          eyebrow={eyebrow}
          title={title}
          description={description}
          className="max-w-xl [&_h1]:text-[clamp(2.75rem,5.6vw,4.75rem)]"
        />
        {action && (
          <a
            href={action.href}
            className={cn(
              buttonVariants({
                className:
                  "mt-7 h-11 gap-3 px-5 underline-offset-4 hover:bg-primary hover:underline motion-reduce:transition-none",
              })
            )}
          >
            {action.label}
            <span aria-hidden="true">↘</span>
          </a>
        )}
      </div>
      <div className="col-span-full min-w-0 overflow-hidden rounded-xl border bg-muted/30 lg:col-span-6">
        {media}
      </div>
    </SectionShell>
  )
}
