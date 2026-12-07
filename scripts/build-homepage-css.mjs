// Compile Tailwind v4 CSS for public/index.html (replaces CDN)
import { compile, __unstable__loadDesignSystem } from "tailwindcss"
import { readFileSync, writeFileSync, existsSync } from "fs"
import { resolve, dirname } from "path"
import { fileURLToPath } from "url"
import { createRequire } from "module"

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = resolve(__dirname, "..")
const require = createRequire(import.meta.url)

// --- Resolve package stylesheets ---
async function loadStylesheet(id, base) {
  const tryPaths = [
    resolve(base, id),
    resolve(root, "node_modules", id, "index.css"),
    resolve(root, "node_modules", id + ".css"),
  ]
  for (const p of tryPaths) {
    if (existsSync(p)) {
      return { content: readFileSync(p, "utf8"), base: dirname(p) }
    }
  }
  // Try resolving as a node module CSS
  try {
    const pkg = require.resolve(`${id}/package.json`, { paths: [root] })
    const pkgDir = dirname(pkg)
    const pkgJson = JSON.parse(readFileSync(pkg, "utf8"))
    const cssFile = pkgJson.style || pkgJson.main
    if (cssFile) {
      const cssPath = resolve(pkgDir, cssFile)
      if (existsSync(cssPath)) return { content: readFileSync(cssPath, "utf8"), base: pkgDir }
    }
  } catch {}
  throw new Error(`Cannot resolve stylesheet: "${id}" from "${base}"`)
}

async function loadModule(id, base) {
  try {
    const p = require.resolve(id, { paths: [base, root] })
    const mod = await import(p)
    return { module: mod.default ?? mod, base: dirname(p) }
  } catch {
    throw new Error(`Cannot resolve module: "${id}" from "${base}"`)
  }
}

// --- Extract class candidates from HTML ---
function extractCandidates(html) {
  const candidates = new Set()
  // class="..." and class='...'
  const classRegex = /class[=\s]*["']([^"']+)["']/g
  let m
  while ((m = classRegex.exec(html)) !== null) {
    for (const cls of m[1].split(/\s+/)) {
      if (cls.trim()) candidates.add(cls.trim())
    }
  }
  // JS template literals: may contain class names
  const jsClassRegex = /(?:className|class)\s*[=:]\s*[`"']([^`"']+)[`"']/g
  while ((m = jsClassRegex.exec(html)) !== null) {
    for (const cls of m[1].split(/\s+/)) {
      if (cls.trim()) candidates.add(cls.trim())
    }
  }
  return [...candidates]
}

const htmlContent = readFileSync(resolve(root, "public/index.html"), "utf8")
// Classes only referenced inside JS template expressions (e.g. `${cond ? 'text-5xl …' : …}`)
// that the regexes above cannot see; keep them so the compiled CSS stays unchanged.
const SAFELIST = ["text-5xl"]
const candidates = [...new Set([...extractCandidates(htmlContent), ...SAFELIST])]
console.log(`Extracted ${candidates.length} class candidates from index.html`)

const inputCss = `@import "tailwindcss";`

console.log("Compiling Tailwind v4…")

const result = await compile(inputCss, {
  base: root,
  loadStylesheet,
  loadModule,
})

const css = result.build(candidates)

// Basic minification
const minified = css
  .replace(/\/\*[\s\S]*?\*\//g, "")
  .replace(/[ \t]*\n[ \t]*/g, "\n")
  .replace(/\n{3,}/g, "\n\n")
  .trim()

const outPath = resolve(root, "public/homepage-tw.css")
writeFileSync(outPath, minified, "utf8")

const kb = (minified.length / 1024).toFixed(1)
console.log(`✅ homepage-tw.css compiled: ${kb} KB`)
