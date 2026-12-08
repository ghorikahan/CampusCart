import { test, expect } from "@playwright/test";
import { loginAs, resetAndSeedTestDb } from "./helpers";

test.describe("Deep Interactive Functionality & Real User Workflows", () => {
  test.beforeAll(async () => {
    await resetAndSeedTestDb();
  });

  test.beforeEach(async ({ context }) => {
    await context.clearCookies();
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await resetAndSeedTestDb();
  });

  test("01. Profile form editing, submission and persistence", async ({ page }) => {
    await loginAs(page, "seller@campus.edu", "password123");

    await page.goto("/settings/profile");
    await expect(page.locator("h1")).toContainText(/Profile/i);

    // Update Bio field
    const bioTextarea = page.locator("#bio");
    await expect(bioTextarea).toBeVisible();
    const updatedBioText = "Senior CS student & tech enthusiast. Active on campus.";
    await bioTextarea.fill(updatedBioText);

    // Submit profile changes
    const saveBtn = page.getByRole("button", { name: /Save Profile Changes/i });
    await saveBtn.click();

    // Verify confirmation toast
    await expect(page.locator("text=Profile updated successfully!")).toBeVisible({ timeout: 10000 });

    // Reload page to verify persistence in database
    await page.reload();
    await expect(bioTextarea).toHaveValue(updatedBioText);
  });

  test("02. Dashboard listing status lifecycle (Available -> Reserved -> Sold -> Available)", async ({ page }) => {
    await loginAs(page, "seller@campus.edu", "password123");

    await page.goto("/dashboard?tab=listings");
    await expect(page.locator("h1")).toContainText(/Dashboard/i);

    // Locate the Engineering Physics Textbook table row in desktop view
    const listingRow = page.locator("tbody tr").filter({ hasText: "Engineering Physics Textbook Halliday" }).first();
    await expect(listingRow).toBeVisible({ timeout: 10000 });

    // Initial status should be Available
    await expect(listingRow.locator("text=Available").first()).toBeVisible();

    // Open dropdown menu via the actions button
    const menuBtn = listingRow.getByRole("button");
    await expect(menuBtn).toBeVisible({ timeout: 5000 });
    await menuBtn.click();

    // Mark as Reserved
    const markReservedOption = page.getByRole("menuitem", { name: /Mark Reserved/i });
    await expect(markReservedOption).toBeVisible({ timeout: 5000 });
    await markReservedOption.click();

    // Verify toast & badge
    await expect(page.locator("text=Listing marked as RESERVED")).toBeVisible({ timeout: 10000 });
    await expect(listingRow.locator("text=Reserved").first()).toBeVisible();

    // Open dropdown again and Mark as Sold
    await menuBtn.click();
    const markSoldOption = page.getByRole("menuitem", { name: /Mark Sold/i });
    await expect(markSoldOption).toBeVisible({ timeout: 5000 });
    await markSoldOption.click();

    await expect(page.locator("text=Listing marked as SOLD")).toBeVisible({ timeout: 10000 });
    await expect(listingRow.locator("text=Sold").first()).toBeVisible();

    // Open dropdown again and Reactivate to Available
    await menuBtn.click();
    const markAvailableOption = page.getByRole("menuitem", { name: /Mark Available/i });
    await expect(markAvailableOption).toBeVisible({ timeout: 5000 });
    await markAvailableOption.click();

    await expect(page.locator("text=Listing marked as AVAILABLE")).toBeVisible({ timeout: 10000 });
    await expect(listingRow.locator("text=Available").first()).toBeVisible();
  });

  test("03. Listing editing flow (/listings/[id]/edit)", async ({ page }) => {
    await loginAs(page, "seller@campus.edu", "password123");

    // Visit the listing edit page directly
    await page.goto("/browse");
    const bookCard = page.locator(".group").filter({ hasText: "Engineering Physics Textbook Halliday" });
    const bookLink = bookCard.locator("a[href*='/listings/']").first();
    const href = await bookLink.getAttribute("href");
    expect(href).toBeTruthy();

    await page.goto(`${href}/edit`);
    await expect(page.locator("h1")).toContainText(/Edit Listing/i);

    // Update Price input
    const priceInput = page.locator("#price");
    await expect(priceInput).toBeVisible();
    await priceInput.fill("480");

    // Submit edits
    const submitBtn = page.getByRole("button", { name: /Save Changes/i });
    await submitBtn.click();

    // Should redirect back to the listing detail page with updated price
    await page.waitForURL(new RegExp(href!), { timeout: 15000 });
    await expect(page.locator("text=₹480").first()).toBeVisible({ timeout: 10000 });
  });

  test("04. QR Code sharing modal and copy link functionality", async ({ page }) => {
    await page.goto("/browse");
    const firstListing = page.locator(".group a[href*='/listings/']").first();
    await firstListing.click();
    await page.waitForURL(/\/listings\/[a-f0-9]{24}/);

    // Open Share modal
    const shareBtn = page.getByRole("button", { name: /Share/i }).first();
    await expect(shareBtn).toBeVisible({ timeout: 10000 });
    await shareBtn.click();

    // Verify Share dialog title and QR code image
    await expect(page.getByRole("heading", { name: /Share Listing/i })).toBeVisible({ timeout: 5000 });
    await expect(page.locator("img[alt*='QR code']")).toBeVisible();

    // Click Copy button in Share dialog
    const copyLinkBtn = page.getByRole("button", { name: "Copy", exact: true });
    await expect(copyLinkBtn).toBeVisible({ timeout: 5000 });
    await copyLinkBtn.click();

    // Verify copied confirmation toast
    await expect(page.locator("text=Link copied to clipboard!")).toBeVisible({ timeout: 10000 });
  });

  test("05. Notifications feed and Mark all as read action", async ({ page }) => {
    await loginAs(page, "seller@campus.edu", "password123");

    await page.goto("/notifications");
    await expect(page.locator("h1")).toContainText(/Notifications/i);

    // Verify seeded notification is displayed
    await expect(page.locator("text=New Offer on Headphones").first()).toBeVisible({ timeout: 10000 });

    // Mark all as read button
    const markAllBtn = page.getByRole("button", { name: /Mark all as read/i });
    if (await markAllBtn.isVisible()) {
      await markAllBtn.click();
      await expect(page.locator("text=All notifications marked as read")).toBeVisible({ timeout: 10000 });
    }
  });

  test("06. Active filter chips and Clear Filters flow on /browse", async ({ page }) => {
    await page.goto("/browse?category=BOOKS&condition=GOOD");

    // Active filter chips should be visible
    await expect(page.locator("span:has-text('Active:')")).toBeVisible({ timeout: 10000 });
    const clearBtn = page.getByRole("button", { name: /Clear all/i });
    await expect(clearBtn).toBeVisible({ timeout: 5000 });

    // Clear filters
    await clearBtn.click();
    await expect(page).not.toHaveURL(/category=BOOKS/);
  });
});
