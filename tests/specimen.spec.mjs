import { audit, capture } from "./review.mjs"
import { expect, test } from "@playwright/test"

import { presets } from "../registry/themes/presets.mjs"

test("specimen", async ({ page }, testInfo) => {
  await page.goto("/specimen")
  await expect(page.getByRole("main")).toBeVisible()
  await audit(page, testInfo, "specimen")
  for (const { name } of presets) {
    for (const mode of ["light", "dark"]) {
      const id = `specimen-${name}-${mode}`
      await capture(testInfo, id, page.getByTestId(id))
    }
  }
})
