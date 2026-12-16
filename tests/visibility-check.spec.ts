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

const viewports = [
  { name: "móvil 360", width: 360, height: 800 },
  { name: "tablet vertical 768", width: 768, height: 1024 },
  { name: "tablet horizontal 1024", width: 1024, height: 768 },
  { name: "desktop 1440", width: 1440, height: 900 },
];

for (const vp of viewports) {
  test(`responsive ${vp.name}: sin overflow, imágenes uniformes y header alineado`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: vp.width, height: vp.height });
    await page.goto("/");
    await page.evaluate(() => {
      window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" });
    });
    await page.waitForLoadState("networkidle");

    // Cero desbordamiento horizontal
    const noOverflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth <= window.innerWidth;
    });
    expect(noOverflow, `overflow horizontal en ${vp.name}`).toBe(true);

    // Todas las imágenes de tarjetas de proyecto tienen la misma altura
    const imageHeights = await page.evaluate(() => {
      return [...document.querySelectorAll("#proyectos .project-card .project-img img")].map(
        (img) => (img as HTMLElement).getBoundingClientRect().height,
      );
    });
    expect(imageHeights.length).toBeGreaterThan(0);
    const firstHeight = imageHeights[0];
    for (const h of imageHeights) {
      expect(Math.abs(h - firstHeight), `altura de imagen distinta en ${vp.name}`).toBeLessThan(1);
    }

    // Ningún enlace visible del header se parte en varias líneas ni se solapa
    const headerOk = await page.evaluate(() => {
      const nav = document.querySelector(".site-nav");
      if (!nav) return false;
      const links = [...nav.querySelectorAll("a")].filter((a) => {
        const style = getComputedStyle(a);
        const rect = a.getBoundingClientRect();
        return style.display !== "none" && style.visibility !== "hidden" && rect.width > 0 && rect.height > 0;
      });
      for (const a of links) {
        const rect = a.getBoundingClientRect();
        // Un enlace de una sola línea no supera ~48px de alto
        if (rect.height > 48) return false;
      }
      for (let i = 0; i < links.length; i++) {
        for (let j = i + 1; j < links.length; j++) {
          const a = links[i].getBoundingClientRect();
          const b = links[j].getBoundingClientRect();
          const overlapX = Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left));
          const overlapY = Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top));
          if (overlapX > 12 && overlapY > 4) return false;
        }
      }
      return true;
    });
    expect(headerOk, `header con enlaces partidos o solapados en ${vp.name}`).toBe(true);
  });
}