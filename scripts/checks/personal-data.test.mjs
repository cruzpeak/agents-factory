import assert from 'node:assert/strict'
import { test } from 'node:test'
import { repoWith } from './fixtures.mjs'
import { check, checkText } from './personal-data.mjs'

const NOTE = `# Host B, Madrid

**Who:** Host B, rents two flats in Madrid
**Session:** discovery interview, 2026-12-11 10:30, phase 2

## Quotes

- "I answer the same three questions every week."
`

test('is skipped when there are no interview notes', () => {
  assert.equal(check(repoWith({})).skipped, 'no interview notes yet')
})

test('passes a labelled note', () => {
  assert.deepEqual(check(repoWith({ 'docs/research/interviews/2026-12-11-host-b.md': NOTE })).findings, [])
})

test('finds emails, phone numbers, contact links, profiles and name fields', () => {
  const text = [
    'Reached her at ana.garcia@example.com',
    'Call +34 612 34 56 78 or 612 345 678',
    'See linkedin.com/in/ana-garcia',
    '- **Name:** Ana García',
    'Teléfono: ask the owner',
    'mailto:someone',
  ].join('\n')
  const found = checkText('docs/research/interviews/2026-12-11-host-b.md', text).map((f) => `${f.line} ${f.message.split(':')[0]}`)
  assert.deepEqual(found, [
    '1 looks like an email address',
    '2 looks like a phone number',
    '2 looks like a phone number',
    '3 looks like a profile link',
    '4 looks like a name or contact field',
    '5 looks like a name or contact field',
    '6 looks like a contact link',
  ])
})

test('allows labels in name fields, and dates and times', () => {
  const text = ['Name: Host B', 'Nombre: Usuario A, Sevilla', 'Contact: none', 'On 2026-12-11 at 10:30, 3 of 5 people said so'].join('\n')
  assert.deepEqual(checkText('x.md', text), [])
})

test('refuses a file not named <date>-<label>.md', () => {
  const findings = check(repoWith({ 'docs/research/interviews/ana-garcia.md': NOTE })).findings
  assert.equal(findings.length, 1)
  assert.match(findings[0].message, /<date>-<label>\.md/)
})
