import AxeBuilder from "@axe-core/playwright"
import { expect, test } from "@playwright/test"

import { presets } from "../registry/themes/presets.mjs"

test("specimen", async ({ page }, testInfo) => {
  await page.goto("/specimen")
  await expect(page.getByRole("main")).toBeVisible()
  await page.evaluate(() => document.fonts.ready.then(() => undefined))

  // Both modes are rendered together. Scan the entire document once per width
  // so the page structure and the content outside the panels are covered too.
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze()
  await testInfo.attach("axe", {
    body: JSON.stringify(results, null, 2),
    contentType: "application/json",
  })
  for (const violation of results.violations) {
    const details = violation.nodes.map((node) => `${node.target} ${node.failureSummary}`)
    expect.soft(details, `${violation.id} — ${violation.helpUrl}`).toEqual([])
  }

  const overflow = await page.evaluate(() => {
    const root = document.documentElement
    return root.scrollWidth - root.clientWidth
  })
  expect.soft(overflow, "Horizontal page overflow in pixels").toBe(0)

  for (const { name } of presets) {
    for (const mode of ["light", "dark"]) {
      const id = `specimen-${name}-${mode}`
      const panel = page.getByTestId(id)
      await expect(panel).toBeVisible()
      const path = testInfo.outputPath(`${id}.png`)
      await panel.screenshot({ path, animations: "disabled" })
      await testInfo.attach(id, { path, contentType: "image/png" })
    }
  }
})
