import { defineConfig } from "astro/config"
import react from "@astrojs/react"
import sitemap from "@astrojs/sitemap"
import { readdirSync, readFileSync } from "node:fs"
import matter from "gray-matter"

// Sitemap lastmod for blog posts only, from each post's own frontmatter
// (`lastUpdated`, else `updated`, else `date`). Every other URL gets no lastmod:
// the build time is never a page's modified date.
function toDay(value) {
  if (value instanceof Date) return Number.isNaN(value.getTime()) ? undefined : value.toISOString().slice(0, 10)
  if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}/.test(value) && !Number.isNaN(Date.parse(value))) return value.slice(0, 10)
  return undefined
}

export function blogLastmodBySlug(contentDir = new URL("./src/content/", import.meta.url)) {
  const map = new Map()
  for (const file of readdirSync(contentDir)) {
    if (!file.endsWith(".md")) continue
    const { data } = matter(readFileSync(new URL(file, contentDir), "utf8"))
    // Route is /blog/<frontmatter.slug without its leading slash> (src/pages/blog/[slug].astro).
    const slug = typeof data.slug === "string" ? data.slug.replace(/^\/+|\/+$/g, "") : ""
    const day = toDay(data.lastUpdated) ?? toDay(data.updated) ?? toDay(data.date)
    if (slug && day) map.set(slug, day)
  }
  return map
}

const blogLastmod = blogLastmodBySlug()

// Matches /blog/<slug> with or without the trailing slash; anything else loses lastmod.
export function serializeSitemapItem(item) {
  const match = new URL(item.url).pathname.match(/^\/blog\/([^/]+)\/?$/)
  const day = match && blogLastmod.get(match[1])
  if (day) item.lastmod = day
  else delete item.lastmod
  return item
}

const bundledReactPackages = [
  /@mui\//,
  /@emotion\//,
  "react-clamp-lines",
  "react-scrollchor",
  "html-react-parser",
]

export default defineConfig({
  site: "https://www.gerardoiornelas.com",
  publicDir: "./static",
  outDir: "./public",
  // Existing links include both slashless and trailing-slash URLs.
  trailingSlash: "ignore",
  integrations: [react(), sitemap({
    filter: page => !/\/(404|preview-2027|preview-2027-nordic|preview-2027-violetek)\/?$/.test(page),
    serialize: serializeSitemapItem,
  })],
  vite: {
    resolve: {
      alias: [{
        find: /^@mui\/icons-material\/(?!esm\/)(.*)$/,
        replacement: "@mui/icons-material/esm/$1",
      }],
    },
    ssr: {
      external: ["@babel/runtime"],
      noExternal: bundledReactPackages,
      optimizeDeps: {
        include: ["react-clamp-lines", "html-react-parser", "@emotion/server/create-instance"],
        // This package is already ESM; prebundling it creates a second React runtime.
        exclude: ["react-scrollchor"],
      },
    },
    // Astro builds static pages in a separate Vite environment from development.
    environments: {
      prerender: { resolve: { noExternal: [...bundledReactPackages, "cookie"] } },
    },
  },
})
