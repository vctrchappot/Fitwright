"use client"

import { Snippet, useOrigin } from "./copy"
import { namespace } from "@/lib/catalog"

export function Setup() {
  const origin = useOrigin()
  return (
    <Snippet
      label="Copy registry config"
      title="components.json"
      value={namespace(origin)}
    />
  )
}
