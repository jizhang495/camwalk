import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import north from '../../client/src/three/blocks/w145168161'
import south from '../../client/src/three/blocks/w145168168'
import christs from '../../client/src/three/blocks/w145168171'
import victoria from '../../client/src/three/blocks/w145168174'
import peel from '../../client/src/three/blocks/w145169065'
import { Kit } from '../../client/src/three/kit'
import {
  bow,
  court,
  courtFloor,
  frontAt,
  inCourt,
  northLines,
  rows,
  southLines,
  victoriaSolids,
} from '../../client/src/three/regional/victoriaPlan'
import { nearest, occupies, streetClear } from '../../client/src/three/streetPlan'

const along = (a: Vec2, b: Vec2, step = 0.25) => {
  const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / step)
  return Array.from(
    { length: n + 1 },
    (_, i): Vec2 => [a[0] + ((b[0] - a[0]) * i) / n, a[1] + ((b[1] - a[1]) * i) / n]
  )
}

test('The houses of both rows fill their mapped fronts from end to end', () => {
  for (const [id, edge, lines] of [
    [rows.north, 5, northLines.west],
    [rows.north, 0, northLines.east],
    [rows.south, 1, southLines],
  ] as const) {
    assert.equal(lines[0], 0)
    assert.ok(Math.abs(lines.at(-1)! - frontAt(id, edge).w) < 0.12, `${id} ${edge}`)
    for (let i = 1; i < lines.length; i++) {
      const w = lines[i] - lines[i - 1]
      assert.ok(w > 3.7 && w < 12.7, `${id} house ${i} is ${w} m wide`)
    }
  }
  assert.equal(northLines.west.length + northLines.east.length - 2, 17)
})

test('A walker can cross Christ’s Court from the street to the yard, but not its walls and railings', () => {
  const way = region.roads.find((f) => f.id === 'w145168173')!,
    site = region.buildings.find((f) => f.id === christs.id)!
  for (const line of [way.points, ...courtFloor.walks])
    for (let i = 1; i < line.length; i++)
      for (const p of along(line[i - 1], line[i]))
        assert.ok(streetClear(...p, 0.36), p.map((v) => v.toFixed(1)).join())
  // The court is open to its curved ends. The flats beside it are not.
  assert.ok(streetClear(...inCourt(court.void.s - 2.6, (court.front + court.back) / 2), 0.3))
  for (const [s, d] of [
    [2, 3],
    [13, 3],
    [2, 9.5],
    [14, 9.5],
    [3, 16],
    [13, 19],
  ])
    assert.ok(occupies(...inCourt(s, d), site), `${s} ${d}`)
  for (const s of [1, 4, 12, 15]) assert.ok(!streetClear(...inCourt(s, -court.rail), 0.05), `railing at ${s}`)
  // The railings leave the footway free.
  for (let s = 0.5; s < 16; s += 0.5) assert.ok(streetClear(...inCourt(s, -2.2), 0.33), `footway at ${s}`)
})

test('The rounded ends of Christ’s Court face the court', () => {
  const k = new Kit('building')
  assert.ok(christs.mass!(k, region.buildings.find((f) => f.id === christs.id)!))
  const middle = (court.front + court.back) / 2,
    [x, z] = inCourt(court.void.s, middle),
    curve = [-1, 1].flatMap((side) => {
      const line = bow(side as -1 | 1).map(([s, d]) => inCourt(s, d))
      return line.slice(1).map((b, i): [Vec2, Vec2] => [line[i], b])
    })
  let area = 0
  type Faces = Map<string, { count: number; positions: Float64Array }>
  for (const { count, positions: p } of (k as unknown as { faces: Faces }).faces.values())
    for (let i = 0; i < count * 9; i += 9) {
      const on = curve.some(([a, b]) =>
        [0, 3, 6].every((j) => nearest(p[i + j], p[i + j + 2], a, b) < 0.02 ** 2)
      )
      if (!on) continue
      const [ux, uy, uz, vx, vy, vz] = [3, 4, 5, 6, 7, 8].map((j) => p[i + j] - p[i + (j % 3)])
      const [nx, nz] = [uy * vz - uz * vy, ux * vy - uy * vx]
      assert.ok(nx * (x - p[i]) + nz * (z - p[i + 2]) >= 0, `${p[i].toFixed(1)}, ${p[i + 2].toFixed(1)}`)
      area += Math.hypot(nx, nz) / 2
    }
  assert.ok(area > 60, `${area.toFixed(1)} m2`)
})

test('Yard wings and railings keep clear of every mapped way', () => {
  for (const f of region.roads) {
    if (!f.points.some(([x, z]) => x > 580 && x < 720 && z > -160 && z < -60)) continue
    for (let i = 1; i < f.points.length; i++)
      for (const p of along(f.points[i - 1], f.points[i], 0.5))
        for (const s of victoriaSolids) assert.ok(!occupies(...p, s, 0.3), `${f.id} ${s.id}`)
  }
})

test('Every house is drawn within its budget and carries only names that a photograph shows', () => {
  const names = new Set(['Grantham House', 'MARLBOROUGH HOUSE', '23', 'Robert Peel House', '1a'])
  for (const [model, budget] of [
    [north, 50000],
    [south, 34000],
    [christs, 25000],
    [victoria, 9000],
    [peel, 3000],
  ] as const) {
    const site = region.buildings.find((f) => f.id === model.id)!
    for (const scope of ['building', 'district'] as const) {
      const k = new Kit(scope)
      let triangles = 0,
        balls = 0
      const fine = (what: string, ...values: number[]) =>
        assert.ok(values.every(Number.isFinite), `${model.id} ${what}`)
      k.box = (x, y, z, w, h, d, tint) => {
        fine('box ' + tint, x, y, z)
        assert.ok(Math.min(w, h, d) > 0, `${model.id} ${tint} ${[x, y, z, w, h, d]}`)
        triangles += 12
      }
      k.tri = (a, b, c, tint, uv) => {
        fine('face ' + tint, ...a, ...b, ...c, ...(uv ?? []).flat())
        triangles++
      }
      k.cyl = (x, y, z, r, s, h, _tint, sides = 16) => {
        fine('cylinder', x, y, z)
        assert.ok(Math.max(r, s) > 0 && h > 0)
        triangles += 4 * sides
      }
      k.ball = (x, y, z, a, b, c) => {
        fine('ball', x, y, z)
        assert.ok(Math.min(a, b, c) > 0)
        balls++
      }
      k.sign = (_x, _y, _z, _w, _h, text) => {
        assert.ok(names.has(text), text)
      }
      assert.equal(model.mass!(k, site), true)
      assert.ok(triangles > 500 && triangles < budget, `${model.id} has ${triangles} triangles`)
    }
  }
})
