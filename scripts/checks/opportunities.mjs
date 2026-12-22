// Each docs/opportunities/*.md has every section its gate needs filled before it
// claims that gate, so a gate is never passed on missing evidence. The stage in the front
// matter says which gate the file is ready for (docs/blueprint/opportunity-template.md).
import { finding, frontMatter, proseLines, read, walk, withoutPlaceholders } from './lib.mjs'

export const name = 'opportunities'
export const title = 'Opportunities are filled before their gate'

const ASSESSMENT = [
  '1. Problem',
  '2. For whom',
  '3. Size of the opportunity',
  '4. How we will measure success',
  '5. Alternatives today',
  '6. Why we are best placed',
  '7. Why now',
  '8. How we will reach users',
  '9. Critical success factors',
  '10. Go or no go',
]
const GATE_1 = [...ASSESSMENT, 'Assumptions to test', 'Who to interview']
const GATE_4 = [...GATE_1, 'Value', 'Usability', 'Feasibility', 'Viability', 'Prototype', 'Story map']

/** The sections each stage needs filled. */
export const STAGES = {
  draft: [],
  'gate-1': GATE_1,
  'gate-4': GATE_4,
  decided: [...GATE_4, 'Decision'],
}

const EMPTY = /^(?:tbd|todo|tbc|-|…|\.\.\.|n\/a|_+)\.?$/i

export function check(root) {
  const files = walk(root, 'docs/opportunities').filter((f) => /^docs\/opportunities\/[^/]+\.md$/.test(f) && !f.endsWith('/README.md'))
  if (files.length === 0) return { findings: [], skipped: 'no opportunities yet' }
  return { findings: files.flatMap((f) => checkText(f, read(root, f))) }
}

/** Section name to its text with placeholders removed, for every ## and ### heading. */
function sections(body, firstLine) {
  const out = new Map()
  let current = null
  for (const { text, line } of proseLines(body, firstLine)) {
    const h = /^#{2,3}\s+(.+?)\s*$/.exec(text)
    if (h) {
      current = { line, text: '' }
      out.set(h[1], current)
    } else if (/^#\s/.test(text)) current = null
    else if (current) current.text += ' ' + withoutPlaceholders(text)
  }
  for (const s of out.values()) s.text = s.text.trim()
  return out
}

export function checkText(file, text) {
  const out = []
  const add = (line, message) => out.push(finding(file, line, message))
  const { data, body, bodyStartLine, error } = frontMatter(text)
  if (error) return [finding(file, 1, `front matter does not parse as YAML: ${error}`)]
  if (!data || !data.stage) return [finding(file, 1, `no "stage" in the front matter: one of ${Object.keys(STAGES).join(', ')}`)]
  const needed = STAGES[data.stage]
  if (!needed) return [finding(file, 1, `stage "${data.stage}" is not one of ${Object.keys(STAGES).join(', ')}`)]

  const found = sections(body, bodyStartLine)
  const required = data.client === true && data.stage !== 'draft' ? [...needed, 'Client brief'] : needed
  for (const section of required) {
    const s = found.get(section)
    if (!s) add(0, `stage ${data.stage} needs the section "${section}", which is missing`)
    else if (s.text === '' || EMPTY.test(s.text)) add(s.line, `stage ${data.stage} needs "${section}" filled; it is empty or still the template text`)
  }
  return out
}
