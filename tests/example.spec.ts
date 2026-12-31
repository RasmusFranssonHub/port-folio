import { test, expect } from "@playwright/test";

test.describe("Portfolio - E2E tester", () => {
  // Test 1: Startsidan laddas korrekt
  test("Startsidan laddas korrekt", async ({ page }) => {
    await page.goto("/");

    await expect(page).toHaveURL("/");
    await expect(
      page.getByRole("heading", { name: "PROJEKTEN." }),
    ).toBeVisible();
  });

  // Test 2: Alla sex projekt visas
  test("Alla projekt visas på startsidan", async ({ page }) => {
    await page.goto("/");

    const projectLinks = page.getByRole("link", {
      name: /Läs mer om/,
    });

    await expect(projectLinks).toHaveCount(6);
  });

  // Test 3: Filtrera projekt med React
  test("Användaren kan filtrera projekt med React", async ({ page }) => {
    await page.goto("/");

    await page
      .getByRole("button", {
        name: "React",
        exact: true,
      })
      .click();

    await expect(
      page.getByRole("link", { name: "Läs mer om Back-office" }),
    ).toBeVisible();

    await expect(
      page.getByRole("link", { name: "Läs mer om Offertor" }),
    ).toHaveCount(0);
  });

  // Test 4: Användaren kan öppna ett projekt
  test("Användaren kan öppna Offertor", async ({ page }) => {
    await page.goto("/");

    await page
      .getByRole("link", {
        name: "Läs mer om Offertor",
      })
      .click();

    await expect(page).toHaveURL("/projects/offertor");

    await expect(page.getByRole("heading", { name: "Offertor" })).toBeVisible();
  });

  // Test 5: Användaren kan rensa ett filter
  test("Användaren kan rensa projektfilter", async ({ page }) => {
    await page.goto("/");

    await page
      .getByRole("button", {
        name: "React",
        exact: true,
      })
      .click();

    await page
      .getByRole("button", {
        name: /Rensa/,
      })
      .click();

    const projectLinks = page.getByRole("link", {
      name: /Läs mer om/,
    });

    await expect(projectLinks).toHaveCount(6);
  });

  // Test 6: Negativt test - ogiltigt projekt
  test("Ogiltigt projekt visar ett felmeddelande", async ({ page }) => {
    await page.goto("/projects/ogiltigt-projekt");

    await expect(page.getByText("Projektet kunde inte hittas.")).toBeVisible();

    await expect(
      page.getByRole("link", {
        name: "← Tillbaka till projekten",
      }),
    ).toBeVisible();
  });

  // Test 7: Filtrera med TypeScript
  test("Användaren kan filtrera projekt med TypeScript", async ({ page }) => {
    await page.goto("/");

    await page
      .getByRole("button", {
        name: "TypeScript",
        exact: true,
      })
      .click();

    await expect(
      page.getByRole("link", { name: "Läs mer om Back-office" }),
    ).toBeVisible();

    await expect(
      page.getByRole("link", { name: "Läs mer om Book API" }),
    ).toBeVisible();

    await expect(
      page.getByRole("link", { name: "Läs mer om Offertor" }),
    ).toHaveCount(0);
  });

  // Test 8: Användaren kan återställa filtret med ALLA
  test("ALLA visar samtliga projekt igen", async ({ page }) => {
    await page.goto("/");

    await page
      .getByRole("button", {
        name: "React",
        exact: true,
      })
      .click();

    await page
      .getByRole("button", {
        name: "ALLA",
        exact: true,
      })
      .click();

    await expect(page.getByRole("link", { name: /Läs mer om/ })).toHaveCount(6);
  });

  // Test 9: Användaren kan kombinera flera filter
  test("Flera filter visar endast projekt som matchar alla valda tekniker", async ({
    page,
  }) => {
    await page.goto("/");

    await page
      .getByRole("button", {
        name: "React",
        exact: true,
      })
      .click();

    await page
      .getByRole("button", {
        name: "TypeScript",
        exact: true,
      })
      .click();

    await expect(
      page.getByRole("link", { name: "Läs mer om Back-office" }),
    ).toBeVisible();

    await expect(
      page.getByRole("link", { name: "Läs mer om Book API" }),
    ).toHaveCount(0);
  });
});
