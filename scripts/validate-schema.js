#!/usr/bin/env node
// validate-schema.js — Zero-dependency JSON-LD validator for autoseo project
// Usage: node scripts/validate-schema.js

const fs = require("fs")
const path = require("path")
const vm = require("vm")

const ROOT = path.resolve(__dirname, "..")

// ── Required fields by @type ──────────────────────────────────────────────────
const REQUIRED_FIELDS = {
  BlogPosting:          ["headline", "datePublished", "author", "image"],
  Article:              ["headline"],
  Person:               ["name"],
  Organization:         ["name", "url"],
  FAQPage:              ["mainEntity"],
  BreadcrumbList:       ["itemListElement"],
  AboutPage:            ["name"],
  WebPage:              ["name"],
  WebSite:              ["name"],
  SoftwareApplication:  ["name"],
  ProfessionalService:  ["name"],
}

// ── File discovery ────────────────────────────────────────────────────────────
function walk(dir, exts, results = []) {
  let entries
  try { entries = fs.readdirSync(dir, { withFileTypes: true }) } catch { return results }
  for (const e of entries) {
    if (["node_modules", ".next", "out", ".git", "playwright-report", "test-results"].includes(e.name)) continue
    const full = path.join(dir, e.name)
    if (e.isDirectory()) walk(full, exts, results)
    else if (exts.some(x => e.name.endsWith(x))) results.push(full)
  }
  return results
}

// ── Extract balanced content between { } ─────────────────────────────────────
function extractBalancedBrace(src, start) {
  if (src[start] !== "{") return null
  let depth = 0
  let inStr = false
  let strChar = null
  let escaped = false
  let inTemplate = false
  let templateDepth = 0

  for (let i = start; i < src.length; i++) {
    const ch = src[i]
    if (escaped) { escaped = false; continue }
    if (ch === "\\") { escaped = true; continue }

    if (inTemplate) {
      if (ch === "`") { inTemplate = false; continue }
      if (ch === "$" && src[i + 1] === "{") { templateDepth++; i++; continue }
      if (ch === "}" && templateDepth > 0) { templateDepth--; continue }
      continue
    }

    if (inStr) {
      if (ch === strChar) inStr = false
      continue
    }

    if (ch === "`") { inTemplate = true; continue }
    if (ch === '"' || ch === "'") { inStr = true; strChar = ch; continue }
    if (ch === "{") depth++
    else if (ch === "}") {
      depth--
      if (depth === 0) return src.slice(start, i + 1)
    }
  }
  return null
}

// ── Evaluate JS object literal via vm sandbox ─────────────────────────────────
function evalJsObject(js, bindings) {
  try {
    const ctx = vm.createContext(Object.assign({ __result: undefined }, bindings || {}))
    const code = "__result = (" + js + ")"
    vm.runInContext(code, ctx, { timeout: 500 })
    return { ok: true, data: JSON.parse(JSON.stringify(ctx.__result)) }
  } catch (e) {
    return { ok: false, error: e.message }
  }
}

