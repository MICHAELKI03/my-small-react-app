// @ts-check
const { test, expect } = require("@playwright/test");

test.describe("React App - Basic Functionality", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("should load the main page with correct title", async ({ page }) => {
    // Check that the page loads
    await expect(page).toHaveTitle(/React App/);

    // Check that main components are visible
    await expect(page.locator(".App")).toBeVisible();
  });

  test("should display header with title and add button", async ({ page }) => {
    // Check header is visible
    await expect(page.locator(".App-header")).toBeVisible();

    // Check title is displayed
    await expect(page.locator(".header-title")).toHaveText("My App");

    // Check add button is present
    await expect(page.locator(".add-button")).toBeVisible();

    // Check plus icon is visible
    await expect(page.locator(".plus-icon")).toBeVisible();
  });

  test("should display body content with welcome message and features", async ({
    page,
  }) => {
    // Check main body section
    await expect(page.locator(".body")).toBeVisible();

    // Check welcome message
    await expect(page.locator("h2")).toHaveText("Welcome to Our App");
    await expect(page.locator(".content p").first()).toHaveText(
      "This is the main content area of the application."
    );

    // Check features section
    await expect(page.locator(".features")).toBeVisible();

    // Check all three features are present
    const features = page.locator(".feature");
    await expect(features).toHaveCount(3);

    // Check feature titles
    await expect(features.nth(0).locator("h3")).toHaveText("Feature 1");
    await expect(features.nth(1).locator("h3")).toHaveText("Feature 2");
    await expect(features.nth(2).locator("h3")).toHaveText("Feature 3");

    // Check feature descriptions
    await expect(features.nth(0).locator("p")).toHaveText(
      "Description of the first feature."
    );
    await expect(features.nth(1).locator("p")).toHaveText(
      "Description of the second feature."
    );
    await expect(features.nth(2).locator("p")).toHaveText(
      "Description of the third feature."
    );
  });
});

test.describe("React App - Popup Functionality", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("should open popup when add button is clicked", async ({ page }) => {
    // Initially popup should not be visible
    await expect(page.locator(".popup-overlay")).not.toBeVisible();

    // Click the add button
    await page.locator(".add-button").click();

    // Popup should now be visible
    await expect(page.locator(".popup-overlay")).toBeVisible();
    await expect(page.locator(".popup-content")).toBeVisible();

    // Check popup content
    await expect(page.locator(".popup-content p")).toHaveText("Hi there");

    // Check close button is present
    await expect(page.locator(".close-button")).toBeVisible();
  });

  test("should close popup when close button is clicked", async ({ page }) => {
    // Open the popup first
    await page.locator(".add-button").click();
    await expect(page.locator(".popup-overlay")).toBeVisible();

    // Click the close button
    await page.locator(".close-button").click();

    // Popup should be hidden
    await expect(page.locator(".popup-overlay")).not.toBeVisible();
  });

  test("should handle multiple popup open/close cycles", async ({ page }) => {
    // Test opening and closing popup multiple times
    for (let i = 0; i < 3; i++) {
      // Open popup
      await page.locator(".add-button").click();
      await expect(page.locator(".popup-overlay")).toBeVisible();

      // Close popup
      await page.locator(".close-button").click();
      await expect(page.locator(".popup-overlay")).not.toBeVisible();
    }
  });
});

test.describe("React App - Responsive Design", () => {
  test("should work on mobile viewport", async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto("/");

    // Check main components are still visible
    await expect(page.locator(".App-header")).toBeVisible();
    await expect(page.locator(".body")).toBeVisible();
    await expect(page.locator(".header-title")).toHaveText("My App");

    // Test popup functionality on mobile
    await page.locator(".add-button").click();
    await expect(page.locator(".popup-overlay")).toBeVisible();

    await page.locator(".close-button").click();
    await expect(page.locator(".popup-overlay")).not.toBeVisible();
  });

  test("should work on tablet viewport", async ({ page }) => {
    // Set tablet viewport
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto("/");

    // Check main components are still visible
    await expect(page.locator(".App-header")).toBeVisible();
    await expect(page.locator(".body")).toBeVisible();

    // Check features are displayed properly
    const features = page.locator(".feature");
    await expect(features).toHaveCount(3);
  });
});

test.describe("React App - Accessibility", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("should have proper heading hierarchy", async ({ page }) => {
    // Check h1 exists (main title)
    await expect(page.locator("h1")).toHaveCount(1);

    // Check h2 exists (welcome message)
    await expect(page.locator("h2")).toHaveCount(1);

    // Check h3 exists (feature titles)
    await expect(page.locator("h3")).toHaveCount(3);
  });

  test("should have clickable elements accessible", async ({ page }) => {
    // Add button should be focusable
    await page.locator(".add-button").focus();
    await expect(page.locator(".add-button")).toBeFocused();

    // Should be able to activate with keyboard
    await page.locator(".add-button").press("Enter");
    await expect(page.locator(".popup-overlay")).toBeVisible();

    // Close button should be focusable
    await page.locator(".close-button").focus();
    await expect(page.locator(".close-button")).toBeFocused();

    // Should be able to close with keyboard
    await page.locator(".close-button").press("Enter");
    await expect(page.locator(".popup-overlay")).not.toBeVisible();
  });
});
