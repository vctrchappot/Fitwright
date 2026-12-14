import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { notFound } from "next/navigation"
import { codeToHtml } from "shiki"

import { Detail, type SourceFile } from "@/components/site/detail"
import { Footer } from "@/components/site/footer"
import { Header } from "@/components/site/header"
import { blocks, catalog, staticNames, templates } from "@/lib/catalog"

type Props = { params: Promise<{ name: string }> }
export function generateStaticParams() {
  return staticNames
}
async function lookup({ params }: Props) {
  const { name } = await params
  return catalog.find((i) => i.name === name) ?? notFound()
}
export async function generateMetadata(props: Props) {
  const item = await lookup(props)
  return { title: item.title + " · Fitwright", description: item.description }
}

// Show the source the way it lands in a project: the shadcn CLI rewrites
// registry imports to the components alias on install.
async function source(name: string, files: { path: string; target: string }[]) {
  const root = join(process.cwd(), "..", "..", "registry", "blocks", name)
  return Promise.all(
    files.map(async (file): Promise<SourceFile> => {
      const code = (await readFile(join(root, file.path), "utf8"))
        .replaceAll("\r\n", "\n")
        .replaceAll("@/registry/blocks/", "@/components/fitwright/")
      const lang = file.path.endsWith(".tsx")
        ? "tsx"
        : file.path.endsWith(".json")
          ? "json"
          : "ts"
      const html = await codeToHtml(code, {
        lang,
        themes: { light: "github-light", dark: "github-dark" },
        defaultColor: false,
      })
      return { path: file.target, code, html, lines: code.split("\n").length }
    })
  )
}

export default async function Block(props: Props) {
  const item = await lookup(props)
  const list = item.category === "Template" ? templates : blocks
  const index = list.findIndex((i) => i.name === item.name)
  const neighbour = (i: (typeof list)[number] | undefined) =>
    i ? { title: i.title, path: i.path } : null
  return (
    <>
      <Header />
      <Detail
        item={item}
        files={await source(item.name, item.files)}
        previous={neighbour(list[index - 1])}
        next={neighbour(list[index + 1])}
      />
      <Footer />
    </>
  )
}
