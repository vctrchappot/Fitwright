import { Button } from "@/components/ui/button"
import { SmokeShell } from "@/registry/blocks/smoke-shell/smoke-shell"

export type SmokeBlockProps = {
  title?: string
  action?: { label: string; href: string }
}

export function SmokeBlock({
  title = "Fitwright is wired up",
  action = { label: "Read the docs", href: "#" },
}: SmokeBlockProps) {
  return (
    <SmokeShell>
      <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
      <Button className="mt-4" render={<a href={action.href} />}>
        {action.label}
      </Button>
    </SmokeShell>
  )
}
