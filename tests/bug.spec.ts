import { test, expect } from "@playwright/test";

test("Tillbaka till projekten scrollar till projektsektionen", async ({
  page,
}) => {
  // Öppna en sida med ett ogiltigt projekt
  await page.goto("/projects/ogiltigt-projekt");

  // Klicka på tillbaka-länken
  await page
    .getByRole("link", {
      name: /Tillbaka till projekten/,
    })
    .click();

  // Kontrollera att vi kommer till startsidans projektsektion
  await expect(page).toHaveURL(/#projects$/);

  // Kontrollera att projektsektionen faktiskt syns i viewporten
  await expect(page.locator("#projects")).toBeInViewport();
});
