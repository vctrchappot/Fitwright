import { SectionShell } from "@/registry/blocks/section-shell/section-shell"

export type Stats01Props = {
  id?: string
  label?: string
  stats?: readonly { label: string; value: string }[]
}

export function Stats01({
  id = "numbers",
  label = "Studio in numbers",
  stats = [
    { label: "Completed homes", value: "48" },
    { label: "Years in practice", value: "12" },
    { label: "Designers", value: "8" },
    { label: "Cities", value: "6" },
  ],
}: Stats01Props) {
  return (
    <SectionShell
      id={id}
      aria-label={label}
      spacing="compact"
      className="border-y"
    >
      <dl className="col-span-full grid grid-cols-2 gap-x-4 gap-y-7 md:grid-cols-4 md:gap-x-6">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="flex min-w-0 flex-col-reverse gap-2 wrap-anywhere md:border-l md:pl-6 md:first:border-0 md:first:pl-0"
          >
            <dt className="text-sm tracking-copy text-muted-foreground">
              {stat.label}
            </dt>
            <dd className="font-mono text-3xl font-medium tracking-heading tabular-nums sm:text-4xl">
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>
    </SectionShell>
  )
}
