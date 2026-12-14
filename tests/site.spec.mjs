import { expect, test } from "@playwright/test"
import { audit, capture } from "./review.mjs"

test.use({ permissions: ["clipboard-read", "clipboard-write"] })

test("browse and preview", async ({ page }, info) => {
  await page.goto("/blocks")
  const cards = page.getByRole("article")
  await expect(cards).toHaveCount(39)
  for (const frame of await page.locator("iframe").all()) {
    await frame.scrollIntoViewIfNeeded()
    await expect(frame.contentFrame().locator("[data-preset]")).toBeVisible()
  }
  await page.evaluate(() => window.scrollTo(0, 0))
  await capture(info, "gallery", page.locator("body"))
  await audit(page, info, "gallery")
  await page
    .getByRole("button", { name: "Copy install command for hero-01" })
    .click()
  await expect
    .poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toContain("@fitwright/hero-01")
  await page.getByRole("button", { name: "Features", exact: true }).click()
  await expect(cards).toHaveCount(10)
  await page.getByRole("searchbox").fill("missing")
  await page.getByText("Clear filters").click()
  await expect(cards).toHaveCount(39)
  await page.getByRole("link", { name: "Pricing comparison" }).click()
  await expect(page).toHaveURL(/blocks\/pricing-01$/)
  const preview = page.frameLocator("iframe")
  await expect(preview.getByText("Team")).toBeVisible()
  await capture(info, "detail", page.locator("body"))
  await audit(page, info, "detail")
  for (const [size, width] of [
    ["Mobile", 390],
    ["Tablet", 768],
    ["Desktop", 1440],
  ]) {
    await page.getByRole("button", { name: size }).click()
    await expect
      .poll(() => preview.locator("body").evaluate((e) => e.clientWidth))
      .toBe(width)
  }
  await page.getByLabel("Preview preset").selectOption("geist")
  await expect(preview.locator('[data-preset="geist"]')).toBeVisible()
  await page.getByLabel("Toggle dark mode").click()
  await expect(preview.locator("html")).toHaveClass(/dark/)
  await preview.getByText("Yearly").click()
  await expect(preview.getByText("$240")).toBeVisible()
  await page.getByText("Copy prompt").click()
  await expect
    .poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toContain("@fitwright/preset-geist")
})

test("registry discovery and documentation", async ({
  page,
  request,
  baseURL,
}, info) => {
  await page.goto("/docs")
  await expect(page.getByText(/"@fitwright":/)).toContainText(baseURL)
  await audit(page, info, "docs")
  await page.getByLabel("Copy registry config").click()
  await expect
    .poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toContain(baseURL + "/r/{name}.json")
  for (const name of [
    "saas-landing",
    "service-landing",
    "pricing-page",
    "dashboard",
    "settings",
  ]) {
    await page
      .getByRole("navigation")
      .getByRole("link", { name: "Templates", exact: true })
      .click()
    await page.locator(`a[href="/blocks/${name}"]`).click()
    await expect(page).toHaveURL(new RegExp(`/blocks/${name}$`))
    await expect(
      page
        .frameLocator("iframe")
        .locator(
          name === "dashboard"
            ? "#monitors"
            : name === "settings"
              ? "#recipients"
              : "#footer"
        )
    ).toBeAttached()
  }
  if (info.project.name !== "1440") return
  const { items } = await (await request.get("/catalog.json")).json()
  const registry = await (await request.get("/r/registry.json")).json()
  const guide = await (await request.get("/llms.txt")).text()
  expect(items.map((i) => i.name).sort()).toEqual(
    registry.items
      .filter((i) => i.type === "registry:block")
      .map((i) => i.name)
      .sort()
  )
  for (const item of items) {
    expect(guide).toContain(item.command)
    expect(guide).toContain(baseURL + item.path)
    expect((await request.get(item.path)).ok()).toBeTruthy()
    expect((await request.get("/preview/" + item.name)).ok()).toBeTruthy()
    const source = await (await request.get(item.source)).json()
    expect(source.files[0].content).toContain("function " + item.component)
  }
})

test("resume a filtered search and install the selected preset", async ({
  page,
}) => {
  await page.goto("/blocks")
  await page.getByRole("button", { name: "Application", exact: true }).click()
  await page.keyboard.press("/")
  const search = page.getByRole("searchbox")
  await expect(search).toBeFocused()
  await search.fill("settings-form")
  await expect(page.getByRole("article")).toHaveCount(1)
  await page.getByRole("link", { name: "Notification settings" }).click()
  await page.getByLabel("Preview preset").selectOption("geist")
  await page.getByRole("button", { name: "Tablet" }).click()
  await page.reload()
  await expect(page.getByLabel("Preview preset")).toHaveValue("geist")
  await expect(page.getByRole("button", { name: "Tablet" })).toHaveAttribute(
    "aria-pressed",
    "true"
  )
  await expect(
    page.getByRole("link", { name: "Open full preview" })
  ).toHaveAttribute("href", "/preview/settings-form-01?preset=geist")
  await page.getByRole("link", { name: "Install", exact: true }).click()
  await page.getByText("First install?", { exact: false }).click()
  await page.getByLabel("Copy preset command").click()
  await expect
    .poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toContain("@fitwright/preset-geist")
  await audit(page, test.info(), "setup")
  await page.getByRole("link", { name: "Back to results" }).click()
  await expect(search).toHaveValue("settings-form")
  await expect(page.getByRole("article")).toHaveCount(1)
  await expect(
    page.getByRole("button", { name: "Application", exact: true })
  ).toHaveAttribute("aria-pressed", "true")
})
