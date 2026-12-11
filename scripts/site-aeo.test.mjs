import test from "node:test"
import assert from "node:assert/strict"
import { readdir, readFile } from "node:fs/promises"
import { join, relative, sep } from "node:path"
import { fileURLToPath } from "node:url"

// Asserts the BUILT site in public/ (run `npm run build` first).
// AEO_PUBLIC_DIR points the suite at another build, e.g. a tampered copy used to prove a check can fail.
const PUBLIC_DIR = process.env.AEO_PUBLIC_DIR || fileURLToPath(new URL("../public/", import.meta.url))
const HOME = "/index.html"
const AUTHOR = "/author/gerardo-i-ornelas/index.html"
const MIN_PAGES = 30
const BANNED = ["Zero-trust migration", "Edge-grade", "Security advisory", "Regulated data protections", "WUN AEO Director", "owned by Violetek", "Violehealth", "creates signed Web Utility Nodes", "Through WUN.ai: signed Web Utility Nodes"]

const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", rsquo: "’", lsquo: "‘", rdquo: "”", ldquo: "“", mdash: "—", ndash: "–", hellip: "…", copy: "©", middot: "·" }
const decode = s => s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => {
  if (e[0] === "#") return String.fromCodePoint(e[1] === "x" || e[1] === "X" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10))
  return ENTITIES[e.toLowerCase()] ?? m
})
const norm = s => decode(s).replace(/\s+/g, " ").trim()

// Remove whole elements, innermost first, so nested same-name elements go completely.
function stripElements(html, tags) {
  let out = html.replace(/<!--[\s\S]*?-->/g, " ")
  for (const tag of tags) {
    const re = new RegExp(`<${tag}\\b[^>]*>(?:(?!<${tag}\\b)[\\s\\S])*?</${tag}\\s*>`, "gi")
    let prev
    do { prev = out; out = out.replace(re, " ") } while (out !== prev)
  }
  return out
}
const textOf = html => norm(html.replace(/<[^>]+>/g, " "))
const visibleText = (html, tags) => textOf(stripElements(html, tags))
const wordCount = text => text.split(/\s+/).filter(w => /[\p{L}\p{N}]/u.test(w)).length
const BASE_STRIP = ["script", "style", "noscript", "svg"]

async function listHtml(dir) {
  const out = []
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name)
    if (entry.isDirectory()) out.push(...await listHtml(full))
    else if (entry.name.endsWith(".html")) out.push(full)
  }
  return out
}

