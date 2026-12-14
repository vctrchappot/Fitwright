import { ArrowUpRight } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { SectionShell } from "@/registry/blocks/section-shell/section-shell"

export type Cta02Props = {
  id?: string
  title?: string
  description?: string
  action?: { label: string; href: string }
}
export function Cta02({
  id = "contact",
  title = "More than 250 monitors?",
  description = "Tell us how many URLs you check and how often. We’ll put together a quote for your team.",
  action = { label: "Contact sales", href: "mailto:sales@example.com" },
}: Cta02Props) {
  return (
    <SectionShell id={id} spacing="compact" className="border-t">
      <div className="col-span-full flex flex-col items-start justify-between gap-6 rounded-2xl bg-primary p-6 text-primary-foreground md:flex-row md:items-center lg:gap-12 lg:p-10">
        <div className="grid max-w-xl gap-3">
          <h2 className="font-heading text-2xl font-semibold tracking-heading text-balance lg:text-3xl">
            {title}
          </h2>
          <p className="leading-relaxed tracking-copy text-pretty">
            {description}
          </p>
        </div>
        <a
          className={cn(
            buttonVariants(),
            "group h-11 bg-background px-5 text-foreground hover:bg-background hover:brightness-95 motion-safe:transition-[background-color,filter] motion-reduce:transition-none"
          )}
          href={action.href}
        >
          {action.label}
          <ArrowUpRight
            aria-hidden="true"
            className="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
          />
        </a>
      </div>
    </SectionShell>
  )
}
