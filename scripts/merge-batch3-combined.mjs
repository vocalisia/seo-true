/**
 * Merges article-batch3a.json + article-batch3b.json into articles-data.json
 * Validates: no slug collision, no broken internal links (cross-batch aware)
 */
import { readFileSync, writeFileSync } from "node:fs"
import { fileURLToPath } from "node:url"
import { dirname, join } from "node:path"

const __dirname = dirname(fileURLToPath(import.meta.url))
const DATA = join(__dirname, "..", "lib", "articles-data.json")
const BATCH3A = join(__dirname, "..", "lib", "article-batch3a.json")
const BATCH3B = join(__dirname, "..", "lib", "article-batch3b.json")

const slugify = (t) =>
  t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-")
    .replace(/-+/g, "-").replace(/^-|-$/g, "")

const arts = JSON.parse(readFileSync(DATA, "utf8"))
const batch3a = JSON.parse(readFileSync(BATCH3A, "utf8"))
const batch3b = JSON.parse(readFileSync(BATCH3B, "utf8"))
const combined = [...batch3a, ...batch3b]

const existingSlugs = new Set(arts.map((a) => slugify(a.title)))

for (const a of combined) {
  const s = slugify(a.title)
  if (existingSlugs.has(s)) { console.error(`COLLISION: ${s}`); process.exit(1) }
  existingSlugs.add(s)
}

// All slugs after merge (existing + both batches)
const allSlugs = new Set([
  ...arts.map(a => slugify(a.title)),
  ...combined.map(a => slugify(a.title))
])

const re = /\(\/blog\/([a-z0-9-]+)\)/g
let errs = 0
for (const a of combined) {
  let m
  const body = a.body || ""
  let re2 = /\(\/blog\/([a-z0-9-]+)\)/g
  while ((m = re2.exec(body)) !== null) {
    if (!allSlugs.has(m[1])) { console.error(`BROKEN in ${a.id}: /blog/${m[1]}`); errs++ }
  }
}
if (errs) { console.error(`${errs} broken link(s). Aborting.`); process.exit(1) }

const updated = [...arts, ...combined]
writeFileSync(DATA, JSON.stringify(updated, null, 2))
console.log(`OK — merged ${combined.length} articles (${batch3a.length} batch3a + ${batch3b.length} batch3b). Total: ${updated.length}`)
for (const a of combined) console.log(`  ${a.id}: ${slugify(a.title)}`)
