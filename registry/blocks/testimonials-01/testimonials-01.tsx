import type { ReactNode } from "react"

import { customerMarks } from "@/registry/blocks/customer-marks/customer-marks"
import { SectionShell } from "@/registry/blocks/section-shell/section-shell"

export type Testimonials01Props = {
  id?: string
  label?: string
  stories?: readonly {
    company: string
    mark?: ReactNode
    quote: string
    author: string
    role: string
  }[]
}

export function Testimonials01({
  id = "stories",
  label = "Customer stories",
  stories = [
    {
      company: "Formlane",
      mark: customerMarks.Formlane,
      quote:
        "Our checkout looked fine from London. The Singapore check caught a timeout we couldn’t reproduce at home.",
      author: "Maya Chen",
      role: "Engineering lead",
    },
    {
      company: "Orbitalis",
      mark: customerMarks.Orbitalis,
      quote:
        "We used to get a page for every failed check. Now the first alert tells me which endpoint to look at.",
      author: "Jon Bell",
      role: "On-call engineer",
    },
  ],
}: Testimonials01Props) {
  return (
    <SectionShell id={id} aria-label={label} className="border-y">
      <div className="col-span-full grid divide-y md:grid-cols-2 md:divide-x md:divide-y-0">
        {stories.map(({ company, mark, quote, author, role }) => (
          <figure
            key={author}
            className="flex flex-col items-start gap-6 py-8 first:pt-0 last:pb-0 md:py-0 md:odd:pr-12 md:even:pl-12 lg:odd:pr-20 lg:even:pl-20"
          >
            <div className="flex items-center gap-2 font-heading text-xl font-semibold tracking-heading">
              {mark && (
                <span aria-hidden="true" className="text-primary">
                  {mark}
                </span>
              )}
              {company}
            </div>
            <blockquote className="grow text-xl leading-snug font-medium tracking-copy text-pretty lg:text-2xl">
              “{quote}”
            </blockquote>
            <figcaption className="text-sm leading-6 tracking-copy">
              <span className="block font-medium">{author}</span>
              <span className="text-muted-foreground">{role}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </SectionShell>
  )
}
