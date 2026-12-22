// The governance gate: a pull request's risk tier, from the files it touches, and what that tier needs.
//
// Runs in a product's CI from the default branch (governance-gate.yml), never from the pull request.
// It only reads from GitHub's API and runs nothing from the pull request, whose file names, body and
// file contents are untrusted text. Plain Node, no packages. The rules are in README.md next to it.
import { createHash } from 'node:crypto'
import { appendFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

export const KIT_DIR = '.agents/factory/governance'
export const TIERS_FILE = `${KIT_DIR}/risk-tiers.json`
export const MANIFEST_FILE = `${KIT_DIR}/manifest.json`
export const SETTINGS_FILE = '.github/governance.json'

/** Lowest to highest: the order decides which tier wins. */
export const TIERS = ['low', 'medium', 'high']

const higher = (a, b) => (TIERS.indexOf(a) >= TIERS.indexOf(b) ? a : b)

// Glob to RegExp: `*` stays inside a folder, `**` crosses folders, and `**/` also matches no folder.
// Letter case is ignored, so `agents.md` is treated like `AGENTS.md`.
export function globToRegExp(glob) {
  let out = ''
  for (let i = 0; i < glob.length; i++) {
    if (glob.startsWith('**/', i)) {
      out += '(?:.*/)?'
      i += 2
    } else if (glob.startsWith('**', i)) {
      out += '.*'
      i += 1
    } else if (glob[i] === '*') out += '[^/]*'
    else out += glob[i].replace(/[\\^$.*+?()[\]{}|]/g, '\\$&')
  }
  return new RegExp(`^${out}$`, 'is')
}

const matchesAny = (globs, file) => globs.some((glob) => globToRegExp(glob).test(file))

/** One path's tier: the kit's list, raised (never lowered) by the product's own paths. */
export function tierOf(file, tiers, raise = {}) {
  const group = tiers.high.find((g) => matchesAny(g.paths, file))
  if (group) return { tier: 'high', reason: group.reason }
  if (matchesAny(raise.high ?? [], file)) return { tier: 'high', reason: 'raised by this product' }
  if (matchesAny(raise.medium ?? [], file)) return { tier: 'medium', reason: 'raised by this product' }
  if (matchesAny(tiers.low, file)) return { tier: 'low', reason: 'document' }
  return { tier: 'medium', reason: 'not listed' }
}

/**
 * The pull request's tier is the highest of its files. A rename counts both paths. When GitHub lists
 * fewer files than the pull request has, the rest cannot be judged, so the tier is High.
 * @param {{ filename: string, previous_filename?: string }[]} files
 */
export function classify(files, tiers, raise, changedFiles = files.length) {
  const rows = files
    .flatMap((f) => [f.filename, f.previous_filename].filter(Boolean))
    .map((file) => ({ file, ...tierOf(file, tiers, raise) }))
  const incomplete = files.length < changedFiles
  const tier = incomplete || !rows.length ? 'high' : rows.reduce((max, r) => higher(max, r.tier), 'low')
  return { tier, incomplete, rows }
}

/** Parses the product's settings. Throws on anything unexpected, so a typo never weakens the gate quietly. */
export function parseSettings(text) {
  let value
  try {
    value = JSON.parse(text)
  } catch {
    throw new Error('is not valid JSON')
  }
  const isObject = (v) => v !== null && typeof v === 'object' && !Array.isArray(v)
  if (!isObject(value)) throw new Error('must be a JSON object')
  const unknown = Object.keys(value).filter((k) => !['mode', 'raise'].includes(k))
  if (unknown.length) throw new Error('has a setting the gate does not know; only "mode" and "raise" exist')
  if (!['warn', 'block'].includes(value.mode)) throw new Error('needs "mode": "warn" or "block"')
  const raise = value.raise ?? {}
  if (!isObject(raise)) throw new Error('"raise" must be an object')
  for (const [tier, globs] of Object.entries(raise)) {
    if (tier !== 'high' && tier !== 'medium') throw new Error('"raise" takes only "high" and "medium": a product can raise a path, never lower it')
    if (!Array.isArray(globs) || globs.some((g) => typeof g !== 'string' || !g)) throw new Error(`"raise.${tier}" must be a list of paths`)
  }
  return { mode: value.mode, raise: { high: raise.high ?? [], medium: raise.medium ?? [] } }
}

/** What a change to the settings loosens, so the owner sees it without reading the JSON. */
export function loosened(before, after) {
  const out = []
  if (before.mode === 'block' && after.mode === 'warn') out.push('it turns the gate from blocking to warning')
  for (const tier of ['high', 'medium']) {
    const kept = tier === 'high' ? after.raise.high : [...after.raise.high, ...after.raise.medium]
    const removed = before.raise[tier].filter((g) => !kept.includes(g))
    if (removed.length) out.push(`it no longer raises to ${tier}: ${removed.join(', ')}`)
  }
  return out
}

/** The answer on the body's `Loosens:` line, or null when it is missing, empty or still a placeholder. */
export function loosensLine(body) {
  const text = String(body ?? '').replace(/<!--[\s\S]*?(-->|$)/g, '')
  const match = /^[ \t>*-]*Loosens:[ \t*]*(\S.*)$/im.exec(text)
  if (!match || /^<[^>]*>\s*$/.test(match[1])) return null
  return match[1].trim()
}

export const sha256 = (text) => createHash('sha256').update(text).digest('hex')

/** Kit files in the pull request that no longer match the manifest the sync wrote. */
export async function handEdits(readHead) {
  const text = await readHead(MANIFEST_FILE)
  if (text === null) return [`${MANIFEST_FILE} is missing`]
  let files
  try {
    files = Object.entries(JSON.parse(text).files)
  } catch {
    return [`${MANIFEST_FILE} is not valid`]
  }
  const out = []
  for (const [file, hash] of files) {
    const content = await readHead(file)
    if (content === null) out.push(`${file} is missing`)
    else if (sha256(content) !== hash) out.push(`${file} was edited by hand`)
  }
  return out
}

/**
 * The whole decision. `readBase` and `readHead` return a file's text on the default branch and at the
 * pull request's head, or null when it does not exist.
 */
export async function evaluate({ pr, files, readBase, readHead }) {
  const [tiersText, settingsText] = [await readBase(TIERS_FILE), await readBase(SETTINGS_FILE)]
  if (tiersText === null) throw new Error(`${TIERS_FILE} is missing on the default branch`)
  if (settingsText === null) throw new Error(`${SETTINGS_FILE} is missing on the default branch`)
  let settings
  try {
    settings = parseSettings(settingsText)
  } catch (e) {
    throw new Error(`${SETTINGS_FILE} on the default branch ${e.message}`)
  }

  const result = classify(files, JSON.parse(tiersText), settings.raise, pr.changed_files)
  const findings = []
  const notes = []
  const touched = new Set(result.rows.map((r) => r.file))

  if (touched.has(SETTINGS_FILE)) {
    const next = await readHead(SETTINGS_FILE)
    if (next === null) findings.push(`${SETTINGS_FILE} is removed, which stops the gate`)
    else {
      try {
        notes.push(...loosened(settings, parseSettings(next)).map((l) => `The settings change loosens the gate: ${l}`))
      } catch (e) {
        findings.push(`${SETTINGS_FILE} ${e.message}`)
      }
    }
  }
  if ([...touched].some((f) => f.startsWith(`${KIT_DIR}/`) || f === '.github/workflows/governance-gate.yml')) {
    findings.push(...(await handEdits(readHead)).map((m) => `${m}. Change the kit in agents-factory and run its sync again`))
  }

  // Dependabot cannot write the line, and its pull requests only move versions.
  const answered = loosensLine(pr.body)
  if (result.tier === 'high' && answered === null && pr.user?.login !== 'dependabot[bot]') {
    findings.push('A High pull request needs a line in its description that starts with "Loosens:" and says which rule, check or limit it relaxes, or "nothing"')
  }
  return { ...result, mode: settings.mode, findings, notes, loosens: answered }
}

const NEXT = {
  high: 'The owner reads the whole diff, not only the summary, and merges.',
  medium: 'The owner merges.',
  low: 'The owner merges. Only documents changed.',
}

/** Untrusted text inside a Markdown code span. */
const code = (text) => `\`${String(text).replace(/[`\r\n]/g, ' ').slice(0, 300)}\``

