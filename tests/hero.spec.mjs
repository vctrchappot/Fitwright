import { expect, test } from "@playwright/test"

import { presets } from "../registry/themes/presets.mjs"
import { audit, capture } from "./review.mjs"

for (const mode of ["light", "dark"]) {
  test(`hero-01 ${mode}`, async ({ page }, testInfo) => {
    await page.emulateMedia({ colorScheme: mode })
    await page.goto("/")
    await expect(page.locator("html")).toHaveClass(new RegExp(`\\b${mode}\\b`))
    const navigation = page.getByRole("navigation")
    const hero = page.locator("#hero")
    await expect(hero.getByRole("heading", { level: 1 })).toHaveCount(1)

    for (const { name } of presets) {
      await page.getByLabel("Preset").selectOption(name)
      await expect(page.locator("[data-preset]")).toHaveAttribute(
        "data-preset",
        name
      )
      const id = `hero-01-${name}-${mode}`
      await audit(page, testInfo, id)
      const height = await navigation.evaluate((nav) => nav.clientHeight)
      expect(height).toBeLessThanOrEqual(
        testInfo.project.use.viewport.width >= 768 ? 80 : 136
      )
      await capture(
        testInfo,
        `page-${name}-${mode}`,
        page.locator("[data-preset]")
      )
      await capture(testInfo, id, hero)
      for (const block of ["navigation", "customers", "method", "report"]) {
        await capture(
          testInfo,
          `${block}-${name}-${mode}`,
          page.locator(`#${block}`)
        )
      }
    }

    for (const target of ["method", "report", "hero"]) {
      await navigation.locator(`a[href="#${target}"]`).click()
      await expect(page.locator(`#${target}`)).toBeInViewport()
    }
    for (const target of ["report", "method"]) {
      await hero.locator(`a[href="#${target}"]`).click()
      await expect(page.locator(`#${target}`)).toBeInViewport()
    }
  })
}
