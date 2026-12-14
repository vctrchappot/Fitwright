import type { ReactNode } from "react"
import { SectionShell } from "@/registry/blocks/section-shell/section-shell"

export type EmptyState01Props = {
  id?: string
  title?: string
  description?: string
  illustration?: ReactNode
  action?: ReactNode
  inset?: boolean
}

function Envelope() {
  return (
    <svg
      viewBox="0 0 200 96"
      fill="none"
      stroke="currentColor"
      strokeLinejoin="round"
      className="h-24 w-48 max-w-full text-primary"
    >
      <g opacity=".22" strokeDasharray="2 4">
        <path d="M2 54h196M100 0v96" />
        <ellipse cx="100" cy="52" rx="84" ry="32" />
      </g>
      <path
        d="M21 33h10m-5-5v10m139-18h8m-4-4v8M153 80h8m-4-4v8"
        opacity=".55"
      />
      <path d="M65 42 100 15l35 27v41H65z" className="fill-muted" />
      <rect x="73" y="19" width="54" height="53" rx="4" className="fill-card" />
      <path d="M83 31h16m-16 7h34m-34 7h27" opacity=".6" />
      <path
        d="m65 42 35 23 35-23v37q0 4-4 4H69q-4 0-4-4z"
        className="fill-card"
      />
      <path d="m66 81 29-20q5-4 10 0l29 20" className="fill-muted" />
      <circle cx="128" cy="24" r="12" fill="currentColor" />
      <path
        d="M128 18v12m-6-6h12"
        className="stroke-primary-foreground"
        strokeWidth="2"
      />
    </svg>
  )
}

export function EmptyState01({
  id,
  title = "No additional recipients",
  description = "Add a teammate or a shared inbox to receive the same alerts as you.",
  illustration = <Envelope />,
  action,
  inset = false,
}: EmptyState01Props) {
  const content = (
    <div className="flex flex-col items-center gap-4 px-5 py-7 text-center sm:py-9">
      {illustration && <div aria-hidden="true">{illustration}</div>}
      <div className="grid max-w-sm gap-1.5">
        <h3 className="font-heading text-lg font-semibold tracking-heading text-balance">
          {title}
        </h3>
        {description && (
          <p className="text-sm leading-6 tracking-copy text-balance text-muted-foreground">
            {description}
          </p>
        )}
      </div>
      {action}
    </div>
  )
  return inset ? (
    <div id={id}>{content}</div>
  ) : (
    <SectionShell id={id} spacing="compact">
      <div className="col-span-full rounded-xl border border-dashed bg-muted/20">
        {content}
      </div>
    </SectionShell>
  )
}
