import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { BufferGeometry } from 'three'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { distance, walkingRoute } from '../../client/src/geo/walkingRoute'
import model from '../../client/src/three/blocks/w970679163'
import { foundationLevel } from '../../client/src/three/foundations'
import { Kit, rigid } from '../../client/src/three/kit'
import {
  annsLibrarySolids,
  endArch,
  library,
  libraryCeilings,
  libraryId,
  loggiaAt,
  loggiaEnd,
  loggiaFront,
} from '../../client/src/three/regional/annsLibraryPlan'
import { overhead } from '../../client/src/three/regional/openings'
import { streetClear } from '../../client/src/three/streetPlan'
import { walkHeight } from '../../client/src/three/walkHeight'

const site = region.buildings.find((b) => b.id === libraryId)!

test('Walkers reach the loggia, the gate and the doors of the Bartlam Library', () => {
  assert.deepEqual(site.points, library)
  const routes: [string, Vec2, Vec2][] = [
    ['into the loggia', loggiaFront(loggiaAt(1), 2), loggiaFront(loggiaAt(1), -1.9)],
    ['along the loggia', loggiaFront(loggiaAt(0), -1.9), loggiaFront(loggiaAt(3), -1.9)],
    ['south arch', loggiaEnd(endArch.along - endArch.wide / 2, 1.5), loggiaFront(loggiaAt(0), -1.9)],
    ['gate to the main door', [-824, 208.9], [-807.7, 208.3]],
    ['forecourt to the court', [-807.7, 210], [-792.5, 196]],
    ['past the tower', [-792.5, 196], [-792, 183]],
    ['garden path', [-788.2, 183.1], [-766.1, 181.6]],
  ]
  for (const [what, a, b] of routes) {
    const path = walkingRoute(a, b)
    const walk = path.slice(1).reduce((sum, q, i) => sum + distance(path[i], q), 0)
    assert.ok(path.length > 1 && walk < distance(a, b) * 1.15 + 3, `${what} ${walk.toFixed(1)}`)
  }
  for (const i of [0, 1, 2]) assert.ok(!streetClear(...loggiaFront(loggiaAt(i) + 1.3, -0.27)), `column ${i}`)
  // Nobody walks through the parts that stand in front of the mapped walls.
  for (const p of [
    [-814.45, 194.6],
    [-806, 181.15],
    [-799.3, 198],
    [-820.4, 200],
    [-820.85, 206.75],
  ] as Vec2[])
    assert.ok(!streetClear(...p), String(p))
  assert.ok(!streetClear(-806, 194))
  for (const c of libraryCeilings) {
    assert.ok(overhead.includes(c))
    for (const p of c.roof) assert.ok(c.low - walkHeight(...p) > 2.5)
  }
  assert.equal(new Set(annsLibrarySolids.map((s) => s.id)).size, annsLibrarySolids.length)
})

test('The Bartlam Library is closed from above and keeps its triangle budget', () => {
  const k = new Kit()
  k.sign = () => undefined
  rigid(k, foundationLevel(site), () => assert.ok(model.mass!(k, site)))
  const { faces, batches } = k as unknown as {
    faces: Map<string, { count: number; positions: Float64Array }>
    batches: Map<string, { geometry: BufferGeometry; instances: unknown[] }>
  }
  let total = 0
  const up: Float64Array[] = []
  for (const { count, positions: p } of faces.values()) {
    total += count
    for (let i = 0; i < count * 9; i += 9) {
      const t = p.slice(i, i + 9)
      assert.ok(t.every(Number.isFinite))
      if ((t[6] - t[0]) * (t[5] - t[2]) - (t[3] - t[0]) * (t[8] - t[2]) > 1e-6) up.push(t)
    }
  }
  for (const { geometry, instances } of batches.values())
    total += (instances.length * (geometry.index ?? geometry.attributes.position).count) / 3
  assert.ok(total < 60_000, String(total))
  const level = foundationLevel(site),
    open: string[] = []
  for (let x = -813; x < -796; x += 0.8)
    for (let z = 182; z < 206; z += 0.8) {
      if (![-0.6, 0.6].every((a) => [-0.6, 0.6].every((b) => within(x + a, z + b, library)))) continue
      const high = up.reduce((best, t) => {
        const area = (t[3] - t[0]) * (t[8] - t[2]) - (t[5] - t[2]) * (t[6] - t[0])
        const u = ((x - t[0]) * (t[8] - t[2]) - (z - t[2]) * (t[6] - t[0])) / area,
          v = ((t[3] - t[0]) * (z - t[2]) - (t[5] - t[2]) * (x - t[0])) / area
        return u < -1e-6 || v < -1e-6 || u + v > 1 + 1e-6
          ? best
          : Math.max(best, t[1] + u * (t[4] - t[1]) + v * (t[7] - t[1]))
      }, -Infinity)
      if (high - level < 5) open.push(`${x.toFixed(1)},${z.toFixed(1)}`)
    }
  assert.deepEqual(open, [])
})

function within(x: number, z: number, ring: Vec2[]) {
  let odd = false
  ring.forEach(([a, b], i) => {
    const [c, d] = ring[(i + 1) % ring.length]
    if (b > z !== d > z && x < ((c - a) * (z - b)) / (d - b) + a) odd = !odd
  })
  return odd
}
