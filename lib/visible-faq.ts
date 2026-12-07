type FaqEntry = { question: string; answer: string }

function textFromHtml(value: string): string {
  const entities: Record<string, string> = {
    amp: "&", quot: '"', apos: "'", lt: "<", gt: ">", nbsp: " ",
  }
  return value
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<(script|style|template|noscript)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, " ")
    .replace(/<[^>]*>/g, " ")
    .replace(/&(#x[\da-f]+|#\d+|amp|quot|apos|lt|gt|nbsp);/gi, (entity, key: string) => {
      if (!key.startsWith("#")) return entities[key.toLowerCase()] ?? entity
      const code = key[1].toLowerCase() === "x" ? parseInt(key.slice(2), 16) : parseInt(key.slice(1), 10)
      return code > 0 && code <= 0x10ffff && !(code >= 0xd800 && code <= 0xdfff)
        ? String.fromCodePoint(code) : entity
    })
    .normalize("NFKC")
    .replace(/\s+/gu, " ")
    .trim()
    .toLowerCase()
}

/** Metadata is not a substitute for questions and answers in the article body. */
export function visibleFaqEntries(html: string, entries: readonly FaqEntry[] | undefined): FaqEntry[] {
  if (!entries?.length) return []
  // A conservative gate, not a CSS visibility engine: ambiguous hidden bodies emit no FAQ.
  if (/<[^>]*\s(?:hidden(?:\s|=|\/?>)|aria-hidden\s*=\s*(?:"true"|'true'|true(?=[\s>])))/i.test(html)
    || /<[^>]*\s(?:class|style)\s*=\s*["'][^"']*(?:\bsr-only\b|\binvisible\b|\bhidden\b|display\s*:\s*none|visibility\s*:\s*hidden)/i.test(html)) return []
  const body = textFromHtml(html)
  return entries.filter(entry => {
    if (!entry || typeof entry.question !== "string" || typeof entry.answer !== "string") return false
    const question = textFromHtml(entry.question)
    const answer = textFromHtml(entry.answer)
    return Boolean(question && answer && body.includes(question) && body.includes(answer))
  })
}
