import assert from 'node:assert/strict'
import { test } from 'node:test'
import { region } from '../../client/src/geo/region'
import { Kit } from '../../client/src/three/kit'
import empress from '../../client/src/three/blocks/w133626688'
import mill191 from '../../client/src/three/blocks/w129700122'
import mill195 from '../../client/src/three/blocks/w129700126'
import mill197 from '../../client/src/three/blocks/w129700125'
import flatsModel from '../../client/src/three/blocks/w133631864'
import type { BuildingDetail } from '../../client/src/three/blocks/types'
import { streetClear } from '../../client/src/three/streetPlan'
import { before } from '../../client/src/three/regional/sturtonCornersPlan'
import {
  cut,
  empress as plan,
  empressFront,
  flats,
  flatsFront,
} from '../../client/src/three/regional/thodayCornersPlan'

/** Counts triangles and finds the highest painted point. */
function measure(model: BuildingDetail) {
  const k = new Kit('district'),
    site = region.buildings.find((b) => b.id === model.id)!
  let count = 0,
    top = -Infinity,
    level = 0
  const reach = (y: number) => {
    assert.ok(Number.isFinite(y))
    top = Math.max(top, level + y)
  }
  const add = (n: number, y: number, rest: number[]) => {
    assert.ok(rest.every(Number.isFinite), model.name)
    reach(y)
    count += n
  }
  k.at = (x, y, z, yaw, paint) => {
    assert.ok([x, y, z, yaw].every(Number.isFinite))
    level += y
    paint()
    level -= y
  }
  k.place = (_level, paint) => paint()
  k.absolute = (paint) => paint()
  k.ground = () => 0
  k.box = (x, y, z, w, h, d) => {
    assert.ok(Math.min(w, h, d) > 0, `${model.name}: ${[x, y, z, w, h, d]}`)
    add(12, y + h / 2, [x, z])
  }
  k.cyl = (x, y, z, a, b, h, _tint, n = 12) => add(4 * n, y + h / 2, [x, z, a, b])
  k.rod = (x, y, z, X, Y, Z, r, _tint, n = 8) => add(4 * n, Math.max(y, Y), [x, z, X, Z, r])
  k.ball = (x, y, z, a, b, d) => add(80, y + b, [x, z, a, d])
  k.tri = (a, b, c) => add(1, Math.max(a[1], b[1], c[1]), [...a, ...b, ...c])
  k.convexGround = (points) => add(points.length, 0, points.flat())
  k.groundWall = () => {}
  k.sign = () => {}
  k.mountSign = () => {
    count += 2
  }
  assert.ok(model.mass?.(k, site))
  return { count, top }
}

test('the corner buildings of Thoday Street have their heights and stay light', () => {
  for (const [model, top, limit] of [
    [empress, 11.5, 25000],
    [mill191, 7.9, 25000],
    [mill195, 8.7, 25000],
    [mill197, 9.6, 25000],
    [flatsModel, 8.7, 25000],
  ] as [BuildingDetail, number, number][]) {
    const m = measure(model)
    assert.ok(Math.abs(m.top - top) < 0.35, `${model.name}: top ${m.top.toFixed(2)}`)
    assert.ok(m.count < limit, `${model.name}: ${m.count} triangles`)
  }
})

test('walkers stop at the drawn walls and can use the ground beside them', () => {
  const clear = (p: [number, number]) => streetClear(...p, 0.33)
  const pub = (x: number, z: number) => clear(before(empressFront, [x, z]))
  // The low end with its door, and the boards of the yard.
  assert.ok(!pub(plan.south - 0.05, -9.9) && pub(plan.south + 0.5, -9.9))
  assert.ok(!pub(12, -10.5) && pub(12, -11.6))
  assert.ok(!pub(plan.fence[0][0], -15) && pub(plan.fence[0][0] - 1, -15))
  // The flats reach the back of 191, where the map has a gap.
  const flat = (x: number, z: number) => clear(before(flatsFront, [x, z]))
  for (const x of [1, 6, 11, 15.8, 18, 20.5]) {
    assert.ok(!flat(x, -0.1), `front ${x}`)
    assert.ok(flat(x, 0.45), `pavement ${x}`)
  }
  assert.ok(!flat(10, -flats.deep + 0.1) && flat(10, -flats.deep - 1))
  // The corner under the boards of 191 stays open as far as the door.
  assert.ok(
    clear(
      before(
        [
          [1952.4, 736.6],
          [1963.7, 741],
        ],
        [0.05, -0.05]
      )
    )
  )
  assert.ok(cut.thoday > 0.8)
})