export function summary(result) {
  const title = result.tier[0].toUpperCase() + result.tier.slice(1)
  const why = result.rows.filter((r) => r.tier === result.tier)
  const lines = [`## Risk: ${title}`, '', NEXT[result.tier], '']
  if (result.incomplete) lines.push('GitHub did not list every changed file, so this counts as High.', '')
  if (why.length) {
    lines.push('| File | Why |', '| --- | --- |')
    for (const r of why.slice(0, 50)) lines.push(`| ${code(r.file).replace(/\|/g, '\\|')} | ${r.reason} |`)
    if (why.length > 50) lines.push(`| ${why.length - 50} more | |`)
    lines.push('')
  }
  if (result.loosens) lines.push(`What it loosens, according to its author: ${code(result.loosens)}`, '')
  for (const n of result.notes) lines.push(`- ${code(n)}`)
  if (result.findings.length) {
    lines.push('', result.mode === 'block' ? '### To fix before merging' : '### To fix (warning only)', '')
    for (const f of result.findings) lines.push(`- ${code(f)}`)
  }
  return `${lines.join('\n').trim()}\n`
}

/** A GitHub annotation. Escaped, so text from a pull request cannot start a command of its own. */
export function annotation(level, message) {
  const safe = String(message).replace(/%/g, '%25').replace(/\r/g, '%0D').replace(/\n/g, '%0A')
  return `::${level} title=Governance gate::${safe}`
}

