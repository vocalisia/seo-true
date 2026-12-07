/**
 * Merges article-reddit-cocon.json into articles-data.json.
 * Validates ALL internal /blog/<slug> links resolve to existing or newly-added articles.
 * Service URLs (/services/...) are not validated against article slugs (they live in app/services/).
 */
import { readFileSync, writeFileSync } from "node:fs"
import { fileURLToPath } from "node:url"
import { dirname, join } from "node:path"

const __dirname = dirname(fileURLToPath(import.meta.url))
const DATA = join(__dirname, "..", "lib", "articles-data.json")
const BATCH = join(__dirname, "..", "lib", "article-reddit-cocon.json")

const slugify = (t) =>
  t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-")
    .replace(/-+/g, "-").replace(/^-|-$/g, "")

const arts = JSON.parse(readFileSync(DATA, "utf8"))
const batch = JSON.parse(readFileSync(BATCH, "utf8"))

// Collision check
const existingSlugs = new Set(arts.map((a) => slugify(a.title)))
for (const a of batch) {
  const s = slugify(a.title)
  if (existingSlugs.has(s)) {
    console.error(`COLLISION: ${s}`)
    process.exit(1)
  }
  existingSlugs.add(s)
}

// Validate /blog/ links resolve
const allSlugs = new Set([...arts, ...batch].map((a) => slugify(a.title)))
let errs = 0
for (const a of batch) {
  const re = /\(\/blog\/([a-z0-9-]+)\)/g
  let m
  while ((m = re.exec(a.body)) !== null) {
    if (!allSlugs.has(m[1])) {
      console.error(`BROKEN in ${a.id}: /blog/${m[1]}`)
      errs++
    }
  }
}
if (errs) {
  console.error(`${errs} broken link(s). Aborting.`)
  process.exit(1)
}

// Validate /services/ links resolve to known service routes
const knownServices = new Set([
  "/services/reddit-backlinks",
  "/services/reddit-backlinks-en",
])
let svcErrs = 0
for (const a of batch) {
  const re = /\(\/services\/([a-z0-9-]+)\)/g
  let m
  while ((m = re.exec(a.body)) !== null) {
    const url = `/services/${m[1]}`
    if (!knownServices.has(url)) {
      console.error(`UNKNOWN service in ${a.id}: ${url}`)
      svcErrs++
    }
  }
}
if (svcErrs) {
  console.error(`${svcErrs} unknown service link(s). Aborting.`)
  process.exit(1)
}

// Merge
const updated = [...arts, ...batch]
writeFileSync(DATA, JSON.stringify(updated, null, 2))
console.log(`OK — merged ${batch.length} articles. Total: ${updated.length}`)
for (const a of batch) console.log(`  ${a.id}: ${slugify(a.title)}`)
