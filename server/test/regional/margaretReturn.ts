import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Feature, Vec2 } from '../../../client/src/geo'
import { Kit } from '../../../client/src/three/kit'
import { radius } from '../../../client/src/three/motor'
import { homePlans, toWorld } from '../../../client/src/three/regional/homePlan'
import gardens from '../../../client/src/three/regional/places/margaretNorth'
import street from '../../../client/src/three/regional/places/margaretRoad'
import { at36, at40, drive } from '../../../client/src/three/regional/places/plans/margaretNorth'
import { length, occupies, streetClear } from '../../../client/src/three/streetPlan'
import { walkHeight } from '../../../client/src/three/walkHeight'

test("St Margaret's Road has a clear walk from the shared garage to the door beside the lawn", () => {
  const home = homePlans.get('w172912828')![0]
  const paving: Feature[] = home.garden!.paving.map((ring) => ({
    id: home.id,
    tags: {},
    points: ring.map((p) => toWorld(home.frame, p)),
  }))
  const k = new Kit()
  k.tri = (a, b, c, finish) => {
    if (finish.startsWith('asphalt:') || finish.startsWith('flags:'))
      paving.push({ id: finish, tags: {}, points: [a, b, c].map(([x, , z]) => [x, z]) })
  }
  for (const painter of [street, gardens]) for (const _ of painter.paint!(k) ?? []);
  const paved = ([x, z]: Vec2) => paving.some((f) => occupies(x, z, f, 1e-6))
  assert.ok(!paved(at36(0, 4.2)), 'keep the lawn in front of No. 36')

  // From the service lane, across the shared drive and round the garage corner.
  const line = [
    drive(19.35, 0.1),
    drive(19.3, 1.75),
    at40(-7.5, -3.55),
    at40(-8.47, -4.34),
    at40(-12.15, -5.13),
    toWorld(home.frame, [home.door, -0.68]),
  ]
  for (const [i, end] of line.slice(1).entries()) {
    const from = line[i]
    const steps = Math.ceil(length(from, end) / 0.04)
    for (let j = 0; j <= steps; ++j) {
      const x = from[0] + ((end[0] - from[0]) * j) / steps
      const z = from[1] + ((end[1] - from[1]) * j) / steps
      assert.ok(streetClear(x, z, radius, false, walkHeight(x, z)), 'blocked at ' + [x, z])
      for (const r of [-radius, 0, radius]) {
        assert.ok(paved([x + r, z]) && paved([x, z + r]), 'paving ends at ' + [x, z])
      }
    }
  }
})
