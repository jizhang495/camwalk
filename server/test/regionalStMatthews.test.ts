import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { streetClear } from '../../client/src/three/streetPlan'
import { stMatthewsBlockRings } from '../../client/src/three/regional/stMatthewsBlocksPlan'
import {
  lobby,
  onChurch,
  porch,
  south,
  stMatthewsEdges,
  stMatthewsRings,
  west,
} from '../../client/src/three/regional/stMatthewsPlan'

const inside = ([x, z]: Vec2, ring: Vec2[]) =>
  ring.reduce((odd, [a, b], i) => {
    const [c, d] = ring[(i + 1) % ring.length]
    return b > z !== d > z && x < a + ((z - b) * (c - a)) / (d - b) ? !odd : odd
  }, false)

test('the walls of St Matthew’s Church and Carlow stop a walker where they are drawn', () => {
  for (const [id, ring] of [...stMatthewsRings, ...stMatthewsBlockRings]) {
    const area = ring.reduce((sum, [x, z], i) => {
      const [u, v] = ring[(i + 1) % ring.length]
      return sum + x * v - z * u
    }, 0)
    assert.ok(area < 0, id)
    ring.forEach((a, i) => {
      const b = ring[(i + 1) % ring.length],
        w = Math.hypot(b[0] - a[0], b[1] - a[1])
      if (w < 0.8) return
      const [x, z] = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
      const [nx, nz] = [(a[1] - b[1]) / w, (b[0] - a[0]) / w]
      assert.ok(!inside([x + nx * 0.02, z + nz * 0.02], ring), id + ' wall ' + i)
      assert.ok(!streetClear(x + nx * 0.2, z + nz * 0.2, 0.33), id + ' wall ' + i)
    })
  }
  for (const { id, centre } of stMatthewsEdges) assert.ok(!streetClear(...centre, 0.1), id)
})

test('people can walk to the porch, across the paving and to the glass doors of the church', () => {
  for (const [u, v] of [
    [porch.west - 0.6, 5.62],
    [-west - 0.6, 0],
    [porch.west - 0.6, porch.south + 0.8],
    [-10.5, 9.4],
    [lobby.front - 0.7, 11.8],
    [lobby.front - 0.8, south],
  ])
    assert.ok(streetClear(...onChurch(u, v), 0.33), `${u}, ${v}`)
})
