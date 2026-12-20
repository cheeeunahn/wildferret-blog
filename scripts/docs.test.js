// Checks on the real README.md and CLAUDE.md, not on fixtures (docs-sync.test.js
// covers the generator itself):
//
// - their generated blocks match the repo, the same check `pnpm docs:status`
//   fails on, so `pnpm test` catches it too;
// - every name they put in backticks (a path, a pnpm script, a function, a
//   constant) is still in the code, so neither keeps describing something
//   that was renamed or removed;
// - CLAUDE.md stays under a size budget and does not repeat the README.
import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { basename } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { DOCS, readRepo, status } from './docs-sync.mjs'

const ROOT = fileURLToPath(new URL('..', import.meta.url))

// CLAUDE.md holds only what the code cannot say (see its opening), so it should
// not grow by much. It was 27,397 bytes when this budget was set. Before
// raising it, cut what the code or the README already says.
const CLAUDE_MD_BUDGET = 28_000

// Names the docs mention on purpose that are not in this repo's code. Each
// needs a reason; a name that is simply gone belongs out of the doc instead.
const NOT_IN_REPO = {
  ERR_PNPM_MINIMUM_RELEASE_AGE_VIOLATION: "pnpm's own error code",
  'tailwind-theme.css': "Astryx's file, in node_modules; CLAUDE.md says why it is not imported",
  'Base.astro/0_0.ts': 'the virtual file the Astro ESLint processor makes for a <script>',
  'src/data/article-content/my-article.ts': "the README's example of a new post",
}

const PNPM_BUILTINS = new Set(['add', 'dlx', 'exec', 'install', 'remove', 'run', 'update'])
const FILE_EXTENSIONS =
  /\.(astro|css|d\.ts|html|js|json|jsonc|md|mjs|svg|toml|ts|tsx|webp|yaml|yml)$/

const escapeRegExp = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

