import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { BufferGeometry } from 'three'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { distance, walkingRoute } from '../../client/src/geo/walkingRoute'
import eastModel from '../../client/src/three/blocks/w119880704'
import southModel from '../../client/src/three/blocks/w119880705'
import { foundationLevel } from '../../client/src/three/foundations'
import { Kit, rigid } from '../../client/src/three/kit'
import {
  annsCeilings,
  arcadeBack,
  archAt,
  cloisterAt,
  east,
  eastId,
  garden,
  gable,
  gableArch,
  gableWidth,
  lawn,
  south,
  southId,
  way,
} from '../../client/src/three/regional/annsCourtPlan'
import { overhead } from '../../client/src/three/regional/openings'
import { occupies, streetClear } from '../../client/src/three/streetPlan'
import { walkHeight } from '../../client/src/three/walkHeight'

const find = (id: string) => region.buildings.find((b) => b.id === id)!
const middle = (a: Vec2, b: Vec2): Vec2 => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]

test('Walkers can pass through the tower, the arcade and the cloister of Ann’s Court', () => {
  assert.deepEqual(find(eastId).points, east)
  assert.deepEqual(find(southId).points, south)
  // The mapped paths end at both mouths of the way through.
  const ends: [Vec2, Vec2] = [
    [-752.75, 235.5],
    [-752.05, 215.6],
  ]
  const lines: [string, Vec2, Vec2][] = [
    ['way through', middle(...way.south), middle(...way.north)],
    ['arcade', garden(archAt(0), -1.6), garden(archAt(6), -1.6)],
    ['cloister', lawn(cloisterAt(0), -1.6), lawn(cloisterAt(16), -1.6)],
    ['between the columns', lawn(cloisterAt(8), 1.5), lawn(cloisterAt(8), -1.6)],
    ['gable arch', gable(gableArch.along - gableWidth / 2, 1), gable(gableArch.along - gableWidth / 2, -2)],
    ['court to garden', ...ends],
  ]
  for (const [what, a, b] of lines) {
    const n = Math.ceil(distance(a, b) / 0.15)
    if (what !== 'court to garden')
      for (let i = 0; i <= n; i++) {
        const p: Vec2 = [a[0] + ((b[0] - a[0]) * i) / n, a[1] + ((b[1] - a[1]) * i) / n]
        assert.ok(streetClear(...p, 0.4), `${what} ${p.map((v) => v.toFixed(1))}`)
      }
    const path = walkingRoute(a, b)
    const walk = path.slice(1).reduce((sum, q, i) => sum + distance(path[i], q), 0)
    assert.ok(path.length > 1 && walk < distance(a, b) + 3, `${what} ${walk.toFixed(1)}`)
  }
  // The rooms, the piers and the columns stay solid.
  for (const p of [
    garden(0, -5),
    lawn(0, -6),
    lawn(cloisterAt(4) + 1.155, -0.22),
    garden(archAt(2) + 1.44, -0.3),
  ])
    assert.ok(!streetClear(...p), String(p))
  assert.ok(!occupies(...garden(0, -1.5), find(eastId)) && !occupies(...lawn(0, -1.5), find(southId)))
  assert.ok(occupies(arcadeBack[0][0] + 2, arcadeBack[0][1] - 2, find(eastId)))
  for (const c of annsCeilings) {
    assert.ok(overhead.includes(c))
    for (const p of c.roof) assert.ok(c.low - walkHeight(...p) > 2.5)
  }
})

test('Both ranges of Ann’s Court are closed from above and keep their triangle budget', () => {
  for (const [model, most] of [
    [eastModel, 45_000],
    [southModel, 40_000],
  ] as const) {
    const site = find(model.id),
      k = new Kit()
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
        // Only faces that look up can close a roof.
        const area = (t[6] - t[0]) * (t[5] - t[2]) - (t[3] - t[0]) * (t[8] - t[2])
        if (area > 1e-6) up.push(t)
      }
    }
    for (const { geometry, instances } of batches.values())
      total += (instances.length * (geometry.index ?? geometry.attributes.position).count) / 3
    assert.ok(total < most, `${model.id} ${total}`)
    const level = foundationLevel(site),
      open: string[] = []
    let tried = 0
    const xs = site.points.map((p) => p[0]),
      zs = site.points.map((p) => p[1])
    for (let x = Math.min(...xs) + 0.5; x < Math.max(...xs); x += 0.9)
      for (let z = Math.min(...zs) + 0.5; z < Math.max(...zs); z += 0.9) {
        // Test points well inside the outline, clear of the copings.
        if (![-0.5, 0, 0.5].every((a) => [-0.5, 0, 0.5].every((b) => within(x + a, z + b, site.points))))
          continue
        tried++
        const high = up.reduce((best, t) => {
          const area = (t[3] - t[0]) * (t[8] - t[2]) - (t[5] - t[2]) * (t[6] - t[0])
          const u = ((x - t[0]) * (t[8] - t[2]) - (z - t[2]) * (t[6] - t[0])) / area,
            v = ((t[3] - t[0]) * (z - t[2]) - (t[5] - t[2]) * (x - t[0])) / area
          return u < -1e-6 || v < -1e-6 || u + v > 1 + 1e-6
            ? best
            : Math.max(best, t[1] + u * (t[4] - t[1]) + v * (t[7] - t[1]))
        }, -Infinity)
        if (high - level < 6 && high < 6) open.push([x, z].map((v) => v.toFixed(1)).join())
      }
    assert.deepEqual(open, [])
    assert.ok(tried > 350, String(tried))
  }
})

function within(x: number, z: number, ring: Vec2[]) {
  let odd = false
  ring.forEach(([a, b], i) => {
    const [c, d] = ring[(i + 1) % ring.length]
    if (b > z !== d > z && x < ((c - a) * (z - b)) / (d - b) + a) odd = !odd
  })
  return odd
}
