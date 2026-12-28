import assert from 'node:assert/strict'
import { test } from 'node:test'
import { region } from '../../client/src/geo/region'
import { blockPlans } from '../../client/src/three/regional/homeBlockPlan'
import { toLocal } from '../../client/src/three/regional/homePlan'

test('The Wileman Way glazed screen spans several bays without narrowing the court passage', () => {
  const plan = blockPlans.get('w501347108')!
  const edge = (i: number) => plan.volumes[0].walls.find((w) => w.source.includes(i))!.openings
  const front = edge(0)
  const screen = front.find((o) => o.letter === 'X')!
  const passage = front.find((o) => o.letter === 'T')!
  const above = front.filter((o) => o.floor === 1 && Math.abs(o.x - screen.x) < screen.w / 2)
  assert.ok(above.length > 1 && above.every((o) => o.deep > 0.1 && o.deep < screen.deep))
  assert.ok(screen.x + screen.w / 2 < passage.x - passage.w / 2)
  assert.ok(plan.under.some((floor) => floor.through))
  // The original 2.8 m nominal opening is limited by the bay and its jambs.
  assert.ok(passage.w >= 2.65)
  for (const point of region.roads.find((road) => road.id === 'w1153597166')!.points) {
    const [x] = toLocal(plan.frame, point)
    assert.ok(Math.abs(x - passage.x) + 0.9 < passage.w / 2)
  }
  const east = edge(1).filter((o) => o.letter === 'X')
  assert.ok(east.length > 2 && east.every((o) => o.deep < screen.deep))
})
