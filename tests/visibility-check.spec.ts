import { expect, test, type Page } from "@playwright/test";

const sectionIds = [
  "impacto",
  "servicios",
  "casos",
  "sobre",
  "experiencia",
  "proyectos",
  "habilidades",
  "toolkit",
  "certificaciones",
  "faq",
  "contacto",
];

async function scrollToSection(page: Page, id: string) {
  await page.evaluate((sid) => {
    const el = document.getElementById(sid);
    if (el) window.scrollTo({ top: el.offsetTop - 80, behavior: "instant" });
  }, id);
  await page.waitForTimeout(800);
}

test("revisión de motion: contenido visible y sin errores tras el scroll", async ({ page }) => {
  const notFound: string[] = [];
  const errors: string[] = [];
  page.on("response", (res) => {
    if (res.status() === 404) notFound.push(res.url());
  });
  page.on("pageerror", (err) => errors.push(err.message));
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });

  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/");
  await page.waitForLoadState("networkidle");

  // El Hero arranca visible sin esperar scroll.
  const heroTitle = page.locator("#hero h1.hero-title");
  await expect(heroTitle).toBeVisible();
  const heroOpacity = await heroTitle.evaluate((el) => getComputedStyle(el).opacity);
  expect(heroOpacity).toBe("1");

  await page.waitForTimeout(1600);

  // Contadores del Hero exactos, sin decimales crudos.
  const heroMetrics = await page.evaluate(() => {
    return [...document.querySelectorAll(".metric-num")].map((el) => el.textContent?.trim() ?? "");
  });
  expect(heroMetrics).toContain("3+");
  expect(heroMetrics).toContain("48+");
  expect(heroMetrics).toContain("GMT-6");
  for (const value of heroMetrics) {
    expect(value).not.toMatch(/\./);
  }

  // Encabezados de sección: opacity 1 sin recortes al entrar en viewport.
  for (const id of sectionIds) {
    await scrollToSection(page, id);
    const headerOpacity = await page.evaluate((sid) => {
      const section = document.getElementById(sid);
      if (!section) return null;
      const headers = [...section.querySelectorAll(".section-title, .contact-title")];
      return headers.length ? headers.every((h) => getComputedStyle(h).opacity === "1") : true;
    }, id);
    expect(headerOpacity, `encabezado no visible en #${id}`).toBe(true);
  }

  // Contadores de Impact exactos.
  await scrollToSection(page, "impacto");
  await page.waitForTimeout(600);
  const impactValues = await page.evaluate(() => {
    return [...document.querySelectorAll(".impact-value")].map((el) => el.textContent?.trim() ?? "");
  });
  expect(impactValues).toEqual(expect.arrayContaining(["30%", "25%", "100%", "3+"]));
  for (const value of impactValues) {
    expect(value).not.toMatch(/\./);
  }

  // Las 7 tarjetas de Proyectos: opacity 1 y transform final al estar en viewport.
  const cards = page.locator("#proyectos .project-card");
  await expect(cards).toHaveCount(7);
  for (let i = 0; i < 7; i++) {
    const card = cards.nth(i);
    await card.evaluate((el) => {
      const top = window.scrollY + el.getBoundingClientRect().top;
      window.scrollTo({ top: top - window.innerHeight * 0.3, behavior: "instant" });
    });
    await page.waitForTimeout(500);
    const style = await card.evaluate((el) => {
      const s = getComputedStyle(el);
      return { opacity: s.opacity, transform: s.transform };
    });
    expect(style.opacity, `tarjeta ${i} no visible`).toBe("1");
    expect(
      ["none", "matrix(1, 0, 0, 1, 0, 0)"].includes(style.transform),
      `tarjeta ${i} con transform inesperado: ${style.transform}`,
    ).toBe(true);
  }

  // Sin desbordamiento horizontal en tarjetas del Hero e Impact.
  const overflowOk = await page.evaluate(() => {
    const containers = [...document.querySelectorAll(".hero-card, .impact-card")];
    return containers.every((el) => {
      const node = el as HTMLElement;
      return node.scrollWidth <= node.clientWidth + 1;
    });
  });
  expect(overflowOk).toBe(true);

  expect(notFound, "recursos 404 al cargar la página").toHaveLength(0);
  expect(errors, "errores de consola o CSP").toHaveLength(0);
});

