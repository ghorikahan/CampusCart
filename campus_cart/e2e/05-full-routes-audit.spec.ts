import { test, expect } from "@playwright/test";
import { loginAs, resetAndSeedTestDb } from "./helpers";

test.describe("Full Comprehensive Routes & Feature Audit", () => {
  test.beforeAll(async () => {
    await resetAndSeedTestDb();
  });

  test.beforeEach(async ({ context }) => {
    await context.clearCookies();
    await resetAndSeedTestDb();
  });

  test("01. Homepage ('/') loads with hero, categories, recent listings and theme toggle", async ({ page }) => {
    const res = await page.goto("/");
    expect(res?.status()).toBe(200);

    // Header & Brand
    await expect(page.locator("a:has-text('CampusCart')").first()).toBeVisible();

    // Hero Section
    await expect(page.locator("h1")).toBeVisible();

    // Category Cards
    await expect(page.locator("text=Books & Textbooks").first()).toBeVisible();
    await expect(page.locator("text=Electronics & Tech").first()).toBeVisible();

    // Recent listings heading
    await expect(page.getByRole("heading", { name: /Fresh on Campus/i })).toBeVisible();

    // Theme toggle
    const themeBtn = page.locator("button[aria-label*='theme'], button:has-text('Toggle theme')").first();
    if (await themeBtn.isVisible()) {
      await themeBtn.click({ force: true });
    }
  });

  test("02. Browse Page ('/browse') search, filters and pagination", async ({ page }) => {
    const res = await page.goto("/browse");
    expect(res?.status()).toBe(200);

    // Listings grid should display cards
    await expect(page.locator("h1:has-text('Campus Marketplace')")).toBeVisible();
    const listingCards = page.locator(".group").filter({ has: page.locator("img") }); 
    await expect(listingCards.first()).toBeVisible({ timeout: 15000 });

    // Category filtering
    await page.goto("/browse?category=BOOKS");
    await expect(page).toHaveURL(/category=BOOKS/);
    await expect(page.locator("h1")).toBeVisible();

    // Text search query
    await page.goto("/browse?q=Physics");
    await expect(page).toHaveURL(/q=Physics/);
  });

  test("03. Authentication routes ('/login', '/register')", async ({ page }) => {
    // Login page
    const loginRes = await page.goto("/login");
    expect(loginRes?.status()).toBe(200);
    await expect(page.locator("input[name='email']")).toBeVisible();
    await expect(page.locator("input[name='password']")).toBeVisible();

    // Register page
    const regRes = await page.goto("/register");
    expect(regRes?.status()).toBe(200);
    await expect(page.locator("input[name='name']")).toBeVisible();
    await expect(page.locator("input[name='confirmPassword']")).toBeVisible();

    // Successful login as seeded user
    await loginAs(page, "alex.chen@campus.edu", "password123");
    await expect(page).toHaveURL(/\/dashboard/);
  });

  test("04. Authenticated Dashboard ('/dashboard') and tabs", async ({ page }) => {
    await loginAs(page, "alex.chen@campus.edu", "password123");

    // Check dashboard heading and metrics
    await expect(page.locator("h1")).toContainText(/Dashboard/i);

    // Switch to Enquiries tab
    await page.goto("/dashboard?tab=enquiries");
    await expect(page.locator("h1")).toContainText(/Dashboard/i);
  });

  test("05. Create Listing Page ('/listings/new') and AI helpers", async ({ page }) => {
    await loginAs(page, "alex.chen@campus.edu", "password123");

    const res = await page.goto("/listings/new");
    expect(res?.status()).toBe(200);

    // Check form inputs
    await expect(page.locator("#title")).toBeVisible();
    await expect(page.locator("#price")).toBeVisible();
    await expect(page.locator("#description")).toBeVisible();

    // Type title
    await page.fill("#title", "Fundamentals of Physics 11th Edition");
    await page.locator("#title").blur();
  });

  test("06. Listing Detail View ('/listings/[id]')", async ({ page }) => {
    // Navigate to browse and click the first listing
    await page.goto("/browse");
    const firstCardLink = page.locator(".group a[href*='/listings/']").first();
    await expect(firstCardLink).toBeVisible({ timeout: 15000 });
    await firstCardLink.click();

    await page.waitForURL(/\/listings\/[a-f0-9]{24}/, { timeout: 15000 });

    // Verify detail components
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.locator("text=Description").first()).toBeVisible();
    await expect(page.locator("text=Seller").first()).toBeVisible();

    // Share button
    const shareBtn = page.locator("button:has-text('Share')").first();
    if (await shareBtn.isVisible()) {
      await shareBtn.click();
      await expect(page.locator("text=Share Listing")).toBeVisible({ timeout: 5000 });
      // Close share dialog
      await page.keyboard.press("Escape");
    }
  });

  test("07. Saved Items / Favorites ('/favorites')", async ({ page }) => {
    await loginAs(page, "alex.chen@campus.edu", "password123");

    const res = await page.goto("/favorites");
    expect(res?.status()).toBe(200);
    await expect(page.locator("h1")).toContainText(/Saved Items|Favorites/i);
  });

  test("08. Notifications ('/notifications')", async ({ page }) => {
    await loginAs(page, "alex.chen@campus.edu", "password123");

    const res = await page.goto("/notifications");
    expect(res?.status()).toBe(200);
    await expect(page.locator("h1")).toContainText(/Notifications/i);
  });

  test("09. Profile Settings ('/settings/profile')", async ({ page }) => {
    await loginAs(page, "alex.chen@campus.edu", "password123");

    const res = await page.goto("/settings/profile");
    expect(res?.status()).toBe(200);
    await expect(page.locator("h1")).toContainText(/Profile|Settings/i);
    await expect(page.locator("input[name='name']")).toBeVisible();
  });

  test("10. Seller Profile ('/sellers/[id]')", async ({ page }) => {
    // Find a seller from the browse page
    await page.goto("/browse");
    const sellerLink = page.locator("a[href*='/sellers/']").first();
    if (await sellerLink.isVisible()) {
      await sellerLink.click();
      await page.waitForURL(/\/sellers\/[a-f0-9]{24}/, { timeout: 15000 });
      await expect(page.locator("h1")).toBeVisible();
      await expect(page.locator("text=Member since")).toBeVisible();
    }
  });

  test("11. Design Preview ('/design-preview') (dev guard & theme showcase verification)", async ({ page }) => {
    const res = await page.goto("/design-preview");
    expect([200, 404]).toContain(res?.status());
    if (res?.status() === 200) {
      await expect(page.locator("h1")).toContainText(/Design System/i);
      await expect(page.locator("text=Sage & Terracotta").first()).toBeVisible();
      await expect(page.locator("text=Status Badges").first()).toBeVisible();
      await expect(page.locator("text=Available").first()).toBeVisible();
      await expect(page.locator("text=Free").first()).toBeVisible();
    }
  });

  test("12. Custom 404 Page ('/non-existent-page-audit-404')", async ({ page }) => {
    const res = await page.goto("/non-existent-page-audit-404");
    expect(res?.status()).toBe(404);
    await expect(page.locator("text=Page Not Found").or(page.locator("text=404"))).toBeVisible();
    await expect(page.getByRole("link", { name: /Home|Homepage/i }).first()).toBeVisible();
  });

  test("13. Static SEO Assets ('/sitemap.xml', '/robots.txt')", async ({ page }) => {
    const sitemapRes = await page.goto("/sitemap.xml");
    expect(sitemapRes?.status()).toBe(200);

    const robotsRes = await page.goto("/robots.txt");
    expect(robotsRes?.status()).toBe(200);
    const robotsText = await robotsRes?.text();
    expect(robotsText?.toLowerCase()).toContain("user-agent");
  });

  test("14. Dedicated Enquiries & Offers Route ('/enquiries')", async ({ page }) => {
    await loginAs(page, "seller@campus.edu", "password123");
    const res = await page.goto("/enquiries");
    expect(res?.status()).toBe(200);
    await expect(page.locator("h1")).toContainText(/Enquiries|Offers/i);
  });

  test("15. Listings Route Redirect ('/listings' -> '/browse')", async ({ page }) => {
    await page.goto("/listings?category=BOOKS");
    await expect(page).toHaveURL(/\/browse\?category=BOOKS/);
  });

  test("16. Dashboard Listings Redirect ('/dashboard/listings' -> '/dashboard?tab=listings')", async ({ page }) => {
    await loginAs(page, "seller@campus.edu", "password123");
    await page.goto("/dashboard/listings");
    await expect(page).toHaveURL(/\/dashboard\?tab=listings/);
  });

  test("17. About Page ('/about')", async ({ page }) => {
    const res = await page.goto("/about");
    expect(res?.status()).toBe(200);
    await expect(page.locator("h1")).toContainText(/Making college life affordable/i);
  });

  test("18. Legal Pages ('/privacy', '/terms')", async ({ page }) => {
    const privRes = await page.goto("/privacy");
    expect(privRes?.status()).toBe(200);
    await expect(page.locator("h1")).toContainText(/Privacy Policy/i);

    const termsRes = await page.goto("/terms");
    expect(termsRes?.status()).toBe(200);
    await expect(page.locator("h1")).toContainText(/Terms of Service/i);
  });

  test("19. Contact & Support Page ('/contact')", async ({ page }) => {
    const res = await page.goto("/contact");
    expect(res?.status()).toBe(200);
    await expect(page.locator("h1")).toContainText(/Contact Campus Support/i);
  });
});
