import assert from 'node:assert/strict'
import { test } from 'node:test'
import { region } from '../../client/src/geo/region'
import { regionalTreePoint } from '../../client/src/geo/centreTrees'
import plan from '../../client/src/three/regional/places/plans/newnhamGarden'
import { inPlan, beds as cloughBeds } from '../../client/src/three/regional/cloughPlan'
import { beds, front } from '../../client/src/three/regional/kennedyPlan'
import { cars } from '../../client/src/three/regional/franklinPlan'
import { frameAt } from '../../client/src/three/regional/solidSpans'
import { streetClear } from '../../client/src/three/streetPlan'
import type { Vec2 } from '../../client/src/geo'

// The survey shows these without a mapped tree beside them.
const added = 6
test('Each tree with a size takes the place of a mapped one', () => {
  const mapped = region.trees.map(regionalTreePoint)
  const alone = plan.trees.filter(([x, z]) => !mapped.some(([a, b]) => Math.hypot(a - x, b - z) < 1.2))
  assert.equal(alone.length, added, alone.map(([x, z]) => `${x}, ${z}`).join(' · '))
  // A second stem close by would be the plain tree beside its own copy.
  for (const [x, z] of plan.trees) {
    const near = mapped.filter(([a, b]) => Math.hypot(a - x, b - z) < 3)
    assert.ok(near.length < 2, `two trees at ${x}, ${z}`)
  }
})

test('Gravel paths of the garden stay open', () => {
  const ways = region.roads.filter((r) => (plan.ways as string[]).includes(r.id.split('.')[0]))
  assert.ok(ways.length >= plan.ways.length)
  for (const { id, points } of ways)
    points.slice(1).forEach(([x, z], i) => {
      const [a, b] = points[i],
        n = Math.ceil(Math.hypot(x - a, z - b))
      // The last metre of a path may end at a door.
      for (let j = 1; j < n; j++) {
        const p: Vec2 = [a + ((x - a) * j) / n, b + ((z - b) * j) / n]
        assert.ok(streetClear(...p, 0.33), `${id} is closed at ${p.map((v) => v.toFixed(1)).join(', ')}`)
      }
    })
})

test('People go round the borders and reach the garden doors', () => {
  const kennedy = frameAt(front.at, front.turn)
  const tall = beds.filter(([, , mix]) => mix !== 'lavender')
  for (const [[u0, v0], [u1, v1]] of tall)
    assert.ok(!streetClear(...kennedy((u0 + u1) / 2, (v0 + v1) / 2), 0.33), `border at ${u0}`)
  for (const [[u0, v0], [u1, v1]] of cloughBeds)
    assert.ok(!streetClear(...inPlan((u0 + u1) / 2, (v0 + v1) / 2), 0.33), `border at ${u0}`)
  // Between the lawn border and the house, then to both French windows.
  for (let u = 10.4; u < 18.6; u += 0.4) assert.ok(streetClear(...kennedy(u, 3.4), 0.33), `closed at ${u.toFixed(1)}`)
  // Under the white oriel to the garden door of Clough Hall.
  for (const z of [431.3, 432.4, 433.5]) assert.ok(streetClear(-733.5, z, 0.33), `the garden door is closed at ${z}`)
})

test('Cars on Newnham Walk leave the pavement and the road open', () => {
  const bays = cars.filter(({ at }) => at[1] > 480)
  assert.equal(bays.length, 5)
  for (const { at, yaw } of bays) {
    const beside = frameAt(at, yaw)
    for (const v of [-2, 0, 2]) {
      // The car faces east, so U runs to the south: the pavement is 1.8 m north of its middle.
      assert.ok(streetClear(...beside(1.75, v), 0.33) && streetClear(...beside(-1.75, v), 0.33), `closed at ${at}`)
      assert.ok(streetClear(...beside(-3.4, v), 0.8), `no room to drive past ${at}`)
    }
  }
})
