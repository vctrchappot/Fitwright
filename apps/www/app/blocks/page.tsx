import { Footer } from "@/components/site/footer"
import { Gallery } from "@/components/site/gallery"
import { Header } from "@/components/site/header"
import { blocks, categories } from "@/lib/catalog"

export const metadata = { title: "Blocks · Fitwright" }

export default function Blocks() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-[90rem] px-gutter">
        <div className="flex flex-col gap-3 border-b py-10 sm:py-12">
          <p className="font-mono text-[0.6875rem] tracking-label text-muted-foreground uppercase">
            {blocks.length} blocks · {categories.length} categories
          </p>
          <h1 className="font-heading text-4xl font-medium tracking-heading sm:text-5xl">
            Blocks
          </h1>
          <p className="max-w-2xl text-base leading-relaxed tracking-copy text-pretty text-muted-foreground sm:text-[1.0625rem]">
            Sections for marketing sites, sign-in flows and dashboards. Preview
            each one in every preset, then add it to your project with the
            shadcn CLI.
          </p>
        </div>
        <div className="pt-8">
          <Gallery items={blocks} />
        </div>
      </main>
      <Footer />
    </>
  )
}
