import { Camera, Check, Flashlight, Smartphone, Timer } from "lucide-react"
import type { ReactNode } from "react"

import { buttonVariants } from "@/components/ui/button"
import { Backdrop } from "@/registry/blocks/backdrop/backdrop"
import { AlertCard } from "@/registry/blocks/micro-ui/micro-ui"
import { ProductFrame } from "@/registry/blocks/product-frame/product-frame"
import { Reveal } from "@/registry/blocks/reveal/reveal"
import { SectionHeader } from "@/registry/blocks/section-header/section-header"
import { SectionShell } from "@/registry/blocks/section-shell/section-shell"

type Action = { label: string; href: string }

export type Hero07Props = {
  id?: string
  eyebrow?: string | null
  title?: string
  description?: string
  points?: readonly string[] | null
  actions?: readonly Action[] | null
  /** Describes the phone screen for assistive technology. */
  screenLabel?: string
  screen?: ReactNode
}

function LockScreen() {
  return (
    <div className="flex h-full flex-col items-center bg-linear-to-b from-chart-1/15 via-background to-background px-3 pt-14">
      <p className="font-mono text-xs tracking-label text-muted-foreground uppercase">
        Tuesday 14 May
      </p>
      <p className="mt-1 font-heading text-6xl font-medium tracking-heading tabular-nums">
        09:16
      </p>
      <div className="mt-8 flex w-full flex-col gap-2">
        <AlertCard
          tone="resolved"
          title="Webhooks recovered"
          detail="Down for 4 min. 3 retries delivered."
          time="now"
          className="p-3 text-xs"
        />
        <AlertCard
          title="Webhooks is down"
          detail="You’re on call. Tap to acknowledge."
          time="09:12"
          className="p-3 text-xs opacity-80"
        />
        <AlertCard
          title="Search is slow"
          detail="640 ms from Singapore. Watching."
          time="08:47"
          icon={<Timer aria-hidden="true" className="size-4" />}
          className="p-3 text-xs opacity-60"
        />
      </div>
      <div className="mt-auto mb-4 flex w-full items-center justify-between px-6 text-muted-foreground">
        <span className="grid size-10 place-items-center rounded-2xl bg-muted">
          <Flashlight aria-hidden="true" className="size-4" />
        </span>
        <span className="h-1 w-24 rounded-lg bg-foreground/80" />
        <span className="grid size-10 place-items-center rounded-2xl bg-muted">
          <Camera aria-hidden="true" className="size-4" />
        </span>
      </div>
    </div>
  )
}

export function Hero07({
  id = "hero",
  eyebrow = "On-call app",
  title = "Answer the page from wherever you are",
  description = "Acknowledge an alert, see which regions fail and hand it to a teammate without opening your laptop.",
  points = [
    "Critical alerts break through Do Not Disturb",
    "One tap to acknowledge or escalate",
    "Recovery notices close the loop",
  ],
  actions = [
    { label: "Download for iOS", href: "/download/ios" },
    { label: "Download for Android", href: "/download/android" },
  ],
  screenLabel = "Phone lock screen with a recovery notice above the original down alert.",
  screen = <LockScreen />,
}: Hero07Props) {
  return (
    <SectionShell
      id={id}
      className="overflow-clip pb-0 sm:pb-0 lg:pb-section"
      contentClassName="items-center lg:gap-x-12"
      backdrop={<Backdrop pattern="grid" focus="bottom" />}
    >
      <div className="col-span-full flex flex-col gap-7 lg:col-span-6 lg:col-start-1">
        <Reveal>
          <SectionHeader heading="h1" eyebrow={eyebrow} title={title} description={description} />
        </Reveal>
        {points && (
          <Reveal step={1}>
            <ul className="flex flex-col gap-3 tracking-copy">
              {points.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-md bg-chart-2/15">
                    <Check aria-hidden="true" className="size-3.5" />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </Reveal>
        )}
        {actions && (
          <Reveal step={2} className="flex flex-wrap gap-3 max-[380px]:flex-col">
            {actions.map((action, index) => (
              <a
                key={action.href}
                href={action.href}
                className={buttonVariants({
                  variant: index === 0 ? "default" : "outline",
                  className: "h-11 gap-2 px-5",
                })}
              >
                <Smartphone aria-hidden="true" className="size-4" />
                {action.label}
              </a>
            ))}
          </Reveal>
        )}
      </div>
      {screen && (
        <Reveal
          step={2}
          from="none"
          className="col-span-full h-[26rem] overflow-hidden max-lg:mask-b-from-55% max-lg:mask-b-to-100% sm:h-[30rem] lg:col-span-5 lg:col-start-8 lg:h-auto"
        >
          <ProductFrame
            variant="phone"
            role="img"
            aria-label={screenLabel}
            className="max-w-68"
          >
            {screen}
          </ProductFrame>
        </Reveal>
      )}
    </SectionShell>
  )
}
