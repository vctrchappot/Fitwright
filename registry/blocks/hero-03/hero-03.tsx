import { SectionHeader } from "@/registry/blocks/section-header/section-header"
import { SectionShell } from "@/registry/blocks/section-shell/section-shell"

export type Hero03Props = {
  id?: string
  eyebrow?: string
  title?: string
  description?: string
}

export function Hero03({
  id = "overview",
  eyebrow = "Plans and pricing",
  title = "Pay for the URLs you monitor",
  description = "One monitor covers one URL across all regions. Add as many teammates as you need on every plan.",
}: Hero03Props) {
  return (
    <SectionShell
      id={id}
      className="overflow-hidden pb-8 md:pb-10"
      backdrop={
        <svg
          aria-hidden="true"
          viewBox="0 -24 1440 408"
          preserveAspectRatio="none"
          className="absolute inset-0 -z-10 hidden size-full text-primary lg:block"
          fill="none"
          stroke="currentColor"
        >
          {[1, -1].map((side) => (
            <g
              key={side}
              transform={
                side === 1 ? undefined : "translate(1440 0) scale(-1 1)"
              }
            >
              {Array.from({ length: 32 }, (_, i) => (
                <ellipse
                  key={i}
                  cx="-36"
                  cy="180"
                  rx={154 + i * 4}
                  ry={55 + i * 2}
                  transform={`rotate(${i * 2 - 34} -36 180)`}
                  opacity={0.12 + i * 0.012}
                />
              ))}
            </g>
          ))}
        </svg>
      }
    >
      <SectionHeader
        align="center"
        heading="h1"
        eyebrow={eyebrow}
        title={title}
        description={description}
        className="[&_h1]:max-w-[20ch] [&_h1]:text-[clamp(2.5rem,5.4vw,4.5rem)]"
      />
    </SectionShell>
  )
}
