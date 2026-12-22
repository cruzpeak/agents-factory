import assert from 'node:assert/strict'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { test } from 'node:test'
import { REPO, repoWith } from '../scripts/checks/fixtures.mjs'
import { GOVERNANCE_FILES, GOVERNANCE_SETTINGS, differences, planGovernance } from '../scripts/sync-agents.mjs'
import {
  KIT_DIR, SETTINGS_FILE, annotation, classify, evaluate, globToRegExp, loosened, loosensLine, parseSettings, runGate, summary, tierOf,
} from './gate.mjs'

const kitText = (name) => readFileSync(path.join(REPO, 'governance', name), 'utf8')
const TIERS = JSON.parse(kitText('risk-tiers.json'))
const tier = (file, raise) => tierOf(file, TIERS, raise).tier
const settings = (value) => JSON.stringify({ mode: 'warn', raise: {}, ...value })

function write(root, planned) {
  for (const [file, text] of Object.entries(planned)) {
    mkdirSync(path.dirname(path.join(root, file)), { recursive: true })
    writeFileSync(path.join(root, file), text)
  }
}

/** A made-up product with the kit synced, as a reader over its files plus the pull request's changes. */
function product(files = {}) {
  const root = repoWith({ 'AGENTS.md': '# Product\n', ...files })
  write(root, planGovernance(REPO, root))
  const read = (changes = {}) => async (file) => {
    if (file in changes) return changes[file]
    const abs = path.join(root, file)
    return existsSync(abs) ? readFileSync(abs, 'utf8') : null
  }
  return { root, read }
}

function judge(changes, { files = {}, body = 'Loosens: nothing', login = 'someone' } = {}) {
  const { read } = product(files)
  const list = Object.keys(changes).map((filename) => ({ filename }))
  return evaluate({ pr: { body, user: { login }, changed_files: list.length }, files: list, readBase: read(), readHead: read(changes) })
}

test('globs: * stays in a folder, ** crosses folders, **/ matches none too', () => {
  assert.ok(globToRegExp('*.md').test('a.md') && !globToRegExp('*.md').test('docs/a.md'))
  assert.ok(globToRegExp('**/*.md').test('a.md') && globToRegExp('**/*.md').test('x/y/a.md'))
  assert.ok(globToRegExp('docs/**').test('docs/a/b.txt') && !globToRegExp('docs/**').test('mydocs/a.txt'))
  assert.ok(!globToRegExp('**/package.json').test('src/notpackage.json'), 'a name is matched whole')
  assert.ok(!globToRegExp('vercel.json').test('vercelxjson'), 'a dot is only a dot')
  assert.ok(globToRegExp('src/app/(site)/[[...slug]]/**').test('src/app/(site)/[[...slug]]/page.tsx'))
})

test('everything that judges or steers the work is High, at the root and inside a monorepo', () => {
  const high = [
    '.github/workflows/ci.yml', '.github/CODEOWNERS', '.github/pull_request_template.md', '.githooks/pre-push',
    '.claude/settings.json', '.claude/hooks/guard.mjs', '.agents/skills/x/SKILL.md', '.cursor/rules/a.mdc', '.mcp.json',
    'AGENTS.md', 'apps/web/AGENTS.md', 'CLAUDE.md', 'REVIEW.md', 'docs/roles/developer.md', 'docs/product/working-agreement.md',
    'scripts/checks/run-all.mjs', 'apps/web/scripts/migrate.mjs', 'eslint.config.mjs', 'packages/ui/tsconfig.json',
    'vitest.config.mts', 'vitest.db.config.mts', 'playwright.config.ts', 'package.json', 'apps/web/package.json', 'pnpm-lock.yaml',
    'supabase/migrations/001_init.sql', 'agents.md', `${KIT_DIR}/gate.mjs`, `${KIT_DIR}/README.md`, SETTINGS_FILE,
  ]
  for (const file of high) assert.equal(tier(file), 'high', file)
})

