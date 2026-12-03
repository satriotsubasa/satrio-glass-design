// One command for a release: `npm run release -- 1.13.0 notes.md`
//
// A release was six steps by hand (tests, three files to bump, a commit, a tag, a push), and the
// README's install line was the one that got forgotten. This does them in order and stops at the
// first thing that is wrong. The change itself must already be committed: a release commit holds
// the version, the lock file and the README and nothing else.
//
// notes.md is the "Upgrading to x.y" text for the README, written by hand: what a consumer will
// see change. It is put under the install line, above the previous release's notes.
import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'

const [version, notesFile] = process.argv.slice(2)
const fail = (message) => {
  console.error(`release: ${message}`)
  process.exit(1)
}
const run = (command, args) => execFileSync(command, args, { stdio: 'inherit', shell: process.platform === 'win32' })
const read = (command, args) => execFileSync(command, args, { encoding: 'utf8' }).trim()

if (!/^\d+\.\d+\.\d+$/.test(version ?? '')) fail('give the version, as 1.13.0')
if (!notesFile) fail('give the file holding the upgrade notes')
const notes = readFileSync(notesFile, 'utf8').trim()
if (!notes) fail('the notes file is empty')
if (read('git', ['status', '--porcelain'])) fail('commit or stash the working tree first')
if (read('git', ['tag', '--list', `v${version}`])) fail(`v${version} already exists`)

run('npx', ['tsc', '-b', '--noEmit'])
run('npx', ['vitest', 'run'])

const pkg = JSON.parse(readFileSync('package.json', 'utf8'))
const previous = pkg.version
pkg.version = version
writeFileSync('package.json', `${JSON.stringify(pkg, null, 2)}\n`)
run('npm', ['install', '--package-lock-only', '--ignore-scripts'])

const readme = readFileSync('README.md', 'utf8')
const install = `npm i github:satriotsubasa/satrio-glass-design#v${previous}`
if (!readme.includes(install)) fail(`README has no install line for v${previous}`)
const fence = readme.indexOf('```', readme.indexOf(install))
const after = fence + 3
writeFileSync('README.md', `${readme.slice(0, after).replace(install, install.replace(previous, version))}\n\n${notes}\n${readme.slice(after)}`)

run('git', ['add', 'package.json', 'package-lock.json', 'README.md'])
run('git', ['commit', '-q', '-m', `"Release ${version}"`])
run('git', ['tag', `v${version}`])
run('git', ['push', '-q', 'origin', 'HEAD', '--tags'])
console.log(`released v${version}. In an app: npm install "@satrio/glass-design@github:satriotsubasa/satrio-glass-design#v${version}"`)
