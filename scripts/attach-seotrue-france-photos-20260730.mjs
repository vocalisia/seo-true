import crypto from "node:crypto"
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const dataPath = path.join(root, "lib", "articles-data.json")
const publicRoot = path.join(root, "public")
const photoDirectory = "/blog/seo-true-france-20260730"

const slugs = [
  "audit-seo-france-feuille-route-90-jours",
  "optimisation-site-france-priorites-search-console",
  "positionnement-site-france-diagnostiquer-baisse",
  "agence-seo-france-cahier-des-charges",
  "consultant-seo-paris-cadrer-mission",
  "referencement-local-paris-multi-etablissements",
  "seo-france-images-google-search",
  "sitemap-seo-france-pages-medias",
  "canonical-seo-france-parametres-url",
  "robots-txt-seo-france-sans-blocage",
  "javascript-seo-france-rendu-google",
  "migration-seo-france-proteger-pages-cles",
  "erreurs-404-seo-france-redirections-utiles",
  "mesure-seo-france-audience-conformite",
  "accessibilite-seo-france-contenu-utile",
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
console.log(`Attached ${slugs.length} unique local article photos.`)
