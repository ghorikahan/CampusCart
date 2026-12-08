import { test, expect } from "@playwright/test";
import { resetAndSeedTestDb, loginAs } from "./helpers";

test.describe("Favorites and Unavailable Handling", () => {
  test.beforeAll(async () => {
    await resetAndSeedTestDb();
  });

  test.beforeEach(async ({ context }) => {
    await context.clearCookies();
    await resetAndSeedTestDb();
  });

  test("should display available and unavailable saved items correctly", async ({ page }) => {
    await loginAs(page, "buyer@campus.edu", "password123");

    await page.goto("/favorites");
    await expect(page.locator("h1")).toContainText(/saved items|favorites/i);

    // 1. Available listing should be visible
    await expect(page.locator("text=Engineering Physics Textbook Halliday")).toBeVisible({
      timeout: 10000,
    });

    // 2. Sold / Unavailable listing should display with Item Sold badge
    await expect(page.locator("text=Ergonomic Study Desk Chair")).toBeVisible({
      timeout: 10000,
    });
    await expect(page.locator("text=Item Sold")).toBeVisible();
  });

  test("should allow removing an unavailable favorite item", async ({ page }) => {
    await loginAs(page, "buyer@campus.edu", "password123");

    await page.goto("/favorites");

    // Locate the remove button inside the unavailable chair card
    const removeBtn = page.getByRole("button", { name: "Remove", exact: true });
    await expect(removeBtn).toBeVisible({ timeout: 10000 });
    await removeBtn.click();

    // Verify removed confirmation toast
    await expect(page.locator("text=Removed from saved items")).toBeVisible({ timeout: 10000 });

    // Unavailable item should no longer be present
    await expect(page.locator("text=Ergonomic Study Desk Chair")).not.toBeVisible();
  });

  test("should toggle favorite from the browse page", async ({ page }) => {
    await loginAs(page, "buyer@campus.edu", "password123");

    await page.goto("/browse");

    // Locate the specific Headphones card and click its favorite heart button
    const headphoneCard = page.locator('div.group').filter({ hasText: "Wireless Noise Cancelling Headphones" });
    await expect(headphoneCard).toBeVisible({ timeout: 10000 });

    const heartBtn = headphoneCard.locator('button[aria-label*="favorite"], button[title*="favorite"]');
    await expect(heartBtn).toBeVisible({ timeout: 10000 });
    await heartBtn.click({ force: true });

    // Wait for the favorite action to complete and show toast before navigating
    await expect(page.locator("text=Saved to your favorites!")).toBeVisible({ timeout: 10000 });

    // Verify item now appears on favorites page
    await page.goto("/favorites");
    await expect(page.locator("text=Wireless Noise Cancelling Headphones").first()).toBeVisible({
      timeout: 10000,
    });
  });
});
