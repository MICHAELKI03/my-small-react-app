// @ts-check
const { test, expect } = require("@playwright/test");

test.describe("Visual Regression Tests", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("should match homepage screenshot", async ({ page }) => {
    // Wait for content to load
    await page.waitForLoadState("networkidle");

    // Take screenshot of the entire page
    await expect(page).toHaveScreenshot("homepage.png");
  });

  test("should match header component screenshot", async ({ page }) => {
    // Wait for content to load
    await page.waitForLoadState("networkidle");

    // Take screenshot of just the header
    await expect(page.locator(".App-header")).toHaveScreenshot("header.png");
  });

  test("should match body content screenshot", async ({ page }) => {
    // Wait for content to load
    await page.waitForLoadState("networkidle");

    // Take screenshot of the body content
    await expect(page.locator(".body")).toHaveScreenshot("body-content.png");
  });

  test("should match popup screenshot", async ({ page }) => {
    // Open the popup
    await page.locator(".add-button").click();
    await page.waitForSelector(".popup-overlay");

    // Take screenshot of the popup
    await expect(page.locator(".popup-overlay")).toHaveScreenshot("popup.png");
  });

  test("should match features section screenshot", async ({ page }) => {
    // Wait for content to load
    await page.waitForLoadState("networkidle");

    // Take screenshot of the features section
    await expect(page.locator(".features")).toHaveScreenshot("features.png");
  });
});

test.describe("Visual Tests - Different Viewports", () => {
  test("should match mobile view screenshot", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto("/");
    await page.waitForLoadState("networkidle");

    await expect(page).toHaveScreenshot("homepage-mobile.png");
  });

  test("should match tablet view screenshot", async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto("/");
    await page.waitForLoadState("networkidle");

    await expect(page).toHaveScreenshot("homepage-tablet.png");
  });

  test("should match desktop view screenshot", async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1080 });
    await page.goto("/");
    await page.waitForLoadState("networkidle");

    await expect(page).toHaveScreenshot("homepage-desktop.png");
  });
});
