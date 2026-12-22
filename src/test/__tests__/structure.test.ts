// Guards the project conventions in `.claude/rules/` (types.md, testing.md) so they fail `npm run test`
// instead of relying on memory. See docs/DECISIONS.md D27 and D28.
import { describe, expect, it } from 'vitest'

const THIS_FILE = '/src/test/__tests__/structure.test.ts'

// Keys only: lazy globs list the files without loading them.
const testFiles = Object.keys(import.meta.glob('/src/**/*.test.{ts,tsx}'))

const sources: Record<string, string> = {
  ...import.meta.glob<string>('/src/**/*.{ts,tsx}', { query: '?raw', import: 'default', eager: true }),
  ...import.meta.glob<string>('/content/**/*.ts', { query: '?raw', import: 'default', eager: true }),
}

// Type imports from our own files (paths starting with `.`). Library type imports (react, dexie...) are fine.
const RELATIVE_TYPE_IMPORTS = [
  /import\s+type\s[^'"]*from\s+['"]\./,
  /import\s*\{[^}]*\btype\s[^}]*\}\s*from\s+['"]\./,
  /export\s+type\s*\{[^}]*\}\s*from\s+['"]\./,
]

describe('project structure', () => {
  it('finds the files it checks', () => {
    expect(testFiles.length).toBeGreaterThan(0)
    expect(Object.keys(sources).length).toBeGreaterThan(0)
  })

  it('keeps every test in a __tests__ folder (D28)', () => {
    expect(testFiles.filter((path) => !path.includes('/__tests__/'))).toEqual([])
  })

  it('never imports project types; shared types are global in types.d.ts (D27)', () => {
    const offenders = Object.entries(sources)
      .filter(([path]) => path !== THIS_FILE)
      .filter(([, code]) => RELATIVE_TYPE_IMPORTS.some((pattern) => pattern.test(code)))
      .map(([path]) => path)
    expect(offenders).toEqual([])
  })

  it('keeps types.d.ts a script, so its types stay global (D27)', () => {
    const declarations = sources['/src/shared/types/types.d.ts']
    expect(declarations).toBeDefined()
    expect(declarations).not.toMatch(/^\s*(import|export)\s/m)
  })
})
