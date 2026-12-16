import { getCollection } from "astro:content";
import type { APIRoute } from "astro";

export const GET: APIRoute = async ({ site }) => {
  // Astro.site puede incluir un trailing slash cuando hay `base` configurado;
  // normalizamos para evitar URLs dobles como https://juan-samayoa.is-a.dev//blog/
  const base = (site?.href ?? "https://juan-samayoa.is-a.dev").replace(/\/+$/, "");
  const posts = await getCollection("blog", ({ data }) =>
    data.draft !== true,
  );

  const staticPaths = [
    { url: `${base}/`, changefreq: "weekly", priority: 1 },
    { url: `${base}/en/`, changefreq: "weekly", priority: 0.9 },
    { url: `${base}/blog/`, changefreq: "daily", priority: 0.8 },
    { url: `${base}/en/blog/`, changefreq: "daily", priority: 0.8 },
  ];

  const postEntries: Array<{
    url: string;
    changefreq: string;
    priority: number;
  }> = [];

  for (const post of posts) {
    const esUrl = `${base}/blog/${post.id}/`;
    const enUrl = `${base}/en/blog/${post.id}/`;

    postEntries.push({
      url: esUrl,
      changefreq: "monthly" as const,
      priority: 0.7,
    });

    postEntries.push({
      url: enUrl,
      changefreq: "monthly" as const,
      priority: 0.7,
    });
  }

  const allPaths = [...staticPaths, ...postEntries];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allPaths
  .map(
    ({ url, changefreq, priority }) =>
      `  <url>
    <loc>${url}</loc>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`,
  )
  .join("\n")}
</urlset>`;

  return new Response(sitemap, {
    headers: {
      "Content-Type": "application/xml",
      "Cache-Control": "public, max-age=3600",
    },
  });
};
