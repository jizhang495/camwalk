import assert from 'node:assert/strict'
import test from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { homePlans, toWorld } from '../../client/src/three/regional/homePlan'
import { drive, kerbs, lamps, middle, north } from '../../client/src/three/regional/places/plans/yorkStreetWest'
import { parkedCars } from '../../client/src/three/regional/parkingPlan'
import { kerbAt } from '../../client/src/three/regional/sturtonEdges'
import york from '../../client/src/three/regional/streets/w1103282181'

const ways = { w1103282170: middle, w1103282181: north }
/** Metres along a way and to the right of it. */
function local(on: typeof north, [x, z]: Vec2): Vec2 {
  const {
    at: [u, v],
    along: [dx, dz],
  } = on(0, 0)
  return [(x - u) * dx + (z - v) * dz, (z - v) * dx - (x - u) * dz]
}
const fronts = region.buildings.flatMap(({ points }) => points)

test('the moved kerbs leave a pavement in front of every house at the north end', () => {
  for (const [id, on] of Object.entries(ways)) {
    const long = id === 'w1103282170' ? 20.6 : 90
    for (const p of fronts) {
      const [s, r] = local(on, p)
      if (s < 0 || s > long || Math.abs(r) > 7) continue
      const side = r > 0 ? 1 : -1
      const clear = Math.abs(r) - kerbAt(kerbs[id][side], s)
      assert.ok(
        clear > (s < 4 && side > 0 ? 0.6 : 1),
        `${id}: ${clear.toFixed(2)} m of pavement at ${s.toFixed(1)}`
      )
    }
  }
})

test('parked cars stand at the west kerb, off the drive, with room to pass', () => {
  const cars = parkedCars.filter((car) => car.way === 'w1103282181')
  assert.equal(cars.length, york.parking.length)
  for (const { centre } of cars) {
    const [s, r] = local(north, centre)
    const west = kerbAt(kerbs.w1103282181[-1], s)
    assert.ok(-r + 0.905 < west - 0.05, 'a car on the pavement at ' + s)
    assert.ok(r + -0.905 > -west, 'a car beyond the kerb at ' + s)
    assert.ok(kerbAt(kerbs.w1103282181[1], s) - (r + 0.905) > 3, 'a narrow road at ' + s)
    assert.ok(s + 2.2 < drive[0] || s - 2.2 > drive[1], 'a car in the drive at ' + s)
  }
})

test('no lamp stands before a door', () => {
  const homes = york.homes.flatMap((row) => row.homes.flatMap(([id]) => homePlans.get(id) ?? []))
  assert.equal(homes.length, 71 + 6)
  for (const { at } of lamps)
    for (const plan of homes) {
      const [x, z] = toWorld(plan.frame, [plan.door, 0])
      assert.ok(Math.hypot(at[0] - x, at[1] - z) > 0.75, `${plan.id}: a lamp before the door`)
    }
})
