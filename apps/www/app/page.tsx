import { Hero01 } from "@/registry/blocks/hero-01/hero-01"
import { SectionHeader } from "@/registry/blocks/section-header/section-header"
import { SectionShell } from "@/registry/blocks/section-shell/section-shell"
import { Preview } from "./preview"

export default function Page() {
  return (
    <Preview>
      <main>
        <Hero01
          id="hero"
          primary={{ label: "View sample report", href: "#report" }}
          secondary={{ label: "How it works", href: "#method" }}
        />
        <SectionShell id="report" className="border-t">
          <SectionHeader
            eyebrow="Sample report"
            title="Response times by region"
            description="Three checks against api.example.com, taken at 09:30 UTC."
          />
          <dl className="col-span-full grid gap-4 sm:grid-cols-3">
            {["Frankfurt", "Singapore", "San Francisco"].map(
              (region, index) => (
                <div key={region} className="rounded-lg border p-5">
                  <dt className="text-sm text-muted-foreground">{region}</dt>
                  <dd className="mt-2 font-mono text-2xl tabular-nums">
                    {[42, 86, 115][index]} ms
                  </dd>
                </div>
              )
            )}
          </dl>
          <SectionHeader
            id="method"
            title="How it works"
            description="Every 30 seconds, each region sends a request to your site. If a check fails, a second region verifies the failure before you get an alert."
          />
          <a
            className="col-span-full w-fit text-primary underline"
            href="#hero"
          >
            Back to top
          </a>
        </SectionShell>
      </main>
    </Preview>
  )
}
