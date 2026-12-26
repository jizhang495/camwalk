import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import house from '../../client/src/three/blocks/w161131061'
import hostel from '../../client/src/three/blocks/w161131065'
import range from '../../client/src/three/blocks/w95408685'
import gardens from '../../client/src/three/blocks/w1258973580'
import type { BuildingDetail } from '../../client/src/three/blocks/types'
import { Kit } from '../../client/src/three/kit'
import {
  gardenWall,
  gatePiers,
  house as houseSite,
  hostel as hostelSite,
  parkerCollegeSolids,
  railLine,
} from '../../client/src/three/regional/parkerCollegePlan'
import { nearest, streetClear } from '../../client/src/three/streetPlan'

const site = (id: string) => region.buildings.find((b) => b.id === id)!
const away = ([x, z]: Vec2, ring: Vec2[]) =>
  Math.sqrt(Math.min(...ring.map((a, i) => nearest(x, z, a, ring[(i + 1) % ring.length]))))

/** Top of everything a model draws. Fails on numbers that are not finite. */
function top(model: BuildingDetail) {
  const k = new Kit('building')
  let y = 0,
    triangles = 0
  const { tri, box, cyl } = k
  k.tri = (...args) => {
    triangles++
    for (const p of args.slice(0, 3) as number[][]) {
      assert.ok(p.every(Number.isFinite), model.id)
      y = Math.max(y, p[1])
    }
    tri.apply(k, args)
  }
  k.cyl = (...args) => {
    triangles += 4 * (args[7] ?? 12)
    cyl.apply(k, args)
  }
  k.box = (...args) => {
    triangles += 12
    assert.ok(
      args.slice(0, 6).every((n) => Number.isFinite(n)),
      model.id
    )
    assert.ok(Math.min(...(args.slice(3, 6) as number[])) > 0, `${model.id} ${args.slice(0, 6)}`)
    y = Math.max(y, (args[1] as number) + (args[4] as number) / 2)
    box.apply(k, args)
  }
  assert.equal(model.mass!(k, site(model.id)), true)
  return { y, triangles }
}

test('The Emmanuel College buildings on Parker Street keep their heights and cost', () => {
  for (const [model, low, high, most] of [
    [hostel, 15.5, 16.6, 60_000],
    [house, 14.4, 15.6, 32_000],
    [range, 6.4, 7, 6_000],
    [gardens, 3.3, 3.8, 3_000],
  ] as const) {
    const { y, triangles } = top(model)
    assert.ok(y > low && y < high, `${model.id} stands ${y} m high`)
    assert.ok(triangles < most, `${model.id} draws ${triangles} triangles`)
  }
})

test('Railings and the garden wall stop walkers and leave the pavement and the drive open', () => {
  // Behind the railings, then on the pavement in front of them.
  for (let u = 1; u < 42; u += 2) {
    assert.ok(!streetClear(...hostelSite.at(u, railLine), 0.3), `railings at ${u}`)
    assert.ok(streetClear(...hostelSite.at(u, -0.1), 0.33), `pavement at ${u}`)
  }
  for (let u = 1; u < 17; u += 2) {
    assert.ok(!streetClear(...houseSite.at(u, railLine), 0.3), `railings of the House at ${u}`)
    assert.ok(streetClear(...houseSite.at(u, -0.1), 0.33), `pavement by the House at ${u}`)
  }
  for (let i = 1; i < gardenWall.length; i++) {
    const [a, b] = [gardenWall[i - 1], gardenWall[i]]
    assert.ok(!streetClear((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0.33), `garden wall ${i}`)
  }
  for (const { u, v } of gatePiers) assert.ok(!streetClear(...hostelSite.at(u, v), 0.33))
  // The private path w95408675 runs between the two piers.
  const { points } = region.roads.find((r) => r.id === 'w95408675')!
  for (let i = 1; i < 5; i++)
    for (let j = 0; j <= 10; j++) {
      const p: Vec2 = [0, 1].map((n) => points[i - 1][n] + ((points[i][n] - points[i - 1][n]) * j) / 10) as Vec2
      for (const s of parkerCollegeSolids) assert.ok(away(p, s.points as Vec2[]) > 0.4, `${s.id} at ${p}`)
    }
})
