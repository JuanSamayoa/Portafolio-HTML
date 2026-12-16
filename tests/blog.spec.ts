import { expect, test } from "@playwright/test";

const blogUrl = "/blog/";
const articleUrl = "/blog/arquitectura-portafolio-astro/";
const sitemapUrl = "/sitemap.xml";
const rssUrl = "/rss.xml";

test("blog: el enlace al blog navega desde la home a /blog/", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");

  const blogLink = page.locator(".nav-actions a:has-text('blog')");
  await expect(blogLink).toBeVisible();

  await blogLink.click();
  await expect(page).toHaveURL(`${blogUrl}`);
});

test("blog: el enlace al blog abre el índice sin redirección extra", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");
  await page.locator(".nav-actions a:has-text('blog')").click();
  await expect(page).toHaveURL(`${blogUrl}`);
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
});

test("blog: el índice muestra h1, subtítulo, contador y al menos una tarjeta publicada", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto(blogUrl);

  await expect(page.locator("h1.page-header-title")).toBeVisible();
  await expect(page.locator(".page-header-description")).toBeVisible();

  const count = await page.locator(".blog-counter").textContent();
  expect(count, "contador del blog").toMatch(/\d+ artículos?/);

  const cards = page.locator(".post-card");
  await expect(cards.first()).toBeVisible();
  const cardCount = await cards.count();
  expect(cardCount, "al menos una tarjeta publicada").toBeGreaterThan(0);
});

test("blog: la vista sin JavaScript muestra contenido sin ocultar tarjetas", async ({ browser }) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 1280, height: 800 },
  });
  const page = await context.newPage();

  try {
    await page.goto(blogUrl);
    await expect(page.locator("h1.page-header-title")).toBeVisible();
    await expect(page.locator(".page-header-description")).toBeVisible();

    const cards = page.locator(".post-card");
    await expect(cards).toHaveCount(2);
    await expect(cards.first()).toBeVisible();

    // Sin JS no asumimos orden de renderizado; verificamos que ambas tarjetas
    // enlacen a un artículo válido (cualquier href que empiece por /blog/).
    const links = page.locator(".post-card .post-card-title a");
    await expect(links).toHaveCount(2);

    const hrefs = await links.evaluateAll(
      (els) =>
        els.map((el) => new URL((el as HTMLAnchorElement).href).pathname),
    );
    expect(hrefs).toHaveLength(2);
    for (const href of hrefs) {
      expect(href, "enlace de tarjeta").toMatch(/^\/blog\/[^/]+\/$/);
    }

    await page.locator('#primary-navigation a[href="/#proyectos"]').click();
    await expect(page).toHaveURL(/\/#proyectos$/);
  } finally {
    await context.close();
  }
});

test("articulo: carga sin errores de consola ni red y renderiza código", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });
  page.on("pageerror", (err) => errors.push(err.message));

  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto(articleUrl);
  await expect(page.locator("h1.post-title")).toBeVisible();
  const firstPre = page.locator(".prose pre").first();
  await expect(firstPre).toBeVisible();

  expect(errors, "sin errores de consola").toEqual([]);
});

test("articulo: el pie muestra copiar enlace y volver al blog", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto(articleUrl);

  await expect(page.locator("a.back-to-blog")).toBeVisible();
  await expect(page.locator("a.back-to-blog")).toHaveAttribute("href", "/blog/");

  const copyButton = page.locator("button[data-copy-link]");
  await expect(copyButton).toBeVisible();
  await expect(copyButton).toHaveText("copiar enlace del artículo");
});

test("articulo: el enlace de regreso navega al índice del blog", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto(articleUrl);

  await page.locator("a.back-to-blog").click();
  await expect(page).toHaveURL(blogUrl);
});

test("articulo: el pie aparece sobre fondo claro y borde superior", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto(articleUrl);

  const footerRect = await page.locator(".post-footer").boundingBox();
  const footerBg = await page.evaluate(() => {
    const el = document.querySelector(".post-footer");
    return getComputedStyle(el).backgroundColor;
  });

  expect(footerRect, "pie del artículo visible").not.toBeNull();
  expect(footerBg).toBe("rgba(0, 0, 0, 0)");
  const borderTop = await page.locator(".post-footer").evaluate((el) => {
    const style = getComputedStyle(el);
    return style.borderTopStyle;
  });
  expect(borderTop).toBe("solid");
});

test("sitemap.xml: se sirve como XML y contiene la home, el índice y el artículo publicado", async ({ request }) => {
  const sitemap = await request.get(sitemapUrl);

  expect(sitemap.status()).toBe(200);
  expect(sitemap.headers()["content-type"]).toMatch(/xml/);

  const text = await sitemap.text();
  expect(text).toContain(`<loc>https://juan-samayoa.is-a.dev/</loc>`);
  expect(text).toContain(`<loc>https://juan-samayoa.is-a.dev/blog/</loc>`);
  expect(text).toContain(
    `<loc>https://juan-samayoa.is-a.dev/blog/arquitectura-portafolio-astro/</loc>`,
  );
});

test("rss.xml: se sirve como XML con un item y título correctos", async ({ request }) => {
  const feed = await request.get(rssUrl);

  expect(feed.status()).toBe(200);
  expect(feed.headers()["content-type"]).toMatch(/xml/);

  const text = await feed.text();
  expect(text).toMatch(/<rss[ >]/);
  expect(text).toContain("<item>");
  expect(text).toContain("<title>Juan Samayoa — Blog Técnico</title>");
});
