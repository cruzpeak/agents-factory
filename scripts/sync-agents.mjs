// Copies the shared agent rules from this repository into a product repository.
//
//   node scripts/sync-agents.mjs <product-dir>            write the copy
//   node scripts/sync-agents.mjs <product-dir> --check    exit 1 if the product's copy is behind
//   ... --only rules | --only governance                  one part instead of both
//
// What it writes for the shared rules (plugin/README.md, "The sync script"):
// 1. plugin/AGENTS.md into the product's AGENTS.md, between the factory markers;
// 2. plugin/playbooks/ and plugin/templates/ into .agents/factory/;
// 3. the shared skills (SHARED_SKILLS) into .agents/skills/, with a link to each from .claude/skills/,
//    and from .cursor/skills/ when the product has that folder;
// 4. the `Factory: up to <date> <title>` line, when AGENTS.md has one;
// 5. .agents/factory/manifest.json, the hashes the factory-rules check verifies.
// For the governance kit (governance/README.md): the kit into .agents/factory/governance/ with its own
// manifest, its workflow into .github/workflows/, and .github/governance.json only when the product has
// none, because those settings belong to the product.
// Claude Code, Grok Build (CLI, desktop app and cloud agents) and the Grok bots all read AGENTS.md,
// so no tool needs a file of its own.
import { existsSync, lstatSync, mkdirSync, readFileSync, readdirSync, symlinkSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { BEGIN, COPY_DIR, END, MANIFEST, sha256 } from './checks/factory-rules.mjs'

const FACTORY = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const SOURCE = 'https://github.com/cruzpeak/agents-factory'

/** The skills every product gets. The other skills here are copied once, when a product starts from the template. */
export const SHARED_SKILLS = ['evidence']

const readText = (file) => readFileSync(file, 'utf8')

/** The newest CHANGELOG entry, as "<date> <title>". */
export function latestChange(factoryRoot) {
  const m = /^## (\d{4}-\d{2}-\d{2} .+)$/m.exec(readText(path.join(factoryRoot, 'CHANGELOG.md')))
  if (!m) throw new Error('CHANGELOG.md has no entry')
  return m[1].trim()
}

/** plugin/AGENTS.md as it sits inside a product's AGENTS.md: headings one level down, links to the copies. */
export function renderBlock(sharedRules) {
  const body = sharedRules
    .trim()
    .replace(/^(#{1,5}) /gm, '#$1 ')
    .replace(/\]\((playbooks|templates)\//g, `](${COPY_DIR}/$1/`)
    .replace(/\]\(\.\.\/\.agents\/skills\//g, '](.agents/skills/')
  return `\n<!-- Copied from agents-factory (plugin/AGENTS.md) by scripts/sync-agents.mjs. Do not edit inside these markers. -->\n\n${body}\n\n`
}

/** The product's AGENTS.md with the block replaced, or added before the Next.js block or at the end. */
export function withBlock(agentsMd, block) {
  const start = agentsMd.indexOf(BEGIN)
  const end = agentsMd.indexOf(END)
  if (start !== -1 && end > start) return agentsMd.slice(0, start + BEGIN.length) + block + agentsMd.slice(end)
  const wrapped = `${BEGIN}${block}${END}\n`
  const next = agentsMd.indexOf('<!-- BEGIN:nextjs')
  if (next !== -1) return `${agentsMd.slice(0, next)}${wrapped}\n${agentsMd.slice(next)}`
  return `${agentsMd.replace(/\s*$/, '')}\n\n${wrapped}`
}

export function withFactoryLine(agentsMd, change) {
  return agentsMd.replace(/Factory: up to .*?(\.?)$/m, (_, dot) => `Factory: up to ${change}${dot}`)
}

function filesIn(dir) {
  return readdirSync(dir).filter((f) => f.endsWith('.md')).sort()
}

/**
 * Every file the sync owns in the product, path -> content. AGENTS.md is included only when the
 * product has one (the sync never creates the product's own rules).
 */
export function plan(factoryRoot, productRoot) {
  const out = {}
  const change = latestChange(factoryRoot)
  const block = renderBlock(readText(path.join(factoryRoot, 'plugin', 'AGENTS.md')))
  const files = {}
  const copy = (source, target) => {
    const text = readText(path.join(factoryRoot, source))
    const note = `<!-- Copied from agents-factory (${source}) by scripts/sync-agents.mjs. Do not edit here. -->\n`
    // Keep YAML front matter first, so the copy still works as a template or a skill.
    const content = text.startsWith('---\n') ? text.replace(/^(---\n[\s\S]*?\n---\n)/, `$1${note}`) : note + text
    out[target] = content
    files[target] = sha256(content)
  }
  for (const sub of ['playbooks', 'templates']) {
    for (const f of filesIn(path.join(factoryRoot, 'plugin', sub))) copy(`plugin/${sub}/${f}`, `${COPY_DIR}/${sub}/${f}`)
  }
  for (const skill of SHARED_SKILLS) copy(`.agents/skills/${skill}/SKILL.md`, `.agents/skills/${skill}/SKILL.md`)
  const agentsPath = path.join(productRoot, 'AGENTS.md')
  if (existsSync(agentsPath)) out['AGENTS.md'] = withFactoryLine(withBlock(readText(agentsPath), block), change)
  out[MANIFEST] = `${JSON.stringify({ source: SOURCE, change, block: sha256(block), files }, null, 2)}\n`
  return out
}

function isLink(abs) {
  return lstatSync(abs, { throwIfNoEntry: false })?.isSymbolicLink() ?? false
}

/**
 * The links the product still lacks, path -> target. Claude Code only finds skills in .claude/skills/.
 * A product whose whole skills folder is a link needs none, and anything already at the path is left alone.
 */
export function missingLinks(productRoot) {
  const out = {}
  for (const dir of ['.claude/skills', '.cursor/skills']) {
    const abs = path.join(productRoot, dir)
    if (isLink(abs) || (dir === '.cursor/skills' && !existsSync(abs))) continue
    for (const skill of SHARED_SKILLS) {
      const link = path.join(abs, skill)
      if (!isLink(link) && !existsSync(link)) out[`${dir}/${skill}`] = `../../.agents/skills/${skill}`
    }
  }
  return out
}

const GOVERNANCE_DIR = `${COPY_DIR}/governance`

/** Kit file -> where it goes in the product. Copied as they are, and never edited there. */
export const GOVERNANCE_FILES = {
  'README.md': `${GOVERNANCE_DIR}/README.md`,
  'gate.mjs': `${GOVERNANCE_DIR}/gate.mjs`,
  'risk-tiers.json': `${GOVERNANCE_DIR}/risk-tiers.json`,
  'governance-gate.yml': '.github/workflows/governance-gate.yml',
}
export const GOVERNANCE_SETTINGS = '.github/governance.json'

/** The governance kit in the product, path -> content. The product's settings appear only when missing. */
export function planGovernance(factoryRoot, productRoot) {
  const kit = path.join(factoryRoot, 'governance')
  const out = {}
  const files = {}
  for (const [source, target] of Object.entries(GOVERNANCE_FILES)) {
    out[target] = readText(path.join(kit, source))
    files[target] = sha256(out[target])
  }
  out[`${GOVERNANCE_DIR}/manifest.json`] = `${JSON.stringify({ source: SOURCE, files }, null, 2)}\n`
  if (!existsSync(path.join(productRoot, GOVERNANCE_SETTINGS))) {
    out[GOVERNANCE_SETTINGS] = readText(path.join(kit, 'settings.example.json'))
  }
  return out
}

/** The planned files that differ from what the product has. */
export function differences(productRoot, planned) {
  return Object.entries(planned)
    .filter(([file, content]) => {
      const abs = path.join(productRoot, file)
      return !existsSync(abs) || readText(abs) !== content
    })
    .map(([file]) => file)
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)
if (isMain) {
  const args = process.argv.slice(2)
  const onlyAt = args.indexOf('--only')
  const only = onlyAt === -1 ? null : args.splice(onlyAt, 2)[1]
  const product = args.find((a) => !a.startsWith('--'))
  const checkOnly = args.includes('--check')
  if (!product || (onlyAt !== -1 && only !== 'rules' && only !== 'governance')) {
    console.error('usage: node scripts/sync-agents.mjs <product-dir> [--check] [--only rules|governance]')
    process.exit(2)
  }
  const root = path.resolve(product)
  if (!existsSync(path.join(root, 'AGENTS.md'))) {
    console.error(`${root} has no AGENTS.md. Write the product's own AGENTS.md first (docs/blueprint/agents-template.md).`)
    process.exit(2)
  }
  const planned = {
    ...(only === 'governance' ? {} : plan(FACTORY, root)),
    ...(only === 'rules' ? {} : planGovernance(FACTORY, root)),
  }
  const links = only === 'governance' ? {} : missingLinks(root)
  const changed = [...differences(root, planned), ...Object.keys(links)]
  if (checkOnly) {
    if (changed.length === 0) console.log('✓ The copy in this product matches agents-factory.')
    else console.log(`✗ Behind agents-factory, or edited by hand: ${changed.join(', ')}. Run the sync without --check.`)
    process.exit(changed.length ? 1 : 0)
  }
  for (const file of changed) {
    mkdirSync(path.dirname(path.join(root, file)), { recursive: true })
    if (links[file]) symlinkSync(links[file], path.join(root, file))
    else writeFileSync(path.join(root, file), planned[file])
  }
  console.log(changed.length ? `Updated: ${changed.join(', ')}` : 'Already up to date.')
  if (planned['AGENTS.md'] && !/Factory: up to /.test(planned['AGENTS.md'])) console.log('Note: AGENTS.md has no "Factory: up to" line; add one (docs/blueprint/agents-template.md).')
}
