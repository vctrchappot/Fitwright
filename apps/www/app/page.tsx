import Link from "next/link"
import { ArrowUpRight, ArrowRight } from "lucide-react"
import { blocks } from "@/lib/catalog"
import { Header } from "@/components/site/header"
import { Gallery } from "@/components/site/gallery"
import { Frame } from "@/components/site/frame"

export const metadata = { title: "React blocks · Fitwright" }
export default function Home() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-page px-gutter pb-20">
        <div className="grid items-center gap-8 py-10 sm:py-14 lg:grid-cols-[5fr_7fr] lg:gap-12 lg:py-16">
          <div>
            <p className="mb-5 flex items-center gap-2 text-sm font-medium tracking-copy text-muted-foreground">
              <span className="size-2 rounded-lg bg-primary" />
              {blocks.length} free blocks for shadcn/ui
            </p>
            <h1 className="max-w-[12ch] font-heading text-[clamp(2.75rem,5vw,4.375rem)] leading-[1.02] font-semibold tracking-[-0.055em] text-balance">
              Blocks that fit together.
            </h1>
            <p className="mt-5 max-w-sm text-base leading-relaxed tracking-copy text-pretty text-muted-foreground sm:text-lg">
              Build your landing page, sign-in flow and dashboard with one set
              of editable React components.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-5 text-sm font-medium tracking-copy">
              <Link
                href="/templates"
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-foreground px-4 text-background hover:underline"
              >
                Explore templates
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/docs"
                className="inline-flex h-11 items-center gap-1.5 underline-offset-4 hover:underline"
              >
                Installation guide
                <ArrowUpRight className="size-4" />
              </Link>
            </div>
          </div>
          <Link
            href="/blocks/dashboard"
            className="group relative block aspect-[1.8] min-w-0 overflow-clip rounded-2xl border bg-muted focus-visible:ring-2 focus-visible:ring-ring"
          >
            <div className="absolute inset-0 bg-linear-to-tr from-primary/15 via-primary/5 to-background" />
            <div className="absolute inset-x-[5%] top-[8%] flex items-center justify-between text-sm font-medium tracking-copy">
              <span>Monitoring dashboard</span>
              <ArrowUpRight className="size-4 transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />
            </div>
            <div
              inert
              aria-hidden="true"
              className="pointer-events-none absolute top-[25%] left-[5%] w-[90%] overflow-clip rounded-t-xl border bg-background sm:top-[20%]"
            >
              <Frame
                thumbnail
                name="dashboard"
                title="Dashboard preview"
                width={1160}
              />
            </div>
          </Link>
        </div>
        <Gallery items={blocks} />
      </main>
    </>
  )
}
