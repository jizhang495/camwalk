import assert from 'node:assert/strict'
import { test } from 'node:test'
import { region } from '../../client/src/geo/region'
import { Kit } from '../../client/src/three/kit'
import { blockPlans } from '../../client/src/three/regional/homeBlockPlan'
import { toLocal } from '../../client/src/three/regional/homePlan'
import { eastShopfronts } from '../../client/src/three/regional/places/wilemanWay'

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
  // The clinic and studio have their own glass behind the bronze piers.
  // A second, generic screen here would obscure both interiors.
  assert.ok(!edge(1).some((o) => o.letter === 'X'))
  const k = new Kit()
  const glass = new Map<number, number>()
  k.sign = () => {}
  k.tri = (a, b, c, finish) => {
    if (!finish.startsWith('plateGlass:')) return
    const x = Math.min(a[0], b[0], c[0])
    glass.set(x, -a[2])
  }
  eastShopfronts(k)
  const depths = [...glass.values()]
  assert.equal(depths.filter((d) => d > 0 && d < screen.deep).length, 4, 'Display windows')
  assert.equal(depths.filter((d) => d > screen.deep).length, 2, 'Recessed entrances')
})
