import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { SERVICES, AREAS } from "@/lib/business";

const BASE_URL = "";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const urls = [
          { loc: "/", priority: "1.0", changefreq: "weekly" },
          { loc: "/services", priority: "0.9", changefreq: "monthly" },
          { loc: "/areas", priority: "0.8", changefreq: "monthly" },
          { loc: "/contact", priority: "0.9", changefreq: "monthly" },
          ...SERVICES.map((s) => ({
            loc: `/services/${s.slug}`,
            priority: "0.8",
            changefreq: "monthly",
          })),
          ...AREAS.map((a) => ({
            loc: `/areas/${a.slug}`,
            priority: "0.7",
            changefreq: "monthly",
          })),
        ];
        const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${BASE_URL}${u.loc}</loc><changefreq>${u.changefreq}</changefreq><priority>${u.priority}</priority></url>`).join("\n")}
</urlset>`;
        return new Response(xml, {
          headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" },
        });
      },
    },
  },
});
