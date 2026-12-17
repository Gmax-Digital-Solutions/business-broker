import { expect, test } from "@playwright/test";

test.describe("FAQ", () => {
  // Reduced motion turns off the scroll-driven opening, so only the keyboard
  // decides the state here.
  test.use({ reducedMotion: "reduce" });

  test("toggles with the keyboard and keeps closed answers inert", async ({ page }) => {
    await page.goto("/");
    const question = page.getByRole("button", {
      name: /How much is my business actually worth/i,
    });
    const panelId = await question.getAttribute("aria-controls");
    expect(panelId).toBeTruthy();
    const panel = page.locator(`[id="${panelId}"]`);

    await expect(question).toHaveAttribute("aria-expanded", "false");
    await expect(panel).toHaveJSProperty("inert", true);

    await question.focus();
    await page.keyboard.press("Enter");
    await expect(question).toHaveAttribute("aria-expanded", "true");
    await expect(panel).toHaveJSProperty("inert", false);
    await expect(panel).toBeVisible();

    await page.keyboard.press("Space");
    await expect(question).toHaveAttribute("aria-expanded", "false");
    await expect(panel).toHaveJSProperty("inert", true);
  });
});

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });

  test("shows no curtain and all content is visible", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator(".page-curtain")).toBeHidden();
    await expect(page.locator("h1")).toBeVisible();

    // Nothing is left waiting for an entrance animation.
    const hidden = await page.evaluate(() =>
      Array.from(document.querySelectorAll<HTMLElement>("[data-reveal], h1, h2")).filter(
        (el) => {
          const style = getComputedStyle(el);
          return style.opacity !== "1" || style.visibility === "hidden";
        },
      ).length,
    );
    expect(hidden).toBe(0);

    // Headlines are not split into animated words.
    await expect(page.locator("h1 [aria-hidden='true']")).toHaveCount(0);
  });
});

test.describe("quick nav", () => {
  test("hides on scroll-down after the hero and returns as a pill on scroll-up", async ({
    page,
  }) => {
    await page.goto("/");
    const header = page.locator("header[data-quicknav]");
    await expect(header).toHaveAttribute("data-quicknav", "top");

    // Scroll well past the hero.
    for (let i = 0; i < 12; i++) await page.mouse.wheel(0, 400);
    await expect(header).toHaveAttribute("data-quicknav", "hidden");

    await page.mouse.wheel(0, -400);
    await expect(header).toHaveAttribute("data-quicknav", "pill");
    await expect(
      header.getByRole("link", { name: /Request a valuation/i }),
    ).toBeVisible();
  });
});