test('app code is Medium, and only documents are Low', () => {
  for (const file of ['src/app/page.tsx', 'apps/web/lib/db/queries.ts', 'src/a.test.ts', 'docs/demo/run.js', 'content/post.mdx']) {
    assert.equal(tier(file), 'medium', file)
  }
  for (const file of ['README.md', 'docs/product/vision.md', 'docs/img/flow.png']) assert.equal(tier(file), 'low', file)
})

test('a product raises paths and cannot lower them', () => {
  const raise = { high: ['src/auth/**'], medium: ['content/**'] }
  assert.equal(tier('src/auth/login.ts', raise), 'high')
  assert.equal(tier('content/menu.md', raise), 'medium')
  assert.equal(tier('package.json', { medium: ['package.json'] }), 'high', 'the kit wins')
  assert.throws(() => parseSettings(settings({ raise: { low: ['package.json'] } })), /never lower/)
})

test('the highest file wins, and a rename counts both paths', () => {
  assert.equal(classify([{ filename: 'README.md' }, { filename: 'src/a.ts' }], TIERS).tier, 'medium')
  assert.equal(classify([{ filename: 'docs/old.md', previous_filename: '.github/workflows/ci.yml' }], TIERS).tier, 'high')
})

test('files GitHub did not list, or none at all, count as High', () => {
  assert.equal(classify([{ filename: 'README.md' }], TIERS, {}, 3001).tier, 'high')
  assert.equal(classify([], TIERS).tier, 'high')
})

test('settings with a typo are refused instead of ignored', () => {
  for (const text of ['{', '[]', 'null', '{}', settings({ mode: 'off' }), settings({ risen: [] }), settings({ raise: { high: 'src/**' } }), settings({ raise: { high: [''] } })]) {
    assert.throws(() => parseSettings(text), text)
  }
  assert.deepEqual(parseSettings(kitText('settings.example.json')), { mode: 'warn', raise: { high: [], medium: [] } })
})

test('says when a settings change loosens the gate', () => {
  const before = parseSettings(settings({ mode: 'block', raise: { high: ['a/**'], medium: ['b/**'] } }))
  assert.equal(loosened(before, parseSettings(settings({ raise: {} }))).length, 3)
  assert.deepEqual(loosened(before, parseSettings(settings({ mode: 'block', raise: { high: ['a/**', 'b/**'] } }))), [], 'raising further is not loosening')
})

test('reads the Loosens line only when it was really answered', () => {
  assert.equal(loosensLine('Text\n\n**Loosens:** nothing\n'), 'nothing')
  assert.equal(loosensLine('- Loosens: the coverage limit, 80 to 70'), 'the coverage limit, 80 to 70')
  for (const body of [null, '', 'Loosens:', 'Loosens:\nnothing', 'Loosens: <what>', '<!-- Loosens: nothing -->', '<!-- Loosens: nothing']) {
    assert.equal(loosensLine(body), null, String(body))
  }
})

test('only a High pull request needs the Loosens line, and Dependabot does not', async () => {
  assert.match((await judge({ 'package.json': '{}' }, { body: '' })).findings[0], /Loosens:/)
  assert.deepEqual((await judge({ 'package.json': '{}' })).findings, [])
  assert.deepEqual((await judge({ 'package.json': '{}' }, { body: '', login: 'dependabot[bot]' })).findings, [])
  assert.deepEqual((await judge({ 'src/a.ts': '' }, { body: '' })).findings, [])
})

test('a pull request cannot loosen its own judge', async () => {
  // It empties the path list and edits the script and settings. The gate still reads the default branch.
  const changes = {
    [`${KIT_DIR}/risk-tiers.json`]: '{"high":[],"low":["**"]}',
    [`${KIT_DIR}/gate.mjs`]: 'process.exit(0)',
    [SETTINGS_FILE]: settings({ mode: 'warn' }),
  }
  const result = await judge(changes, { body: '', files: { [SETTINGS_FILE]: settings({ mode: 'block' }) } })
  assert.equal(result.tier, 'high')
  assert.equal(result.mode, 'block', 'the mode on the default branch decides')
  assert.ok(result.findings.some((f) => f.includes('risk-tiers.json was edited by hand')))
  assert.ok(result.findings.some((f) => f.includes('gate.mjs was edited by hand')))
  assert.match(result.notes[0], /blocking to warning/)
})

