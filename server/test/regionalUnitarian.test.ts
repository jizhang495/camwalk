import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Matrix4, Vector3 } from 'three'
import type { Feature, Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import hall from '../../client/src/three/blocks/w145168160'
import { mix } from '../../client/src/three/blocks/botolphMasonry'
import church, { churchPlan } from '../../client/src/three/blocks/w145168172'
import five from '../../client/src/three/blocks/w1541040047'
import link from '../../client/src/three/blocks/w171463854'
import corner, { cornerPlan } from '../../client/src/three/blocks/w171463863'
import three, { houseWidth, numberThree } from '../../client/src/three/blocks/w171463867'
import four from '../../client/src/three/blocks/w171463870'
import yardRange from '../../client/src/three/blocks/w171463871'
import type { BuildingDetail } from '../../client/src/three/blocks/types'
import { Kit } from '../../client/src/three/kit'
import { offsetRing } from '../../client/src/three/regional/unitarianParts'
import {
  board,
  forecourt,
  forecourtHalf,
  passage,
  unitarianSolids,
} from '../../client/src/three/regional/unitarianPlan'
import { crossesWall, streetClear } from '../../client/src/three/streetPlan'

const models: [BuildingDetail, number][] = [
  [church, 25_000],
  [hall, 8_000],
  [five, 4_000],
  [four, 4_000],
  [three, 9_000],
  [corner, 8_000],
  [yardRange, 1_500],
  [link, 1_000],
]
const site = (id: string) => region.buildings.find((b) => b.id === id)!
type Face = { points: Vector3[]; normal: Vector3; tint: string }

/** Paint a model on its own and keep its flat faces in map metres. */
function capture(model: BuildingDetail, b: Feature) {
  const k = new Kit('building'),
    base = () => (k as unknown as { base: Matrix4 }).base
  const faces: Face[] = []
  let count = 0
  k.place = (_level, draw) => draw()
  k.tri = (a, b, c, tint) => {
    count++
    const points = [a, b, c].map((v) => new Vector3(...v).applyMatrix4(base()))
    assert.ok(
      points.every((v) => v.toArray().every(Number.isFinite)),
      model.id + ' ' + tint
    )
    const normal = points[1].clone().sub(points[0]).cross(points[2].clone().sub(points[0]))
    faces.push({ points, normal: normal.normalize(), tint })
  }
  k.box = (x, y, z, w, h, d, tint) => {
    count += 12
    assert.ok(
      [x, y, z].every(Number.isFinite) && Math.min(w, h, d) > 0,
      [model.id, tint, x, y, z, w, h, d].join(' ')
    )
  }
  k.cyl = (x, y, z, a, b, h, tint, sides = 12) => {
    count += sides * 4
    assert.ok([x, y, z].every(Number.isFinite) && Math.max(a, b) > 0 && h > 0, model.id + ' ' + tint)
  }
  k.rod = (x, y, z, u, v, w, r, tint, sides = 8) => {
    count += sides * 4
    assert.ok(r > 0 && Math.hypot(u - x, v - y, w - z) > 0, model.id + ' ' + tint)
  }
  k.ball = () => (count += 80)
  k.sign = () => {}
  assert.equal(model.mass?.(k, b), true)
  return { faces, count }
}

/** Is there a face over this point that looks up at the sky? */
function covered(faces: Face[], x: number, z: number) {
  return faces.some(({ points: [a, b, c], normal }) => {
    if (normal.y < 0.2) return false
    const side = (p: Vector3, q: Vector3) => (q.x - p.x) * (z - p.z) - (q.z - p.z) * (x - p.x)
    const s = [side(a, b), side(b, c), side(c, a)]
    return s.every((v) => v <= 1e-6) || s.every((v) => v >= -1e-6)
  })
}

test('Every roof covers its house, faces the sky and stays within its triangle limit', () => {
  for (const [model, limit] of models) {
    const b = site(model.id),
      { faces, count } = capture(model, b)
    assert.ok(count < limit, model.id + ' ' + count)
    for (const f of faces.filter((f) => f.tint.startsWith('slate')))
      assert.ok(f.normal.y > 0.2, model.id + ' has slates that face down')
    // The yard of No. 3, the wedge in front of No. 1 and both sides of the bay of No. 5 are open to the sky.
    const p = b.points
    const at = numberThree(site('w171463867').points)
    const ring =
      model === corner
        ? cornerPlan(p).block
        : model === church
          ? churchPlan(p).wall
          : model === five
            ? [p[0], p[1], mix(p[2], p[1], 0.09), mix(p[3], p[0], 0.09)]
            : model === three
              ? [at(0, 10.9), at(0, 0), at(houseWidth, 0), at(houseWidth, 4.63), at(8.75, 4.63), at(8.75, 10.9)]
              : p
    const inner = offsetRing(ring, -0.35)
    const open: Vec2[] = []
    inner.forEach((a, i) => {
      const c = inner[(i + 1) % inner.length]
      for (let t = 0.05; t < 1; t += 0.1) {
        const p: Vec2 = [a[0] + (c[0] - a[0]) * t, a[1] + (c[1] - a[1]) * t]
        if (!covered(faces, ...p)) open.push(p)
      }
    })
    assert.deepEqual(open, [], model.id)
  }
})

test('The forecourt is open to walkers, and its board, yard wall and gate are solid', () => {
  assert.ok(unitarianSolids.length >= 6)
  // From the pavement past the notice board to the door of No. 5.
  for (const [u, v] of [
    [0, 1],
    [0, -1],
    [0.4, -4],
    [0.4, -7],
  ])
    assert.ok(streetClear(...forecourt(u, v), 0.33), 'blocked at ' + [u, v])
  assert.ok(!streetClear(...forecourt(board.u, board.v), 0.33))
  assert.ok(forecourtHalf > 3)
  const [a, b] = passage
  const mid: Vec2 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
  assert.ok(!streetClear(...mid, 0.33), 'the passage gate is open')
  assert.ok(
    crossesWall(forecourt(forecourtHalf - 3, -5), forecourt(forecourtHalf - 2.1, -5)),
    'the yard is open'
  )
  // Every front door can be reached from the pavement.
  for (const [id, i, t] of [
    ['w145168172', 6, 0.5],
    ['w171463867', 4, 0.4],
    ['w171463870', 2, 0.5],
    ['w145168160', 2, 0.25],
  ] as const) {
    const p = site(id).points,
      [q, r] = [p[i], p[(i + 1) % p.length]],
      d = Math.hypot(r[0] - q[0], r[1] - q[1])
    // One metre outside the wall, to the left of its direction.
    const out: Vec2 = [
      q[0] + (r[0] - q[0]) * t + ((r[1] - q[1]) / d) * -1,
      q[1] + (r[1] - q[1]) * t + (r[0] - q[0]) / d,
    ]
    assert.ok(streetClear(...out, 0.33), id + ' ' + out)
  }
})
