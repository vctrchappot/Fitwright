import { test, expect } from "@playwright/test"
import { presets } from "../registry/themes/presets.mjs"
import { audit, capture } from "./review.mjs"
import { readFile } from "node:fs/promises"

for (const mode of ["light", "dark"]) {
  test(`dashboard ${mode}`, async ({ page }, info) => {
    await page.emulateMedia({ colorScheme: mode })
    const button = (name) => page.getByRole("button", { name, exact: true })
    for (const { name } of presets) {
      await page.goto(`/preview/dashboard?preset=${name}`)
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(
        "Overview"
      )
      const sidebar = await page.getByRole("navigation").boundingBox()
      expect(sidebar.x).toBe(0)
      const metrics = await page
        .locator("dd svg")
        .evaluateAll((nodes) =>
          nodes.map((node) => Math.round(node.getBoundingClientRect().top))
        )
      if (page.viewportSize().width >= 768)
        expect(new Set(metrics).size).toBe(1)
      await audit(page, info, name)
      await capture(info, name, page.locator("[data-preset]"))
      await button("P95").press("Space")
      await expect(button("P95")).toHaveAttribute("aria-pressed", "true")
      await page.getByText("View readings").click()
      await expect(page.locator("details dd")).toHaveCount(48)
      await page.getByText("View readings").click()
      await button("Latency").click()
      await expect(page.locator("tbody tr").first()).toContainText(
        "Documentation"
      )
      await button("Latency").click()
      await expect(page.locator("tbody tr").first()).toContainText(
        "Account portal"
      )
      await page.getByRole("searchbox").fill("pay.example")
      await expect(page.locator("tbody tr")).toHaveCount(1)
      await page.getByRole("searchbox").fill("no-match")
      await expect(page.getByText("No matching monitors")).toBeVisible()
      await button("Clear search").click()
      await expect(page.locator("tbody tr")).toHaveCount(5)
    }
    if (page.viewportSize().width < 1024) {
      await button("Navigation").click()
      await page.getByRole("link", { name: "Performance" }).click()
      await expect(button("Navigation")).toHaveAttribute(
        "aria-expanded",
        "false"
      )
    } else {
      await button("Collapse sidebar").click()
      await button("Expand sidebar").click()
    }
    const download = page.waitForEvent("download")
    await page.getByRole("link", { name: "Export report" }).click()
    expect(
      JSON.parse(await readFile(await (await download).path(), "utf8"))
    ).toHaveLength(5)
  })
}

test("table preview states", async ({ page }, info) => {
  await page.goto("/blocks/dashboard")
  const frame = page.frameLocator("iframe")
  for (const [state, message] of [
    ["loading", "Loading monitors"],
    ["empty", "No monitors yet"],
    ["error", "Monitors couldn’t be loaded"],
  ]) {
    await page.getByLabel("Monitor table state").selectOption(state)
    await expect(frame.getByText(message)).toBeAttached()
    await expect(frame.getByRole("searchbox")).toBeDisabled()
    await expect(
      frame.getByRole("link", { name: "Export report" })
    ).toHaveCount(0)
    await capture(info, state, frame.locator("#monitors"))
  }
  await page.getByLabel("Monitor table state").selectOption("ready")
  await expect(frame.getByRole("searchbox")).toBeEnabled()
  await expect(frame.getByRole("link", { name: "Export report" })).toBeVisible()
})
