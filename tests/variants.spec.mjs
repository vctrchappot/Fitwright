import { test, expect } from "@playwright/test"
import { presets } from "../registry/themes/presets.mjs"
import { audit, capture } from "./review.mjs"

for (const mode of ["light", "dark"]) {
  test(`marketing variants ${mode}`, async ({ page }, info) => {
    await page.emulateMedia({ colorScheme: mode })
    for (const { name } of presets) {
      for (const block of [
        "navbar-02",
        "feature-grid-02",
        "bento-02",
        "feature-split-02",
      ]) {
        await page.goto(`/preview/${block}?preset=${name}`)
        if (block === "navbar-02") {
          const menu = page.getByRole("button", { name: "Menu" })
          const features = page.getByRole("link", { name: "Features" })
          if (page.viewportSize().width < 768) {
            await expect(features).toBeHidden()
            await menu.press("Enter")
            await page.keyboard.press("Tab")
            await expect(features).toBeFocused()
            await page.keyboard.press("Escape")
            await expect(menu).toBeFocused()
            await expect(menu).toHaveAttribute("aria-expanded", "false")
            await menu.click()
          }
          await expect(features).toBeVisible()
        }
        if (block === "feature-split-02") {
          const panel = page.locator('[aria-live="polite"]')
          const sample = panel.locator(':scope > [aria-hidden="false"]')
          await page.evaluate(() => document.fonts.ready.then(() => undefined))
          const height = await panel.evaluate((node) => node.offsetHeight)
          await expect(sample).toContainText("09:12 UTC")
          await page.getByRole("button", { name: "Monitoring" }).press("Space")
          await expect(sample).toContainText("backup gateway")
          await page.getByRole("button", { name: "Resolved" }).click()
          await expect(sample).toContainText("09:38 UTC")
          expect(await panel.evaluate((node) => node.offsetHeight)).toBe(height)
        }
        await audit(page, info, block + "-" + name)
        await capture(info, block + "-" + name, page.locator("[data-preset]"))
      }
    }
  })
}
