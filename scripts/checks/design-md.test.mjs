import assert from 'node:assert/strict'
import { test } from 'node:test'
import { check, checkText, contrast, SECTIONS } from './design-md.mjs'
import { repoWith, template } from './fixtures.mjs'

const LIGHT = { canvas: '#ffffff', surface: '#f7f7f8', ink: '#16161a', 'ink-muted': '#55555f', line: '#d9d9de', accent: '#2f5bd3', 'accent-ink': '#ffffff', danger: '#b3261e', success: '#1e6b37', warn: '#8a5300' }
const DARK = { canvas: '#111114', surface: '#1b1b20', ink: '#f2f2f5', 'ink-muted': '#a9a9b5', line: '#34343c', accent: '#8fb0ff', 'accent-ink': '#0b1530', danger: '#ff8a80', success: '#7fd99a', warn: '#ffc46b' }

function filled({ light = LIGHT, dark = DARK, sections = SECTIONS } = {}) {
  const block = (t) => Object.entries(t).map(([k, v]) => `    ${k}: "${v}"`).join('\n')
  return `---
version: alpha
name: CruzPeak
description: A personal brand site
colors:
  light:
${block(light)}
  dark:
${block(dark)}
typography:
  sans: "system-ui, sans-serif"
  mono: "ui-monospace, monospace"
spacing: { unit: 0.25rem }
rounded: { control: 7px, surface: 12px, pill: 9999px }
---

# DESIGN.md

${sections.map((s) => `## ${s}\n\nWritten for this product.\n`).join('\n')}`
}

test('is skipped when there is no DESIGN.md', () => {
  assert.equal(check(repoWith({})).skipped, 'no DESIGN.md yet')
})

test('passes a filled DESIGN.md', () => {
  assert.deepEqual(checkText(filled()), [])
})

test('refuses the unfilled template', () => {
  const messages = checkText(template('design-template.md')).map((f) => f.message)
  assert.ok(messages.some((m) => m.includes('colors.light.canvas is "#______"')))
  assert.ok(messages.some((m) => m.includes('"name" is still the template placeholder')))
  assert.ok(messages.some((m) => m.startsWith('template placeholder left')))
})

test('refuses a light token with no dark value, and the other way round', () => {
  const { warn, ...dark } = DARK
  const messages = checkText(filled({ dark: { ...dark, brand: '#123456' } })).map((f) => f.message)
  assert.ok(messages.includes('colors.light.warn has no dark value'))
  assert.ok(messages.includes('colors.dark.brand has no light value'))
})

test('refuses front matter that does not parse', () => {
  const messages = checkText('---\nname: [unclosed\n---\n').map((f) => f.message)
  assert.match(messages[0], /does not parse as YAML/)
})

test('refuses a pair below its contrast minimum', () => {
  const messages = checkText(filled({ light: { ...LIGHT, 'ink-muted': '#b0b0b0' } })).map((f) => f.message)
  assert.ok(messages.some((m) => m.startsWith('light: ink-muted on canvas is')))
  assert.ok(!messages.some((m) => m.startsWith('dark:')))
})

test('refuses a missing or empty section', () => {
  const sections = SECTIONS.filter((s) => s !== 'Shapes')
  const text = filled({ sections }).replace('## Layout\n\nWritten for this product.', '## Layout\n\n<Breakpoints>')
  const messages = checkText(text).map((f) => f.message)
  assert.ok(messages.includes('section "## Shapes" is missing'))
  assert.ok(messages.includes('section "## Layout" is empty'))
})

test('computes WCAG contrast', () => {
  assert.equal(contrast('#000000', '#ffffff').toFixed(0), '21')
  assert.equal(contrast('#fff', '#ffffff'), 1)
})

test('does not take inline code or HTML for a placeholder', () => {
  const text = filled().replace('## Components\n\nWritten for this product.', '## Components\n\nUse `<Button variant="primary">` once per screen.<br />')
  assert.deepEqual(checkText(text), [])
})

test('refuses a breakpoint row of the template left unfilled, and passes it filled', () => {
  const layout = /## Layout\n\n([\s\S]*?)\n\n## /.exec(template('design-template.md'))[1]
  const withLayout = (text) => filled().replace('## Layout\n\nWritten for this product.', () => `## Layout\n\n${text}`)
  assert.equal(checkText(withLayout(layout)).filter((f) => f.message.includes('what changes, or')).length, 4)
  assert.deepEqual(checkText(withLayout(layout.replace(/<[^>]+>/g, 'nothing'))), [])
})
