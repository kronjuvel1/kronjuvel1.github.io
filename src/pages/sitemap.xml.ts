// A plain sitemap of every page, built with the site. Linked from <head> and robots.txt.
import { getProjects } from "../lib/projects";
import { SITE } from "../lib/site";

export async function GET() {
  const { all } = await getProjects();
  const paths = ["/", ...all.map((p) => p.data.detail).filter((d): d is string => !!d)];
  const urls = paths.map((p) => `  <url><loc>${new URL(p, SITE.url).href}</loc></url>`).join("\n");
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, {
    headers: { "Content-Type": "application/xml" },
  });
}
