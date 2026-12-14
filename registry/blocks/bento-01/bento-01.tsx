import type { ReactNode } from "react"

import { SectionShell } from "@/registry/blocks/section-shell/section-shell"
import { SectionHeader } from "@/registry/blocks/section-header/section-header"

type Service = { title: string; description: string; illustration?: ReactNode }
export type Bento01Props = {
  id?: string
  eyebrow?: string
  title?: string
  services?: readonly [Service, Service, Service]
}

function FloorPlan() {
  return (
    <svg
      viewBox="0 0 440 212"
      aria-hidden="true"
      className="mx-auto w-full max-w-lg text-foreground"
      stroke="currentColor"
      fill="none"
    >
      <path
        d="M44 18H396M44 10v16m352-16v16M22 42v144M14 42h16m-16 144h16"
        opacity=".6"
      />
      <path
        d="M44 186V42H396V186H292V108H148V186ZM148 42v31m0 22v13m144-66v31m0 22v13M44 114h64m24 0h16m144 0h64m24 0h16"
        strokeWidth="5"
      />
      <path d="M148 73h22a22 22 0 0 1-22 22M292 73h-22a22 22 0 0 0 22 22M108 114v24a24 24 0 0 0 24-24M356 114v24a24 24 0 0 0 24-24" />
      <path d="M52 52h48v46H52zM52 60h10v13H52m0 5h10v13H52M306 52h80v15h-80zM306 78h56v15h-56zM180 58h80v32h-80z" />
      <path d="M174 128h92v46h-92Z" fill="currentColor" fillOpacity=".12" />
      {Array.from({ length: 8 }, (_, i) => (
        <path key={i} d={`M${183 + 10 * i} 128v46`} opacity=".35" />
      ))}
      <circle cx="220" cy="74" r="8" />
      <circle cx="77" cy="154" r="15" />
      <circle cx="363" cy="154" r="15" />
    </svg>
  )
}

export function Bento01({
  id = "services",
  eyebrow = "Our services",
  title = "From floor plan to finish",
  services = [
    {
      title: "New homes",
      description:
        "We study the site, test different layouts and guide your project through planning and construction.",
      illustration: <FloorPlan />,
    },
    {
      title: "Extensions",
      description:
        "Open up a dark kitchen or add a garden room while keeping the original character of your home.",
    },
    {
      title: "Interiors",
      description:
        "We detail the joinery, lighting and finishes so every room works as part of the whole.",
    },
  ],
}: Bento01Props) {
  return (
    <SectionShell id={id} contentClassName="md:gap-y-10">
      <SectionHeader title={title} eyebrow={eyebrow} />
      <div className="col-span-full grid gap-4 md:grid-cols-2 md:gap-x-8 lg:gap-x-14">
        {services.map(({ title, description, illustration }, index) => (
          <article
            key={title}
            className="flex min-w-0 flex-col justify-center gap-3 border-t py-6 wrap-anywhere first:rounded-lg first:border-0 first:bg-muted/50 first:px-6 md:first:row-span-2 lg:py-8 lg:first:px-8"
          >
            {illustration && (
              <div className="mb-3" aria-hidden="true">
                {illustration}
              </div>
            )}
            <span className="font-mono text-xs text-muted-foreground tabular-nums">
              0{index + 1}
            </span>
            <h3 className="font-heading text-2xl font-semibold tracking-heading">
              {title}
            </h3>
            <p className="max-w-prose leading-relaxed tracking-copy text-pretty text-muted-foreground">
              {description}
            </p>
          </article>
        ))}
      </div>
    </SectionShell>
  )
}
