import Link from "next/link"
import { ArrowRight, ExternalLink } from "lucide-react"

import { Footer } from "@/components/site/footer"
import { Frame } from "@/components/site/frame"
import { Header } from "@/components/site/header"
import { templates } from "@/lib/catalog"

export const metadata = { title: "Templates · Fitwright" }
export default function Templates() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-[90rem] px-gutter">
        <div className="flex flex-col gap-3 border-b py-10 sm:py-12">
          <p className="font-mono text-[0.6875rem] tracking-label text-muted-foreground uppercase">
            {templates.length} templates
          </p>
          <h1 className="font-heading text-4xl font-medium tracking-heading sm:text-5xl">
            Templates
          </h1>
          <p className="max-w-2xl text-base leading-relaxed tracking-copy text-pretty text-muted-foreground sm:text-[1.0625rem]">
            Finished pages composed from Fitwright blocks. One command installs
            the page and every block it uses, so you can keep or swap each
            section.
          </p>
        </div>
        <div className="flex flex-col">
          {templates.map((template) => (
            <section
              key={template.name}
              className="grid items-center gap-6 border-b py-10 lg:grid-cols-[3fr_2fr] lg:gap-14 lg:py-14"
            >
              <div
                aria-hidden="true"
                className="group block rounded-2xl border bg-muted/60 p-1.5 shadow-card"
              >
                <div
                  inert
                  className="pointer-events-none h-[26rem] overflow-hidden rounded-xl border bg-background mask-b-from-80% mask-b-to-100% group-hover:border-foreground/20 motion-safe:transition-colors"
                >
                  <Frame
                    thumbnail
                    name={template.name}
                    title={template.title}
                  />
                </div>
              </div>
              <div className="flex flex-col gap-4">
                <h2 className="font-heading text-3xl font-medium tracking-heading">
                  {template.title}
                </h2>
                <p className="leading-relaxed tracking-copy text-muted-foreground">
                  {template.description}
                </p>
                <p className="font-mono text-xs text-muted-foreground">
                  Installs {template.registryDependencies.length} items ·{" "}
                  {template.name}
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-3 text-sm font-medium">
                  <Link
                    href={template.path}
                    className="inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-4 text-primary-foreground hover:opacity-90"
                  >
                    View template{" "}
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </Link>
                  <Link
                    href={
                      template.name === "saas-landing"
                        ? "/demo"
                        : `/preview/${template.name}`
                    }
                    className="inline-flex h-10 items-center gap-2 rounded-lg border px-4 shadow-card hover:bg-muted"
                  >
                    Open demo{" "}
                    <ExternalLink aria-hidden="true" className="size-4" />
                  </Link>
                </div>
              </div>
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </>
  )
}
