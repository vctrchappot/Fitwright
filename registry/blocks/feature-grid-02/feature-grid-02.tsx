import type { ReactNode } from "react"
import {
  BellRing,
  CalendarClock,
  Globe,
  History,
  RadioTower,
  Workflow,
} from "lucide-react"
import { SectionHeader } from "@/registry/blocks/section-header/section-header"
import { SectionShell } from "@/registry/blocks/section-shell/section-shell"

export type FeatureGrid02Props = {
  id?: string
  eyebrow?: string
  title?: string
  features?: readonly { icon?: ReactNode; title: string; description: string }[]
}
export function FeatureGrid02({
  id = "features",
  eyebrow = "Monitoring tools",
  title = "From the first check to recovery",
  features = [
    {
      icon: <Globe />,
      title: "Regional checks",
      description:
        "Check each URL from the cities where your customers connect.",
    },
    {
      icon: <RadioTower />,
      title: "Failure verification",
      description:
        "Repeat a failed request from a second region before anyone gets paged.",
    },
    {
      icon: <BellRing />,
      title: "Alert routing",
      description:
        "Send checkout alerts to the payments team and API alerts to engineering.",
    },
    {
      icon: <CalendarClock />,
      title: "Maintenance windows",
      description:
        "Pause notifications during a release while checks continue to run.",
    },
    {
      icon: <Workflow />,
      title: "Webhooks",
      description:
        "Open a ticket in your own system when an incident starts or ends.",
    },
    {
      icon: <History />,
      title: "Incident history",
      description:
        "Review failed requests and recovery times together after an outage.",
    },
  ],
}: FeatureGrid02Props) {
  return (
    <SectionShell id={id} contentClassName="md:gap-y-10">
      <SectionHeader title={title} eyebrow={eyebrow} />
      <ul className="col-span-full grid gap-px overflow-hidden rounded-xl border bg-border sm:grid-cols-2 lg:grid-cols-3">
        {features.map((item) => (
          <li
            key={item.title}
            className="min-w-0 bg-card p-6 wrap-anywhere text-card-foreground lg:p-8"
          >
            {item.icon && (
              <div
                aria-hidden="true"
                className="mb-5 flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary [&_svg]:size-5"
              >
                {item.icon}
              </div>
            )}
            <h3 className="font-heading text-xl font-semibold tracking-heading">
              {item.title}
            </h3>
            <p className="mt-2 leading-relaxed tracking-copy text-pretty text-muted-foreground">
              {item.description}
            </p>
          </li>
        ))}
      </ul>
    </SectionShell>
  )
}
