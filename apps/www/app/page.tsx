import { Hero01 } from "@/registry/blocks/hero-01/hero-01"
import { LogoCloud01 } from "@/registry/blocks/logo-cloud-01/logo-cloud-01"
import { FeatureGrid01 } from "@/registry/blocks/feature-grid-01/feature-grid-01"
import { FeatureSplit01 } from "@/registry/blocks/feature-split-01/feature-split-01"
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
        <LogoCloud01 id="customers" />
        <FeatureGrid01 />
        <FeatureSplit01
          action={{ label: "Back to top", href: "#navigation" }}
        />
      </main>
    </Preview>
  )
}
