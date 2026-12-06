import { expect, test } from "@playwright/test";

test("page transitions animate forward and back navigation", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("./");
  await page.evaluate(() => {
    document.addEventListener("animationend", (event) => {
      if (event.animationName !== "page-in") return;
      document.documentElement.dataset.routeAnimated = "true";
    });
    const animate = HTMLElement.prototype.animate;
    HTMLElement.prototype.animate = function (...args) {
      if (this.id === "tresc") document.documentElement.dataset.historyAnimated = "true";
      return animate.apply(this, args);
    };
  });

  await page.getByRole("link", { name: "Zobacz realizacje" }).click();
  await expect(
    page.getByRole("heading", { level: 1, name: "Przestrzenie z charakterem." }),
  ).toBeVisible();
  await expect(page.locator("html")).toHaveAttribute("data-route-animated", "true");

  await page.goBack();
  await expect(
    page.getByRole("heading", { level: 1, name: "Przestrzeń, która ma znaczenie." }),
  ).toBeVisible();
  await expect(page.locator("html")).toHaveAttribute("data-history-animated", "true");
});

test("reduced motion disables the intro and page animations", async ({ page }) => {
  await page.goto("./");
  const heading = page.getByRole("heading", { level: 1 });
  await expect(heading).toHaveCSS("animation-name", "none");
  await page.evaluate(() => {
    document.addEventListener("animationstart", (event) => {
      if (event.animationName === "page-in")
        document.documentElement.dataset.routeAnimated = "true";
    });
  });

  await page.getByRole("link", { name: "Zobacz realizacje" }).click();
  await expect(heading).toHaveText("Przestrzenie z charakterem.");
  await expect(page.locator("html")).not.toHaveAttribute("data-route-animated", "true");
});

test("gallery keeps keyboard focus through animated slide changes", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("realizacje/apartament-mokotow/");
  const thumbnail = page.getByRole("button", { name: /^Powiększ zdjęcie 1/ });
  await thumbnail.click();
  const dialog = page.getByRole("dialog");
  const next = dialog.getByRole("button", { name: "Następne zdjęcie" });
  await next.click();
  await expect(next).toBeFocused();
  await expect(dialog.getByRole("status")).toContainText("2 / 4");
  await page.keyboard.press("ArrowRight");
  await expect(dialog.getByRole("status")).toContainText("3 / 4");
  await expect(dialog.locator(".lightbox-photo")).toHaveCount(1);
  await page.keyboard.press("Escape");
  await expect(thumbnail).toBeFocused();
});
