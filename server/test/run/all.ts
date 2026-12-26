import { spawn } from 'node:child_process'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { availableParallelism, totalmem } from 'node:os'
import path from 'node:path'
import { createInterface } from 'node:readline'
import { pathToFileURL } from 'node:url'
import { failure, none, write, type Counts, type Message } from './report'

// Runs every test file, or those which are named. `node --test` starts a process for each file, and
// each of them reads the whole map first, which takes longer than most of the tests. So up to 16
// files share a process here and run one after another, on every processor at once.
//
//   npm test                                         everything
//   npm test -w server -- test/regionalPlaces.test.ts    some files, in this order
//
// Options such as --test-name-pattern=... go on to Node. --test-concurrency=... sets the number of
// processes. The results are printed as TAP with the sums at the end.
const share = 16
// These get a process of their own. They change what the next file would find, wait for a server, or
// note what is loaded, and whatever an earlier file has loaded is not asked for again.
const alone =
  /registerHooks|\.listen\(|globalThis|delete process\.env|process\.env(\.\w+|\[\w+\])? = |Loader\.prototype, '\w+', (async )?\([\w.]/
// So do the longest: walks through the whole town, all homes, the whole catalogue and the whole client.
// They start first.
const long = /openCity\(|checkShare\(|loadCatalogue\(|from 'vite'/

const began = performance.now()
const given = process.argv.slice(2)
const threads = given.find((option) => option.startsWith('--test-concurrency='))?.split('=')[1]
const options = given.filter((option) => option.startsWith('--') && !option.startsWith('--test-concurrency='))
const named = given.filter((option) => !option.startsWith('--'))
// Most processes take about 1 GB, and those which plan routes through the whole town up to 2.5 GB.
const processes = Number(threads) || Math.min(availableParallelism(), Math.ceil(totalmem() / 4e9))

const folder = path.join(import.meta.dirname, '..'),
  server = path.join(folder, '..')
const files = named.length
  ? named.map((name) => {
      const file = [path.resolve(name), path.resolve(server, '..', name)].find(existsSync)
      if (!file) throw new Error('There is no test file ' + name)
      return path.relative(process.cwd(), file)
    })
  : readdirSync(folder)
      .filter((name) => name.endsWith('.test.ts'))
      .sort()
      .map((name) => path.relative(process.cwd(), path.join(folder, name)))
const texts = new Map(files.map((file) => [file, readFileSync(file, 'utf8')]))
const has = (pattern: RegExp) => (file: string) => pattern.test(texts.get(file)!)
const first = files.filter(has(long)),
  own = files.filter((file) => has(alone)(file) && !first.includes(file)),
  rest = files.filter((file) => !first.includes(file) && !own.includes(file))
// Neighbours in the alphabet are often alike, so deal them out. The same files always meet in the same order.
const hands = Math.ceil(rest.length / share)
const shared = Array.from({ length: hands }, (_, i) => rest.filter((_, n) => n % hands === i))

const sums = none()
const problems: string[] = []
let results = 0
function print(text: string, counts: Counts) {
  // Each process counts from one, and the whole run goes on counting.
  process.stdout.write(text.replace(/^((?:not )?ok) \d+/gm, (_, word) => `${word} ${++results}`))
  for (const kind of Object.keys(sums) as (keyof Counts)[]) sums[kind] += counts[kind]
}
const remark = (text: string) => process.stdout.write('# ' + text + '\n')
/** Something went wrong that no test could tell. */
async function complain(name: string, message: string) {
  problems.push(`failed in ${name}: ${message}`)
  const error = Object.assign(new Error(message), { stack: undefined })
  print(await write([failure(name, error)]), { ...none(), tests: 1, fail: 1 })
}

async function run(group: string[]): Promise<void> {
  const left = new Set(group)
  let started = group[0],
    done = false,
    failed = false
  const child = spawn(
    process.execPath,
    [
      ...process.execArgv,
      ...options,
      '--test-reporter=' + pathToFileURL(path.join(import.meta.dirname, 'report.ts')),
      '--test-reporter-destination=stdout',
      path.join(import.meta.dirname, 'files.ts'),
      ...group,
    ],
    { stdio: ['ignore', 'pipe', 'pipe', 'ipc'] }
  )
  for (const input of [child.stdout!, child.stderr!]) createInterface({ input }).on('line', remark)
  child.on('message', (message: Message) => {
    if ('start' in message) started = message.start
    else if ('done' in message) done = true
    else if ('remark' in message) remark(message.remark)
    else {
      left.delete(message.file)
      print(message.text, message.counts)
      if (!message.failed.length) return
      failed = true
      for (const name of message.failed)
        problems.push('failed in ' + message.file + (name === message.file ? '' : ': ' + name))
      const before = group.slice(0, group.indexOf(message.file) + 1)
      if (before.length > 1)
        problems.push('with the files before it: npm test -w server -- ' + before.join(' '))
    }
  })
  const [code, signal] = await new Promise<[number | null, string | null]>((resolve) => {
    child.on('error', () => resolve([null, null]))
    child.on('close', (...end) => resolve(end))
  })
  if (!done && left.delete(started))
    await complain(started, `The process ended in this file, ${signal ?? 'code ' + code}`)
  else if ((code || !done) && !failed)
    await complain(started, `The process ended after this file, ${signal ?? 'code ' + code}`)
  // With a pattern most files have no test to run and no result.
  if (!left.size || (done && options.length)) return
  if (done && !failed) await complain(started, 'Some files of this process have no result')
  // One file can take its process with it. The others still get their turn.
  if (left.size < group.length) await run([...left])
}

process.stdout.write('TAP version 13\n')
const queue = [...first.map((file) => [file]), ...own.map((file) => [file]), ...shared]
await Promise.all(
  Array.from({ length: processes }, async () => {
    for (let group; (group = queue.shift()); ) await run(group)
  })
)
process.stdout.write(`1..${results}\n`)
for (const [kind, sum] of Object.entries(sums)) remark(kind + ' ' + sum)
remark('duration_ms ' + (performance.now() - began))
for (const problem of problems) remark(problem)
if (problems.length || sums.fail || sums.cancelled || !sums.tests) process.exitCode = 1
