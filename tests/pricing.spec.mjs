import { test, expect } from "@playwright/test"
import { presets } from "../registry/themes/presets.mjs"
import { audit, capture } from "./review.mjs"

for (const mode of ["light", "dark"]) {
  test(`pricing page ${mode}`, async ({ page }, info) => {
    await page.emulateMedia({ colorScheme: mode })
    for (const { name } of presets) {
      await page.goto(`/preview/pricing-page?preset=${name}`)
      await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1)
      const panel = page.locator("#plans")
      const result = panel.locator('[aria-live="polite"]')
      await expect(result).toContainText("Starter")
      await panel.getByRole("button", { name: "6–50" }).click()
      await expect(result.getByText("$24", { exact: true })).toBeVisible()
      await panel.getByRole("button", { name: "Yearly" }).press("Space")
      await expect(result.getByText("$240", { exact: true })).toBeVisible()
      await expect(result.getByRole("link")).toHaveAttribute(
        "href",
        "mailto:sales@example.com?subject=Team%20Yearly"
      )
      await expect(panel.getByRole("button", { pressed: true })).toHaveText([
        "6–50",
        "Yearly",
      ])
      await expect(result).toContainText("Save $48 per year")
      await audit(page, info, name)
      await capture(info, name, page.locator("[data-preset]"))
      await panel.getByRole("button", { name: "51–250" }).click()
      await expect(result).toContainText("Save $158 per year")
      await expect(result.getByText("$790", { exact: true })).toBeVisible()
      await panel.getByRole("button", { name: "Monthly" }).click()
      await expect(result.getByText("$79", { exact: true })).toBeVisible()
      await expect(result.getByRole("link")).toHaveAttribute(
        "href",
        "mailto:sales@example.com?subject=Scale%20Monthly"
      )
    }
    await page.locator("nav").getByText("Contact sales").click()
    await expect(page.locator("#contact")).toBeInViewport()
  })
}
