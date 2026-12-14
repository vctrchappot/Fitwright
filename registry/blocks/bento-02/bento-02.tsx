import type { ReactNode } from "react"
import { SectionShell } from "@/registry/blocks/section-shell/section-shell"
import { SectionHeader } from "@/registry/blocks/section-header/section-header"

function Routes() {
  return (
    <svg
      viewBox="0 0 400 210"
      fill="none"
      stroke="currentColor"
      className="h-full w-full text-chart-1"
    >
      <g opacity=".32">
        {Array.from({ length: 9 }, (_, i) => (
          <ellipse key={i} cx="200" cy="188" rx={16 + i * 16} ry="144" />
        ))}
        {[-120, -90, -60, -30, 0].map((y) => (
          <path
            key={y}
            d={`M${200 - Math.sqrt(144 ** 2 - y ** 2)} ${188 + y}h${2 * Math.sqrt(144 ** 2 - y ** 2)}`}
          />
        ))}
      </g>
      {[
        [79, 128],
        [300, 90],
        [337, 158],
      ].map(([x, y]) => (
        <g key={x}>
          <path
            d={`M178 112Q${(178 + x) / 2} ${y - 150} ${x} ${y}`}
            strokeWidth="1.5"
          />
          <circle cx={x} cy={y} r="5" fill="currentColor" />
        </g>
      ))}
      <circle cx="178" cy="112" r="14" fill="currentColor" fillOpacity=".15" />
      <circle cx="178" cy="112" r="6" fill="currentColor" />
    </svg>
  )
}
function Pulse() {
  return (
    <svg
      viewBox="0 0 360 128"
      className="size-full text-chart-1"
      fill="none"
      stroke="currentColor"
    >
      {[24, 64, 104].map((y) => (
        <path key={y} d={`M16 ${y}H344`} opacity=".25" strokeDasharray="3 5" />
      ))}
      <path
        d="M16 91h40l15-18 13 18h43l8-9 13 9 20-66 23 82 15-31 12 15h40l13-14 14 14h59"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="168" cy="25" r="5" fill="currentColor" />
      <circle cx="168" cy="25" r="13" opacity=".35" />
    </svg>
  )
}
function HistoryBars() {
  return (
    <div className="flex h-full items-center justify-center gap-1 px-6">
      {Array.from({ length: 30 }, (_, i) => (
        <span
          key={i}
          className="h-1/3 flex-1 rounded-sm bg-chart-1 data-[gap=true]:h-1/6 data-[gap=true]:opacity-30"
          data-gap={i === 12 || i === 13}
        />
      ))}
    </div>
  )
}
type Card = { title: string; description: string; visual?: ReactNode }
export type Bento02Props = {
  id?: string
  eyebrow?: string
  title?: string
  cards?: readonly [Card, Card, Card]
}
export function Bento02({
  id = "coverage",
  eyebrow = "Network coverage",
  title = "See where a slowdown starts",
  cards = [
    {
      title: "Global reach",
      description:
        "Compare checks from 24 regions to tell a local routing issue from a worldwide outage.",
      visual: <Routes />,
    },
    {
      title: "Response times",
      description: "Spot sudden jumps in latency before requests time out.",
      visual: <Pulse />,
    },
    {
      title: "Uptime history",
      description:
        "Trace a break in the last 30 days of checks back to an incident.",
      visual: <HistoryBars />,
    },
  ],
}: Bento02Props) {
  return (
    <SectionShell id={id} contentClassName="md:gap-y-10">
      <SectionHeader title={title} eyebrow={eyebrow} align="center" />
      <div className="col-span-full grid gap-4 md:grid-cols-2 lg:gap-6">
        {cards.map((card) => (
          <article
            key={card.title}
            className="group flex min-w-0 flex-col overflow-hidden rounded-xl border bg-card text-card-foreground shadow-card md:first:row-span-2"
          >
            {card.visual && (
              <div
                aria-hidden="true"
                className="flex h-32 grow flex-col justify-center overflow-hidden border-b bg-muted/40 group-first:h-48 md:group-first:h-72"
              >
                {card.visual}
              </div>
            )}
            <div className="p-6 lg:px-8">
              <h3 className="font-heading text-xl font-semibold tracking-heading">
                {card.title}
              </h3>
              <p className="mt-2 leading-relaxed tracking-copy text-pretty text-muted-foreground">
                {card.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </SectionShell>
  )
}
