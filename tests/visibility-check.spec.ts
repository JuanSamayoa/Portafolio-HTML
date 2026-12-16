import { expect, test, type Page } from "@playwright/test";

test("revisión de motion: contenido visible y sin errores tras el scroll", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/");

  // Scroll al final para activar IntersectionObserver
  await page.evaluate(() => {
    window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" });
  });
  await page.waitForLoadState("networkidle");

  // Verificar que los elementos clave son visibles.
  // Usar waitForSelector +toBeAttached primero, luego toBeVisible.
  const visibleSelectors = [
    "#hero",
    "h1.hero-title",
    "#impacto",
    "#servicios",
    "#casos",
    "#sobre",
    "#experiencia",
    "#proyectos",
    "#habilidades",
    "#certificaciones",
    "#contacto",
    "footer.site-footer",
  ];

  for (const selector of visibleSelectors) {
    const element = page.locator(selector);
    await element.waitFor({ state: "attached", timeout: 4000 });
    await expect(element).toBeVisible({ timeout: 4000 });
  }

  // Las tarjetas de proyectos son visibles y están presentes
  const cards = page.locator("#proyectos .project-card");
  await expect(cards).toHaveCount(7);
  for (let i = 0; i < 7; i++) {
    await expect(cards.nth(i)).toBeVisible();
  }

  // Sin errores de consola ni violaciones de CSP ni pageerror
  const errors: string[] = [];
  page.on("pageerror", (err) => errors.push(err.message));
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });

  await page.reload();
  await page.waitForLoadState("networkidle");
  expect(errors).toHaveLength(0);
});
