import assert from 'node:assert/strict'
import { test } from 'node:test'
import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { distance } from '../../client/src/geo/walkingRoute'
import { foundationLevel } from '../../client/src/three/foundations'
import { Kit, rigid } from '../../client/src/three/kit'
import {
  cars,
  hallPlan,
  little,
  littleCorners,
  mitchell,
  mitchellCorners,
  parkTrees,
  ramp,
  rampFloors,
  rampLevel,
  terraceLevel,
} from '../../client/src/three/regional/sidgwickHallsPlan'
import { streetClear } from '../../client/src/three/streetPlan'
import { walkHeight } from '../../client/src/three/walkHeight'
import { inside } from './homeChecks'
import { capsule, land, motor, openCity, player, world } from './walkWorld'

openCity()
const site = (id: string) => region.buildings.find((b) => b.id === id)!

/** Walk along a line on the floor and stop when it is blocked. */
function stroll(line: Vec2[], about: string) {
  const { p } = land(line[0])
  for (const [u, v] of line.slice(1)) {
    const steps = Math.ceil((distance([p.x, p.z], [u, v]) / 1.6) * 60)
    for (let n = steps; n > 0; n--) {
      motor.move(player, capsule, p, ((u - p.x) / n) * 60, ((v - p.z) / n) * 60, false)
      world.step()
      const gap = p.y - walkHeight(p.x, p.z)
      assert.ok(Math.abs(gap) < 0.15, `${about} is ${gap} m off the floor at ${p.x},${p.z}`)
    }
    assert.ok(distance([p.x, p.z], [u, v]) < 0.2, `${about} stops at ${p.x},${p.z}`)
  }
}

class Meter extends Kit {
  triangles = 0
  constructor(readonly id: string) {
    super()
  }
  private check(values: number[], count: number) {
    assert.ok(values.every(Number.isFinite), this.id + ' has ' + values.join())
    this.triangles += count
  }
  override tri(...args: Parameters<Kit['tri']>) {
    this.check([args[0], args[1], args[2], args[4] ?? []].flat(2), 1)
    return super.tri(...args)
  }
  override box(...args: Parameters<Kit['box']>) {
    this.check(args.slice(0, 6) as number[], 12)
    assert.ok(
      (args.slice(3, 6) as number[]).every((n) => n > 0),
      this.id + ' has an empty box ' + args.join()
    )
    return super.box(...args)
  }
  override cyl(...args: Parameters<Kit['cyl']>) {
    this.check(args.slice(0, 6) as number[], (args[7] ?? 12) * 4)
    return super.cyl(...args)
  }
  override rod(...args: Parameters<Kit['rod']>) {
    this.check(args.slice(0, 7) as number[], (args[8] ?? 8) * 4)
    return super.rod(...args)
  }
}

test('Both halls are finite and stay within their budgets', async () => {
  for (const [id, budget] of [
    [mitchell, 60000],
    [little, 25000],
  ] as const) {
    const { default: model } = await import(`../../client/src/three/blocks/${id}.ts`),
      k = new Meter(id)
    rigid(k, foundationLevel(site(id)), () => assert.ok(model.mass(k, site(id))))
    assert.ok(k.triangles > 2000 && k.triangles < budget, id + ' has ' + k.triangles)
  }
})

test('The plans keep to the mapped outlines', () => {
  const near = (p: Vec2, id: string) => Math.min(...site(id).points.map((q) => distance(hallPlan(...p), q)))
  for (const side of [mitchellCorners.east, mitchellCorners.west])
    for (const corner of ['s', 'se', 'e', 'ne'] as const) assert.ok(near(side[corner], mitchell) < 0.35, corner)
  for (const p of littleCorners) assert.ok(near(p, little) < 0.35, p.join())
})

test('The ramp faces up and joins the terrace to the car park', () => {
  for (const { corners } of rampFloors) {
    const area = corners.reduce((sum, [x, , z], i) => {
      const [u, , v] = corners[(i + 1) % 4]
      return sum + z * u - x * v
    }, 0)
    assert.ok(area > 0.5)
  }
  const u = (ramp.west + ramp.east) / 2,
    foot = hallPlan(u, ramp.foot)
  assert.equal(rampLevel(u, ramp.head), terraceLevel)
  assert.ok(Math.abs(rampLevel(u, ramp.foot) - terrainHeight(...foot)) < 0.05)
})

test('People walk the ramp both ways, past the porch and between the parked cars', () => {
  const slope = [70.2, 72, 80, 83].map((v) => hallPlan((ramp.west + ramp.east) / 2, v))
  stroll(slope, 'The ramp down')
  stroll(slope.slice().reverse(), 'The ramp up')
  stroll(
    [
      [76.6, 58.6],
      [76.6, 64.3],
      [81, 64.3],
      [87.6, 64.3],
    ].map(([u, v]) => hallPlan(u, v)),
    'Under the canopy'
  )
  stroll(
    [
      [44.6, 82],
      [44.6, 104],
      [30, 102.5],
      [18.5, 100.5],
    ].map(([u, v]) => hallPlan(u, v)),
    'The car park'
  )
})

test('Cars and trees stand clear of buildings', () => {
  for (const [u, v] of [...cars.map(([u, v]): Vec2 => [u, v]), ...parkTrees]) {
    const p = hallPlan(u, v)
    for (const b of region.buildings)
      if (distance(b.points[0], p) < 60) assert.ok(!inside(p, b.points), `${u},${v} stands in ${b.id}`)
  }
  assert.ok(streetClear(...hallPlan(82, 64.2)), 'The doors of Little Hall are blocked')
  assert.ok(streetClear(...hallPlan(26, 58.4)), 'The doors of Lady Mitchell Hall are blocked')
})
