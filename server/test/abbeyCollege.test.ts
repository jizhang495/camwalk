import assert from 'node:assert/strict'
import { test } from 'node:test'
import abbey from '../../client/src/three/blocks/w193384096'
import type { Kit } from '../../client/src/three/kit'
import { blockPlans, type Wall } from '../../client/src/three/regional/homeBlockPlan'

test('Abbey College keeps the two screens on each west projection clear of the recessed windows', () => {
  const plan = blockPlans.get(abbey.id)!
  const edges: number[] = []
  let wall: Wall
  let centre: number
  let areas: number[]
  const kit: Pick<Kit, 'at' | 'box' | 'tri'> = {
    at(x, _y, z, yaw, draw) {
      assert.ok(Math.sin(yaw) < -0.9, 'faces the busway')
      const edge = plan.site.points.findIndex(([a, b]) => a === x && b === z)
      edges.push(edge)
      wall = plan.volumes[0].walls.find((w) => w.source.includes(edge))!
      const surround = wall.patches.find((p) => p.finish.startsWith('render:'))!
      centre = (surround.x0 + surround.x1) / 2
      assert.ok(Math.abs(surround.x1 - surround.x0 - 15.72) < 0.1)
      assert.equal(wall.openings.filter((o) => o.letter === 'n').length, 7)
      for (const floor of [1, 2, 3])
        assert.equal(wall.openings.filter((o) => o.letter === 'w' && o.floor === floor).length, 6)
      areas = [0, 0]
      draw()
      // Roughly 4.6 × 7.7 m per screen, less the nine openings.
      assert.ok(areas.every((area) => area > 21 && area < 24))
    },
    box() {},
    tri(a, b, c, tint) {
      if (!tint.startsWith('enamel:')) return
      const [l, low] = a
      const [r, high] = [b[0], c[1]]
      const area = ((b[0] - l) * (high - low) - (b[1] - low) * (c[0] - l)) / 2
      assert.ok(area > 0 && a[2] > 0.02)
      assert.ok(r < centre || l > centre, 'the central white pier remains visible')
      areas[r < centre ? 0 : 1] += area
      for (const o of wall.openings)
        assert.ok(r <= o.x - o.w / 2 || l >= o.x + o.w / 2 || low >= o.top || high <= o.low)
    },
  }
  abbey.extra(kit as Kit, plan.site)
  assert.deepEqual(edges, [12, 16])
})
