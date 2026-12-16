import { expect, test } from "@playwright/test";

test("motion: sistema de animaciones ejecutado sin errores ni CSP", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/");

  // Verificar que el script de motion se cargó y ejecutó sin pageerror
  const errors: string[] = [];
  page.on("pageerror", (err) => errors.push(err.message));
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });

  await page.waitForLoadState("networkidle");

  // Hero debe tener data-hero-anim="true" (animación activada)
  await expect(page.locator("#hero")).toHaveAttribute("data-hero-anim", "true");

  // Contenido del hero visible
  const heroTitle = page.locator("h1.hero-title");
  await heroTitle.waitFor({ state: "visible", timeout: 4000 });
  const heroCard = page.locator(".hero-card");
  await heroCard.waitFor({ state: "visible", timeout: 4000 });

  // Secciones y tarjetas tienen clase visible o opacity 1 tras scroll
  await page.evaluate(() => {
    window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" });
  });
  await page.waitForTimeout(600);

  const sectionOpacity1 = await page.evaluate(() => {
    const sections = [...document.querySelectorAll("section[id]")];
    return sections.every((s) => {
      const style = getComputedStyle(s);
      return style.opacity === "1" && style.visibility !== "hidden";
    });
  });
  expect(sectionOpacity1).toBe(true);

  // Tarjetas de proyectos: al centrar cada tarjeta, opacity 1 y transform final.
  const cards = page.locator("#proyectos .project-card");
  const cardCount = await cards.count();
  expect(cardCount).toBe(7);
  for (let i = 0; i < cardCount; i++) {
    const card = cards.nth(i);
    await card.evaluate((el) => {
      el.scrollIntoView({ block: "center", behavior: "instant" });
    });
    await page.waitForTimeout(400);
    const style = await card.evaluate((el) => {
      const s = getComputedStyle(el);
      return { opacity: s.opacity, transform: s.transform, visibility: s.visibility };
    });
    expect(style.opacity, `tarjeta ${i}`).toBe("1");
    expect(style.visibility).toBe("visible");
    expect(["none", "matrix(1, 0, 0, 1, 0, 0)"]).toContain(style.transform);
  }

  // Sin errores de consola ni violaciones de CSP
  expect(errors).toHaveLength(0);
});