/** The distinct `code spans` in a markdown document. */
function codeSpans(doc) {
  return [...new Set([...doc.matchAll(/`([^`\n]+)`/g)].map((m) => m[1]))]
}

/**
 * Why a code span names something the repo no longer has, or null if it is
 * fine. Spans that are not names (syntax, CSS classes, URLs, snippets) are
 * left alone.
 */
function deadReference(span, repo) {
  const inCode = (word) =>
    new RegExp(`(^|[^\\w$-])${escapeRegExp(word)}($|[^\\w$-])`).test(repo.code)

  const script = span.match(/^pnpm ([\w:-]+)/)
  if (script) {
    const name = script[1]
    return repo.scripts.includes(name) || PNPM_BUILTINS.has(name) ? null : 'no such pnpm script'
  }
  const call = span.match(/^([A-Za-z_$][\w$]*)\(.*\)$/)
  if (call) return inCode(call[1]) ? null : 'no such function in the code'
  // camelCase, PascalCase or CONSTANT_CASE: a name, not an English word.
  if (/^[A-Za-z_$][\w$]*$/.test(span) && /[A-Z_]/.test(span.slice(1))) {
    return inCode(span) ? null : 'no such name in the code'
  }
  // A bare extension (`.astro`) is a kind of file, not a file.
  if (/^\.\w+$/.test(span) && !repo.basenames.has(span)) return null
  // A path or file name: a tracked file or folder, the name of one, or
  // something the code mentions (a package, a GitHub action).
  if (/^[@.\w][\w@./[\]-]*$/.test(span) && (span.includes('/') || FILE_EXTENSIONS.test(span))) {
    const path = span.replace(/\/$/, '')
    if (path === 'dist' || path.startsWith('dist/')) return null // build output
    const known =
      repo.files.has(path) || repo.dirs.has(path) || repo.basenames.has(path) || inCode(path)
    return known ? null : 'no such file, and nothing in the code mentions it'
  }
  return null
}

/** Every dead reference in a document, as "`span`: reason". */
function deadReferences(doc, repo, allowed = NOT_IN_REPO) {
  return codeSpans(doc)
    .filter((span) => !(span in allowed))
    .map((span) => [span, deadReference(span, repo)])
    .filter(([, why]) => why)
    .map(([span, why]) => `\`${span}\`: ${why}`)
}

/** Sentences of `doc` (outside code and generated blocks) that `other` repeats word for word. */
function repeatedSentences(doc, other) {
  const prose = (t) =>
    t
      .replace(/<!-- docs:([\w-]+):start -->[\s\S]*?<!-- docs:\1:end -->/g, '')
      .replace(/^(```|~~~)[\s\S]*?^\1/gm, '')
  const norm = (s) => s.replace(/[*_`]/g, '').replace(/\s+/g, ' ').trim().toLowerCase()
  const haystack = norm(prose(other))
  return prose(doc)
    .replace(/\s+/g, ' ')
    .split(/(?<=[.:;!?])\s|\s-\s|\|/)
    .map((s) => s.trim())
    .filter((s) => s.length >= 40 && /\p{L}{3}/u.test(s))
    .filter((s) => haystack.includes(norm(s)))
}

/** Tracked files, their folders and names, package.json scripts, and the code's text. */
function readCode(cwd) {
  const files = execFileSync('git', ['ls-files', '-z'], { cwd, encoding: 'utf8' })
    .split('\0')
    .filter(Boolean)
  // Docs and article bodies are prose, not code: a name only they mention is
  // exactly what this test looks for. Binary assets have nothing to search.
  const code = files
    .filter((f) => !f.endsWith('.md') && !f.startsWith('src/data/article-content/'))
    .filter((f) => !/\.(webp|png|jpe?g|gif|ico|mp3|woff2?)$/.test(f))
    .map((f) => readFileSync(`${cwd}/${f}`, 'utf8'))
    .join('\n')
  const dirs = files.flatMap((f) =>
    f
      .split('/')
      .slice(0, -1)
      .map((_, i, parts) => parts.slice(0, i + 1).join('/')),
  )
  return {
    files: new Set(files),
    dirs: new Set(dirs),
    basenames: new Set(files.map((f) => basename(f))),
    scripts: Object.keys(JSON.parse(readFileSync(`${cwd}/package.json`, 'utf8')).scripts),
    code,
  }
}

const read = (doc) => readFileSync(`${ROOT}/${doc}`, 'utf8')

describe('README.md and CLAUDE.md match the repo', () => {
  it('have up-to-date generated blocks (fix: pnpm docs:write)', async () => {
    const { stale, problems } = await status(readRepo(ROOT))
    expect(problems).toEqual([])
    expect(stale).toEqual([])
  }, 30_000)

  const repo = readCode(ROOT)
  for (const doc of DOCS) {
    it(`${doc} names nothing the code no longer has`, () => {
      expect(deadReferences(read(doc), repo)).toEqual([])
    })
  }

  it('every name allowed outside the code is still in a doc', () => {
    const spans = new Set(DOCS.flatMap((d) => codeSpans(read(d))))
    expect(Object.keys(NOT_IN_REPO).filter((s) => !spans.has(s))).toEqual([])
  })
})

describe('CLAUDE.md stays lean', () => {
  it(`is under ${CLAUDE_MD_BUDGET.toLocaleString('en')} bytes`, () => {
    expect(Buffer.byteLength(read('CLAUDE.md'))).toBeLessThanOrEqual(CLAUDE_MD_BUDGET)
  })

  it('does not repeat what the README says', () => {
    expect(repeatedSentences(read('CLAUDE.md'), read('README.md'))).toEqual([])
  })
})

describe('dead reference check', () => {
  const repo = {
    files: new Set(['src/shared/i18n.ts', '.github/workflows/sync-docs.yml']),
    dirs: new Set(['src', 'src/shared', '.github', '.github/workflows']),
    basenames: new Set(['i18n.ts', 'sync-docs.yml']),
    scripts: ['build', 'docs:write'],
    code: 'function localeHref() {}\nconst SUMMARY_TIMEOUT_MS = 1\nuses: anthropics/claude-code-action@v1\nvite: { ssr: {} }',
  }
  const dead = (span) => deadReference(span, repo)

  it('passes names the repo has', () => {
    for (const span of [
      'src/shared/i18n.ts',
      'src/shared/',
      'i18n.ts',
      '.github/workflows/sync-docs.yml',
      'anthropics/claude-code-action',
      'pnpm docs:write',
      'pnpm update wrangler',
      "localeHref(locale, '/about')",
      'SUMMARY_TIMEOUT_MS',
      'dist/client/404.html',
    ]) {
      expect(dead(span), span).toBeNull()
    }
  })

  it('flags names the repo has lost', () => {
    expect(dead('src/shared/gone.ts')).toMatch(/no such file/)
    expect(dead('gone.ts')).toMatch(/no such file/)
    expect(dead('pnpm docs:gone')).toMatch(/pnpm script/)
    expect(dead('goneHelper()')).toMatch(/function/)
    expect(dead('GONE_CONSTANT')).toMatch(/name/)
  })

  it('leaves spans that are not names alone', () => {
    for (const span of [
      'vite.ssr.optimizeDeps.include',
      'text-ink-900',
      '/en/about',
      'client:load',
      '## 요약',
      'type',
      '.astro',
    ]) {
      expect(dead(span), span).toBeNull()
    }
  })

  it('finds sentences CLAUDE.md copies from the README', () => {
    const readme = 'Intro.\n\nEvery page is prerendered to a real HTML file at build time.\n'
    const claude = 'Every page is prerendered to a real HTML file at build time. Keep it so.\n'
    expect(repeatedSentences(claude, readme)).toEqual([
      'Every page is prerendered to a real HTML file at build time.',
    ])
    expect(repeatedSentences('Something only this file says, at length.', readme)).toEqual([])
  })
})