const pages = new Map() // "/route/index.html" -> raw html
for (const file of await listHtml(PUBLIC_DIR)) pages.set("/" + relative(PUBLIC_DIR, file).split(sep).join("/"), await readFile(file, "utf8"))
const isRedirect = html => /<meta\b[^>]*http-equiv\s*=\s*["']?refresh/i.test(html)
const contentPages = [...pages].filter(([, html]) => !isRedirect(html))
const page = route => {
  assert.ok(pages.has(route), `${route}: page not found in ${PUBLIC_DIR}`)
  return pages.get(route)
}

function jsonLdBlocks(route, html) {
  return [...html.matchAll(/<script\b[^>]*type\s*=\s*["']?application\/ld\+json["']?[^>]*>([\s\S]*?)<\/script>/gi)].map((m, i) => {
    try { return JSON.parse(m[1]) } catch (e) { assert.fail(`${route}: JSON-LD block ${i + 1} does not parse: ${e.message}`) }
  })
}
function nodes(value, out = []) {
  if (Array.isArray(value)) value.forEach(v => nodes(v, out))
  else if (value && typeof value === "object") { out.push(value); Object.values(value).forEach(v => nodes(v, out)) }
  return out
}
const typesOf = node => [].concat(node["@type"] ?? [])

test("the build is present and large enough to sweep", () => {
  assert.ok(pages.size >= MIN_PAGES, `expected at least ${MIN_PAGES} built pages in ${PUBLIC_DIR}, found ${pages.size}`)
  assert.ok(contentPages.length >= MIN_PAGES, `expected at least ${MIN_PAGES} non-redirect pages, found ${contentPages.length}`)
})

test("every non-redirect page has exactly one h1", () => {
  assert.ok(contentPages.length >= MIN_PAGES)
  for (const [route, html] of contentPages) {
    const count = (html.match(/<h1[\s>]/gi) || []).length
    assert.equal(count, 1, `${route}: expected exactly one <h1>, found ${count}`)
  }
})

test("no image on any page has a missing or empty alt", () => {
  let images = 0
  for (const [route, html] of pages) {
    for (const [tag] of html.matchAll(/<img\b[^>]*>/gi)) {
      images++
      const alt = tag.match(/\salt\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i)
      assert.ok(alt, `${route}: <img> without alt: ${tag.slice(0, 160)}`)
      assert.ok(norm(alt[1] ?? alt[2] ?? alt[3]).length > 0, `${route}: <img> with empty alt: ${tag.slice(0, 160)}`)
    }
  }
  assert.ok(images > 0, "no <img> found anywhere: the alt check would be vacuous")
})

test("every JSON-LD block on every page parses", () => {
  let blocks = 0
  for (const [route, html] of pages) blocks += jsonLdBlocks(route, html).length
  assert.ok(blocks >= MIN_PAGES, `expected at least ${MIN_PAGES} JSON-LD blocks across the site, found ${blocks}`)
})

test("homepage structured data names the business, its services and the FAQ", () => {
  const blocks = jsonLdBlocks(HOME, page(HOME))
  assert.ok(blocks.length >= 4, `${HOME}: expected at least 4 JSON-LD blocks, found ${blocks.length}`)
  const all = nodes(blocks)
  const types = new Set(all.flatMap(typesOf))
  for (const t of ["ProfessionalService", "Organization", "Service", "FAQPage"]) assert.ok(types.has(t), `${HOME}: JSON-LD has no ${t} node (types: ${[...types].join(", ")})`)
  const business = all.filter(n => typesOf(n).includes("ProfessionalService"))
  assert.ok(business.length > 0, `${HOME}: no ProfessionalService node`)
  for (const node of business) {
    assert.ok(typesOf(node).includes("Organization"), `${HOME}: ProfessionalService node "${node.name}" is not also typed Organization`)
    assert.ok(node.address && typeof node.address === "object", `${HOME}: ProfessionalService node "${node.name}" has no address`)
  }
})

test("drift check: every FAQPage question and answer is visible on the homepage", () => {
  const html = page(HOME)
  const visible = visibleText(html, BASE_STRIP)
  const faqs = nodes(jsonLdBlocks(HOME, html)).filter(n => typesOf(n).includes("FAQPage")).flatMap(n => [].concat(n.mainEntity ?? []))
  assert.ok(faqs.length >= 3, `${HOME}: expected at least 3 FAQPage questions, found ${faqs.length}`)
  for (const q of faqs) {
    const name = norm(String(q.name ?? ""))
    const answer = norm(String(q.acceptedAnswer?.text ?? ""))
    assert.ok(name && answer, `${HOME}: FAQPage entry missing name or acceptedAnswer.text: ${JSON.stringify(q).slice(0, 160)}`)
    assert.ok(visible.includes(name), `${HOME}: FAQ question not in visible text: "${name}"`)
    assert.ok(visible.includes(answer), `${HOME}: FAQ answer not in visible text (question "${name}"): "${answer}"`)
  }
})

test("homepage carries contact, About link, question headings, depth and the experience facts", () => {
  const html = page(HOME)
  assert.match(html, /<a\b[^>]*href\s*=\s*["']?mailto:/i, `${HOME}: no mailto: link`)
  const linkTexts = [...html.matchAll(/<a\b[^>]*>([\s\S]*?)<\/a>/gi)].map(m => visibleText(m[1], BASE_STRIP))
  assert.ok(linkTexts.some(t => t.startsWith("About")), `${HOME}: no link whose text starts "About"`)
  const questions = [...html.matchAll(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi)].map(m => visibleText(m[2], BASE_STRIP)).filter(t => t.endsWith("?"))
  assert.ok(questions.length >= 3, `${HOME}: expected at least 3 headings ending "?", found ${questions.length}`)
  const visible = visibleText(html, BASE_STRIP)
  const words = wordCount(visible)
  assert.ok(words >= 600, `${HOME}: expected at least 600 visible words, found ${words}`)
  for (const phrase of ["since 2009", "17+ years", "Articles written by"]) assert.ok(visible.includes(phrase), `${HOME}: visible text lacks "${phrase}"`)
})

test("author page has at least 400 words of its own content", () => {
  const words = wordCount(visibleText(page(AUTHOR), [...BASE_STRIP, "nav", "header", "footer"]))
  assert.ok(words >= 400, `${AUTHOR}: expected at least 400 words outside nav/header/footer, found ${words}`)
})

test("no built page carries a banned claim or a tel: link", () => {
  assert.ok(pages.size >= MIN_PAGES)
  for (const [route, html] of pages) {
    const decoded = decode(html)
    for (const phrase of BANNED) assert.ok(!html.includes(phrase) && !decoded.includes(phrase), `${route}: contains banned claim "${phrase}"`)
    assert.doesNotMatch(html, /href\s*=\s*["']?\s*tel:/i, `${route}: contains a tel: link`)
  }
})

test("sitemap gives every blog post a lastmod", async () => {
  const xml = await readFile(join(PUBLIC_DIR, "sitemap-0.xml"), "utf8")
  const urls = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(m => ({ loc: m[1].match(/<loc>([^<]+)<\/loc>/)?.[1] ?? "", lastmod: m[1].match(/<lastmod>([^<]+)<\/lastmod>/)?.[1] }))
  const posts = urls.filter(u => /\/blog\/[^/]+\/?$/.test(new URL(u.loc).pathname))
  assert.ok(posts.length >= 10, `sitemap-0.xml: expected at least 10 blog post URLs, found ${posts.length}`)
  for (const u of posts) {
    assert.ok(u.lastmod, `sitemap-0.xml: ${u.loc} has no lastmod`)
    assert.match(u.lastmod, /^\d{4}-\d{2}-\d{2}(T[\d:.]+Z)?$/, `sitemap-0.xml: ${u.loc} lastmod is not a date: ${u.lastmod}`)
  }
})

test("the built WUN.ai card, company relationship and shared Person ID agree", async () => {
  const home = page(HOME)
  const text = visibleText(home, BASE_STRIP)
  const nodeDescription = "WUN.ai is developing Web Utility Nodes: small tools built on one open interface for people and AI agents."
  assert.ok(text.includes("WUN.ai: Web Utility Nodes"))
  assert.ok(text.includes(nodeDescription))
  assert.ok(text.includes("A node does one useful job, declares what it can touch and change, and is checked before it runs."))
  assert.match(home, /alt="WUN\.ai logo"/)
  const schemas = jsonLdBlocks(HOME, home).flatMap(block => nodes(block))
  const personId = "https://www.gerardoiornelas.com/#person"
  assert.ok(schemas.some(node => typesOf(node).includes("Person") && node["@id"] === personId && node.name === "Gerardo I. Ornelas"))
  const business = schemas.find(node => node["@id"] === "https://violetek.com/#organization" && node.founder)
  assert.equal(business?.founder?.["@id"], personId)
  const relationship = "Violetek is the parent company and venture platform. It helps develop Crittora and DonorOps, and created WUN.ai."
  assert.equal(business?.description, relationship)
  for (const filename of ["llms.txt", "llms-full.txt"]) {
    const guide = await readFile(join(PUBLIC_DIR, filename), "utf8")
    assert.ok(guide.includes(relationship), filename)
    assert.ok(guide.includes(nodeDescription), filename)
    assert.doesNotMatch(guide, /(?:creates signed|Through WUN\.ai: signed) Web Utility Nodes/i, filename)
  }
})
