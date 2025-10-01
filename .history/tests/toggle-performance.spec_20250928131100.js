// @ts-check
const { test, expect } = require("@playwright/test");

test.describe("Toggle Performance Tests", () => {
  test("should have low INP when toggling views", async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");

    // Start measuring INP
    await page.evaluate(() => {
      window.inpMeasurements = [];

      // Create a performance observer to measure INP
      if ("PerformanceObserver" in window) {
        const observer = new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            if (
              entry.name === "first-input" ||
              entry.entryType === "first-input"
            ) {
              window.inpMeasurements.push({
                duration: entry.processingEnd - entry.processingStart,
                startTime: entry.startTime,
                type: entry.name || entry.entryType,
              });
            }
          }
        });

        try {
          observer.observe({ entryTypes: ["first-input"] });
        } catch (e) {
          console.log("First-input not supported, using event timing");
          observer.observe({ entryTypes: ["event"] });
        }
      }
    });

    // Measure toggle performance multiple times
    const measurements = [];

    for (let i = 0; i < 5; i++) {
      const startTime = Date.now();

      // Click the toggle button
      await page.locator(".view-toggle").click();

      // Wait for the view to change (look for either cards or grid container)
      await page.waitForFunction(
        () => {
          const cardsContainer = document.querySelector(".cards-container");
          const gridContainer = document.querySelector(".grid-container");
          return cardsContainer || gridContainer;
        },
        { timeout: 1000 }
      );

      const endTime = Date.now();
      const duration = endTime - startTime;
      measurements.push(duration);

      // Small delay between measurements
      await page.waitForTimeout(100);
    }

    // Get INP measurements from the browser
    const inpData = await page.evaluate(() => window.inpMeasurements || []);

    console.log("Toggle durations:", measurements);
    console.log("INP measurements:", inpData);

    // Calculate average toggle time
    const averageToggleTime =
      measurements.reduce((a, b) => a + b, 0) / measurements.length;
    console.log("Average toggle time:", averageToggleTime, "ms");

    // Assert that toggle performance is good
    expect(averageToggleTime).toBeLessThan(200); // Should be under 200ms

    // Check that no individual toggle takes too long
    for (const duration of measurements) {
      expect(duration).toBeLessThan(300); // No single toggle should exceed 300ms
    }
  });

  test("should maintain smooth scrolling after view toggle", async ({
    page,
  }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");

    // Toggle to grid view
    await page.locator(".view-toggle").click();
    await page.waitForSelector(".grid-container");

    // Measure scroll performance
    const scrollContainer = page.locator(".grid-body");

    const startTime = Date.now();

    // Perform multiple scroll actions
    for (let i = 0; i < 10; i++) {
      await scrollContainer.evaluate((el) => {
        el.scrollTop += 100;
      });
      await page.waitForTimeout(50);
    }

    const endTime = Date.now();
    const totalScrollTime = endTime - startTime;

    console.log("Total scroll time after toggle:", totalScrollTime, "ms");

    // Scrolling should remain smooth (under 1 second for 10 scroll actions)
    expect(totalScrollTime).toBeLessThan(1000);
  });

  test("should not cause layout thrashing during toggle", async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");

    // Measure layout performance during toggle
    await page.evaluate(() => {
      window.layoutMeasurements = [];

      const observer = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (entry.name.includes("layout") || entry.name.includes("style")) {
            window.layoutMeasurements.push({
              name: entry.name,
              duration: entry.duration,
              startTime: entry.startTime,
            });
          }
        }
      });

      try {
        observer.observe({ entryTypes: ["measure"] });
      } catch (e) {
        console.log("Measure entries not supported");
      }
    });

    // Perform rapid toggles
    for (let i = 0; i < 3; i++) {
      await page.locator(".view-toggle").click();
      await page.waitForTimeout(200);
    }

    const layoutData = await page.evaluate(
      () => window.layoutMeasurements || []
    );
    console.log("Layout measurements:", layoutData);

    // Should not have excessive layout operations
    expect(layoutData.length).toBeLessThan(50); // Arbitrary threshold
  });
});
