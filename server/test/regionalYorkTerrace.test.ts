import assert from 'node:assert/strict'
import test from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { homePlans, toWorld } from '../../client/src/three/regional/homePlan'
import {
  gate,
  kerbs,
  lamp,
  line,
  shrubs,
  wall,
  wallEnd,
} from '../../client/src/three/regional/places/plans/yorkTerrace'
import { parkedCars } from '../../client/src/three/regional/parkingPlan'
import { backAt, kerbAt } from '../../client/src/three/regional/sturtonEdges'
import { streetClear } from '../../client/src/three/streetPlan'
import street from '../../client/src/three/regional/streets/w3987067'

const {
  at: [x0, z0],
  along: [dx, dz],
} = line(0, 0)
/** Metres along York Terrace and to the right of it, which is east. */
const local = ([x, z]: Vec2): Vec2 => [(x - x0) * dx + (z - z0) * dz, (z - z0) * dx - (x - x0) * dz]
const homes = street.homes.flatMap((row) => row.homes.flatMap(([id]) => homePlans.get(id) ?? []))
const doors = homes
  .filter((plan) => !('road' in plan.options && plan.options.road) && plan.options.doorStyle !== 'garage')
  .map((plan) => ({ id: plan.id, at: toWorld(plan.frame, [plan.door, 0]) }))
  .filter(({ at }) => Math.abs(local(at)[1]) < 7)

test('every door of York Terrace opens on a pavement', () => {
  assert.equal(doors.length, 22 + 7 + 7)
  for (const { id, at } of doors) {
    const [s, r] = local(at),
      side = r > 0 ? 1 : -1
    const clear = Math.abs(r) - kerbAt(kerbs[side], s)
    assert.ok(clear > 0.85, `${id}: ${clear.toFixed(2)} m of pavement`)
    // The paving runs up to the walls, but not to the fronts behind beds.
    if (Math.abs(r) < 5) assert.ok(backAt(kerbs[side], s) > Math.abs(r) + 0.01, id + ': grass at the wall')
  }
})

test('cars stand at the east kerb, off the pavement and clear of the doors', () => {
  const cars = parkedCars.filter((car) => car.way === 'w3987067')
  assert.equal(cars.length, street.parking.length)
  for (const { centre } of cars) {
    const [s, r] = local(centre)
    assert.ok(r + 0.905 < kerbAt(kerbs[1], s), 'a car on the pavement at ' + s)
    assert.ok(r - 0.905 + kerbAt(kerbs[-1], s) > 2, 'no way past the car at ' + s)
    for (const { id, at } of doors)
      if (local(at)[1] > 0) assert.ok(Math.abs(local(at)[0] - s) > 2.3, id + ': a car before the door')
  }
  assert.ok(doors.every(({ at }) => Math.hypot(at[0] - lamp.at[0], at[1] - lamp.at[1]) > 1))
})

test('the garden wall, its gate and the shrubs stop a walker, and the doors stay free', () => {
  for (const [a, b] of [wall, gate, wallEnd])
    for (const t of [0.05, 0.5, 0.95])
      assert.ok(!streetClear(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, 0.33))
  for (const { at } of shrubs) assert.ok(!streetClear(...at, 0.33), 'a shrub to walk through at ' + at)
  for (const { id, at } of doors) {
    const [s, r] = local(at)
    assert.ok(streetClear(...line(s, r - Math.sign(r) * 0.6).at, 0.33), id + ': no room before the door')
  }
})
