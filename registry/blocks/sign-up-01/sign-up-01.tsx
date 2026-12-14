import type { ReactNode } from "react"
import {
  AccountForm,
  type AccountFormProps,
} from "@/registry/blocks/account-form/account-form"
import { SectionShell } from "@/registry/blocks/section-shell/section-shell"

export type SignUp01Props = AccountFormProps & {
  id?: string
  panelLabel?: string
  panelTitle?: string
  artwork?: ReactNode
  passwordRule?: { minLength: number; hint: string } | null
}

function Signal() {
  return (
    <svg
      viewBox="0 0 440 310"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      className="w-full"
    >
      <g opacity=".28">
        {Array.from({ length: 8 }, (_, i) => (
          <circle key={i} cx="220" cy="155" r={18 + i * 18} />
        ))}
        <path
          d="M0 155h440M220 0v310M110 45l220 220M110 265 330 45"
          strokeDasharray="3 5"
        />
      </g>
      {[-30, 30].map((angle) => (
        <ellipse
          key={angle}
          cx="220"
          cy="155"
          rx="209"
          ry="68"
          transform={`rotate(${angle} 220 155)`}
          strokeWidth="1.5"
        />
      ))}
      {[
        [220, 155],
        [39, 51],
        [401, 51],
        [39, 259],
        [401, 259],
      ].map(([x, y]) => (
        <g key={x + "-" + y}>
          <circle cx={x} cy={y} r="15" fill="currentColor" opacity=".18" />
          <circle cx={x} cy={y} r="6" fill="currentColor" />
        </g>
      ))}
    </svg>
  )
}
export function SignUp01({
  id = "sign-up",
  panelLabel = "Global monitoring",
  panelTitle = "Your first check runs from 24 regions.",
  artwork = <Signal />,
  passwordRule = { minLength: 12, hint: "Use at least 12 characters." },
  ...form
}: SignUp01Props) {
  return (
    <SectionShell id={id}>
      <div className="col-span-full mx-auto grid w-full max-w-5xl overflow-hidden rounded-2xl border bg-card text-card-foreground shadow-card md:grid-cols-2">
        <div className="flex items-center p-6 sm:p-8 lg:p-12">
          <AccountForm
            {...form}
            register
            minLength={passwordRule?.minLength}
            passwordHint={passwordRule?.hint}
          />
        </div>
        <div className="hidden flex-col justify-between gap-8 bg-primary p-8 text-primary-foreground md:flex lg:p-12">
          <p className="font-mono text-xs tracking-label uppercase">
            {panelLabel}
          </p>
          {artwork}
          <p className="max-w-[18ch] font-heading text-3xl leading-tight font-semibold tracking-heading text-balance lg:text-4xl">
            {panelTitle}
          </p>
        </div>
      </div>
    </SectionShell>
  )
}
