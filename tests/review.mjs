import AxeBuilder from "@axe-core/playwright"
import { expect, test } from "@playwright/test"

export async function audit(page, testInfo, id) {
  await page.evaluate(() => document.fonts.ready.then(() => undefined))

  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze()
  await testInfo.attach(`axe-${id}`, {
    body: JSON.stringify(results, null, 2),
    contentType: "application/json",
  })
  for (const violation of results.violations) {
    const details = violation.nodes.map(
      (node) => `${node.target} ${node.failureSummary}`
    )
    expect.soft(details, `${violation.id} — ${violation.helpUrl}`).toEqual([])
  }

  const overflow = await page.evaluate(() => {
    const root = document.documentElement
    return root.scrollWidth - root.clientWidth
  })
  expect.soft(overflow, "Horizontal page overflow in pixels").toBe(0)
}

export async function capture(testInfo, id, panel) {
  await expect(panel).toBeVisible()
  const path = testInfo.outputPath(`${id}.png`)
  await panel.screenshot({ path, animations: "disabled" })
  await testInfo.attach(id, { path, contentType: "image/png" })
}
