import assert from 'node:assert/strict'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { test } from 'node:test'
import { differences, plan, renderBlock, withBlock, withFactoryLine } from '../sync-agents.mjs'
import { BEGIN, END, MANIFEST, blockOf, check } from './factory-rules.mjs'
import { REPO, repoWith } from './fixtures.mjs'

// Most tests sync from this repository's plugin/, which a product does not keep, so they skip there.
const inFactory = { skip: !existsSync(path.join(REPO, 'plugin', 'AGENTS.md')) && 'runs in agents-factory only' }

const PRODUCT_AGENTS = '# Product\n\nOne line. Factory: up to 2026-12-01 Something old.\n\n## Rules\n\n- Product rule.\n'

function synced(files = {}) {
  const root = repoWith({ 'AGENTS.md': PRODUCT_AGENTS, ...files })
  const planned = plan(REPO, root)
  for (const [file, text] of Object.entries(planned)) {
    mkdirSync(path.dirname(path.join(root, file)), { recursive: true })
    writeFileSync(path.join(root, file), text)
  }
  return { root, planned }
}

test('is skipped when no shared rules were copied', () => {
  assert.equal(check(repoWith({ 'AGENTS.md': PRODUCT_AGENTS })).skipped, 'no shared rules copied here')
})

test('passes right after a sync, and the sync then has nothing to change', inFactory, () => {
  const { root, planned } = synced()
  assert.deepEqual(check(root).findings, [])
  assert.deepEqual(differences(root, plan(REPO, root)), [])
  assert.ok(planned['.agents/factory/playbooks/capture-note.md'])
  assert.ok(planned['.agents/factory/templates/incident.md'].startsWith('---\n'), 'templates keep front matter first')
})

test('keeps the product rules and adds the block after them', inFactory, () => {
  const { root } = synced()
  const text = readFileSync(path.join(root, 'AGENTS.md'), 'utf8')
  assert.ok(text.indexOf('- Product rule.') < text.indexOf(BEGIN))
  assert.ok(text.includes('](.agents/factory/playbooks/capture-note.md)'), 'links point at the copies')
  assert.ok(text.includes('\n## Shared agent rules\n'), 'headings move one level down')
})

test('updates the Factory line to the newest CHANGELOG entry', inFactory, () => {
  const newest = /^## (\d{4}-\d{2}-\d{2} .+)$/m.exec(readFileSync(path.join(REPO, 'CHANGELOG.md'), 'utf8'))[1]
  const { root } = synced()
  assert.ok(readFileSync(path.join(root, 'AGENTS.md'), 'utf8').includes(`Factory: up to ${newest}.`))
  assert.equal(withFactoryLine('No line here.', 'x'), 'No line here.')
})

test('puts the block before the Next.js block', () => {
  const out = withBlock('# P\n\n<!-- BEGIN:nextjs-agent-rules -->\nx\n<!-- END:nextjs-agent-rules -->\n', renderBlock('# Shared'))
  assert.ok(out.indexOf(END) < out.indexOf('<!-- BEGIN:nextjs'))
})

test('replaces an existing block instead of adding a second one', () => {
  const once = withBlock(PRODUCT_AGENTS, renderBlock('# Old'))
  const twice = withBlock(once, renderBlock('# New'))
  assert.equal(twice.split(BEGIN).length, 2)
  assert.ok(blockOf(twice).includes('## New') && !twice.includes('## Old'))
})

test('fails when the block is edited by hand', inFactory, () => {
  const { root } = synced()
  const file = path.join(root, 'AGENTS.md')
  writeFileSync(file, readFileSync(file, 'utf8').replace('Plain language', 'Fancy language'))
  assert.match(check(root).findings[0].message, /changed by hand/)
})

test('fails when a copied playbook is edited or missing', inFactory, () => {
  const { root } = synced()
  writeFileSync(path.join(root, '.agents/factory/playbooks/wrap-up.md'), 'edited')
  const manifest = JSON.parse(readFileSync(path.join(root, MANIFEST), 'utf8'))
  manifest.files['.agents/factory/playbooks/gone.md'] = 'abc'
  writeFileSync(path.join(root, MANIFEST), JSON.stringify(manifest))
  const messages = check(root).findings.map((f) => `${f.file} ${f.message}`)
  assert.ok(messages.some((m) => m.startsWith('.agents/factory/playbooks/wrap-up.md was changed by hand')))
  assert.ok(messages.some((m) => m.startsWith('.agents/factory/playbooks/gone.md is missing')))
})

test('fails when the markers are removed', inFactory, () => {
  const { root } = synced()
  writeFileSync(path.join(root, 'AGENTS.md'), PRODUCT_AGENTS)
  assert.match(check(root).findings[0].message, /no complete block/)
})
