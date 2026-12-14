import type { ReactNode } from "react"

import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion"
import { SectionHeader } from "@/registry/blocks/section-header/section-header"
import { SectionShell } from "@/registry/blocks/section-shell/section-shell"

export type Faq01Props = {
  id?: string
  eyebrow?: string
  title?: string
  items?: readonly { question: string; answer: ReactNode }[]
}

export function Faq01({
  id = "faq",
  eyebrow = "FAQ",
  title = "Common questions",
  items = [
    {
      question: "What counts as one monitor?",
      answer:
        "One monitor checks one URL. Checking the same URL from several regions still counts as a single monitor.",
    },
    {
      question: "Do I need to install anything?",
      answer:
        "No. Enter a public URL and choose the response code you expect. Checks run from our network without an agent on your server.",
    },
    {
      question: "When will I receive an alert?",
      answer:
        "When a check fails, a second region repeats the request. We alert you if both checks fail and send a recovery notice when the endpoint responds again.",
    },
    {
      question: "Can I pause checks during maintenance?",
      answer:
        "Yes. Set a maintenance window for the affected monitors. Checks continue to run, but alerts pause until the window ends.",
    },
    {
      question: "How does annual billing work?",
      answer:
        "You pay once for twelve months at the cost of ten monthly payments. The yearly price on each plan is the full amount due.",
    },
  ],
}: Faq01Props) {
  return (
    <SectionShell id={id} className="border-t" contentClassName="gap-y-4">
      <SectionHeader
        className="lg:col-span-5 lg:pr-6"
        eyebrow={eyebrow}
        title={title}
      />
      <Accordion className="col-span-full min-w-0 motion-reduce:**:animate-none! lg:col-span-7">
        {items.map(({ question, answer }) => (
          <AccordionItem key={question} value={question}>
            <AccordionTrigger className="items-center gap-4 py-4 text-base tracking-copy hover:text-muted-foreground hover:no-underline motion-reduce:transition-none sm:py-5">
              {question}
            </AccordionTrigger>
            <AccordionContent className="max-w-prose pb-5 text-base leading-relaxed tracking-copy text-muted-foreground">
              {answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </SectionShell>
  )
}
