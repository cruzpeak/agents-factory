// Runs the repository checks: `node scripts/checks/run-all.mjs [name ...]`.
// With no names it runs all of them. Exits 1 when any check finds something.
// On GitHub Actions each finding is also an annotation on the file and line.
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import * as designMd from './design-md.mjs'
import * as factoryRules from './factory-rules.mjs'
import * as opportunities from './opportunities.mjs'
import * as personalData from './personal-data.mjs'
import * as rawColours from './raw-colours.mjs'

export const CHECKS = [designMd, rawColours, personalData, opportunities, factoryRules]

export function run(root, names = []) {
  const unknown = names.filter((n) => !CHECKS.some((c) => c.name === n))
  if (unknown.length) throw new Error(`unknown check: ${unknown.join(', ')}. Known: ${CHECKS.map((c) => c.name).join(', ')}`)
  const selected = names.length ? CHECKS.filter((c) => names.includes(c.name)) : CHECKS
  return selected.map((c) => ({ check: c, ...c.check(root) }))
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)
if (isMain) {
  const root = process.env.CHECKS_ROOT ?? process.cwd()
  const results = run(root, process.argv.slice(2))
  const annotate = process.env.GITHUB_ACTIONS === 'true'
  let failed = 0
  for (const { check, findings, skipped } of results) {
    if (skipped) console.log(`- ${check.title}: skipped (${skipped})`)
    else if (findings.length === 0) console.log(`✓ ${check.title}`)
    else {
      failed++
      console.log(`✗ ${check.title}: ${findings.length} finding${findings.length === 1 ? '' : 's'}`)
      for (const f of findings) {
        console.log(`    ${f.file}${f.line ? `:${f.line}` : ''}  ${f.message}`)
        if (annotate) console.log(`::error file=${f.file}${f.line ? `,line=${f.line}` : ''},title=${check.name}::${f.message}`)
      }
    }
  }
  process.exit(failed ? 1 : 0)
}
