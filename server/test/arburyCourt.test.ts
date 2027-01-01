import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { arburyCourtWalls } from '../../client/src/three/regional/arburyCourtPlan'
import court from '../../client/src/three/regional/places/plans/arburyCourt'

// The three covered footways and their links across the square, December 2026.
// Keep this check independent of the city renderer and the routing cache.
const routes: Record<string, Vec2[]> = {
  w1044450254: [
    [695.5, -2312.5],
    [701.1, -2310.8],
  ],
  w698843157: [
    [711, -2307.9],
    [727.7, -2303],
  ],
  w4075951: [
    [727.6, -2284],
    [725.3, -2284.8],
    [728.9, -2297.9],
    [727.7, -2303],
    [736.7, -2333.8],
  ],
  w1044450257: [
    [728.9, -2297.9],
    [731.1, -2297.3],
  ],
  w1044450255: [
    [701.1, -2310.8],
    [711, -2307.9],
  ],
  w1044450256: [
    [731.1, -2297.3],
    [741.3, -2294.3],
  ],
  w1044450259: [
    [729.4, -2272.4],
    [732.5, -2282.5],
    [727.6, -2284],
  ],
}

function hits([x, z]: Vec2, ring: number[], radius: number) {
  let inside = false
  for (let i = 0; i < ring.length; i += 2) {
    const j = (i + 2) % ring.length
    const a = ring[i],
      b = ring[i + 1],
      dx = ring[j] - a,
      dz = ring[j + 1] - b
    const t = Math.max(0, Math.min(1, ((x - a) * dx + (z - b) * dz) / (dx * dx + dz * dz)))
    if (Math.hypot(x - a - t * dx, z - b - t * dz) < radius) return true
    if (b > z !== ring[j + 1] > z && x < a + (dx * (z - b)) / dz) inside = !inside
  }
  return inside
}

const [width, ...columns] = arburyCourtWalls.columns
const solids = [...arburyCourtWalls.parts, ...court.solids.map(([, points]) => points.flat())]
for (let i = 0; i < columns.length; i += 2) {
  const x = columns[i],
    z = columns[i + 1],
    r = width / 2
  solids.push([x - r, z - r, x + r, z - r, x + r, z + r, x - r, z + r])
}

test('The three passages under Arbury Court leave room for a walker', () => {
  for (const [id, points] of Object.entries(routes)) {
    for (let i = 1; i < points.length; i++) {
      const [x, z] = points[i - 1],
        [u, v] = points[i],
        n = Math.ceil(Math.hypot(u - x, v - z) / 0.2)
      for (let j = 0; j <= n; j++) {
        const p: Vec2 = [x + ((u - x) * j) / n, z + ((v - z) * j) / n]
        assert.ok(!solids.some((r) => hits(p, r, 0.33)), id + ' blocked at ' + p)
      }
    }
  }
})

test('The passage openings leave the neighbouring shops closed', () => {
  // Inside the pharmacy, the north-east parade and the bakery.
  for (const p of [
    [704, -2302],
    [741, -2316],
    [711, -2281],
  ] as Vec2[])
    assert.ok(
      arburyCourtWalls.parts.some((r) => hits(p, r, 0)),
      'Unexpected shop access at ' + p
    )
})
