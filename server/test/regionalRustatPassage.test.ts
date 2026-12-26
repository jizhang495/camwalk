import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Raycaster, Texture, TextureLoader, Vector3 } from 'three'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { build, disposeGroup } from '../../client/src/three/kit'
import { clearance, radius } from '../../client/src/three/motor'
import { paintBlockPlan } from '../../client/src/three/regional/homeBlockPaint'
import { along, blockPlans, openFloorOf, within } from '../../client/src/three/regional/homeBlockPlan'
import { toWorld } from '../../client/src/three/regional/homePlan'
import { length, streetClear } from '../../client/src/three/streetPlan'
import { walkHeight } from '../../client/src/three/walkHeight'

const mix = (a: Vec2, b: Vec2, t: number): Vec2 => [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]

test('The Rustat Avenue mews drive clears the deeper jamb in both directions', () => {
  const [a, b] = region.roads.find((f) => f.id === 'w888266085')!.points
  const d = length(a, b)
  // Include both starting pins and the approach beyond each wall.
  for (const offset of [-0.3, 0, 0.3]) {
    const n = Math.ceil(d / 0.02)
    for (let i = -50; i <= n + 50; i++) {
      const [x, z] = mix(a, b, i / n)
      const p: Vec2 = [x - (offset * (b[1] - a[1])) / d, z + (offset * (b[0] - a[0])) / d]
      assert.ok(streetClear(...p, radius + clearance, false, walkHeight(...p)), 'blocked at ' + p)
    }
  }
})

test('The Rustat passage lining meets both openings and leaves four solid piers', (t) => {
  const plan = blockPlans.get('w888266087')!
  const floor = openFloorOf(plan)!
  const jambs = (edge: number, letter: string) => {
    const wall = plan.volumes[0].walls.find((w) => w.source.includes(edge))!
    const o = wall.openings.find((o) => o.letter === letter && !o.floor)!
    assert.equal(o.w, 4.85)
    return [-1, 1].map((s) => toWorld(plan.frame, along(wall, o.x + (s * o.w) / 2)))
  }
  const front = jambs(3, 'T'),
    back = jambs(1, 'O').reverse()
  t.mock.method(TextureLoader.prototype, 'load', () => new Texture())
  const house = build((k) => k.place(plan.datum, () => paintBlockPlan(k, plan)))
  t.after(() => disposeGroup(house))
  house.updateMatrixWorld()
  const eye = ([x, z]: Vec2) => new Vector3(x, plan.datum + 1.6, z)
  // At the rear, the soffit ends at the wall on both the short and the
  // long side. A single centre depth left an overhang and a missing strip.
  for (const k of [0.15, 0.85]) {
    const a = mix(front[0], front[1], k)
    const b = mix(back[0], back[1], k)
    const covered = (f: number) =>
      new Raycaster(eye(mix(a, b, f)), new Vector3(0, 1, 0), 0, 1.5).intersectObject(house).length > 0
    assert.ok(covered(0.99) && !covered(1.01), 'wrong soffit depth near ' + b)
  }
  // A section just inside either wall should touch the lining precisely
  // where the floor becomes solid, even at the slanted rear opening.
  for (const f of [0.01, 0.99]) {
    const [l, r] = front.map((p, i) => mix(p, back[i], f))
    const centre = mix(l, r, 0.5)
    const start = eye(centre)
    for (const end of [l, r]) {
      const direction = eye(end).sub(start).normalize()
      const hit = new Raycaster(start, direction, 0, 3).intersectObject(house)[0]
      assert.ok(hit && hit.point.distanceTo(eye(end)) < 0.003, 'missing reveal at ' + end)
      const solid = (k: number) => floor.solid.some((ring) => within(mix(centre, end, k), ring))
      assert.ok(!solid(0.95) && solid(1.05), 'wrong pier at ' + end)
    }
  }
})
