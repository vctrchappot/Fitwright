import {
  AccountForm,
  type AccountFormProps,
} from "@/registry/blocks/account-form/account-form"
import { SectionShell } from "@/registry/blocks/section-shell/section-shell"

export type SignIn01Props = AccountFormProps & {
  id?: string
  recovery?: { label: string; href: string }
}

export function SignIn01({ id = "sign-in", ...form }: SignIn01Props) {
  return (
    <SectionShell
      id={id}
      className="overflow-hidden bg-muted/30"
      backdrop={
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 640"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          className="absolute inset-0 -z-10 size-full text-primary"
          stroke="currentColor"
        >
          {Array.from({ length: 16 }, (_, i) => (
            <ellipse
              key={i}
              cx="600"
              cy="320"
              rx={280 + i * 22}
              ry={76 + i * 12}
              transform={`rotate(${-26 + i * 2} 600 320)`}
              opacity={0.06 + i * 0.009}
            />
          ))}
        </svg>
      }
    >
      <div className="col-span-full mx-auto w-full max-w-md rounded-2xl border bg-card p-6 text-card-foreground shadow-card sm:p-10">
        <AccountForm {...form} />
      </div>
    </SectionShell>
  )
}
