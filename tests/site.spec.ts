import { expect, test, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { projects } from "../data/projects";

const coreRoutes = [
  ["./", "Przestrzeń, która ma znaczenie."],
  ["o-studiu/", "Projektujemy z myślą o życiu."],
  ["oferta/", "Projekt w Twoim zakresie."],
  ["realizacje/", "Przestrzenie z charakterem."],
  ["kontakt/", "Porozmawiajmy o projekcie."],
  ["polityka-prywatnosci/", "Polityka prywatności."],
] as const;
const routeList = [
  ...coreRoutes,
  ...projects.map((project) => [`realizacje/${project.slug}/`, project.name] as const),
];
const widths = [320, 375, 390, 768, 1024, 1440, 1920, 2560];
const auditTags = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

async function scan(page: Page) {
  const { violations } = await new AxeBuilder({ page }).withTags(auditTags).analyze();
  expect(
    violations.map(({ id, nodes }) => ({ id, targets: nodes.map(({ target }) => target) })),
  ).toEqual([]);
}

for (const [path, heading] of routeList) {
  test(`route and assets: ${path}`, async ({ page }) => {
    if (path === "./") await page.emulateMedia({ reducedMotion: "no-preference" });
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
    page.on("response", (response) => {
      if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`);
    });

    expect((await page.goto(path))?.status()).toBe(200);
    await expect(page.getByRole("heading", { name: heading, level: 1, exact: true })).toBeVisible();
    await expect(page.locator("html")).toHaveAttribute("lang", "pl");
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      "content",
      "noindex, nofollow",
    );
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      "content",
      /(?:og\.jpg|1280\.webp)$/,
    );
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all(
        [...document.images].map((image) => {
          image.loading = "eager";
          return image.decode();
        }),
      );
    });
    expect(errors).toEqual([]);
  });
}

test("all views fit at the eight requested widths", async ({ page }) => {
  test.setTimeout(120_000);
  for (const width of widths) {
    await page.setViewportSize({ width, height: 900 });
    for (const [path] of routeList) {
      await page.goto(path, { waitUntil: "domcontentloaded" });
      const overflow = await page.evaluate(async () => {
        await document.fonts.ready;
        return document.documentElement.scrollWidth - document.documentElement.clientWidth;
      });
      expect(overflow, `${path} at ${width}px`).toBeLessThanOrEqual(1);
    }
  }
});

test("mobile navigation, skip link and in-page service links", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("./");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Przejdź do treści" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();

  const toggle = page.getByRole("button", { name: "Otwórz menu" });
  await toggle.focus();
  await page.keyboard.press("Enter");
  const nav = page.getByRole("navigation", { name: "Nawigacja mobilna" });
  await expect(nav).toBeVisible();
  await page.keyboard.press("Tab");
  await expect(nav.getByRole("link", { name: "O studiu" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(nav).toBeHidden();
  await expect(toggle).toBeFocused();
  await toggle.click();
  await nav.getByRole("link", { name: "Oferta" }).click();
  await expect(page).toHaveURL(/\/oferta\/$/);
  await expect(nav).toBeHidden();

  await page.goto("./");
  await page.getByRole("link", { name: /Wnętrza mieszkalne/ }).click();
  await expect(page).toHaveURL(/\/oferta\/#wnetrza-mieszkalne$/);
  await expect(page.locator("#wnetrza-mieszkalne")).toBeInViewport();
});

test("portfolio filters and direct case navigation", async ({ page }) => {
  await page.goto("realizacje/");
  const projects = page.getByRole("article");
  await expect(projects).toHaveCount(6);
  for (const [label, count] of [
    ["Mieszkania", 4],
    ["Domy", 1],
    ["Komercyjne", 1],
    ["Wszystkie", 6],
  ] as const) {
    const button = page.getByRole("button", { name: label, exact: true });
    await button.focus();
    await page.keyboard.press("Enter");
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(projects).toHaveCount(count);
    await expect(page.getByRole("status")).toHaveText(`Liczba projektów: ${count}`);
  }
  await projects.getByRole("link", { name: /Apartament Mokotów/ }).click();
  await expect(page).toHaveURL(/\/realizacje\/apartament-mokotow\/$/);
  await expect(page.getByRole("button", { name: /^Powiększ zdjęcie/ })).toHaveCount(4);
  await page.getByRole("link", { name: /Następny projekt/ }).click();
  await expect(page).toHaveURL(/\/realizacje\/dom-pod-warszawa\/$/);
  await page.getByRole("link", { name: /Poprzedni projekt/ }).click();
  await expect(page).toHaveURL(/\/realizacje\/apartament-mokotow\/$/);
});

test("lightbox wraps, restores focus, and passes axe audit", async ({ page }) => {
  await page.goto("realizacje/apartament-mokotow/");
  const thumbnail = page.getByRole("button", { name: /^Powiększ zdjęcie 1/ });
  await thumbnail.focus();
  await page.keyboard.press("Enter");
  const dialog = page.getByRole("dialog", { name: "Powiększona galeria" });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("button", { name: "Zamknij galerię" })).toBeFocused();
  await expect(dialog.getByRole("status")).toContainText("1 / 4");
  await page.keyboard.press("ArrowLeft");
  await expect(dialog.getByRole("status")).toContainText("4 / 4");
  await dialog.getByRole("button", { name: "Następne zdjęcie" }).click();
  await expect(dialog.getByRole("status")).toContainText("1 / 4");
  await scan(page);
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(thumbnail).toBeFocused();
});

test("contact form validates demo data without a submission request", async ({ page }) => {
  const writes: string[] = [];
  page.on("request", (request) => {
    if (!["GET", "HEAD", "OPTIONS"].includes(request.method())) writes.push(request.url());
  });
  await page.goto("kontakt/");
  const submit = page.getByRole("button", { name: "Sprawdź zapytanie" });
  await submit.click();
  await expect(page.getByLabel("Imię i nazwisko")).toBeFocused();
  await expect(page.getByLabel("E-mail")).toHaveAttribute("aria-describedby", "email-error");
  await expect(page.getByText("Wpisz poprawny adres e-mail.")).toBeVisible();
  await page.getByLabel("Imię i nazwisko").fill("Jan Przykładowy");
  await page.getByLabel("E-mail").fill("jan@example.com");
  await page.getByLabel("Telefon").fill("abc");
  await page.getByLabel("Rodzaj nieruchomości").selectOption("Mieszkanie");
  await page.getByLabel("Lokalizacja inwestycji").fill("Warszawa");
  await page.getByLabel("Powierzchnia w m²").fill("78,5");
  await page.getByLabel("Orientacyjny budżet").selectOption("Do ustalenia");
  await page.getByLabel("Planowany termin rozpoczęcia").selectOption("Za 3–6 miesięcy");
  await page
    .getByLabel("Wiadomość")
    .fill("Projekt mieszkania z otwartą kuchnią i strefą do pracy.");
  await submit.click();
  await expect(page.getByText(/Wpisz numer telefonu/)).toBeVisible();
  await page.getByLabel("Telefon").fill("+48 500 123 456");
  await submit.click();
  await expect(page.getByRole("status")).toContainText("Dane przeszły walidację");
  await expect(page).toHaveURL(/\/kontakt\/$/);
  await page.getByLabel("Wiadomość").fill("Nowa wiadomość przykładowa.");
  await expect(page.getByRole("status")).toBeEmpty();
  expect(writes).toEqual([]);
});

test("missing and unknown project routes show the custom 404", async ({ page }) => {
  for (const path of ["brak-strony/", "realizacje/brak-projektu/"]) {
    expect((await page.goto(path))?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Nie znaleźliśmy tej strony.");
    await scan(page);
    await page.getByRole("link", { name: "Wróć na stronę główną" }).click();
    await expect(
      page.getByRole("heading", { level: 1, name: "Przestrzeń, która ma znaczenie." }),
    ).toBeVisible();
  }
});

for (const [path] of [...coreRoutes, ["realizacje/apartament-mokotow/"] as const]) {
  test(`axe audit: ${path}`, async ({ page }) => {
    await page.goto(path);
    await scan(page);
  });
}
