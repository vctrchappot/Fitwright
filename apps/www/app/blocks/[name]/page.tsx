import { notFound } from "next/navigation"
import { Header } from "@/components/site/header"
import { Detail } from "@/components/site/detail"
import { catalog, staticNames } from "@/lib/catalog"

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
export default async function Block(props: Props) {
  return (
    <>
      <Header />
      <Detail item={await lookup(props)} />
    </>
  )
}
