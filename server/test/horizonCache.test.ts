import assert from 'node:assert/strict'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { tileName, upToDate } from '../../tools/horizon/inputs'

test('an incomplete or stale horizon cannot pass as a complete production bake', (t) => {
  const dir = mkdtempSync(join(tmpdir(), 'camwalk-horizon-'))
  t.after(() => rmSync(dir, { recursive: true, force: true }))
  const bytes = new Uint8Array([45, 88, 199])
  const hash = tileName(bytes)
  const tiles = [
    [
      [0, 0, 0, 20, 30, 40],
      [hash, 111],
      [hash, 111],
    ],
  ]
  const write = (source?: string, changes = {}) =>
    writeFileSync(
      join(dir, 'index.json'),
      JSON.stringify({ version: 1, errors: [1.8, 0.34], source, tiles, ...changes })
    )
  const file = join(dir, hash + '.bin')
  assert(!upToDate(dir, 'all'))
  write('all')
  assert(!upToDate(dir, 'all'))
  writeFileSync(file, bytes)
  assert(upToDate(dir, 'all'))
  assert(!upToDate(dir, 'changed'))
  for (const invalid of [
    { version: 2 },
    { errors: undefined },
    { errors: [0, 1] },
    { tiles: [] },
    {
      tiles: [
        [
          [50, 0, 0, 20, 30, 40],
          [hash, 111],
          [hash, 111],
        ],
      ],
    },
    { tiles: [[tiles[0][0], [hash, 111], [hash, -1]]] },
  ]) {
    write('all', invalid)
    assert(!upToDate(dir, 'all'))
  }
  write()
  assert(!upToDate(dir, 'all'))
  write('all')
  writeFileSync(file, new Uint8Array([45]))
  assert(!upToDate(dir, 'all'))
})
