// Shared helpers for the checks in this folder. No dependencies beyond Node and `yaml`.
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs'
import path from 'node:path'
import { parse as parseYaml } from 'yaml'

/** Every file under `dir` (relative to `root`), skipping node_modules and dot folders. */
export function walk(root, dir) {
  const start = path.join(root, dir)
  if (!existsSync(start)) return []
  const out = []
  const visit = (abs) => {
    for (const name of readdirSync(abs)) {
      if (name === 'node_modules' || name.startsWith('.')) continue
      const child = path.join(abs, name)
      if (statSync(child).isDirectory()) visit(child)
      else out.push(path.relative(root, child).split(path.sep).join('/'))
    }
  }
  visit(start)
  return out.sort()
}

export function read(root, file) {
  return readFileSync(path.join(root, file), 'utf8')
}

/**
 * Splits a Markdown file into its YAML front matter and body.
 * Returns { data, body, bodyStartLine, error }. `data` is null when there is no front matter.
 */
export function frontMatter(text) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---[ \t]*(\r?\n|$)/.exec(text)
  if (!match) return { data: null, body: text, bodyStartLine: 1, error: null }
  const bodyStartLine = match[0].split('\n').length
  try {
    return { data: parseYaml(match[1]) ?? {}, body: text.slice(match[0].length), bodyStartLine, error: null }
  } catch (e) {
    return { data: null, body: text.slice(match[0].length), bodyStartLine, error: e.message.split('\n')[0] }
  }
}

/** The lines of a Markdown body that are outside fenced code blocks, with their line numbers. */
export function proseLines(body, firstLine = 1) {
  const out = []
  let fenced = false
  body.split('\n').forEach((line, i) => {
    if (/^\s*(```|~~~)/.test(line)) {
      fenced = !fenced
      return
    }
    if (!fenced) out.push({ text: line, line: firstLine + i })
  })
  return out
}

/** A finding: file, 1-based line (or 0 for the whole file), message. */
export function finding(file, line, message) {
  return { file, line, message }
}

// Template placeholders look like <Product name>, <one line> or <The owner's decision, recorded in docs/...>:
// angle brackets around words, starting with a capital or holding a space. HTML tags such as
// <br />, <details> or <a href="..."> do not match, and nothing inside `inline code` counts.
export const PLACEHOLDER = /<(?:[A-Z][^<>]*|[a-z]+\s[^<>=/]*)>/
const PLACEHOLDERS = new RegExp(PLACEHOLDER.source, 'g')

const INLINE_CODE = /`[^`]*`/g

export function hasPlaceholder(text) {
  return PLACEHOLDER.test(text.replace(INLINE_CODE, ''))
}

export function withoutPlaceholders(text) {
  return text.replace(INLINE_CODE, (code) => code.replace(/[<>]/g, '')).replace(PLACEHOLDERS, '').trim()
}