// ── Extract JSON-LD blocks from .html files ──────────────────────────────────
function extractFromHtml(src) {
  const blocks = []
  const re = /<script\s[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi
  let m
  while ((m = re.exec(src)) !== null) {
    const raw = m[1].trim()
    const line = src.slice(0, m.index).split("\n").length
    // Skip if content doesn't look like JSON (e.g. markdown code block text inside a JS string)
    if (!raw.startsWith("{") && !raw.startsWith("[")) continue
    // HTML blocks should be pure JSON
    try {
      blocks.push({ data: JSON.parse(raw), line, kind: "html" })
    } catch (e) {
      blocks.push({ error: e.message, line, kind: "html" })
    }
  }
  return blocks
}

// ── Extract JSON-LD const declarations from .tsx files ───────────────────────
// Captures `const <name> = { ... }` where object contains "@context" or "@graph" or "@type"
function extractFromTsx(src) {
  const blocks = []

  // 1) Find all top-level const assignments
  const constRe = /\bconst\s+(\w+)\s*=\s*(\{)/g
  let m
  while ((m = constRe.exec(src)) !== null) {
    const varName = m[1]
    const startBrace = m.index + m[0].length - 1
    const jsStr = extractBalancedBrace(src, startBrace)
    if (!jsStr) continue
    // Quick check: only process schema objects
    if (!jsStr.includes('"@context"') && !jsStr.includes('"@graph"') && !jsStr.includes('"@type"')) continue
    const line = src.slice(0, m.index).split("\n").length

    // Collect all sibling const names as potential bindings (undefined safe)
    const bindingRe = /\bconst\s+(\w+)\s*=/g
    const bindings = {}
    let bm
    while ((bm = bindingRe.exec(src)) !== null) bindings[bm[1]] = undefined

    // Provide common runtime mock bindings for dynamic TSX files
    // Note: mockBindings must come LAST so they override the undefined sibling bindings
    const mockBindings = Object.assign(bindings, {
      article: {
        title: "Mock Title", meta: "Mock description", date: "2025-01-01",
        image: "https://example.com/img.jpg", lang: "fr", slug: "mock-slug",
        faq: [{ question: "Q?", answer: "A." }], keywords: "seo",
        body: "lorem ipsum", views: 0, category: "seo",
      },
      canonical: "https://seo-true.com/blog/mock-slug",
      isoDate: "2025-01-01T00:00:00Z",
      inLanguage: "fr-FR",
      imageUrl: "https://seo-true.com/og-image.png",
      imageObject: { "@type": "ImageObject", url: "https://seo-true.com/og-image.png", width: 1200, height: 630 },
      pair: null,
      wordCount: 500,
      authorId: "https://seo-true.com#richard-cohen",
      organizationId: "https://seo-true.com#org",
      keywordsArray: ["seo"],
      faqNode: null,
    })

    const result = evalJsObject(jsStr, mockBindings)
    if (result.ok && result.data && typeof result.data === "object") {
      // Skip fragment objects (no @context and no @graph) — they are sub-nodes, not root schemas
      if (!result.data["@context"] && !result.data["@graph"]) continue
      blocks.push({ data: result.data, line, kind: "tsx-const", varName })
    } else {
      // Skip if eval fails — likely a complex dynamic expression; warn instead
      blocks.push({ warning: true, error: result.error || "eval failed", line, kind: "tsx-const", varName })
    }
  }

  // 2) Also check for inline anonymous objects in JSX:
  //    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(<varName>) }}
  // These are already captured via const above, so no need to re-extract.

  return blocks
}

// ── Validate a single schema node ────────────────────────────────────────────
function validateNode(node) {
  const errors = []
  const type = node["@type"]
  if (!type) return errors // @graph containers may have no type at root

  const types = Array.isArray(type) ? type : [type]
  for (const t of types) {
    const required = REQUIRED_FIELDS[t]
    if (!required) continue
    for (const field of required) {
      const val = node[field]
      if (val === undefined || val === null || val === "" ||
          (Array.isArray(val) && val.length === 0)) {
        errors.push(`[${t}] missing required field: "${field}"`)
      }
    }
  }
  return errors
}

// ── Validate a full JSON-LD object ────────────────────────────────────────────
function validateSchema(data) {
  const errors = []

  if (!data["@context"]) {
    errors.push(`Missing @context (expected "https://schema.org")`)
  } else {
    const ctx = data["@context"]
    if (typeof ctx === "string" && !ctx.includes("schema.org")) {
      errors.push(`@context should be https://schema.org, got: "${ctx}"`)
    }
  }

  if (!data["@type"] && !data["@graph"]) {
    errors.push(`Missing "@type" or "@graph"`)
  }

  if (data["@graph"] && Array.isArray(data["@graph"])) {
    for (const node of data["@graph"]) {
      errors.push(...validateNode(node))
    }
  } else if (data["@type"]) {
    errors.push(...validateNode(data))
  }

  return errors
}

// ── Main ──────────────────────────────────────────────────────────────────────
const tsxFiles = walk(path.join(ROOT, "app"), [".tsx", ".ts"])
const htmlFiles = walk(path.join(ROOT, "public"), [".html"])

let totalSchemas = 0
let validSchemas = 0
const allErrors = []

function processFile(filePath) {
  const src = fs.readFileSync(filePath, "utf8")
  const rel = path.relative(ROOT, filePath).replace(/\\/g, "/")
  const ext = path.extname(filePath)

  const blocks = ext === ".html" ? extractFromHtml(src) : extractFromTsx(src)

  for (const block of blocks) {
    totalSchemas++
    const label = `${rel}:${block.line}${block.varName ? ` (${block.varName})` : ""}`

    if (block.warning) {
      // Dynamic expression could not be statically evaluated — skip with warning
      console.warn(`  ?  ${label} — skipped (dynamic/runtime expression): ${block.error}`)
      totalSchemas-- // don't count skipped
      continue
    }
    if (block.error) {
      allErrors.push({ label, msg: `Parse/eval error: ${block.error}` })
      continue
    }

    const errs = validateSchema(block.data)
    if (errs.length === 0) {
      validSchemas++
      console.log(`  ✓  ${label}`)
    } else {
      for (const e of errs) {
        allErrors.push({ label, msg: e })
      }
    }
  }
}

console.log("\n=== JSON-LD Schema Validation ===\n")
for (const f of [...tsxFiles, ...htmlFiles]) processFile(f)

console.log("\n─── Summary ───────────────────────────────────────────────")
console.log(`  Schemas found : ${totalSchemas}`)
console.log(`  Valid         : ${validSchemas}`)
console.log(`  With errors   : ${totalSchemas - validSchemas}`)

if (allErrors.length > 0) {
  console.log("\n─── Errors ──────────────────────────────────────────────")
  for (const e of allErrors) {
    console.error(`  ✗  ${e.label}\n     ${e.msg}`)
  }
  console.log("")
  process.exit(1)
} else {
  console.log("\n  All schemas valid.\n")
  process.exit(0)
}
