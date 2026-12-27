import assert from 'node:assert/strict'
import { test } from 'node:test'
import { region } from '../../client/src/geo/region'
import plan, { posts } from '../../client/src/three/regional/places/plans/storeysWayHomes'
import { footWidth, roadSection } from '../../client/src/three/regional/roadSection'
import { length, streetClear } from '../../client/src/three/streetPlan'

test("The rail and gate at No. 74 stand behind the full width of the Storey's Way pavement", () => {
  const street = region.roads.find((way) => way.id === 'w4195849')!
  const { point, d, half } = roadSection(street, 4)
  const radius = footWidth(street) / 2
  for (let s = 52; s <= 68; s += 0.2) {
    const [x, , z] = point(s / d, -half - radius, 0)
    assert.ok(streetClear(x, z, radius), `pavement at ${x}, ${z}`)
  }
  const [, [a, b]] = plan.walls.find(([id]) => id === 'rail-74')!
  assert.ok(!streetClear((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0.01))
  for (const post of posts) assert.ok(!streetClear(...post, 0.01))

  // Turn from the pavement onto the gravel past the open leaf.
  const [[x, z], [u, v]] = posts
  const span = length(posts[0], posts[1])
  const dx = (v - z) / span,
    dz = (x - u) / span
  for (let t = -1; t <= 2; t += 0.2) assert.ok(streetClear((x + u) / 2 + dx * t, (z + v) / 2 + dz * t, 0.42))
})
