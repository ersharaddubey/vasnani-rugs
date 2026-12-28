import fs from "node:fs";
import { meta } from "./client/data/meta.js";
import { products } from "./client/data/products.js";

// Writes a real HTML file per page (so static hosts answer 200), plus sitemap.xml and robots.txt.
export default function seo(base) {
  const origin =
    process.env.SITE_URL?.replace(/\/$/, "") ||
    "https://ersharaddubey.github.io" + base;
  const esc = (s) =>
    s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  return {
    name: "seo-pages",
    apply: "build",
    closeBundle() {
      if (!fs.existsSync("dist/index.html")) {
        console.warn("[seo-pages] dist/index.html missing — skip SEO HTML write");
        return;
      }
      const shell = fs.readFileSync("dist/index.html", "utf8");
      for (const [route, [title, description]] of Object.entries(meta)) {
        const image =
          products.find((p) => route === `/product/${p.id}`)?.image ||
          products[0].image;
        const html = shell
          .replace(/<title>.*<\/title>/, () => `<title>${esc(title)}</title>`)
          .replace(
            /<meta (name="description"|property="og:[a-z]+")[^>]*>\s*/g,
            ""
          )
          .replace(
            "</head>",
            () =>
              `<meta name="description" content="${esc(description)}" /><meta property="og:title" content="${esc(title)}" /><meta property="og:description" content="${esc(description)}" /><meta property="og:image" content="${esc(image)}" />${/^\/(cart|checkout|payment-status|search|account)$/.test(route) ? '<meta name="robots" content="noindex" />' : ""}</head>`
          );
        const dir = "dist" + (route === "/" ? "" : route);
        fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(dir + "/index.html", html);
      }
      fs.writeFileSync(
        "dist/sitemap.xml",
        `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${Object.keys(
          meta
        )
          .filter((r) => !/^\/(cart|checkout|payment-status|search|account)$/.test(r))
          .map(
            (r) =>
              `<url><loc>${origin}${r === "/" ? "" : r.slice(1) + "/"}</loc></url>`
          )
          .join("")}</urlset>`
      );
      fs.writeFileSync(
        "dist/robots.txt",
        `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`
      );
    },
  };
}
