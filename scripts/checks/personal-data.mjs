// No personal data under docs/research/interviews/: notes use labels ("Nurse A, Madrid"),
// and names, emails, phone numbers and profile links stay outside git (blueprint principle 7).
// It catches the common slips; it cannot prove a file holds no personal data, so the
// interview-synthesis skill still removes names before anything is written.
import { finding, read, walk } from './lib.mjs'

export const name = 'personal-data'
export const title = 'No personal data in interview notes'

export const DIR = 'docs/research/interviews'
// <date>-<label>.md, for example 2026-12-11-host-b.md. README.md is allowed too.
const FILE_NAME = /^\d{4}-\d{2}-\d{2}-[a-z0-9]+(?:-[a-z0-9]+)*\.md$/
export const ALLOW = 'personal-data-ok'

const RULES = [
  { re: /[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}/g, what: 'an email address' },
  { re: /\b(?:mailto|tel|whatsapp):\S+/gi, what: 'a contact link' },
  // +34 612 34 56 78, +1 (555) 123-4567: a plus and at least 8 digits
  { re: /\+\d[\d\s().-]{7,}\d/g, what: 'a phone number', digits: 8 },
  // 612 345 678, 555-123-4567, (555) 123 4567
  { re: /(?<![\d-])\(?\d{3}\)?[\s.-]\d{3}[\s.-]\d{3,4}(?![\d-])/g, what: 'a phone number' },
  { re: /\b(?:linkedin\.com\/in|instagram\.com|facebook\.com|x\.com|twitter\.com|tiktok\.com\/@)\/?[\w.-]+/gi, what: 'a profile link' },
  // A field that names or reaches a person: "Name: Ana García", "Teléfono: ..."
  {
    re: /^\s*(?:[-*]\s*)?\**(?:full name|name|nombre|apellidos?|surname|email|e-mail|correo|phone|mobile|tel[eé]fono|m[oó]vil|address|direcci[oó]n|contact|contacto)\**\s*:\**\s*(?!\s*$)(.+)/gim,
    what: 'a name or contact field',
    // Labels are fine: "Name: Host B", "Nombre: Usuario A"
    unless: (m) => /^(?:[A-Za-zÀ-ÿ]+ )*(?:[A-Z]\d*|\d+)(?:,.*)?$|^(?:none|n\/a|-|withheld|removed|outside git|fuera de git)\.?$/i.test(m[1].replace(/\*/g, '').trim()),
  },
]

export function check(root) {
  const files = walk(root, DIR).filter((f) => f.endsWith('.md'))
  if (files.length === 0) return { findings: [], skipped: 'no interview notes yet' }
  const out = []
  for (const file of files) {
    const base = file.split('/').pop()
    if (base !== 'README.md' && !FILE_NAME.test(base))
      out.push(finding(file, 0, 'name the file <date>-<label>.md, for example 2026-12-11-host-b.md (a label, never a name)'))
    out.push(...checkText(file, read(root, file)))
  }
  return { findings: out }
}

export function checkText(file, text) {
  const out = []
  text.split('\n').forEach((line, i) => {
    if (line.includes(ALLOW)) return
    for (const rule of RULES) {
      for (const m of line.matchAll(rule.re)) {
        if (rule.digits && m[0].replace(/\D/g, '').length < rule.digits) continue
        if (rule.unless?.(m)) continue
        out.push(finding(file, i + 1, `looks like ${rule.what}: remove it, keep only a label such as "Host B"`))
      }
    }
  })
  return out
}
