// The shared agent rules copied from agents-factory are not edited by hand in a product.
// `scripts/sync-agents.mjs` (in agents-factory) writes a marked block into the product's
// AGENTS.md, copies the playbooks and templates into .agents/factory/, and records a hash of
// each in .agents/factory/manifest.json. This check recomputes the hashes, so a hand edit or a
// missing file fails CI instead of drifting. Whether the copy is behind agents-factory is checked
// from agents-factory with `node scripts/sync-agents.mjs --check <product>` (plugin/README.md).
import { createHash } from 'node:crypto'
import { existsSync } from 'node:fs'
import path from 'node:path'
import { finding, read } from './lib.mjs'

export const name = 'factory-rules'
export const title = 'Shared agent rules match their copy from agents-factory'

export const BEGIN = '<!-- BEGIN:factory-agent-rules -->'
export const END = '<!-- END:factory-agent-rules -->'
export const COPY_DIR = '.agents/factory'
export const MANIFEST = `${COPY_DIR}/manifest.json`

export function sha256(text) {
  return createHash('sha256').update(text).digest('hex')
}

/** The text between the markers in an AGENTS.md, or null when there is no complete block. */
export function blockOf(agentsMd) {
  const start = agentsMd.indexOf(BEGIN)
  const end = agentsMd.indexOf(END)
  if (start === -1 || end === -1 || end < start) return null
  return agentsMd.slice(start + BEGIN.length, end)
}

export function check(root) {
  if (!existsSync(path.join(root, MANIFEST))) return { findings: [], skipped: 'no shared rules copied here' }
  let manifest
  try {
    manifest = JSON.parse(read(root, MANIFEST))
  } catch (e) {
    return { findings: [finding(MANIFEST, 0, `is not valid JSON: ${e.message}`)] }
  }
  return { findings: checkCopy(root, manifest) }
}

export function checkCopy(root, manifest) {
  const out = []
  const again = 'Do not edit it here: change it in agents-factory and run scripts/sync-agents.mjs again.'
  if (!existsSync(path.join(root, 'AGENTS.md'))) out.push(finding('AGENTS.md', 0, 'is missing, but the shared rules were copied here'))
  else {
    const block = blockOf(read(root, 'AGENTS.md'))
    if (block === null) out.push(finding('AGENTS.md', 0, `has no complete block between ${BEGIN} and ${END}`))
    else if (sha256(block) !== manifest.block) out.push(finding('AGENTS.md', 0, `the shared rules block was changed by hand. ${again}`))
  }
  for (const [file, hash] of Object.entries(manifest.files ?? {})) {
    if (!existsSync(path.join(root, file))) out.push(finding(file, 0, 'is missing: it was copied from agents-factory'))
    else if (sha256(read(root, file)) !== hash) out.push(finding(file, 0, `was changed by hand. ${again}`))
  }
  return out
}
