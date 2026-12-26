import assert from 'node:assert/strict'
import { test } from 'node:test'
import { region } from '../../../client/src/geo/region'
import { homePlans, toWorld } from '../../../client/src/three/regional/homePlan'
import { footWidth, roadSection } from '../../../client/src/three/regional/roadSection'
import { streetClear } from '../../../client/src/three/streetPlan'

// Measure from the fitted kerb, including every bend and both ends of each section.
function checkWalk(id: string, segments: number[], side: -1 | 1, fraction = 0.5) {
  const way = region.roads.find((f) => f.id === id)!
  for (const i of segments) {
    const { d, point, half, bends } = roadSection(way, i)
    const offset = side * (half + footWidth(way) * fraction)
    const steps = Math.ceil(d / 0.2)
    const samples = Array.from({ length: steps + 1 }, (_, j) => j / steps)
    for (const t of samples.concat(bends ?? [])) {
      const [x, , z] = point(t, offset, 0)
      assert.ok(streetClear(x, z, 0.33), [id, i, side, x, z].join())
    }
  }
}

test('Both Mawson Road walks clear the old terraces north of the bend', () => {
  checkWalk('w143954794', [5, 6, 7], -1)
  checkWalk('w143954794', [4, 5, 6, 7], 1)
})

test("The east walk on French's Road passes the corner pub and numbers 12–26", () => {
  // Walk on the house side of the lamp by the terrace.
  checkWalk('w4076027', [1, 2], 1, 0.62)
})

test('The two shared terrace outlines open up to each door and stop at the real front', () => {
  for (const [id, count] of [
    ['w134835378', 4],
    ['w167062608', 8],
  ] as const) {
    const site = region.buildings.find((f) => f.id === id)!
    const [x, z] = site.points[0]
    const homes = homePlans
      .near({ west: x - 1, east: x + 1, north: z - 1, south: z + 1 })
      .filter((p) => p.site === site)
    assert.equal(homes.length, count, id)
    for (const { id, door, frame } of homes) {
      assert.ok(streetClear(...toWorld(frame, [door, -0.5]), 0.33), id)
      assert.equal(streetClear(...toWorld(frame, [door, 0.2]), 0.1), false, id)
    }
  }
})