test("scroll bidireccional: entrada al bajar y reverso al subir", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (err) => errors.push(err.message));
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });

  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/");
  await page.waitForLoadState("networkidle");

  const card = page.locator("#servicios .service-card").first();

  // Bajar hasta Servicios: entra con opacity 1.
  await scrollToSection(page, "servicios");
  await page.waitForTimeout(600);
  expect(await card.evaluate((el) => Number(getComputedStyle(el).opacity))).toBeGreaterThan(0.9);

  // Posición intermedia: el progreso es proporcional al scroll (ni 0 ni 1).
  await page.evaluate(() => {
    const el = document.querySelector("#servicios .service-card") as HTMLElement | null;
    if (!el) return;
    const top = window.scrollY + el.getBoundingClientRect().top;
    window.scrollTo({ top: top - window.innerHeight * 0.8, behavior: "instant" });
  });
  await page.waitForTimeout(300);
  const midOpacity = await card.evaluate((el) => Number(getComputedStyle(el).opacity));
  expect(midOpacity).toBeGreaterThan(0.25);
  expect(midOpacity).toBeLessThan(0.95);

  // Subir por encima de la sección (al Hero): el elemento sale y se repliega.
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.waitForTimeout(600);
  const afterExit = await card.evaluate((el) => Number(getComputedStyle(el).opacity));
  expect(afterExit).toBeLessThan(0.5);

  // Volver a bajar: se vuelve a animar hasta opacity 1.
  await scrollToSection(page, "servicios");
  await page.waitForTimeout(600);
  expect(await card.evaluate((el) => Number(getComputedStyle(el).opacity))).toBeGreaterThan(0.9);

  // Recorrer hasta el final y volver al top sin errores.
  await page.evaluate(() => {
    window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" });
  });
  await page.waitForTimeout(600);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.waitForTimeout(600);
  await expect(page.locator("#hero h1.hero-title")).toBeVisible();

  expect(errors, "errores de consola o CSP").toHaveLength(0);
});

const viewports = [
  { name: "móvil 360", width: 360, height: 800 },
  { name: "tablet vertical 768", width: 768, height: 1024 },
  { name: "tablet horizontal 1024", width: 1024, height: 768 },
  { name: "laptop 1280", width: 1280, height: 800 },
  { name: "desktop 1440", width: 1440, height: 900 },
];

for (const vp of viewports) {
  test(`responsive ${vp.name}: sin overflow, imágenes uniformes y header sin colisiones`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: vp.width, height: vp.height });
    await page.goto("/");
    await page.waitForLoadState("networkidle");

    // Cero desbordamiento horizontal.
    const noOverflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth <= window.innerWidth;
    });
    expect(noOverflow, `overflow horizontal en ${vp.name}`).toBe(true);

    // El conmutador ES | EN permanece visible en la barra superior.
    await expect(
      page.locator(".site-nav .lang-picker-desktop"),
      `ES | EN oculto en ${vp.name}`,
    ).toBeVisible();

    // Todas las imágenes de tarjetas de proyecto tienen la misma altura.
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

    // No-colisión geométrica en el header: separación horizontal >= 10px entre
    // cada par de elementos visibles adyacentes (brand, enlaces, blog, ES|EN, CTA, menú).
    const headerLocators: Array<{ name: string; locator: ReturnType<Page["locator"]> }> = [
      { name: "brand", locator: page.locator(".site-nav .brand").first() },
      { name: "toggle", locator: page.locator(".site-nav .nav-toggle") },
    ];
    const navLinkCount = await page.locator("#primary-navigation a").count();
    for (let i = 0; i < navLinkCount; i++) {
      headerLocators.push({
        name: `nav-link-${i}`,
        locator: page.locator("#primary-navigation a").nth(i),
      });
    }
    headerLocators.push(
      { name: "blog", locator: page.locator(".site-nav .nav-blog") },
      { name: "lang-desktop", locator: page.locator(".site-nav .lang-picker-desktop") },
      { name: "cta", locator: page.locator(".site-nav .nav-cta") },
    );

    const boxes: Array<{ name: string; x: number; y: number; width: number; height: number }> = [];
    for (const item of headerLocators) {
      if (!(await item.locator.isVisible())) continue;
      const box = await item.locator.boundingBox();
      if (box) boxes.push({ name: item.name, ...box });
    }

    boxes.sort((a, b) => a.x - b.x);
    for (let i = 0; i < boxes.length - 1; i++) {
      const current = boxes[i];
      const next = boxes[i + 1];
      const gap = next.x - (current.x + current.width);
      expect(
        gap,
        `${current.name} y ${next.name} se tocan o se solapan en ${vp.name} (gap=${gap.toFixed(1)}px)`,
      ).toBeGreaterThanOrEqual(10);
    }
  });
}
