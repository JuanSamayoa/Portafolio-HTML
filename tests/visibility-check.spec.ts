import { expect, test, type Page } from "@playwright/test";

test("revisión de motion: contenido visible y sin errores tras el scroll", async ({ page }) => {
  const notFound: string[] = [];
  page.on("response", (res) => {
    if (res.status() === 404) notFound.push(res.url());
  });

  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/");

  // Scroll al final para activar IntersectionObserver
  await page.evaluate(() => {
    window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" });
  });
  await page.waitForLoadState("networkidle");

  // Verificar que los elementos clave son visibles.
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

  // Encabezados de sección visibles con opacity 1 sin recortes
  const headerOpacity = await page.evaluate(() => {
    const headers = [...document.querySelectorAll(".section-title")];
    return headers.every((h) => getComputedStyle(h).opacity === "1");
  });
  expect(headerOpacity).toBe(true);

  // Esperar a que las animaciones de count-up terminen (~1.6 s)
  await page.waitForTimeout(1600);

  // Contadores exactos sin decimales crudos
  const heroMetrics = await page.evaluate(() => {
    return [...document.querySelectorAll(".metric-num")].map((el) => el.textContent?.trim() ?? "");
  });
  expect(heroMetrics).toContain("3+");
  expect(heroMetrics).toContain("48+");
  expect(heroMetrics).toContain("GMT-6");
  for (const value of heroMetrics) {
    expect(value).not.toMatch(/\./);
  }

  const impactValues = await page.evaluate(() => {
    return [...document.querySelectorAll(".impact-value")].map((el) => el.textContent?.trim() ?? "");
  });
  expect(impactValues).toEqual(expect.arrayContaining(["30%", "25%", "100%", "3+"]));
  for (const value of impactValues) {
    expect(value).not.toMatch(/\./);
  }

  // Sin desbordamiento horizontal en tarjetas del Hero e Impact
  const overflowOk = await page.evaluate(() => {
    const containers = [...document.querySelectorAll(".hero-card, .impact-card")];
    return containers.every((el) => {
      const node = el as HTMLElement;
      return node.scrollWidth <= node.clientWidth + 1;
    });
  });
  expect(overflowOk).toBe(true);

  // Las 7 tarjetas de Proyectos mantienen opacity 1
  const projectCardStyles = await page.evaluate(() => {
    const cards = [...document.querySelectorAll("#proyectos .project-card")];
    return cards.map((c) => getComputedStyle(c).opacity);
  });
  expect(projectCardStyles).toHaveLength(7);
  for (const opacity of projectCardStyles) {
    expect(opacity).toBe("1");
  }

  // Sin errores de consola ni violaciones de CSP ni pageerror
  const errors: string[] = [];
  page.on("pageerror", (err) => errors.push(err.message));
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });

  expect(notFound, "recursos 404 al cargar la página").toHaveLength(0);

  await page.reload();
  await page.waitForLoadState("networkidle");
  expect(errors).toHaveLength(0);
});