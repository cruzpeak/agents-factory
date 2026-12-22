// Test helpers: a throwaway repository on disk with the given files.
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

export const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')

export function template(name) {
  return readFileSync(path.join(REPO, 'docs', 'blueprint', name), 'utf8')
}

export function repoWith(files) {
  const root = mkdtempSync(path.join(tmpdir(), 'checks-'))
  for (const [file, text] of Object.entries(files)) {
    mkdirSync(path.dirname(path.join(root, file)), { recursive: true })
    writeFileSync(path.join(root, file), text)
  }
  return root
}
