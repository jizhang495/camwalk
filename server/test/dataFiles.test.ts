import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  renameSync,
  rmSync,
  statSync,
  utimesSync,
  writeFileSync,
} from 'node:fs'
import { createRequire } from 'node:module'
import path from 'node:path'
import { test } from 'node:test'
import { pathToFileURL } from 'node:url'
import { deserialize } from 'node:v8'
import { dataFiles } from '../../client/src/three/regional/dataFiles'

// `npm test` starts in server/, a single test usually at the top of the repository.
const top = path.join(import.meta.dirname, '../..'),
  regional = path.join(top, 'client/src/three/regional'),
  data = path.join(top, 'test-results/data')

test('The stored values of streets and places are those of their files', () => {
  const load = createRequire(path.join(regional, 'places.ts'))
  for (const [folder, names] of [
    ['places/plans', /\.ts$/],
    ['streets', /^[wr].*\d\.ts$/],
  ] as const) {
    const values = dataFiles(folder, names)
    assert.ok(Object.keys(values).length > 80)
    for (const [name, value] of Object.entries(values))
      assert.deepStrictEqual(value, load('./' + folder + '/' + name).default, name)
    // A source that reads other files by itself would hide them from the list.
    // Each value is in one of two lists. Other test files may replace a list at any time, but never remove it.
    const lists = [
      ['.json', (list: Buffer) => JSON.parse(list.toString())],
      ['.v8', deserialize],
    ] as const
    const sources = new Set<string>()
    for (const [end, read] of lists) {
      const file = path.join(data, folder.replace('/', '-') + end)
      if (!existsSync(file)) continue
      const stored: Record<string, { needs: object }> = read(readFileSync(file))
      // The list can still name a file that has been taken away since.
      for (const [name, { needs }] of Object.entries(stored))
        if (name in values) for (const source of Object.keys(needs)) sources.add(source)
    }
    assert.ok(sources.size > 80, folder + ' has ' + sources.size + ' stored sources')
    for (const file of sources)
      if (file.endsWith('.ts'))
        assert.doesNotMatch(
          readFileSync(path.join(top, file), 'utf8'),
          /getBuiltinModule|node:fs/,
          file + ' reads files'
        )
  }
})

test('A stored value is loaded again as soon as a file changes that it was made from', () => {
  mkdirSync(data, { recursive: true })
  const root = mkdtempSync(path.join(data, 'trial-')),
    folder = path.relative(regional, root).replaceAll('\\', '/')
  const write = (name: string, text: string) => writeFileSync(path.join(root, name), text)
  // A process of its own each time, as for the test files. `made` tells which of them loaded the value.
  const read = (cwd: string) => {
    const code = `const { dataFiles } = await import(${JSON.stringify(pathToFileURL(path.join(regional, 'dataFiles.ts')))})
      console.log(JSON.stringify(dataFiles(${JSON.stringify(folder)}, /^street.*\\.ts$/)))`
    const { stdout, stderr } = spawnSync(
      process.execPath,
      ['--import', 'tsx', '--input-type=module', '-e', code],
      { cwd, encoding: 'utf8' }
    )
    assert.ok(stdout, stderr)
    return JSON.parse(stdout)
  }
  try {
    write('width.ts', 'export const width: number = 3')
    write('street1.ts', `import { width } from './width'\nexport default { width, made: process.pid }`)
    const server = path.join(top, 'server')
    const first = read(top)
    for (const cwd of [server, top])
      assert.deepEqual(read(cwd), first, 'a later process has the value of the first')
    // Change what the street reads, the second time by a file as long and as old as the last one.
    const age = (name: string) => utimesSync(path.join(root, name), 1_700_000_000, 1_700_000_000)
    write('width.ts', 'export const width: number = 4')
    age('width.ts')
    write('street2.ts', 'export default { width: 9 }')
    const third = read(server)
    assert.equal(third['street1.ts'].width, 4)
    assert.equal(third['street2.ts'].width, 9)
    assert.deepEqual(read(top), third)
    write('other.ts', 'export const width: number = 5')
    age('other.ts')
    renameSync(path.join(root, 'other.ts'), path.join(root, 'width.ts'))
    assert.equal(read(server)['street1.ts'].width, 5)
    rmSync(path.join(root, 'street1.ts'))
    assert.deepEqual(Object.keys(read(server)), ['street2.ts'])
  } finally {
    rmSync(root, { recursive: true, force: true })
    for (const name of readdirSync(data)) if (name.includes(path.basename(root))) rmSync(path.join(data, name))
  }
})
