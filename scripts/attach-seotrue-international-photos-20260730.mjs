import crypto from "node:crypto"
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const dataPath = path.join(root, "lib", "articles-data.json")
const publicRoot = path.join(root, "public")
const photoDirectory = "/blog/seo-true-international-20260730"

const slugs = [
  "seo-suisse-romande-strategie-multilingue",
  "referencement-geneve-pages-locales-utiles",
  "seo-belgique-contenus-fr-nl",
  "seo-bruxelles-eviter-doublon-linguistique",
  "seo-canada-contenu-fr-en",
  "seo-montreal-pages-fr-ca-en-ca",
  "seo-schweiz-mehrsprachige-strategie",
  "seo-belgie-content-fr-nl",
  "seo-canada-fr-ca-en-ca-content",
]

const articles = JSON.parse(fs.readFileSync(dataPath, "utf8"))
const hashes = new Set()

for (const slug of slugs) {
  const article = articles.find((entry) => entry.slug === slug)
  if (!article) throw new Error(`Article missing: ${slug}`)

  const image = `${photoDirectory}/${slug}-photo-20260730.png`
  const imagePath = path.join(publicRoot, image.slice(1))
  if (!fs.existsSync(imagePath)) throw new Error(`Photo missing: ${image}`)

  const hash = crypto.createHash("sha256").update(fs.readFileSync(imagePath)).digest("hex")
  if (hashes.has(hash)) throw new Error(`Duplicate photo content: ${slug}`)
  hashes.add(hash)
  article.image = image
}

if (hashes.size !== slugs.length) throw new Error("Photo uniqueness check failed")

fs.writeFileSync(dataPath, `${JSON.stringify(articles, null, 2)}\n`)
console.log(`Attached ${slugs.length} unique international article photos.`)