test('removing the settings, the workflow or the manifest is found', async () => {
  assert.match((await judge({ [SETTINGS_FILE]: null })).findings[0], /stops the gate/)
  assert.match((await judge({ '.github/workflows/governance-gate.yml': null })).findings[0], /is missing/)
  assert.match((await judge({ [`${KIT_DIR}/manifest.json`]: null })).findings[0], /is missing/)
})

test('a new version from the sync is accepted', async () => {
  const { root } = product()
  const planned = planGovernance(REPO, root)
  assert.deepEqual((await judge(planned)).findings, [])
})

test('refuses to run when the default branch has no usable kit', async () => {
  const pr = { body: '', changed_files: 1 }
  const run = (base) => evaluate({ pr, files: [{ filename: 'a.ts' }], readBase: async (f) => base[f] ?? null, readHead: async () => null })
  await assert.rejects(run({}), /missing on the default branch/)
  await assert.rejects(run({ [`${KIT_DIR}/risk-tiers.json`]: kitText('risk-tiers.json'), [SETTINGS_FILE]: '{' }), /not valid JSON/)
})

test('text from a pull request cannot start a CI command or break the summary', async () => {
  assert.equal(annotation('warning', 'a\n::error::b%'), '::warning title=Governance gate::a%0A::error::b%25')
  const text = summary(await judge({ 'scripts/a`\n## Risk: Low|.mjs': '' }))
  assert.equal(text.split('\n').filter((l) => l.startsWith('## ')).length, 1)
})

test('reads every page of files, and the head at its commit', async () => {
  const { read } = product()
  const base = read()
  const asked = []
  const api = async (route, { raw } = {}) => {
    asked.push(route)
    if (raw) return base(decodeURIComponent(route.split('/contents/')[1].split('?')[0]))
    if (route.endsWith('/pulls/7')) return { body: '', user: { login: 'x' }, changed_files: 101, head: { sha: 'headsha' } }
    const page = Number(/&page=(\d+)/.exec(route)[1])
    return page === 1 ? Array.from({ length: 100 }, (_, i) => ({ filename: `src/${i}.ts` })) : [{ filename: '.github/governance.json' }]
  }
  const result = await runGate({ api, repo: 'o/r', number: 7, baseRef: 'basesha' })
  assert.equal(result.tier, 'high', 'the file on page 2 counts')
  assert.ok(asked.some((r) => r.includes('risk-tiers.json?ref=basesha')))
  assert.ok(asked.some((r) => r.includes('.github/governance.json?ref=headsha')))
})

test('the sync delivers the kit once, then has nothing to change', () => {
  const { root } = product()
  assert.deepEqual(differences(root, planGovernance(REPO, root)), [])
  for (const target of Object.values(GOVERNANCE_FILES)) assert.ok(existsSync(path.join(root, target)), target)
})

test('the sync never overwrites the product settings', () => {
  const own = settings({ mode: 'block', raise: { high: ['src/auth/**'] } })
  const { root } = product({ [GOVERNANCE_SETTINGS]: own })
  assert.equal(readFileSync(path.join(root, GOVERNANCE_SETTINGS), 'utf8'), own)
})

test('the workflow runs from the default branch, read-only, with nothing from the pull request', () => {
  const yml = kitText('governance-gate.yml').split('\n').filter((l) => !/^\s*#/.test(l)).join('\n')
  assert.match(yml, /pull_request_target:/)
  assert.ok(!/write|checkout|head\.|secrets\./.test(yml))
  for (const line of yml.split('\n').filter((l) => l.includes('${{'))) assert.match(line, /group:|GH_TOKEN:|PR_NUMBER:/)
})
