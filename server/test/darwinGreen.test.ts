import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Vector3 } from 'three'
import { Kit } from '../../client/src/three/kit'
import { paintBlockPlan } from '../../client/src/three/regional/homeBlockPaint'
import { balconyWide, blockPlans, type BlockPlan } from '../../client/src/three/regional/homeBlockPlan'
import type { Rail } from '../../client/src/three/regional/homeModern'
import { toLocal } from '../../client/src/three/regional/homePlan'

// Inspect the paint before batching. Positions are measured from the plaza face.
function model(plan: BlockPlan, far: boolean, rail: Rail = plan.options.rail!) {
  const [main] = plan.volumes
  const k = new Kit('building')
  paintBlockPlan(k, { ...plan, far, volumes: [{ ...main, options: { ...main.options, rail } }] })
  const panels: number[][] = []
  let seams = 0,
    cost = 0
  k.visitGeometry({
    instance(g, matrix, finish, tint) {
      cost += (g.index ?? g.attributes.position).count / 3
      if (finish !== 'enamel') return
      assert.equal('#' + tint.getHexString(), rail.split(':')[1])
      const { x, y, z } = new Vector3().setFromMatrixPosition(matrix)
      const [u, v] = toLocal(plan.frame, [x, z])
      const size = new Vector3().setFromMatrixScale(matrix)
      panels.push([u, y, -v, size.x, size.y, size.z])
    },
    triangle(_a, _b, _c, finish) {
      cost++
      if (finish === 'enamel') seams++
    },
  })
  return { panels, seams, cost }
}

test('Evolution Court has closed balcony fronts and returns above the shops, simplified at distance', () => {
  for (const id of ['w1072031845', 'w1072031846']) {
    const plan = blockPlans.get(id)!
    const wall = plan.volumes[0].walls.find((w) => w.source.includes(3))!
    const balconies = wall.openings.filter((o) => o.letter === 'B')
    assert.ok(balconies.length >= 9)
    const near = model(plan, false)
    const far = model(plan, true)
    const bars = model(plan, false, '#44877f')
    assert.equal(bars.panels.length, 0)
    assert.ok(near.cost < bars.cost && near.seams > 0)
    assert.equal(far.seams, 0)
    assert.equal(near.panels.length, 3 * far.panels.length)
    const has = (panels: number[][], ...target: number[]) =>
      panels.some((p) => target.every((n, i) => Math.abs(p[i] - n) < 0.001))
    for (const opening of balconies) {
      const { x, level } = opening
      const w = balconyWide(opening)
      const y = level + 0.45
      assert.ok(has(near.panels, x, y, 1.39, w, 1.3, 0.06), id)
      for (const sign of [-1, 1])
        assert.ok(has(near.panels, x + sign * (w / 2 - 0.03), y, 0.68, 1.36, 1.3, 0.06), id)
      assert.ok(has(far.panels, x, y, 0.71, w, 1.3, 1.42), id)
    }
  }
})
