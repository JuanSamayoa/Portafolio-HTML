import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import matter from "gray-matter";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const contentDir = path.resolve(__dirname, "../src/content/blog");
const publicDir = path.resolve(__dirname, "../public/og");

await fs.mkdir(publicDir, { recursive: true });

const files = await fs.readdir(contentDir);
const mdxFiles = files.filter((f) => f.endsWith(".md"));

for (const file of mdxFiles) {
  const filePath = path.join(contentDir, file);
  const content = await fs.readFile(filePath, "utf8");
  const { data, content: body } = matter(content);

  const slug = file.replace(/\.md$/, "");
  const { title, tags } = data;

  if (!title) {
    console.warn(`Skipping ${file}: no title found`);
    continue;
  }

  const tagList = Array.isArray(tags) ? tags : tags ? [tags] : [];
  const SVG = createSVG(title, tagList);
  console.log(`SVG for ${slug}:`, SVG);
  const png = await sharp(Buffer.from(SVG, "utf8")).png().toBuffer();

  const outPath = path.join(publicDir, `${slug}.png`);
  await fs.writeFile(outPath, png);

  console.log(`Generated OG image: ${outPath}`);
}

function createSVG(title, tags) {
  const cleanTitle = title
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;")
    .substring(0, 70);

  const tagText = tags && tags[0] ? tags[0] : "Blog";

  const fontFamily = "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
  const escapedFontFamily = fontFamily.replace(/'/g, "\\'");
  const fontFamilyAttr = `'${fontFamily}'`;
  const useFontFamily = fontFamilyAttr;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#1a1a18" />
      <stop offset="100%" stop-color="#000000" />
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)" />
  <circle cx="600" cy="600" r="800" fill="none" stroke="#0d9488" stroke-opacity="0.15" stroke-width="120" />
  <text x="600" y="170" font-family="${useFontFamily}" font-size="80" font-weight="600" fill="#fafafa" text-anchor="middle">juan-samayoa.is-a.dev</text>
  <text x="600" y="320" font-family="${useFontFamily}" font-size="96" font-weight="700" fill="#fafafa" text-anchor="middle">${cleanTitle}</text>
  <text x="600" y="420" font-family="${useFontFamily}" font-size="40" font-weight="500" fill="#fafafa" text-anchor="middle" opacity="0.8">${tagText}</text>
  <rect x="500" y="470" width="200" height="3" fill="#0d9488" />
</svg>`;
}
