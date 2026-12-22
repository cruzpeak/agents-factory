// DESIGN.md is valid: the front matter parses, every light colour has a dark one (and the
// other way round), nothing is left as a template placeholder, every section of the
// template is there, and the colour pairs the product uses meet WCAG contrast in both themes.
// Skipped when the repository has no DESIGN.md yet (before phase 3, and in agents-factory itself).
import { existsSync } from 'node:fs'
import path from 'node:path'
import { finding, frontMatter, hasPlaceholder, PLACEHOLDER, proseLines, read, withoutPlaceholders } from './lib.mjs'

export const name = 'design-md'
export const title = 'DESIGN.md is valid'

const FILE = 'DESIGN.md'

// The base tokens of docs/blueprint/design-template.md. A product may add more.
export const BASE_TOKENS = ['canvas', 'surface', 'ink', 'ink-muted', 'line', 'accent', 'accent-ink', 'danger', 'success', 'warn']

// The sections of the template, in order.
export const SECTIONS = [
  'Overview',
  'Colors',
  'Typography',
  'Layout',
  'Elevation & Depth',
  'Shapes',
  'Motion & Micro-interaction',
  'Voice & Content Strategy',
  'Components',
  "Do's and Don'ts",
]

const TEXT = 4.5
const NON_TEXT = 3
// [foreground, background, minimum, what it is]. When the product adds a token that carries
// text or meaning, add its pairs here (this file is the product's own copy).
export const PAIRS = [
  ['ink', 'canvas', TEXT, 'body text on the page'],
  ['ink', 'surface', TEXT, 'body text on a surface'],
  ['ink-muted', 'canvas', TEXT, 'muted text on the page'],
  ['ink-muted', 'surface', TEXT, 'muted text on a surface'],
  ['accent-ink', 'accent', TEXT, 'text on the primary button'],
  ['accent', 'canvas', NON_TEXT, 'focus ring and control edges on the page'],
  ['accent', 'surface', NON_TEXT, 'focus ring and control edges on a surface'],
  ['danger', 'surface', TEXT, 'error text'],
  ['success', 'surface', TEXT, 'success text'],
  ['warn', 'surface', TEXT, 'warning text'],
]

const HEX = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i

function expand(hex) {
  const h = hex.slice(1)
  return h.length === 3 ? h.split('').map((c) => c + c).join('') : h
}

export function luminance(hex) {
  const h = expand(hex)
  const channel = (i) => {
    const c = parseInt(h.slice(i * 2, i * 2 + 2), 16) / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  }
  return 0.2126 * channel(0) + 0.7152 * channel(1) + 0.0722 * channel(2)
}

export function contrast(a, b) {
  const [la, lb] = [luminance(a), luminance(b)]
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05)
}

export function check(root) {
  if (!existsSync(path.join(root, FILE))) return { findings: [], skipped: 'no DESIGN.md yet' }
  return { findings: checkText(read(root, FILE)) }
}

export function checkText(text) {
  const out = []
  const add = (line, message) => out.push(finding(FILE, line, message))
  const { data, body, bodyStartLine, error } = frontMatter(text)

  if (error) add(1, `front matter does not parse as YAML: ${error}`)
  else if (!data) add(1, 'no front matter: start the file with the YAML block from docs/blueprint/design-template.md')
  else checkTokens(data, add)

  checkSections(body, bodyStartLine, add)
  return out
}

function checkTokens(data, add) {
  for (const key of ['name', 'description']) {
    if (typeof data[key] !== 'string' || data[key].trim() === '') add(1, `front matter "${key}" is missing`)
  }
  const visit = (value, where) => {
    if (typeof value === 'string' && PLACEHOLDER.test(value)) add(1, `front matter "${where}" is still the template placeholder "${value}"`)
    else if (value && typeof value === 'object')
      for (const [k, v] of Object.entries(value)) visit(v, where ? `${where}.${k}` : k)
  }
  visit(data, '')
  for (const key of ['typography', 'spacing', 'rounded']) {
    if (!data[key] || typeof data[key] !== 'object') add(1, `front matter "${key}" is missing`)
  }

  const colors = data.colors
  if (!colors || typeof colors !== 'object') return add(1, 'front matter "colors" is missing')
  const themes = {}
  for (const theme of ['light', 'dark']) {
    if (!colors[theme] || typeof colors[theme] !== 'object') {
      add(1, `front matter "colors.${theme}" is missing`)
      themes[theme] = {}
      continue
    }
    themes[theme] = {}
    for (const [token, value] of Object.entries(colors[theme])) {
      const v = String(value)
      if (!HEX.test(v)) add(1, `colors.${theme}.${token} is "${v}", not a colour like "#1a2b3c"`)
      else themes[theme][token] = v
    }
  }
  const { light, dark } = { light: colors.light ?? {}, dark: colors.dark ?? {} }
  for (const token of Object.keys(light)) if (!(token in dark)) add(1, `colors.light.${token} has no dark value`)
  for (const token of Object.keys(dark)) if (!(token in light)) add(1, `colors.dark.${token} has no light value`)
  for (const token of BASE_TOKENS)
    if (!(token in light) && !(token in dark)) add(1, `colour token "${token}" from the template is missing`)

  for (const theme of ['light', 'dark']) {
    const t = themes[theme]
    for (const [fg, bg, minimum, what] of PAIRS) {
      if (!t[fg] || !t[bg]) continue // already reported as missing or invalid
      const ratio = contrast(t[fg], t[bg])
      if (ratio < minimum)
        add(1, `${theme}: ${fg} on ${bg} is ${ratio.toFixed(2)}:1, needs ${minimum}:1 (${what})`)
    }
  }
}

function checkSections(body, firstLine, add) {
  const lines = proseLines(body, firstLine)
  const found = new Map()
  let current = null
  for (const { text, line } of lines) {
    const h = /^##\s+(.+?)\s*$/.exec(text)
    if (h) {
      current = { name: h[1], line, content: '' }
      found.set(h[1], current)
      continue
    }
    if (hasPlaceholder(text)) add(line, `template placeholder left: ${text.trim().slice(0, 80)}`)
    if (current) current.content += withoutPlaceholders(text)
  }
  for (const section of SECTIONS) {
    const s = found.get(section)
    if (!s) add(0, `section "## ${section}" is missing`)
    else if (s.content === '') add(s.line, `section "## ${section}" is empty`)
  }
}
