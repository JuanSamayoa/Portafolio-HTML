import { getCollection } from "astro:content";
import type { APIRoute } from "astro";
import sharp from "sharp";

export const prerender = false;

export const GET: APIRoute = async ({ params }) => {
  const slug = (params as { slug?: string } | undefined)?.slug;
  if (!slug) {
    return new Response(null, { status: 404 });
  }

  const posts = await getCollection("blog", ({ data }) =>
    data.draft !== true,
  );
  const post = posts.find(
    (p) => p.id.toLowerCase() === slug.toLowerCase(),
  );
  if (!post) {
    return new Response(null, { status: 404 });
  }

  const { title, tags } = post.data;

  const SVG = createSVG(title, tags);
  const png = await sharp(Buffer.from(SVG, "utf8")).png().toBuffer();

  return new Response(png, {
    headers: {
      "Content-Type": "image/png",
    },
  });
};

function createSVG(
  title: string,
  tags: string[],
) {
  const cleanTitle = title
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;")
    .substring(0, 70);

  const tagText = tags[0] ? tags[0] : "Blog";

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#1a1a18" />
      <stop offset="100%" stop-color="#000000" />
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)" />
  <circle cx="600" cy="600" r="800" fill="none" stroke="#0d9488" stroke-opacity="0.15" stroke-width="120" />
  <text x="600" y="170" font-family="system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif" font-size="80" font-weight="600" fill="#fafafa" text-anchor="middle">juan-samayoa.is-a.dev</text>
  <text x="600" y="320" font-family="system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif" font-size="96" font-weight="700" fill="#fafafa" text-anchor="middle">${cleanTitle}</text>
  <text x="600" y="420" font-family="system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif" font-size="40" font-weight="500" fill="#fafafa" text-anchor="middle" opacity="0.8">${tagText}</text>
  <rect x="500" y="470" width="200" height="3" fill="#0d9488" />
</svg>`;
}
