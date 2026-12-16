import { test, expect } from "@playwright/test";

const STORAGE_KEY = "lang";

test.describe("i18n instantáneo en / y OG", () => {
  test("cambia ES ↔ EN en / sin recargar ni cambiar la URL, persiste y actualiza CV", async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("lang", "es");
    await expect(page.locator("html")).toHaveAttribute("data-lang", "es");
    await expect(page.locator(".hero-desc")).toContainText("QA Engineer especializado");
    await expect(page.locator(".nav-cta")).toHaveText("contacto ->");

    await page.locator('.lang-picker-desktop [data-set-lang="en"]').click();

    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.locator("html")).toHaveAttribute("data-lang", "en");
    await expect(page).toHaveURL(/\/$/);
    await expect(page.locator(".hero-desc")).toContainText("QA Engineer specialized");
    await expect(page.locator(".hero-actions .btn-primary")).toHaveText("view projects ->");
    await expect(page.locator(".nav-cta")).toHaveText("contact ->");
    await expect(page.locator(".services-header h2")).toHaveText(
      "QA specialties for product teams",
    );
    await expect(page.locator('.lang-picker-desktop [data-set-lang="en"]')).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    await expect(page.locator('.lang-picker-desktop [data-set-lang="es"]')).toHaveAttribute(
      "aria-pressed",
      "false",
    );
    expect(await page.evaluate((key) => localStorage.getItem(key), STORAGE_KEY)).toBe("en");
    await expect(page.locator("[data-cv-link]")).toHaveAttribute(
      "href",
      "/assets/cv/cv-juan-samayoa-en.pdf",
    );
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      "content",
      "https://juan-samayoa.is-a.dev/og-image-en.png?v=2",
    );
    await expect(
      page.locator('meta[property="og:image:secure_url"]'),
    ).toHaveAttribute(
      "content",
      "https://juan-samayoa.is-a.dev/og-image-en.png?v=2",
    );
    await expect(page.locator("h1")).toContainText("QA Automation Engineer");
    const enDescription = await page
      .locator('meta[name="description"]')
      .getAttribute("content");
    const enOgDescription = await page
      .locator('meta[property="og:description"]')
      .getAttribute("content");
    expect(enDescription?.length ?? 999).toBeLessThanOrEqual(125);
    expect(enOgDescription?.length ?? 999).toBeLessThanOrEqual(125);

    await page.locator('.lang-picker-desktop [data-set-lang="es"]').click();
    await expect(page.locator("html")).toHaveAttribute("lang", "es");
    await expect(page).toHaveURL(/\/$/);
    await expect(page.locator(".hero-desc")).toContainText("QA Engineer especializado");
    expect(await page.evaluate((key) => localStorage.getItem(key), STORAGE_KEY)).toBe("es");
    await expect(page.locator("[data-cv-link]")).toHaveAttribute(
      "href",
      "/assets/cv/cv-juan-samayoa-es.pdf",
    );
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      "content",
      "https://juan-samayoa.is-a.dev/og-image.png?v=2",
    );

    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("lang", "es");
    expect(errors, "console errors").toEqual([]);
  });

  test("en la primera visita usa navigator.language (en-US) y aplica inglés al instante", async ({
    browser,
  }) => {
    const context = await browser.newContext({
      locale: "en-US",
      viewport: { width: 1280, height: 800 },
    });
    const page = await context.newPage();
    const errors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });
    try {
      await page.goto("/");
      await expect(page.locator("html")).toHaveAttribute("lang", "en");
      await expect(page.locator("html")).toHaveAttribute("data-lang", "en");
      await expect(page.locator(".hero-desc")).toContainText("QA Engineer specialized");
      await expect(page.locator(".site-footer")).toContainText("Guatemala City");
      expect(errors).toEqual([]);
    } finally {
      await context.close();
    }
  });

  test("las rutas /en/ y /en/blog/ ya no existen", async ({ request }) => {
    expect((await request.get("/en/")).status()).toBe(404);
    expect((await request.get("/en/blog/")).status()).toBe(404);
  });

  test("og:image y twitter:image usan URL absoluta y la imagen OG responde 200 image/png", async ({
    page,
    request,
  }) => {
    await page.goto("/");
    const ogImage = await page
      .locator('meta[property="og:image"]')
      .getAttribute("content");
    const twitterImage = await page
      .locator('meta[name="twitter:image"]')
      .getAttribute("content");
    expect(ogImage).toBe("https://juan-samayoa.is-a.dev/og-image.png?v=2");
    expect(twitterImage).toBe("https://juan-samayoa.is-a.dev/og-image.png?v=2");
    await expect(
      page.locator('meta[property="og:image:secure_url"]'),
    ).toHaveAttribute(
      "content",
      "https://juan-samayoa.is-a.dev/og-image.png?v=2",
    );
    await expect(page.locator('meta[property="og:image:type"]')).toHaveAttribute(
      "content",
      "image/png",
    );
    await expect(page.locator('meta[property="og:image:width"]')).toHaveAttribute(
      "content",
      "1200",
    );
    await expect(page.locator('meta[property="og:image:height"]')).toHaveAttribute(
      "content",
      "630",
    );
    expect(await page.locator('meta[property="og:image:alt"]').getAttribute("content")).toBeTruthy();
    const description = await page
      .locator('meta[property="og:description"]')
      .getAttribute("content");
    expect(description?.length ?? 999).toBeLessThanOrEqual(125);

    const ogUrl = new URL(ogImage ?? "");
    const response = await request.get(`${ogUrl.pathname}${ogUrl.search}`);
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain("image/png");
    expect(response.headers()["content-length"] ?? "").toBeTruthy();

    const articleImage = await request.get("/og/arquitectura-portafolio-astro.png");
    expect(articleImage.status()).toBe(200);
    expect(articleImage.headers()["content-type"]).toContain("image/png");
  });

  test("el artículo traduce su interfaz al cambiar a EN sin recargar", async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto("/blog/arquitectura-portafolio-astro/");
    await expect(page.locator("html")).toHaveAttribute("lang", "es");
    await page.waitForSelector("pre[data-copy-code]", { timeout: 10000 });

    const copyButtons = page.locator("pre[data-copy-code] .copy-code");
    await expect(copyButtons).toHaveCount(2);
    await expect(copyButtons.first()).toHaveAttribute("aria-label", "Copiar código");
    await expect(page.locator("a.back-to-blog")).toContainText("volver al blog");

    await page.locator(".lang-picker-desktop [data-set-lang=\"en\"]").click();
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(copyButtons.first()).toHaveAttribute("aria-label", "Copy code");
    await expect(page.locator("a.back-to-blog")).toContainText("back to blog");
    await expect(page).toHaveURL(/\/blog\/arquitectura-portafolio-astro\/$/);
    expect(errors, "console errors").toEqual([]);
  });

  test("proyectos: 7 tarjetas, Lumen y MoneyTrack muestran demo y GitHub, traducen y usan placeholders SVG válidos", async ({
    page,
    request,
  }) => {
    const errors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto("/");
    const cards = page.locator(".project-card");
    await expect(cards).toHaveCount(7);

    const lumen = cards.filter({
      has: page.locator("h3", { hasText: /^Lumen$/ }),
    });
    const moneyTrack = cards.filter({
      has: page.locator("h3", { hasText: /^MoneyTrack$/ }),
    });
    await expect(lumen).toHaveCount(1);
    await expect(moneyTrack).toHaveCount(1);

    await expect(lumen.locator(".project-desc")).toHaveText(
      "Reproductor web minimalista 100 % cliente para listas M3U/M3U8, streams HLS con guía EPG y archivos locales. Incluye soporte PiP, subtítulos SRT/VTT, búsqueda difusa, temas claro/oscuro, PWA offline y respaldo JSON.",
    );
    await expect(lumen.locator(".stack-chip")).toHaveText([
      "Svelte",
      "Vite",
      "Video.js",
      "HLS / M3U8",
      "PWA",
      "LocalStorage",
    ]);
    await expect(lumen.locator("img")).toHaveAttribute(
      "src",
      "/assets/projects/lumen-placeholder.svg",
    );
    await expect(lumen.locator("img")).toHaveAttribute(
      "alt",
      "Vista previa de Lumen",
    );
    await expect(
      lumen.locator('a[href="https://github.com/JuanSamayoa/Lumen"]'),
    ).toHaveCount(1);
    await expect(lumen.locator(".project-actions a")).toHaveCount(2);
    await expect(
      lumen.locator('a[data-i18n="projects.demo"]'),
    ).toHaveAttribute("href", "https://lumen-tawny-theta.vercel.app/");
    await expect(
      lumen.locator('a[data-i18n="projects.demo"]'),
    ).toHaveText("ver demo ->");

    await expect(moneyTrack.locator(".project-desc")).toHaveText(
      "Aplicación web offline-first para control de finanzas personales con CRUD de movimientos, presupuestos mensuales con alertas, metas de ahorro, estadísticas interactivas con Chart.js, movimientos recurrentes e importación/exportación CSV y JSON.",
    );
    await expect(moneyTrack.locator(".stack-chip")).toHaveText([
      "JavaScript ES",
      "HTML5",
      "CSS3",
      "Chart.js",
      "LocalStorage",
      "Vite",
      "GitHub Actions",
    ]);
    await expect(moneyTrack.locator("img")).toHaveAttribute(
      "src",
      "/assets/projects/moneytrack-placeholder.svg",
    );
    await expect(moneyTrack.locator("img")).toHaveAttribute(
      "alt",
      "Vista previa de MoneyTrack",
    );
    await expect(
      moneyTrack.locator('a[href="https://github.com/JuanSamayoa/MoneyTrack"]'),
    ).toHaveCount(1);
    await expect(moneyTrack.locator(".project-actions a")).toHaveCount(2);
    await expect(
      moneyTrack.locator('a[data-i18n="projects.demo"]'),
    ).toHaveAttribute("href", "https://juansamayoa.github.io/MoneyTrack/");
    await expect(
      moneyTrack.locator('a[data-i18n="projects.demo"]'),
    ).toHaveText("ver demo ->");

    const lumenSvg = await request.get(
      "/assets/projects/lumen-placeholder.svg",
    );
    expect(lumenSvg.status()).toBe(200);
    expect(lumenSvg.headers()["content-type"]).toContain("image/svg+xml");
    const lumenMarkup = await lumenSvg.text();
    expect(lumenMarkup).toContain('<svg xmlns="http://www.w3.org/2000/svg"');
    expect(lumenMarkup).toContain('width="800" height="450"');
    for (const label of [
      "REPRODUCTOR M3U",
      "+ Añadir lista",
      "Selecciona un canal para empezar",
      "TODOS",
      "FAVORITOS",
      "RECIENTES",
      "Buscar canales...",
      "Preview pendiente / Preview pending",
    ]) {
      expect(lumenMarkup, label).toContain(label);
    }

    const moneySvg = await request.get(
      "/assets/projects/moneytrack-placeholder.svg",
    );
    expect(moneySvg.status()).toBe(200);
    expect(moneySvg.headers()["content-type"]).toContain("image/svg+xml");
    const moneyMarkup = await moneySvg.text();
    expect(moneyMarkup).toContain('<svg xmlns="http://www.w3.org/2000/svg"');
    expect(moneyMarkup).toContain('width="800" height="450"');
    for (const label of [
      "MoneyTrack",
      "Dashboard",
      "Movimientos",
      "Presupuestos",
      "Metas de ahorro",
      "Estadísticas",
      "SALDO DISPONIBLE",
      "INGRESOS",
      "GASTOS",
      "AHORRO",
      "Gastos por categoría",
      "Ingresos vs gastos",
      "Preview pendiente / Preview pending",
    ]) {
      expect(moneyMarkup, label).toContain(label);
    }

    await page.locator('.lang-picker-desktop [data-set-lang="en"]').click();
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(lumen.locator(".project-desc")).toHaveText(
      "100% client-side minimalist web player for M3U/M3U8 playlists, HLS streams with EPG guide, and local videos. Features PiP, SRT/VTT subtitles, fuzzy search, light/dark themes, offline PWA support, and JSON backups.",
    );
    await expect(
      lumen.locator('a[data-i18n="projects.demo"]'),
    ).toHaveText("view demo ->");
    await expect(lumen.locator("img")).toHaveAttribute(
      "alt",
      "Preview of Lumen",
    );
    await expect(moneyTrack.locator(".project-desc")).toHaveText(
      "Offline-first personal finance web app featuring transaction CRUD, monthly budgets with alerts, savings goals, interactive Chart.js analytics, recurring entries, and CSV/JSON import and export.",
    );
    await expect(
      moneyTrack.locator('a[data-i18n="projects.demo"]'),
    ).toHaveText("view demo ->");
    await expect(moneyTrack.locator("img")).toHaveAttribute(
      "alt",
      "Preview of MoneyTrack",
    );
    expect(errors, "console errors").toEqual([]);
  });
});
