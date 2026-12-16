import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import matter from "gray-matter";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = path.resolve(__dirname, "..");
const CONTENT_DIR = path.join(PROJECT_ROOT, "src/content/blog");
const PERSONAL_FILE = path.join(PROJECT_ROOT, "src/data/personal.ts");
const PORTRAIT_CACHE = path.join(PROJECT_ROOT, "src/assets/og/portrait.jpg");
const PUBLIC_DIR = path.join(PROJECT_ROOT, "public");
const DIST_CLIENT_DIR = path.join(PROJECT_ROOT, "dist", "client");
const OUTPUT_DIRS = [PUBLIC_DIR, DIST_CLIENT_DIR];

const WIDTH = 1200;
const HEIGHT = 630;
const MARGIN = 72;
const SITE = "juan-samayoa.is-a.dev";

const COLORS = {
  bgTop: "#0d1f1a",
  bgBottom: "#1a1a18",
  ink: "#f8f8f6",
  body: "#d6d4cb",
  muted: "#a3a199",
  teal: "#5dcaa5",
  tealSoft: "#e1f5ee",
  tealDeep: "#0f6e56",
};

const FONTS = {
  display: "'Syne', 'Segoe UI', 'Helvetica Neue', Arial, 'DejaVu Sans', sans-serif",
  body: "'Inter', 'Segoe UI', Arial, 'DejaVu Sans', sans-serif",
  mono: "'DM Mono', Consolas, 'DejaVu Sans Mono', monospace",
};

const HOME_COPY = {
  es: {
    badge: "PORTAFOLIO · CALIDAD DE SOFTWARE",
    role: "QA Automation Engineer",
    tagline: ["Calidad automatizada,", "entregas sin regresiones"],
    stack: "PLAYWRIGHT · JAVA · PYTHON · SQL",
    cta: "HABLEMOS DE QA →",
    output: "og-image.png",
  },
  en: {
    badge: "PORTFOLIO · SOFTWARE QUALITY",
    role: "QA Automation Engineer",
    tagline: ["Automated quality,", "zero-regression releases"],
    stack: "PLAYWRIGHT · JAVA · PYTHON · SQL",
    cta: "LET'S TALK QA →",
    output: "og-image-en.png",
  },
};

