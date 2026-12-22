import assert from 'node:assert/strict'
import { test } from 'node:test'
import { repoWith } from './fixtures.mjs'
import { check, checkText } from './raw-colours.mjs'

test('is skipped when there is no app code', () => {
  assert.equal(check(repoWith({ 'README.md': '#fff' })).skipped, 'no app code yet')
})

test('finds hex values, colour functions and Tailwind palette classes', () => {
  const text = [
    '<div style={{ color: "#ff0000" }} />',
    "const shadow = 'rgba(0, 0, 0, 0.2)'",
    '<p className="text-white bg-red-500 border-[#abc]">',
    '.card { background: oklch(0.7 0.1 200); }',
  ].join('\n')
  const lines = checkText('components/card.tsx', text).map((f) => `${f.line} ${f.message.split(':')[0]}`)
  assert.deepEqual(lines, [
    '1 hex colour "#ff0000"',
    '2 colour function "rgba(0"',
    '3 hex colour "#abc"',
    '3 Tailwind palette colour "text-white"',
    '3 Tailwind palette colour "bg-red-500"',
    '4 colour function "oklch(0"',
  ])
})

test('leaves tokens, anchors and allowed lines alone', () => {
  const text = [
    '<a href="#main" className="bg-surface text-ink-muted border-line">',
    '.x { color: var(--ink); background: color-mix(in srgb, var(--ink) 9%, transparent); }',
    '<p>Issue #123 and #add-card</p>',
    "const brand = '#1d4ed8' // raw-colour-ok: the logo's exact colour",
  ].join('\n')
  assert.deepEqual(checkText('app/page.tsx', text), [])
})

test('skips the token file and tests', () => {
  const root = repoWith({
    'app/globals.css': ':root { --ink: #111111; }',
    'tests/contrast.test.ts': "expect('#ffffff')",
    'app/page.tsx': 'export default function Page() { return null }',
  })
  assert.deepEqual(check(root).findings, [])
})
