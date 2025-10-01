// @ts-check
const { test, expect } = require("@playwright/test");

test.describe("Performance Tests", () => {
  test("should load page within acceptable time", async ({ page }) => {
    const startTime = Date.now();

    await page.goto("/");
    await page.waitForLoadState("networkidle");

    const loadTime = Date.now() - startTime;

    // Page should load within 3 seconds
    expect(loadTime).toBeLessThan(3000);
  });

  test("should have good Core Web Vitals", async ({ page }) => {
    await page.goto("/");

    // Wait for page to fully load
    await page.waitForLoadState("networkidle");

    // Get performance metrics
    const metrics = await page.evaluate(() => {
      return new Promise((resolve) => {
        new PerformanceObserver((list) => {
          const entries = list.getEntries();
          const vitals = {};

          entries.forEach((entry) => {
            if (entry.name === "first-contentful-paint") {
              vitals.fcp = entry.startTime;
            }
            if (entry.name === "largest-contentful-paint") {
              vitals.lcp = entry.startTime;
            }
          });

          resolve(vitals);
        }).observe({ entryTypes: ["paint", "largest-contentful-paint"] });

        // Fallback timeout
        setTimeout(() => resolve({}), 2000);
      });
    });

    console.log("Performance metrics:", metrics);

    // Basic performance assertions (if metrics are available)
    if (metrics.fcp) {
      expect(metrics.fcp).toBeLessThan(2000); // FCP should be under 2 seconds
    }
    if (metrics.lcp) {
      expect(metrics.lcp).toBeLessThan(2500); // LCP should be under 2.5 seconds
    }
  });

  test("should handle rapid interactions without performance issues", async ({
    page,
  }) => {
    await page.goto("/");

    const startTime = Date.now();

    // Rapidly open and close popup 10 times
    for (let i = 0; i < 10; i++) {
      await page.locator(".add-button").click();
      await page.waitForSelector(".popup-overlay");
      await page.locator(".close-button").click();
      await page.waitForSelector(".popup-overlay", { state: "hidden" });
    }

    const totalTime = Date.now() - startTime;

    // All interactions should complete within 5 seconds
    expect(totalTime).toBeLessThan(5000);
  });

  test("should not have memory leaks with repeated interactions", async ({
    page,
  }) => {
    await page.goto("/");

    // Get initial memory usage
    const initialMemory = await page.evaluate(() => {
      if (performance.memory) {
        return performance.memory.usedJSHeapSize;
      }
      return 0;
    });

    // Perform many interactions
    for (let i = 0; i < 50; i++) {
      await page.locator(".add-button").click();
      await page.locator(".close-button").click();
    }

    // Force garbage collection if available
    await page.evaluate(() => {
      if (window.gc) {
        window.gc();
      }
    });

    // Get final memory usage
    const finalMemory = await page.evaluate(() => {
      if (performance.memory) {
        return performance.memory.usedJSHeapSize;
      }
      return 0;
    });

    if (initialMemory > 0 && finalMemory > 0) {
      const memoryIncrease = finalMemory - initialMemory;
      const memoryIncreasePercent = (memoryIncrease / initialMemory) * 100;

      console.log(`Initial memory: ${initialMemory} bytes`);
      console.log(`Final memory: ${finalMemory} bytes`);
      console.log(
        `Memory increase: ${memoryIncrease} bytes (${memoryIncreasePercent.toFixed(
          2
        )}%)`
      );

      // Memory should not increase by more than 50%
      expect(memoryIncreasePercent).toBeLessThan(50);
    }
  });
});
