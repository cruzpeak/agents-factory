// No raw colour values in components: colours come from the DESIGN.md tokens, through the
// app's CSS variables and the utilities built on them. A raw value anywhere else is a colour
// outside the system. Skipped when the repository has no app code yet.
import { finding, read, walk } from './lib.mjs'

export const name = 'raw-colours'
export const title = 'No raw colour values in components'

// Where components live. A product with another layout adds its folders here.
export const SOURCE_DIRS = ['app', 'components', 'src', 'lib']
const EXTENSIONS = /\.(tsx|jsx|ts|js|mjs|css|scss|vue|svelte|astro|html|mdx)$/
// The only files allowed to hold raw colours: where the DESIGN.md tokens become CSS variables.
export const TOKEN_FILES = ['app/globals.css', 'src/app/globals.css', 'src/styles/globals.css', 'styles/globals.css']
// Tests compare colours on purpose (a contrast test reads the hex values).
const SKIP = /(^|\/)(e2e|tests?|__tests__)\/|\.(test|spec)\.[a-z]+$/
// Write this in a comment on the line to allow one value, with the reason next to it.
export const ALLOW = 'raw-colour-ok'

const RULES = [
  // #abc, #aabbcc, #aabbccdd, after a quote, colon, space, bracket or comma (not an anchor like href="#main")
  {
    re: /(?<=["'`:\s(\[,=])#(?:[0-9a-fA-F]{3,4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})(?![\w-])/g,
    what: 'hex colour',
    // "Issue #123" in prose is a reference, not a colour; "color: #123" still counts.
    unless: (m, line) => /^#\d{3,4}$/.test(m[0]) && /[^:\s]\s+$/.test(line.slice(0, m.index)),
  },
  { re: /\b(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch)\(\s*[\d.]/g, what: 'colour function' },
  // Tailwind's default palette instead of the product's tokens: bg-red-500, text-white
  {
    re: /\b(?:bg|text|border(?:-[trblxyse])?|ring|ring-offset|outline|fill|stroke|from|via|to|divide|decoration|placeholder|caret|accent|shadow)-(?:(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-\d{2,3}|white|black)\b/g,
    what: 'Tailwind palette colour',
  },
]

export function check(root) {
  const files = SOURCE_DIRS.flatMap((dir) => walk(root, dir)).filter(
    (f) => EXTENSIONS.test(f) && !SKIP.test(f) && !TOKEN_FILES.includes(f),
  )
  if (files.length === 0) return { findings: [], skipped: 'no app code yet' }
  return { findings: files.flatMap((f) => checkText(f, read(root, f))) }
}

export function checkText(file, text) {
  const out = []
  text.split('\n').forEach((line, i) => {
    if (line.includes(ALLOW)) return
    for (const { re, what, unless } of RULES) {
      for (const m of line.matchAll(re)) {
        if (unless?.(m, line)) continue
        out.push(finding(file, i + 1, `${what} "${m[0]}": use a DESIGN.md token instead (or mark the line "${ALLOW}" with a reason)`))
      }
    }
  })
  return out
}
