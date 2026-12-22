import assert from 'node:assert/strict'
import { test } from 'node:test'
import { repoWith, template } from './fixtures.mjs'
import { check, checkText } from './opportunities.mjs'

const TEMPLATE = template('opportunity-template.md')
const FILE = 'docs/opportunities/showcase.md'

// Fills every placeholder of the sections whose heading is listed, leaving the rest as template text.
function fill(text, headings) {
  let current = null
  return text
    .split('\n')
    .map((line) => {
      const h = /^#{2,3}\s+(.+)$/.exec(line)
      if (h) current = h[1]
      return headings.includes(current) && /^<.*>$/.test(line) ? 'Answered from evidence.' : line
    })
    .join('\n')
}
const ALL = [...TEMPLATE.matchAll(/^#{2,3}\s+(.+)$/gm)].map((m) => m[1])

test('is skipped when there are no opportunities', () => {
  assert.equal(check(repoWith({})).skipped, 'no opportunities yet')
})

test('lets a draft be empty', () => {
  assert.deepEqual(checkText(FILE, TEMPLATE), [])
})

test('refuses gate-1 with the template text', () => {
  const findings = checkText(FILE, TEMPLATE.replace('stage: draft', 'stage: gate-1'))
  assert.equal(findings.length, 12)
  assert.match(findings[0].message, /stage gate-1 needs "1\. Problem" filled/)
})

test('passes gate-1 once the assessment, assumptions and interviewees are filled', () => {
  const gate1 = fill(TEMPLATE, ALL.slice(0, 13)).replace('stage: draft', 'stage: gate-1')
  assert.deepEqual(checkText(FILE, gate1), [])
  const messages = checkText(FILE, gate1.replace('stage: gate-1', 'stage: gate-4')).map((f) => f.message)
  assert.deepEqual(messages.map((m) => /"(.+)"/.exec(m)[1]), ['Value', 'Usability', 'Feasibility', 'Viability', 'Prototype', 'Story map'])
})

test('needs the client brief when there is a client, and the decision when decided', () => {
  const done = fill(TEMPLATE, ALL.filter((h) => h !== 'Client brief' && h !== 'Decision'))
  const messages = checkText(FILE, done.replace('stage: draft', 'stage: decided').replace('client: false', 'client: true')).map((f) => f.message)
  assert.deepEqual(messages.map((m) => /"(.+)"/.exec(m)[1]), ['Decision', 'Client brief'])
})

test('refuses an unknown or missing stage, and TBD as an answer', () => {
  assert.match(checkText(FILE, '---\nstage: ready\n---\n')[0].message, /not one of draft, gate-1, gate-4, decided/)
  assert.match(checkText(FILE, '# No front matter\n')[0].message, /no "stage"/)
  const tbd = fill(TEMPLATE, ALL).replace('stage: draft', 'stage: gate-1').replace(/(### 7\. Why now\n\n)Answered from evidence\./, '$1TBD')
  assert.match(checkText(FILE, tbd)[0].message, /"7\. Why now" filled/)
})
