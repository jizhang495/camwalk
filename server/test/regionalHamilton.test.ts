import assert from 'node:assert/strict'
import { test } from 'node:test'
import { region } from '../../client/src/geo/region'
import { Kit } from '../../client/src/three/kit'
import hamiltons from '../../client/src/three/blocks/w166369116'
import regis from '../../client/src/three/blocks/w1022673931'
import slated from '../../client/src/three/blocks/w166369122'
import dormer from '../../client/src/three/blocks/w166374912'
import manea from '../../client/src/three/blocks/w179632968'
import court from '../../client/src/three/blocks/w166369159'
import juliet from '../../client/src/three/blocks/w310988759'
import cottage from '../../client/src/three/blocks/w179649172'
import terrace from '../../client/src/three/blocks/w166369145'
import type { BuildingDetail } from '../../client/src/three/blocks/types'
import {
  hamiltonSolids,
  hamiltonsBlock,
  lucyBay,
  maneaBays,
  onMap,
  plots,
  type Site,
} from '../../client/src/three/regional/hamiltonPlan'
import type { Point } from '../../client/src/three/regional/defrevilleParts'
import { nearest, streetClear } from '../../client/src/three/streetPlan'

/** Models with the most triangles each may use. */
const models: [BuildingDetail, number][] = [
  [terrace, 60000],
  [hamiltons, 25000],
  [regis, 25000],
  [slated, 25000],
  [dormer, 25000],
  [manea, 25000],
  [court, 25000],
  [juliet, 25000],
  [cottage, 25000],
]

/** Draw a model without a browser: the triangles, and the finite size of every part. */
function record(model: BuildingDetail) {
  const k = new Kit('district')
  let frame = { x: 0, y: 0, z: 0, yaw: 0 }
  const world = ([x, y, z]: Point): Point => [
    frame.x + x * Math.cos(frame.yaw) + z * Math.sin(frame.yaw),
    frame.y + y,
    frame.z - x * Math.sin(frame.yaw) + z * Math.cos(frame.yaw),
  ]
  const faces: { points: Point[]; finish: string }[] = []
  let count = 0
  k.at = (x, y, z, yaw, inner) => {
    const before = frame
    const [u, v, w] = world([x, y, z])
    frame = { x: u, y: v, z: w, yaw: before.yaw + yaw }
    inner()
    frame = before
  }
  k.place = (_level, inner) => inner()
  k.ground = () => 0
  k.box = (x, y, z, w, h, d, finish) => {
    assert.ok(
      [x, y, z, w, h, d].every(Number.isFinite) && Math.min(w, h, d) > 0,
      `${finish} ${[x, y, z, w, h, d]}`
    )
    count += 12
  }
  k.cyl = (x, y, z, a, b, h, _tint, n = 8) => {
    assert.ok([x, y, z].every(Number.isFinite) && Math.max(a, b) > 0 && h > 0)
    count += 4 * n
  }
  k.ball = () => (count += 80)
  k.rod = (...p) => {
    assert.ok(p.slice(0, 7).every(Number.isFinite))
    count += 4 * (p[8] ?? 8)
  }
  k.sign = () => (count += 2)
  k.tri = (a, b, c, finish) => {
    assert.ok([...a, ...b, ...c].every(Number.isFinite), finish)
    faces.push({ points: [world(a), world(b), world(c)], finish })
    count++
  }
  assert.equal(model.mass!(k, region.buildings.find((b) => b.id === model.id)!), true)
  return { faces, count }
}

test('The houses of Chesterton Road and Hamilton Road keep to their budgets', () => {
  for (const [m, most] of models) {
    const { count } = record(m)
    if (process.env.COUNT) console.log(m.name, count)
    assert.ok(count < most, `${m.name}: ${count}`)
  }
})

test('Garden walls leave the mapped ways open and stop a walker elsewhere', () => {
  const near = region.roads.filter((r) =>
    r.points.some(([x, z]) => x > 700 && x < 980 && z > -1260 && z < -980)
  )
  assert.ok(near.length > 4)
  for (const solid of hamiltonSolids)
    for (const [x, z] of solid.points)
      for (const road of near)
        for (let i = 1; i < road.points.length; i++) {
          const gap = Math.sqrt(nearest(x, z, road.points[i - 1], road.points[i]))
          assert.ok(gap > 1, `${solid.id} stands ${gap.toFixed(2)} m from ${road.id}`)
        }
  for (const site of Object.keys(plots) as Site[])
    for (const { line } of plots[site].boundaries)
      for (let i = 1; i < line.length; i++) {
        const [a, b] = [line[i - 1], line[i]]
        assert.ok(!streetClear(...onMap(site)((a[0] + b[0]) / 2, (a[1] + b[1]) / 2), 0.3), site)
      }
})

test('Bays stop a walker, and the lawn behind The Hamiltons is open up to its wall', () => {
  const centre = (site: Site, { at, out }: typeof maneaBays) =>
    at.map((u) => streetClear(...onMap(site)(u, -out / 2), 0.25))
  assert.deepEqual([...centre('manea', maneaBays), ...centre('terrace', lucyBay)], Array(4).fill(false))
  const { left, right, rear } = hamiltonsBlock,
    middle = (left + right) / 2
  assert.ok(streetClear(...onMap('hamiltons')(middle, rear + 0.5), 0.3))
  assert.ok(!streetClear(...onMap('hamiltons')(middle, rear), 0.3))
})

test('A walker meets the drawn walls and not the mapped outlines', () => {
  const stops: [string, number, number][] = [
    ['porch of the hotel', 728.5, -1194.5],
    ['garden bay of the hotel', 735.1, -1182.9],
    ['stone bay of the hotel', 739.3, -1200.4],
    ['shrub behind the terrace', 767.6, -1176.8],
  ]
  for (const [name, x, z] of stops) assert.ok(!streetClear(x, z, 0.33), name)
  const open: [string, number, number][] = [
    ['yard behind Lucy Villas', 752.3, -1185],
    ['recess of Regis Court', 899, -1179.5],
    ['ground under the balcony of 13', 767.8, -1158],
    ['forecourt of The Hamiltons', 797, -1221.6],
  ]
  for (const [name, x, z] of open) assert.ok(streetClear(x, z, 0.33), name)
})
