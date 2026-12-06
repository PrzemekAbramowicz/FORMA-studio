import { test } from "@playwright/test";

test.skip(
  process.env.CAPTURE_SCREENSHOTS !== "1",
  "Run with CAPTURE_SCREENSHOTS=1 to refresh portfolio previews.",
);

for (const [name, width, height] of [
  ["desktop", 1440, 1000],
  ["mobile", 390, 844],
] as const) {
  test(`capture ${name} portfolio preview`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto("./");
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all(
        [...document.images].map((image) => {
          image.loading = "eager";
          return image.decode();
        }),
      );
    });
    await page.screenshot({
      path: `docs/screenshots/${name}.jpg`,
      type: "jpeg",
      quality: 87,
      fullPage: true,
      animations: "disabled",
    });
    await page.screenshot({ path: `output/playwright/${name}-hero.png`, animations: "disabled" });
  });
}
