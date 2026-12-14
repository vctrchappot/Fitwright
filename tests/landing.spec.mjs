import { expect, test } from "@playwright/test"

import { presets } from "../registry/themes/presets.mjs"
import { audit, capture } from "./review.mjs"

for (const mode of ["light", "dark"]) {
  test(`saas-landing ${mode}`, async ({ page }, testInfo) => {
    await page.emulateMedia({ colorScheme: mode })
    await page.goto("/demo")
    await expect(page.locator("html")).toHaveClass(new RegExp(`\\b${mode}\\b`))
    const navigation = page.getByRole("navigation")
    const anchors = await page
      .locator('a[href^="#"]')
      .evaluateAll((links) =>
        links
          .filter((link) => !document.getElementById(link.hash.slice(1)))
          .map((link) => link.hash)
      )
    expect(anchors).toEqual([])
    await expect(page.locator("#report")).toContainText("73 ms")
    const hero = page.locator("#hero")
    await expect(hero.getByRole("heading", { level: 1 })).toHaveCount(1)

    await expect(hero.locator('svg[viewBox="0 0 1440 320"] path')).toHaveCount(
      57
    )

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
      for (const block of [
        "navigation",
        "customers",
        "method",
        "report",
        "stories",
        "pricing",
        "faq",
        "start",
        "footer",
      ]) {
        await capture(
          testInfo,
          `${block}-${name}-${mode}`,
          page.locator(`#${block}`)
        )
      }
    }

    await page.getByRole("button", { name: "Yearly" }).click()
    await expect(page.locator("#pricing")).toContainText("$240")
    await page.getByRole("button", { name: "Monthly" }).click()
    await expect(page.locator("#pricing")).toContainText("$79")
    const question = page.locator("#faq").getByRole("button").first()
    await question.press("Enter")
    await expect(question).toHaveAttribute("aria-expanded", "true")
    await expect(page.getByText(/One monitor checks/)).toBeVisible()
    await expect(
      page.locator("#faq [data-slot=accordion-content]").first()
    ).toHaveCSS("animation-name", "none")
    await question.press("Space")
    await expect(question).toHaveAttribute("aria-expanded", "false")
    await page.locator("#start a").click()
    await expect(page.locator("#report")).toBeInViewport()
    await page.getByRole("link", { name: "Back to top" }).click()
    await expect(hero).toBeInViewport()
    for (const target of ["method", "pricing", "faq"]) {
      await navigation.locator(`a[href="#${target}"]`).click()
      await expect(page.locator(`#${target}`)).toBeInViewport()
    }
    for (const target of ["report", "pricing"]) {
      await hero.locator(`a[href="#${target}"]`).click()
      await expect(page.locator(`#${target}`)).toBeInViewport()
    }
  })
}