/** GET helper over GitHub's REST API; `raw` returns a file's text, or null on 404. */
export function githubApi({ token, url = 'https://api.github.com', fetchImpl = fetch }) {
  return async (route, { raw = false } = {}) => {
    const res = await fetchImpl(`${url}/${route}`, {
      headers: {
        Accept: raw ? 'application/vnd.github.raw+json' : 'application/vnd.github+json',
        Authorization: `Bearer ${token}`,
        'X-GitHub-Api-Version': '2022-11-28',
      },
    })
    if (raw && res.status === 404) return null
    if (!res.ok) throw new Error(`GitHub answered ${res.status} for ${route.split('?')[0]}`)
    return raw ? res.text() : res.json()
  }
}

/** Reads one pull request and evaluates it against the kit at `baseRef` (the default branch). */
export async function runGate({ api, repo, number, baseRef }) {
  const pr = await api(`repos/${repo}/pulls/${number}`)
  const files = []
  // GitHub lists at most 3,000 files; `classify` notices when some are missing.
  for (let page = 1; page <= 30; page++) {
    const batch = await api(`repos/${repo}/pulls/${number}/files?per_page=100&page=${page}`)
    files.push(...batch)
    if (batch.length < 100) break
  }
  const reader = (inRepo, ref) => (file) =>
    api(`repos/${inRepo}/contents/${file.split('/').map(encodeURIComponent).join('/')}?ref=${encodeURIComponent(ref)}`, { raw: true })
  // The head commit is readable through the base repository too, also when it comes from a fork.
  return evaluate({ pr, files, readBase: reader(repo, baseRef), readHead: reader(repo, pr.head.sha) })
}

async function main(env) {
  const number = Number(env.PR_NUMBER)
  if (!Number.isInteger(number) || number <= 0) throw new Error('PR_NUMBER is missing')
  const api = githubApi({ token: env.GH_TOKEN, url: env.GITHUB_API_URL })
  const result = await runGate({ api, repo: env.GITHUB_REPOSITORY, number, baseRef: env.GITHUB_SHA })
  const text = summary(result)
  console.log(text)
  if (env.GITHUB_STEP_SUMMARY) appendFileSync(env.GITHUB_STEP_SUMMARY, text)
  console.log(annotation('notice', `Risk: ${result.tier}`))
  for (const n of result.notes) console.log(annotation('warning', n))
  for (const f of result.findings) console.log(annotation(result.mode === 'block' ? 'error' : 'warning', f))
  return result.mode === 'block' && result.findings.length ? 1 : 0
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  // A gate that cannot run fails in both modes: silence would look like a pass.
  main(process.env).then(
    (exitCode) => { process.exitCode = exitCode },
    (e) => {
      console.log(annotation('error', `The gate could not run: ${e.message}`))
      process.exitCode = 1
    },
  )
}
