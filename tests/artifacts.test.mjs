import assert from "node:assert/strict";
import { access, readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import matter from "gray-matter";
import { estimateWidth, fitTitle } from "../scripts/generate-og.mjs";

const PROJECT_ROOT = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
);
const DIST_DIR = path.join(PROJECT_ROOT, "dist", "client");
const BLOG_DIR = path.join(PROJECT_ROOT, "src", "content", "blog");
const SITE_URL = "https://juan-samayoa.is-a.dev";
const OG_QUERY = "?v=2";

const criticalRoutes = [
  {
    file: "index.html",
    canonical: `${SITE_URL}/`,
    lang: "es",
    robots: "index",
    ogImage: "/og-image.png",
  },
  {
    file: "blog/index.html",
    canonical: `${SITE_URL}/blog/`,
    lang: "es",
    robots: "index",
    ogImage: "/og-image.png",
  },
  {
    file: "thanks/index.html",
    canonical: `${SITE_URL}/thanks`,
    lang: "es",
    robots: "noindex",
    ogImage: "/og-image.png",
  },
  {
    file: "404.html",
    canonical: `${SITE_URL}/404`,
    lang: "es",
    robots: "noindex",
    ogImage: "/og-image.png",
  },
  {
    file: "toolkit/sql/index.html",
    canonical: `${SITE_URL}/toolkit/sql`,
    lang: "es",
    robots: "noindex",
    ogImage: "/og-image.png",
  },
];

