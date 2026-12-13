import { SaasLanding } from "@/registry/blocks/saas-landing/saas-landing"

import { Preview, PreviewTools } from "./preview"

export const metadata = { title: "Relayline demo · Fitwright" }

export default function Page() {
  return (
    <Preview>
      <SaasLanding
        navbar={{ action: null, tools: <PreviewTools /> }}
        cta={{
          title: "See a check in action",
          description:
            "Compare response times for one endpoint across four regions.",
          action: { label: "View sample report", href: "#report" },
        }}
      />
    </Preview>
  )
}
