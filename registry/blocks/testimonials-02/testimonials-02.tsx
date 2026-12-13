import type { ReactNode } from "react"
import { customerMarks } from "@/registry/blocks/customer-marks/customer-marks"
import { SectionShell } from "@/registry/blocks/section-shell/section-shell"

export type Testimonials02Props = {
  id?: string
  company?: string
  mark?: ReactNode
  quote?: string
  author?: string
  role?: string
}
export function Testimonials02({
  id = "customer",
  company = "Formlane",
  mark = customerMarks.Formlane,
  quote = "We started with the checkout and the payments API. By the time we added our fiftieth monitor, everyone on support could read the same incident timeline.",
  author = "Maya Chen",
  role = "Engineering lead",
}: Testimonials02Props) {
  return (
    <SectionShell id={id} aria-label={company} className="border-y bg-muted/30">
      <figure className="col-span-full mx-auto grid w-full max-w-5xl gap-6 md:grid-cols-[1fr_3fr] md:gap-10">
        <div className="flex h-fit items-center gap-2 font-heading text-xl font-semibold tracking-heading md:mt-1">
          <span aria-hidden="true" className="text-primary">
            {mark}
          </span>
          {company}
        </div>
        <div className="grid gap-5">
          <blockquote className="font-heading text-2xl leading-snug font-medium tracking-heading text-pretty lg:text-3xl">
            “{quote}”
          </blockquote>
          <p className="text-sm leading-6 tracking-copy">
            <span className="font-semibold">{author}</span>
            <span className="ml-3 text-muted-foreground">{role}</span>
          </p>
        </div>
      </figure>
    </SectionShell>
  )
}
