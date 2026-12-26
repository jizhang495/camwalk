import assert from 'node:assert/strict'
import test from 'node:test'
import { homePlans } from '../../client/src/three/regional/homePlan'
import { at, doors, passage } from '../../client/src/three/regional/places/plans/suezNorth'
import { openings } from '../../client/src/three/regional/suburbanHome'
import { streetClear } from '../../client/src/three/streetPlan'
import { walkHeight } from '../../client/src/three/walkHeight'

const open = (s: number, r: number, radius = 0.3) => {
  const [x, z] = at(s, r)
  return streetClear(x, z, radius, false, walkHeight(x, z))
}

test('Walkers can pass the walls at the mouth of Suez Road and enter both back passages', () => {
  const blocked: string[] = []
  for (const side of [-1, 1])
    for (let s = 60; s < 113; s += 0.4)
      if (!open(s, side * 3.8)) blocked.push('pavement ' + side + ' ' + s.toFixed(1))
  const middle = (passage[0] + passage[1]) / 2
  for (let r = 4; r < 16; r += 0.3)
    for (const side of [-1, 1]) if (!open(middle, side * r)) blocked.push('passage ' + side * r)
  assert.deepEqual(blocked, [])
  // The yard doors are shut.
  for (const [a, b] of doors) assert(!open((a + b) / 2, -4.6))
})

test('Every stone doorway of 21 to 41 Suez Road has a round door beside one pair of sashes', () => {
  for (const id of ['w430040748', 'w430040762', 'w430040777', 'w430040790', 'w430040798', 'w132814537'])
    for (const plan of homePlans.get(id)!) {
      const front = plan.main.edges.find((e) => e.face === 'front')!
      const holes = openings(plan, plan.main, front)
      assert.equal(holes.filter((o) => o.kind === 'round' && Math.abs(o.w - 1.04) < 0.01).length, 1, plan.id)
      const low = holes.filter((o) => o.kind === 'window' && o.top < 3)
      assert.equal(low.length, 2, plan.id)
      // The pillar covers the brickwork between them.
      const gap = Math.abs(low[0].x - low[1].x) - low[0].w
      assert(gap > 0.12 && gap < 0.23, plan.id + ' ' + gap)
    }
})
