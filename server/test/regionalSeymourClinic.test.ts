import assert from 'node:assert/strict'
import test from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import brookHouse from '../../client/src/three/blocks/w133619933'
import centre from '../../client/src/three/blocks/w132833291'
import court from '../../client/src/three/blocks/w134014618'
import hospiceHouse from '../../client/src/three/blocks/w134014619'
import reissCentre from '../../client/src/three/blocks/w134014616'
import officeBlock from '../../client/src/three/blocks/w134015966'
import type { BuildingDetail } from '../../client/src/three/blocks/types'
import { foundationLevel } from '../../client/src/three/foundations'
import { Kit } from '../../client/src/three/kit'
import { coat } from '../../client/src/three/regional/homeFinish'
import type { Front } from '../../client/src/three/regional/romseyLandmarksPlan'
import { roofs, type Body } from '../../client/src/three/regional/seymourParts'
import * as plan from '../../client/src/three/regional/seymourPlan'
import { streetClear } from '../../client/src/three/streetPlan'

type P = [number, number, number]

/** Counts triangles and finds the highest painted point. */
function measure(model: BuildingDetail) {
  const k = new Kit('district'),
    site = region.buildings.find((b) => b.id === model.id)!
  let count = 0,
    top = -Infinity,
    level = 0
  const reach = (...heights: number[]) => {
    for (const y of heights) {
      assert.ok(Number.isFinite(y))
      top = Math.max(top, level + y)
    }
  }
  k.at = (x, y, z, yaw, paint) => {
    assert.ok([x, y, z, yaw].every(Number.isFinite))
    level += y
    paint()
    level -= y
  }
  k.place = (_level, paint) => paint()
  k.ground = () => foundationLevel(site)
  k.box = (x, y, z, w, h, d, finish) => {
    assert.ok(
      [x, z].every(Number.isFinite) && Math.min(w, h, d) > 0,
      `${model.name}: ${finish} ${[x, y, z, w, h, d]}`
    )
    reach(y - h / 2, y + h / 2)
    count += 12
  }
  k.cyl = (x, y, z, a, b, h, _tint, n = 12) => {
    assert.ok([x, z].every(Number.isFinite) && Math.max(a, b) > 0 && h > 0)
    reach(y - h / 2, y + h / 2)
    count += 4 * n
  }
  k.rod = (...p) => {
    assert.ok(p.slice(0, 7).every(Number.isFinite))
    count += 4 * (p[8] ?? 8)
  }
  k.ball = () => (count += 80)
  k.sign = () => (count += 2)
  k.convexGround = (ring) => (count += ring.length)
  k.tri = (a, b, c, finish) => {
    assert.ok([...a, ...b, ...c].every(Number.isFinite), finish)
    reach(a[1], b[1], c[1])
    count++
  }
  assert.equal(model.mass!(k, site), true)
  return { count, top }
}

test('The care home, the health centre and the former hospice have their surveyed heights and keep to their budgets', (t) => {
  for (const [model, low, high] of [
    [brookHouse, 9.6, 9.9],
    [centre, 5, 5.7],
    [hospiceHouse, 6.9, 7.2],
    [reissCentre, 7.5, 7.9],
    [officeBlock, 6, 6.4],
    [court, 2, 4.6],
  ] as [BuildingDetail, number, number][]) {
    const { count, top } = measure(model)
    t.diagnostic(`${model.name}: ${count} triangles, ${top.toFixed(2)} m`)
    assert.ok(count < 25000, `${model.name}: ${count} triangles`)
    assert.ok(top > low && top < high, `${model.name}: ${top.toFixed(2)} m high`)
  }
})

test('Roofs that meet leave no gap and no face below another', () => {
  const k = new Kit('district'),
    faces: [P, P, P][] = []
  k.tri = (...p) => faces.push(p.slice(0, 3) as [P, P, P])
  const s = [2.5, 0.5] as [number, number]
  const bodies: Body[] = [
    { u: [0, 20], d: [0, 6], slopes: { s, n: s, w: s, e: s } },
    { u: [14, 20], d: [0, 18], slopes: { s, n: s, w: s, e: s } },
    { u: [2, 18], d: [1, 12], slopes: {}, flat: [2.6, coat('felt')] },
  ]
  roofs(k, bodies, coat('concrete'))
  const height = (u: number, d: number) =>
    Math.max(
      ...bodies.map(({ u: [l, r], d: [n, f], flat }) =>
        u < l || u > r || d < n || d > f
          ? -1
          : flat
            ? flat[0]
            : 2.5 + 0.5 * Math.min(u - l, r - u, d - n, f - d)
      )
    )
  for (let u = 0.33; u < 20; u += 0.61)
    for (let d = 0.27; d < 18; d += 0.57) {
      const want = height(u, d)
      if (want < 0) continue
      const hits = faces.flatMap(([a, b, c]) => {
        const area = (b[0] - a[0]) * (c[2] - a[2]) - (b[2] - a[2]) * (c[0] - a[0])
        const v = ((u - a[0]) * (c[2] - a[2]) - (-d - a[2]) * (c[0] - a[0])) / area,
          w = ((b[0] - a[0]) * (-d - a[2]) - (b[2] - a[2]) * (u - a[0])) / area
        return v >= -1e-6 && w >= -1e-6 && v + w <= 1 + 1e-6
          ? [a[1] + v * (b[1] - a[1]) + w * (c[1] - a[1])]
          : []
      })
      assert.ok(
        hits.length > 0 && hits.every((y) => Math.abs(y - want) < 1e-3),
        `${u}, ${d}: ${hits} for ${want}`
      )
    }
})

test('Walkers are stopped at the drawn walls and not at the edges of the map', () => {
  const at = (f: Front, p: Vec2, r: number) => streetClear(...plan.place(f, p), r)
  for (const [f, solid, open] of [
    [
      plan.brook,
      [
        [25, 3],
        [25.1, 10],
        [23.4, 16],
        [30, 19.8],
        [50.95, 19.1],
        [26.4, 40],
      ],
      [
        [30, 18.8],
        [24.6, 17],
        [27.4, 40],
      ],
    ],
    [
      plan.health,
      [
        [15, 41.4],
        [5.5, 48],
        [24.8, 30],
      ],
      [
        [15, 42.6],
        [7.2, 49],
      ],
    ],
    [
      plan.hospice,
      [
        [7.7, -4],
        [28.6, 10],
        [29.7, -15],
      ],
      [[31.2, 6]],
    ],
  ] as [Front, Vec2[], Vec2[]][]) {
    for (const p of solid) assert.ok(!at(f, p, 0.1), `wall at ${p}`)
    for (const p of open) assert.ok(at(f, p, 0.33), `ground at ${p}`)
  }
})