function parseAttributes(tag) {
  const attributes = {};
  const body = tag.replace(/^<\s*\/?\s*[a-z][\w:-]*/i, "").replace(/\/?>$/, "");
  const pattern =
    /([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
  for (const match of body.matchAll(pattern)) {
    attributes[match[1].toLowerCase()] = match[2] ?? match[3] ?? match[4] ?? "";
  }
  return attributes;
}

function collectTags(html, tagName) {
  const pattern = new RegExp(`<${tagName}\\b[^>]*>`, "gi");
  return [...html.matchAll(pattern)].map((match) => parseAttributes(match[0]));
}

function getMeta(html, attribute, key) {
  const wanted = key.toLowerCase();
  for (const attributes of collectTags(html, "meta")) {
    if ((attributes[attribute] ?? "").toLowerCase() === wanted) {
      return attributes.content ?? "";
    }
  }
  return "";
}

function getLinks(html) {
  return collectTags(html, "link");
}

function getTitle(html) {
  const match = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  return match ? match[1].trim() : "";
}

async function readDist(relativePath) {
  return readFile(path.join(DIST_DIR, relativePath), "utf8");
}

async function existsInDist(relativePath) {
  try {
    await access(path.join(DIST_DIR, relativePath));
    return true;
  } catch {
    return false;
  }
}

async function readPngSize(relativePath) {
  const buffer = await readFile(path.join(DIST_DIR, relativePath));
  assert.equal(
    buffer.subarray(0, 8).toString("hex"),
    "89504e470d0a1a0a",
    `${relativePath}: firma PNG`,
  );
  return { width: buffer.readUInt32BE(16), height: buffer.readUInt32BE(20) };
}

async function readPublishedPosts() {
  const files = (await readdir(BLOG_DIR))
    .filter((file) => file.endsWith(".md") || file.endsWith(".mdx"))
    .sort();
  const posts = [];
  for (const file of files) {
    const slug = file.replace(/\.(md|mdx)$/, "");
    const raw = await readFile(path.join(BLOG_DIR, file), "utf8");
    const { data } = matter(raw);
    if (data.draft === true) continue;
    posts.push({ slug, title: String(data.title ?? "") });
  }
  return posts;
}

function assertWellFormedXml(xml, label) {
  const source = xml.replace(/^\uFEFF/, "").trim();
  assert.ok(
    source.startsWith('<?xml version="1.0" encoding="UTF-8"?>'),
    `${label}: declaración XML`,
  );
  const body = source.replace(/^<\?xml[^?]*\?>\s*/, "");
  const tokenPattern =
    /<(\/?)([A-Za-z_][\w:.-]*)([^<>]*?)(\/?)>|<\?[\s\S]*?\?>|<!--[\s\S]*?-->|<!\[CDATA\[[\s\S]*?\]\]>/g;
  const stack = [];
  let rootCount = 0;
  let index = 0;
  let match;

  const checkText = (text) => {
    assert.ok(!/[<>]/.test(text), `${label}: texto con < o > sin escapar`);
    assert.ok(
      !/&(?!(?:amp|lt|gt|quot|apos|#\d+|#x[0-9a-fA-F]+);)/.test(text),
      `${label}: ampersand sin escapar`,
    );
  };

  while ((match = tokenPattern.exec(body))) {
    checkText(body.slice(index, match.index));
    index = tokenPattern.lastIndex;
    if (
      match[0].startsWith("<?") ||
      match[0].startsWith("<!--") ||
      match[0].startsWith("<![CDATA[")
    ) {
      continue;
    }
    const closing = match[1] === "/";
    const name = match[2];
    const selfClosing = match[4] === "/";
    if (closing) {
      const open = stack.pop();
      assert.equal(open, name, `${label}: cierre inesperado </${name}>`);
    } else {
      if (stack.length === 0) rootCount += 1;
      if (!selfClosing) stack.push(name);
    }
  }
  checkText(body.slice(index));
  assert.deepEqual(stack, [], `${label}: etiquetas sin cerrar`);
  assert.equal(rootCount, 1, `${label}: debe tener un único elemento raíz`);
}

function collectElementTexts(xml, tagName) {
  const pattern = new RegExp(`<${tagName}>([\\s\\S]*?)<\\/${tagName}>`, "g");
  return [...xml.matchAll(pattern)].map((match) => match[1].trim());
}

function urlToDistFile(url) {
  const pathname = new URL(url).pathname;
  if (pathname.endsWith("/")) return `${pathname.slice(1)}index.html`;
  if (path.extname(pathname)) return pathname.slice(1);
  return `${pathname.slice(1)}/index.html`;
}

test("rss.xml y sitemap.xml existen, son XML bien formado y tienen la estructura esperada", async () => {
  const rss = await readDist("rss.xml");
  const sitemap = await readDist("sitemap.xml");

  assertWellFormedXml(rss, "rss.xml");
  assertWellFormedXml(sitemap, "sitemap.xml");

  assert.match(rss, /<rss version="2\.0">/);
  assert.equal(collectElementTexts(rss, "language").at(0), "es-gt");
  const rssChannelTitle = collectElementTexts(
    rss.match(/<channel>([\s\S]*?)<\/channel>/)?.[1] ?? "",
    "title",
  ).at(0);
  assert.equal(rssChannelTitle, "Juan Samayoa — Blog Técnico");
  assert.ok(collectElementTexts(rss, "item").length >= 1);
  assert.match(rss, /<item>[\s\S]*<title>[\s\S]*<link>[\s\S]*<guid[\s\S]*<pubDate>/);

  assert.match(
    sitemap,
    /<urlset xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9">/,
  );
  const priorities = collectElementTexts(sitemap, "priority");
  assert.ok(priorities.length >= 4);
  for (const priority of priorities) {
    const value = Number(priority);
    assert.ok(
      Number.isFinite(value) && value >= 0 && value <= 1,
      `prioridad inválida: ${priority}`,
    );
  }
  const locs = collectElementTexts(sitemap, "loc");
  assert.equal(new Set(locs).size, locs.length, "loc duplicados en sitemap");
});

test("sitemap incluye las rutas críticas y todos los artículos publicados sin subrutas /en/", async () => {
  const sitemap = await readDist("sitemap.xml");
  const locs = collectElementTexts(sitemap, "loc");
  const posts = await readPublishedPosts();

  const expected = [
    `${SITE_URL}/`,
    `${SITE_URL}/blog/`,
  ];
  for (const post of posts) {
    expected.push(`${SITE_URL}/blog/${post.slug}/`);
  }

  assert.deepEqual([...locs].sort(), expected.sort());
  for (const loc of locs) {
    assert.ok(!loc.includes("/en/"), `sitemap no debe incluir /en/: ${loc}`);
  }
  assert.equal(await existsInDist("en/index.html"), false, "no debe existir /en/");

  for (const loc of locs) {
    assert.ok(loc.startsWith(`${SITE_URL}/`), `URL fuera del sitio: ${loc}`);
    const file = urlToDistFile(loc);
    assert.ok(await existsInDist(file), `sitemap apunta a archivo ausente: ${file}`);
  }
});

test("rss.xml solo incluye artículos publicados y enlaza a páginas existentes", async () => {
  const rss = await readDist("rss.xml");
  const posts = await readPublishedPosts();
  const items = collectElementTexts(rss, "item");
  const titles = collectElementTexts(rss, "title").slice(1);

  assert.equal(items.length, posts.length, "cantidad de items del RSS");
  for (const post of posts) {
    assert.ok(titles.includes(post.title), `falta el título en RSS: ${post.title}`);
  }

  for (const item of items) {
    const link = item.match(/<link>([^<]+)<\/link>/)?.[1];
    const guid = item.match(/<guid[^>]*>([^<]+)<\/guid>/)?.[1];
    assert.ok(link && link.startsWith(`${SITE_URL}/blog/`), `link inválido: ${link}`);
    assert.equal(guid, link, "guid debe coincidir con link");
    const file = urlToDistFile(link);
    assert.ok(await existsInDist(file), `RSS apunta a archivo ausente: ${file}`);
  }
});

test("rutas críticas y artículos publicados existen con metadatos SEO completos", async () => {
  const posts = await readPublishedPosts();
  const routes = [...criticalRoutes];
  for (const post of posts) {
    routes.push({
      file: `blog/${post.slug}/index.html`,
      canonical: `${SITE_URL}/blog/${post.slug}/`,
      lang: "es",
      robots: "index",
      ogImage: `/og/${post.slug}.png`,
    });
  }

  for (const route of routes) {
    const html = await readDist(route.file);
    const label = route.file;

    assert.ok(getTitle(html), `${label}: título vacío`);
    const description = getMeta(html, "name", "description");
    assert.ok(description, `${label}: description vacía`);
    assert.ok(
      description.length <= 120,
      `${label}: description demasiado larga (${description.length}): ${description}`,
    );
    assert.ok(
      getMeta(html, "property", "og:description").length <= 125,
      `${label}: og:description > 125 caracteres`,
    );
    assert.ok(
      getMeta(html, "name", "twitter:description").length <= 125,
      `${label}: twitter:description > 125 caracteres`,
    );
    assert.equal(getMeta(html, "name", "robots").includes(route.robots), true);
    if (route.robots === "noindex") {
      assert.ok(getMeta(html, "name", "robots").includes("noindex"));
    } else {
      assert.ok(!getMeta(html, "name", "robots").includes("noindex"));
    }

    const htmlTag = html.match(/<html\b[^>]*>/i)?.[0] ?? "";
    assert.match(htmlTag, new RegExp(`\\blang="${route.lang}"`), `${label}: lang`);

    const canonical = getLinks(html).find((link) =>
      (link.rel ?? "").split(/\s+/).includes("canonical"),
    );
    assert.ok(canonical?.href, `${label}: canonical ausente`);
    assert.equal(canonical.href, route.canonical, `${label}: canonical`);
    assert.ok(!canonical.href.replace(/^https:\/\//, "").startsWith("/"), `${label}: doble barra`);
    assert.equal(getMeta(html, "property", "og:url"), route.canonical, `${label}: og:url`);

    for (const key of ["og:title", "og:description", "og:image", "og:type"]) {
      assert.ok(getMeta(html, "property", key), `${label}: falta ${key}`);
    }
    assert.equal(
      getMeta(html, "name", "twitter:card"),
      "summary_large_image",
      `${label}: twitter:card`,
    );
    for (const key of ["twitter:title", "twitter:description", "twitter:image"]) {
      assert.ok(getMeta(html, "name", key), `${label}: falta ${key}`);
    }
    const expectedImage = `${SITE_URL}${route.ogImage}${OG_QUERY}`;
    assert.equal(
      getMeta(html, "property", "og:image"),
      expectedImage,
      `${label}: og:image`,
    );
    assert.equal(
      getMeta(html, "property", "og:image:url"),
      expectedImage,
      `${label}: og:image:url`,
    );
    assert.equal(
      getMeta(html, "property", "og:image:secure_url"),
      expectedImage,
      `${label}: og:image:secure_url`,
    );
    assert.equal(
      getMeta(html, "property", "og:image:type"),
      "image/png",
      `${label}: og:image:type`,
    );
    assert.ok(
      getMeta(html, "property", "og:image:alt"),
      `${label}: og:image:alt`,
    );
    assert.equal(
      getMeta(html, "name", "twitter:image"),
      expectedImage,
      `${label}: twitter:image`,
    );
    assert.ok(
      getMeta(html, "name", "twitter:image:alt"),
      `${label}: twitter:image:alt`,
    );
    assert.equal(
      getMeta(html, "property", "og:image:width"),
      "1200",
      `${label}: og:image:width`,
    );
    assert.equal(
      getMeta(html, "property", "og:image:height"),
      "630",
      `${label}: og:image:height`,
    );

    const rssLink = getLinks(html).find(
      (link) =>
        (link.rel ?? "").includes("alternate") &&
        link.type === "application/rss+xml",
    );
    assert.equal(rssLink?.href, "/rss.xml", `${label}: autodiscovery RSS`);

    const jsonLdMatch = html.match(
      /<script type="application\/ld\+json">([\s\S]*?)<\/script>/i,
    );
    assert.ok(jsonLdMatch, `${label}: falta JSON-LD`);
    const jsonLd = JSON.parse(jsonLdMatch[1]);
    assert.equal(jsonLd["@context"], "https://schema.org", `${label}: JSON-LD @context`);
    assert.ok(typeof jsonLd["@type"] === "string", `${label}: JSON-LD @type`);
  }
});

test("no quedan hreflang ni enlaces a /en/, y no hay plantillas sin resolver en el HTML", async () => {
  const htmlFiles = [
    "index.html",
    "blog/index.html",
    "thanks/index.html",
    "404.html",
    "toolkit/sql/index.html",
  ];
  const posts = await readPublishedPosts();

  for (const file of htmlFiles) {
    const html = await readDist(file);
    assert.ok(!html.includes("${post.id}"), `${file}: plantilla \${post.id} sin resolver`);
    assert.ok(!html.includes("{altLang}"), `${file}: plantilla {altLang} sin resolver`);
    for (const link of getLinks(html)) {
      assert.ok(!link.hreflang, `${file}: no debe incluir hreflang (${link.href})`);
      assert.ok(
        !(link.href ?? "").includes("/en/"),
        `${file}: enlace a /en/ (${link.href})`,
      );
    }
    assert.ok(!html.includes('href="/en/'), `${file}: referencia a /en/`);
    assert.ok(html.includes("data-i18n"), `${file}: falta data-i18n para el cambio instantáneo`);
  }

  for (const post of posts) {
    const html = await readDist(`blog/${post.slug}/index.html`);
    assert.ok(!html.includes("/en/blog/"), `${post.slug}: enlace a /en/blog/`);
    for (const link of getLinks(html)) {
      assert.ok(!link.hreflang, `${post.slug}: no debe incluir hreflang`);
    }
  }
});

test("imágenes OG están físicamente en dist/client, son PNG 1200×630 y cubren home y cada artículo", async () => {
  const posts = await readPublishedPosts();
  const files = [
    "og-image.png",
    "og-image-en.png",
    ...posts.map((post) => `og/${post.slug}.png`),
  ];
  for (const file of files) {
    assert.ok(await existsInDist(file), `falta dist/client/${file}`);
    const { width, height } = await readPngSize(file);
    assert.equal(width, 1200, `${file}: ancho`);
    assert.equal(height, 630, `${file}: alto`);
    const { size } = await stat(path.join(DIST_DIR, file));
    assert.ok(size > 0, `${file}: archivo vacío`);
    assert.ok(
      size < 300 * 1024,
      `${file}: peso ${size} bytes >= 300 KB`,
    );
  }
});

test("títulos OG largos se ajustan con wrapping dinámico sin desbordar el ancho útil", () => {
  const maxWidth = 1200 - 72 * 2;
  const samples = [
    "Mi primer blog",
    "Cómo construí este portafolio con Astro: decisiones de arquitectura",
    "Un título extremadamente largo sobre automatización de pruebas end-to-end con Playwright, integración continua y validación de datos en múltiples entornos",
    "AutomatizaciónQAIntegraciónContinuidadYValidaciónDeDatosSinEspaciosIntermedios",
  ];

  for (const sample of samples) {
    const { fontSize, lines } = fitTitle(sample, maxWidth);
    assert.ok(fontSize >= 34 && fontSize <= 72, `${sample}: tamaño ${fontSize}`);
    assert.ok(lines.length >= 1 && lines.length <= 4, `${sample}: ${lines.length} líneas`);
    for (const line of lines) {
      const width = estimateWidth(line, fontSize, 700);
      assert.ok(width <= maxWidth + 1, `${sample}: línea desbordada "${line}" (${width})`);
    }
  }
});

test("endpoints y archivos públicos críticos existen", async () => {
  for (const file of [
    "rss.xml",
    "sitemap.xml",
    "robots.txt",
    "_headers",
    "CNAME",
    ".nojekyll",
    "404.html",
    "security.txt",
    ".well-known/security.txt",
    "og-image.png",
    "og-image-en.png",
    "site.webmanifest",
  ]) {
    assert.ok(await existsInDist(file), `falta ${file} en dist/client`);
  }
  const robots = await readDist("robots.txt");
  assert.match(robots, /Sitemap: https:\/\/juan-samayoa\.is-a\.dev\/sitemap\.xml/);
  assert.match(robots, /Allow: \//);
  for (const agent of [
    "facebookexternalhit",
    "Twitterbot",
    "LinkedInBot",
    "WhatsApp",
    "Slackbot",
  ]) {
    assert.match(
      robots,
      new RegExp(`User-agent: ${agent}\\s+Allow: /`),
      `robots: falta Allow para ${agent}`,
    );
  }
  const headers = await readDist("_headers");
  assert.match(headers, /Content-Security-Policy:/);
  assert.match(headers, /Cross-Origin-Resource-Policy: cross-origin/);
  assert.doesNotMatch(headers, /Cross-Origin-Resource-Policy: same-origin/);
});
