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

  // Tarjetas de proyectos en el viewport: opacity 1 y transform final none
  await page.evaluate(() => {
    const el = document.getElementById("proyectos");
    if (el) window.scrollTo({ top: el.offsetTop - 80, behavior: "instant" });
  });
  await page.waitForTimeout(1400);

  const cardStyles = await page.evaluate(() => {
    const cards = [...document.querySelectorAll("#proyectos .project-card")].filter((c) => {
      const rect = c.getBoundingClientRect();
      // Tarjeta ya asentada: su borde superior pasó el umbral de entrada (65%).
      return rect.top < window.innerHeight * 0.6 && rect.bottom > 0;
    });
    return cards.map((c) => {
      const style = getComputedStyle(c);
      return {
        opacity: style.opacity,
        transform: style.transform,
        visibility: style.visibility,
      };
    });
  });
  expect(cardStyles.length).toBeGreaterThan(0);
  for (const card of cardStyles) {
    expect(card.opacity).toBe("1");
    expect(card.visibility).toBe("visible");
    expect(["none", "matrix(1, 0, 0, 1, 0, 0)"]).toContain(card.transform);
  }

  // Sin errores de consola ni violaciones de CSP
  expect(errors).toHaveLength(0);
});
