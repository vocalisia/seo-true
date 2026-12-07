/**
 * Merges article-batch4.json into articles-data.json
 * Validates: no slug collision, no broken internal links
 */
import { readFileSync, writeFileSync } from "node:fs"
import { fileURLToPath } from "node:url"
import { dirname, join } from "node:path"

const __dirname = dirname(fileURLToPath(import.meta.url))
const DATA = join(__dirname, "..", "lib", "articles-data.json")
const BATCH = join(__dirname, "..", "lib", "article-batch4.json")

const slugify = (t) =>
  t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-")
    .replace(/-+/g, "-").replace(/^-|-$/g, "")

const arts = JSON.parse(readFileSync(DATA, "utf8"))
const batch = JSON.parse(readFileSync(BATCH, "utf8"))
const existingSlugs = new Set(arts.map((a) => slugify(a.title)))

for (const a of batch) {
  const s = slugify(a.title)
  if (existingSlugs.has(s)) { console.error(`COLLISION: ${s}`); process.exit(1) }
  existingSlugs.add(s)
}

const allSlugs = new Set([...arts.map(a => slugify(a.title)), ...batch.map(a => slugify(a.title))])
let errs = 0
for (const a of batch) {
  let m
  const body = a.body || ""
  const re = /\(\/blog\/([a-z0-9-]+)\)/g
  while ((m = re.exec(body)) !== null) {
    if (!allSlugs.has(m[1])) { console.error(`BROKEN in ${a.id}: /blog/${m[1]}`); errs++ }
  }
}
if (errs) { console.error(`${errs} broken link(s). Aborting.`); process.exit(1) }

const updated = [...arts, ...batch]
writeFileSync(DATA, JSON.stringify(updated, null, 2))
console.log(`OK — merged ${batch.length} articles. Total: ${updated.length}`)
for (const a of batch) console.log(`  ${a.id}: ${slugify(a.title)}`)
