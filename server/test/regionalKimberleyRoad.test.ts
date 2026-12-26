import assert from 'node:assert/strict'
import { test } from 'node:test'
import { walkingRoute } from '../../client/src/geo/walkingRoute'
import { homePlans } from '../../client/src/three/regional/homePlan'
import { at, cars, edges, lineAt } from '../../client/src/three/regional/places/plans/kimberleyRoad'
import { studies } from '../../client/src/three/regional/streetStudies'
import { streetClear } from '../../client/src/three/streetPlan'
import { walkHeight } from '../../client/src/three/walkHeight'

const free = (x: number, z: number, r: number) => streetClear(x, z, r, false, walkHeight(x, z))
const rows = studies.get('w3994644')!.homes!

test('Kimberley Road has all 45 homes of its east side', () => {
  const plans = rows.flatMap((row) => row.homes.map(([id]) => homePlans.get(id)!)).flat()
  assert.equal(plans.length, 45)
  // The long terrace at the south end has one ridge, though the ground falls away.
  const terrace = plans.slice(27)
  assert.equal(terrace.length, 18)
  assert.ok(terrace.every((p) => Math.abs(p.datum + p.ridge - terrace[0].datum - terrace[0].ridge) < 0.01))
})

test('Both pavements of Kimberley Road can be walked between the junctions', () => {
  const sides = [
    [edges.east, edges.eastWall],
    [edges.west, edges.westWall],
  ] as const
  for (const [from, to] of [
    [6, 176],
    [189, 259],
  ])
    for (const [kerb, wall] of sides)
      for (let s = from; s <= to; s += 0.5) {
        const a = lineAt(kerb, s),
          b = lineAt(wall, s)
        const open = [0.25, 0.35, 0.45, 0.55, 0.65, 0.75, 0.85].some((t) =>
          free(...at(s, a + (b - a) * t), 0.35)
        )
        assert.ok(open, `${kerb === edges.east ? 'East' : 'West'} side at ${at(s, b).map((v) => v.toFixed(1))}`)
      }
})

test('Parked cars stand inside the kerbs and leave one lane', () => {
  for (const { at: centre, towards, scale } of cars) {
    let best = Infinity,
      s = 0
    for (let t = 0; t < 275; t += 0.25) {
      const [x, z] = at(t, 0),
        d = Math.hypot(x - centre[0], z - centre[1])
      if (d < best) [best, s] = [d, t]
    }
    const side = centre[0] > at(s, 0)[0] ? 1 : -1
    const kerb = Math.abs(lineAt(side > 0 ? edges.east : edges.west, s))
    assert.ok(
      best + 0.95 < kerb && best + 1.2 > kerb - 0.2,
      `${centre} is ${(kerb - best).toFixed(2)} m from its kerb`
    )
    for (const other of cars)
      if (other.at !== centre) {
        const gap = Math.hypot(other.at[0] - centre[0], other.at[1] - centre[1])
        const along = Math.abs((other.at[0] - centre[0]) * towards[0] + (other.at[1] - centre[1]) * towards[1])
        assert.ok(gap > 4.5 || along < 4.4, `${centre} touches ${other.at}`)
        if (along < 4) assert.ok(gap - 1.9 > 3, `${centre} closes the lane with ${other.at}`)
        assert.ok(scale <= 1)
      }
  }
  assert.ok(walkingRoute(at(6, 0), at(262, 0)).length)
})
