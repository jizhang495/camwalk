import assert from 'node:assert/strict'
import { test } from 'node:test'

const { transfers } = await import(new URL('../../tools/verification/skyline.mjs', import.meta.url).href)

test('A tile finishing behind a later resource counts once, in its completion phase', (t) => {
  const entry = (path: string, transferSize: number, encodedBodySize: number) => ({
    name: 'https://example.org/assets/' + path,
    transferSize,
    encodedBodySize,
  })
  const rows = [entry('sun.webp', 1800, 1500)]
  t.mock.method(performance, 'getEntriesByType', () => rows)
  const start = transfers()
  assert.equal(start.totalTransfer, 1800)
  assert.equal(start.horizonRequests, 0)
  rows.unshift(entry('horizon/near.bin', 900, 600))
  rows.push(entry('horizon/cached.bin', 0, 500))
  const turn = transfers(start.cursor)
  assert.equal(turn.totalTransfer, 900)
  assert.equal(turn.horizonTransfer, 900)
  assert.equal(turn.horizonBytes, 1100)
  assert.equal(turn.horizonRequests, 2)
  const steady = transfers(turn.cursor)
  assert.equal(steady.horizonRequests, 0)
  assert.equal(steady.horizonBytes, 0)
  assert.equal(steady.totalTransfer, 0)
})
