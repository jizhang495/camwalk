import assert from 'node:assert/strict'
import { test } from 'node:test'
import { region } from '../../client/src/geo/region'
import type { Vec2 } from '../../client/src/geo'
import { Kit } from '../../client/src/three/kit'
import rosaSouth from '../../client/src/three/blocks/w134531012'
import rosaMiddle from '../../client/src/three/blocks/w134531013'
import practice from '../../client/src/three/blocks/w48204295'
import rosaNorth from '../../client/src/three/blocks/w48204805'
import flatsLong from '../../client/src/three/blocks/w48204810'
import funeral from '../../client/src/three/blocks/w48204812'
import flatsEnd from '../../client/src/three/blocks/w50921047'
import flatsSouth from '../../client/src/three/blocks/w50921048'
import type { BuildingDetail } from '../../client/src/three/blocks/types'
import {
  areaRail,
  flats,
  rosa,
  rosaPoint,
  surgery,
  surgeryPosts,
  surgeryShrubs,
} from '../../client/src/three/regional/yorkMarksPlan'
import { places } from '../../client/src/three/regional/places'
import { streetClear } from '../../client/src/three/streetPlan'

const size = 0.33

/** Counts triangles and finds the highest painted point. */
function measure(model: BuildingDetail) {
  const k = new Kit('district'),
    site = region.buildings.find((b) => b.id === model.id)!
  let count = 0,
    top = -Infinity,
    level = 0
  const reach = (y: number) => {
    assert.ok(Number.isFinite(y), model.name)
    top = Math.max(top, level + y)
  }
  k.at = (_x, y, _z, _yaw, paint) => {
    level += y
    paint()
    level -= y
  }
  k.place = (_level, paint) => paint()
  k.ground = () => 0
  k.box = (x, y, z, w, h, d, finish) => {
    assert.ok([x, z].every(Number.isFinite) && Math.min(w, h, d) > 0, `${model.name}: ${finish}`)
    reach(y + h / 2)
    count += 12
  }
  k.cyl = (_x, y, _z, _a, _b, h, _tint, n = 12) => {
    reach(y + h / 2)
    count += 4 * n
  }
  k.rod = (...p) => {
    assert.ok(p.slice(0, 7).every(Number.isFinite), model.name)
    count += 4 * (p[8] ?? 8)
  }
  k.ball = () => (count += 80)
  k.sign = () => (count += 2)
  k.tri = (a, b, c, finish) => {
    assert.ok([...a, ...b, ...c].every(Number.isFinite), `${model.name}: ${finish}`)
    reach(Math.max(a[1], b[1], c[1]))
    count++
  }
  assert.equal(model.mass!(k, site), true)
  return { count, top }
}

test('The buildings off York Street have their surveyed heights and keep to their budgets', (t) => {
  for (const [model, low, high] of [
    [rosaNorth, 8.5, 12],
    [rosaMiddle, 7.5, 12],
    [rosaSouth, 7.5, 12],
    [flatsLong, 10.5, 11.6],
    [flatsSouth, 9.8, 11.6],
    [flatsEnd, 6, 11],
    [funeral, 6, 6.8],
    [practice, 8.4, 10],
  ] as const) {
    const { count, top } = measure(model)
    t.diagnostic(`${model.name}: ${count} triangles, ${top.toFixed(1)} m`)
    assert.ok(count > 400 && count < 25000, `${model.name}: ${count} triangles`)
    assert.ok(top > low && top < high, `${model.name}: ${top.toFixed(2)} m high`)
  }
})

const stopped = ([x, z]: Vec2, what: string) => assert.equal(streetClear(x, z, size), false, what)
const open = ([x, z]: Vec2, what: string) => assert.equal(streetClear(x, z, size), true, what)

/** Middle of each front door of Rosa Terrace, along the row from the north. */
const doors = ['l', 'r', 'l', 'r', 'l', 'r', 'r', 'l', 'r'].map(
  (side, i) => i * rosa.home + (side === 'l' ? 0.72 : rosa.home - 0.72)
)

test('Walkers reach every door of Rosa Terrace past cars and bins, and stop at its walls', () => {
  for (const [i, x] of doors.entries()) {
    open(rosaPoint(x, -0.6), `door of home ${i + 1}`)
    stopped(rosaPoint(x, 0.4), `inside home ${i + 1}`)
  }
})

test('Cars and walkers pass through the drive under the flats, and towers and steps are solid', () => {
  const { front, south, drive, deep, towers, out, tower } = flats,
    middle = (drive[0] + drive[1]) / 2
  for (let d = -2; d <= deep + 1; d += 0.5) open(front(middle, d), `drive at ${d} m`)
  for (const [a, b] of towers) {
    stopped(front((a + b) / 2, -out / 2), 'tower')
    stopped(front((a + b) / 2, -out - 1), 'steps')
  }
  stopped(south((tower[0] + tower[1]) / 2, -out / 2), 'south tower')
  const [p, q] = areaRail
  stopped([(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], 'railing')
})

test('Both doors of the medical practice are reached between the posts of its verandah', () => {
  for (const x of surgery.doors)
    for (let d = 4; d < surgery.wall - 0.5; d += 0.4) open(surgery.at(x, d), `door at ${x}, ${d.toFixed(1)} m`)
  for (const x of surgeryPosts) stopped(surgery.at(x, surgery.posts), `post at ${x}`)
  for (const [u, d] of surgeryShrubs) stopped(surgery.at(u, d), `shrub at ${u}`)
  stopped(surgery.at(30, surgery.wall + 0.3), 'wall behind the verandah')
})

test('The birch and the lamps of the car park stand off the steps, and the lane stays open', () => {
  const plan = places.get('yorkFlats')!
  const [x, z] = plan.trees![0]
  for (const [a, b] of flats.towers) {
    const [u, v] = flats.front((a + b) / 2, -2.8)
    assert.ok(Math.hypot(u - x, v - z) > 1.6, 'birch in the steps')
  }
  for (const [u, v] of region.roads.find((road) => road.id === 'w50921049')!.points) open([u, v], 'lane')
})