function escapeXml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function estimateWidth(text, fontSize, weight = 400, mono = false) {
  let units = 0;
  for (const ch of text) {
    if (ch === " ") units += mono ? 0.36 : 0.3;
    else if (/[ilI1.,:;'|!¡í]/.test(ch)) units += mono ? 0.56 : 0.3;
    else if (/[mwMW@#%&ÁÉÍÓÚÑáéóúñ]/.test(ch)) units += mono ? 0.72 : 0.82;
    else if (/[A-Z]/.test(ch)) units += mono ? 0.66 : 0.68;
    else if (/[0-9]/.test(ch)) units += mono ? 0.62 : 0.58;
    else units += mono ? 0.62 : 0.56;
  }
  const weightFactor = weight >= 600 ? 1.08 : weight >= 500 ? 1.03 : 1;
  return units * fontSize * weightFactor;
}

function ellipsize(text, maxWidth, fontSize, weight) {
  let value = text.trimEnd();
  if (estimateWidth(`${value}…`, fontSize, weight) <= maxWidth) {
    return `${value}…`;
  }
  while (
    value.length > 1 &&
    estimateWidth(`${value}…`, fontSize, weight) > maxWidth
  ) {
    value = value.slice(0, -1).trimEnd();
  }
  return `${value}…`;
}

function wrapText(text, maxWidth, fontSize, weight = 400, mono = false) {
  const words = text.trim().split(/\s+/).filter(Boolean);
  const lines = [];
  let current = "";

  const flush = () => {
    if (current) {
      lines.push(current);
      current = "";
    }
  };

  for (const rawWord of words) {
    let word = rawWord;
    while (estimateWidth(word, fontSize, weight, mono) > maxWidth) {
      let cut = word.length - 1;
      while (
        cut > 1 &&
        estimateWidth(word.slice(0, cut), fontSize, weight, mono) > maxWidth
      ) {
        cut -= 1;
      }
      flush();
      lines.push(word.slice(0, cut));
      word = word.slice(cut);
    }

    const candidate = current ? `${current} ${word}` : word;
    if (estimateWidth(candidate, fontSize, weight, mono) <= maxWidth) {
      current = candidate;
    } else {
      flush();
      current = word;
    }
  }
  flush();
  return lines;
}

function fitSingleLine(text, maxWidth, maxSize, minSize, weight = 700) {
  for (let size = maxSize; size >= minSize; size -= 1) {
    if (estimateWidth(text, size, weight) <= maxWidth) return size;
  }
  return minSize;
}

function fitTitle(title, maxWidth) {
  const clean = title.replace(/\s+/g, " ").trim();

  for (let size = 72; size >= 44; size -= 2) {
    const lines = wrapText(clean, maxWidth, size, 700);
    if (lines.length <= 3) return { fontSize: size, lines };
  }

  for (let size = 44; size >= 34; size -= 2) {
    const lines = wrapText(clean, maxWidth, size, 700);
    if (lines.length <= 4) return { fontSize: size, lines };
  }

  const size = 34;
  const lines = wrapText(clean, maxWidth, size, 700).slice(0, 4);
  lines[lines.length - 1] = ellipsize(
    lines[lines.length - 1],
    maxWidth,
    size,
    700,
  );
  return { fontSize: size, lines };
}

function fitBadge(text, maxWidth = 320, fontSize = 14) {
  const label = text.toUpperCase();
  const padding = 44;
  if (estimateWidth(label, fontSize, 500, true) + padding <= maxWidth) {
    return {
      label,
      width: Math.ceil(estimateWidth(label, fontSize, 500, true) + padding),
    };
  }

  let value = label;
  while (
    value.length > 1 &&
    estimateWidth(`${value}…`, fontSize, 500, true) + padding > maxWidth
  ) {
    value = value.slice(0, -1).trimEnd();
  }
  const finalLabel = `${value}…`;
  return {
    label: finalLabel,
    width: Math.ceil(estimateWidth(finalLabel, fontSize, 500, true) + padding),
  };
}

function createDefs(glowId, portraitClipId, portraitRadius) {
  return `<defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${COLORS.bgTop}" />
      <stop offset="100%" stop-color="${COLORS.bgBottom}" />
    </linearGradient>
    <radialGradient id="${glowId}" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="${COLORS.teal}" stop-opacity="0.24" />
      <stop offset="100%" stop-color="${COLORS.teal}" stop-opacity="0" />
    </radialGradient>
    <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
      <path d="M48 0H0V48" fill="none" stroke="${COLORS.body}" stroke-opacity="0.055" stroke-width="1" />
    </pattern>
    <clipPath id="${portraitClipId}">
      <circle cx="0" cy="0" r="${portraitRadius}" />
    </clipPath>
  </defs>`;
}

function createHomeSvg(lang, portraitDataUri) {
  const copy = HOME_COPY[lang];
  const maxLeftWidth = 660;

  const nameSize = fitSingleLine("Juan Samayoa", maxLeftWidth, 80, 56, 700);
  const roleSize = fitSingleLine(copy.role, maxLeftWidth, 34, 24, 600);
  const badge = fitBadge(copy.badge, 520, 14);
  const taglineSize = Math.min(
    30,
    ...copy.tagline.map((line) =>
      fitSingleLine(line, maxLeftWidth, 30, 22, 500),
    ),
  );

  const portrait = { cx: 956, cy: 286, r: 142 };
  const ctaFontSize = 30;
  const ctaWidth = Math.min(
    400,
    Math.ceil(estimateWidth(copy.cta, ctaFontSize, 700, true) + 60),
  );

  const taglineSvg = copy.tagline
    .map(
      (line, index) =>
        `<text x="${MARGIN}" y="${400 + index * 44}" font-family="${FONTS.body}" font-size="${taglineSize}" font-weight="500" fill="${COLORS.ink}">${escapeXml(line)}</text>`,
    )
    .join("\n    ");

  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}">
  ${createDefs("glow", "homePortraitClip", portrait.r)}
  <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#bg)" />
  <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#grid)" />
  <circle cx="1060" cy="80" r="420" fill="url(#glow)" />
  <circle cx="1110" cy="600" r="300" fill="none" stroke="${COLORS.teal}" stroke-opacity="0.07" stroke-width="64" />

  <rect x="${MARGIN}" y="68" width="${badge.width}" height="38" rx="19" fill="${COLORS.teal}" fill-opacity="0.1" stroke="${COLORS.teal}" stroke-opacity="0.45" />
  <circle cx="${MARGIN + 20}" cy="87" r="4" fill="${COLORS.teal}" />
  <text x="${MARGIN + 34}" y="92" font-family="${FONTS.mono}" font-size="14" font-weight="500" letter-spacing="1.1" fill="${COLORS.tealSoft}">${escapeXml(badge.label)}</text>

  <text x="${MARGIN}" y="238" font-family="${FONTS.display}" font-size="${nameSize}" font-weight="700" fill="${COLORS.ink}">Juan Samayoa</text>
  <text x="${MARGIN}" y="300" font-family="${FONTS.display}" font-size="${roleSize}" font-weight="600" fill="${COLORS.teal}">${escapeXml(copy.role)}</text>
  <rect x="${MARGIN}" y="344" width="112" height="3" rx="1.5" fill="${COLORS.teal}" />

  ${taglineSvg}

  <line x1="${MARGIN}" y1="534" x2="${WIDTH - MARGIN}" y2="534" stroke="${COLORS.body}" stroke-opacity="0.14" />
  <circle cx="${MARGIN + 6}" cy="566" r="4" fill="${COLORS.teal}" />
  <text x="${MARGIN + 20}" y="573" font-family="${FONTS.mono}" font-size="24" font-weight="500" fill="${COLORS.tealSoft}">${SITE}</text>
  <text x="${MARGIN}" y="603" font-family="${FONTS.mono}" font-size="15" font-weight="400" letter-spacing="1.5" fill="${COLORS.muted}">${escapeXml(copy.stack)}</text>

  <g transform="translate(${portrait.cx} ${portrait.cy})">
    <circle cx="0" cy="0" r="${portrait.r + 22}" fill="none" stroke="${COLORS.teal}" stroke-opacity="0.16" stroke-width="1.5" />
    <image xlink:href="${portraitDataUri}" x="${-portrait.r}" y="${-portrait.r}" width="${portrait.r * 2}" height="${portrait.r * 2}" preserveAspectRatio="xMidYMid slice" clip-path="url(#homePortraitClip)" />
    <circle cx="0" cy="0" r="${portrait.r}" fill="none" stroke="${COLORS.teal}" stroke-width="4" />
    <circle cx="0" cy="0" r="${portrait.r + 14}" fill="none" stroke="${COLORS.teal}" stroke-opacity="0.35" stroke-width="1.5" />
  </g>

  <g transform="translate(${portrait.cx} 494)">
    <rect x="${-ctaWidth / 2}" y="-30" width="${ctaWidth}" height="60" rx="30" fill="${COLORS.teal}" />
    <text x="0" y="11" text-anchor="middle" font-family="${FONTS.mono}" font-size="${ctaFontSize}" font-weight="700" letter-spacing="0.4" fill="${COLORS.bgTop}">${escapeXml(copy.cta)}</text>
  </g>
</svg>`;
}

function createPostSvg(post, portraitDataUri) {
  const maxTitleWidth = WIDTH - MARGIN * 2;
  const { fontSize, lines } = fitTitle(post.title, maxTitleWidth);
  const badge = fitBadge(post.tag, 320, 14);
  const lineHeight = Math.round(fontSize * 1.16);
  const blockHeight = (lines.length - 1) * lineHeight + fontSize;
  const centerY = (190 + 505) / 2;
  const firstBaseline = centerY - blockHeight / 2 + fontSize * 0.85;
  const badgeX = WIDTH - MARGIN - badge.width;

  const titleSvg = lines
    .map(
      (line, index) =>
        `<text x="${MARGIN}" y="${Math.round(firstBaseline + index * lineHeight)}" font-family="${FONTS.display}" font-size="${fontSize}" font-weight="700" fill="${COLORS.ink}">${escapeXml(line)}</text>`,
    )
    .join("\n    ");

  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}">
  ${createDefs("glow", "postPortraitClip", 36)}
  <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#bg)" />
  <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#grid)" />
  <circle cx="1080" cy="70" r="360" fill="url(#glow)" />
  <circle cx="1120" cy="620" r="330" fill="none" stroke="${COLORS.teal}" stroke-opacity="0.07" stroke-width="72" />

  <g transform="translate(108 104)">
    <image xlink:href="${portraitDataUri}" x="-36" y="-36" width="72" height="72" preserveAspectRatio="xMidYMid slice" clip-path="url(#postPortraitClip)" />
    <circle cx="0" cy="0" r="36" fill="none" stroke="${COLORS.teal}" stroke-width="2.5" />
    <circle cx="0" cy="0" r="41" fill="none" stroke="${COLORS.teal}" stroke-opacity="0.35" stroke-width="1.25" />
  </g>
  <text x="160" y="98" font-family="${FONTS.display}" font-size="26" font-weight="700" fill="${COLORS.ink}">Juan Samayoa</text>
  <text x="160" y="124" font-family="${FONTS.mono}" font-size="13" letter-spacing="1.2" fill="${COLORS.muted}">QA AUTOMATION ENGINEER</text>

  <rect x="${badgeX}" y="84" width="${badge.width}" height="34" rx="17" fill="${COLORS.teal}" fill-opacity="0.12" stroke="${COLORS.teal}" stroke-opacity="0.5" />
  <text x="${badgeX + badge.width / 2}" y="105.5" text-anchor="middle" font-family="${FONTS.mono}" font-size="14" font-weight="500" letter-spacing="0.8" fill="${COLORS.tealSoft}">${escapeXml(badge.label)}</text>

  <text x="${MARGIN}" y="172" font-family="${FONTS.mono}" font-size="13" font-weight="500" letter-spacing="2.4" fill="${COLORS.teal}">BLOG</text>
  ${titleSvg}

  <line x1="${MARGIN}" y1="532" x2="${WIDTH - MARGIN}" y2="532" stroke="${COLORS.body}" stroke-opacity="0.14" />
  <circle cx="${MARGIN + 6}" cy="562" r="4" fill="${COLORS.teal}" />
  <text x="${MARGIN + 20}" y="568" font-family="${FONTS.mono}" font-size="20" font-weight="500" fill="${COLORS.tealSoft}">${SITE}</text>
  <text x="${WIDTH - MARGIN}" y="568" text-anchor="end" font-family="${FONTS.mono}" font-size="13" letter-spacing="1.2" fill="${COLORS.muted}">QA AUTOMATION</text>
</svg>`;
}

function getProfileImageUrl(source) {
  const match = source.match(/profileImage:\s*["']([^"']+)["']/);
  if (!match?.[1]) {
    throw new Error("No se encontró profileImage en src/data/personal.ts");
  }
  return match[1];
}

function withOgTransform(url) {
  const marker = "/image/upload/";
  const [head, tail] = url.split(marker);
  if (!head || !tail) return url;
  if (/^[a-z]{1,4}_[^/]+\//.test(tail)) return url;
  return `${head}${marker}f_jpg,q_auto,c_fill,g_face,w_560,h_560/${tail}`;
}

async function loadPortrait() {
  try {
    const cached = await fs.readFile(PORTRAIT_CACHE);
    if (cached.length > 1024) return cached;
  } catch {
    // La caché local no existe o no se puede leer: se intenta descargar una vez.
  }

  const profileUrl = withOgTransform(
    getProfileImageUrl(await fs.readFile(PERSONAL_FILE, "utf8")),
  );
  console.log(`Descargando retrato OG a ${path.relative(PROJECT_ROOT, PORTRAIT_CACHE)}…`);
  const response = await fetch(profileUrl, {
    signal: AbortSignal.timeout(20_000),
  });
  if (!response.ok) {
    throw new Error(`No se pudo descargar el retrato OG (${response.status})`);
  }
  const portrait = Buffer.from(await response.arrayBuffer());
  await sharp(portrait).metadata();
  await fs.mkdir(path.dirname(PORTRAIT_CACHE), { recursive: true });
  await fs.writeFile(PORTRAIT_CACHE, portrait);
  return portrait;
}

async function readPublishedPosts() {
  const files = (await fs.readdir(CONTENT_DIR))
    .filter((file) => file.endsWith(".md") || file.endsWith(".mdx"))
    .sort();
  const posts = [];

  for (const file of files) {
    const raw = await fs.readFile(path.join(CONTENT_DIR, file), "utf8");
    const { data } = matter(raw);
    if (data.draft === true) continue;
    const title = String(data.title ?? "").trim();
    if (!title) {
      console.warn(`OG: se omite ${file} porque no tiene title`);
      continue;
    }
    const tags = Array.isArray(data.tags)
      ? data.tags.map(String)
      : data.tags
        ? [String(data.tags)]
        : [];
    posts.push({
      slug: file.replace(/\.mdx?$/, ""),
      title,
      tag: tags[0] ?? "Blog",
    });
  }
  return posts;
}

async function writePngToAllTargets(relativePath, svg) {
  const png = await sharp(Buffer.from(svg, "utf8"))
    .png({ compressionLevel: 9, adaptiveFiltering: true, effort: 10 })
    .toBuffer();
  for (const root of OUTPUT_DIRS) {
    const filePath = path.join(root, relativePath);
    await fs.mkdir(path.dirname(filePath), { recursive: true });
    await fs.writeFile(filePath, png);
  }
}

async function main() {
  const portrait = await loadPortrait();
  const portraitDataUri = `data:image/jpeg;base64,${portrait.toString("base64")}`;

  for (const root of OUTPUT_DIRS) {
    await fs.mkdir(path.join(root, "og"), { recursive: true });
  }

  for (const [lang, copy] of Object.entries(HOME_COPY)) {
    const svg = createHomeSvg(lang, portraitDataUri);
    await writePngToAllTargets(copy.output, svg);
    console.log(`OG general (${lang}): ${copy.output}`);
  }

  const posts = await readPublishedPosts();
  const keep = new Set(posts.map((post) => `${post.slug}.png`));
  for (const root of OUTPUT_DIRS) {
    const ogDir = path.join(root, "og");
    for (const existing of await fs.readdir(ogDir)) {
      if (existing.endsWith(".png") && !keep.has(existing)) {
        await fs.unlink(path.join(ogDir, existing));
      }
    }
  }

  for (const post of posts) {
    const svg = createPostSvg(post, portraitDataUri);
    await writePngToAllTargets(path.join("og", `${post.slug}.png`), svg);
    console.log(`OG artículo: ${path.join("og", `${post.slug}.png`)}`);
  }

  console.log(
    `OG listas: ${Object.keys(HOME_COPY).length} generales + ${posts.length} artículos (${WIDTH}×${HEIGHT}) en public/ y dist/client/.`,
  );
}

const invokedPath = process.argv[1] ? path.resolve(process.argv[1]) : "";
if (invokedPath === fileURLToPath(import.meta.url)) {
  await main();
}

export { estimateWidth, fitTitle, wrapText };
