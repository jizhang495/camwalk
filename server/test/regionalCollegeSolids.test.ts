import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { chapelAt, plan } from '../../client/src/three/regional/johnsChapelPlan'
import { cutEnds } from '../../client/src/three/regional/jesusPassagePlan'
import { bedShrubs, goldConifer } from '../../client/src/three/regional/jesusCourtsPlan'
import { chapterHouse, northShrubs } from '../../client/src/three/regional/jesusPlan'
import { bedHedge, inGarden, wallYews } from '../../client/src/three/regional/littleTrinityPlan'
import { frameOf } from '../../client/src/three/regional/solidSpans'
import { courtBays, hallBay } from '../../client/src/three/regional/wesleyRangesPlan'
import { streetClear } from '../../client/src/three/streetPlan'

// Parts of the colleges that stand outside the mapped outlines. Each was once
// drawn without anything to stop a walker.
const ring = (id: string) => region.buildings.find((b) => b.id === id)!.points
const stops = (what: string, places: Vec2[], r = 0.2) => {
  for (const p of places) assert.ok(!streetClear(...p, r), `${what} is open at ${p.map((v) => v.toFixed(1))}`)
}
const leaves = (what: string, places: Vec2[], r = 0.33) => {
  for (const p of places) assert.ok(streetClear(...p, r), `${what} is shut at ${p.map((v) => v.toFixed(1))}`)
}

test('Drawn walls and railings of Jesus College and its neighbours stop walkers', () => {
  const [a, b] = cutEnds(ring('w161063746')),
    corner = frameOf(a, b)
  stops('the cut corner', [corner(-1, -0.1), corner(0, -0.6), corner(1, -0.1)])
  leaves('Chapel Court', [corner(-1, 0.5), corner(1, 0.5)])

  const rail = frameOf(chapterHouse.a, chapterHouse.b)
  stops(
    'the chapter house',
    [-3, 0, 3].map((u) => rail(u, chapterHouse.out)),
    0
  )
  leaves(
    'the east walk',
    [-3, 0, 3].map((u) => rail(u, chapterHouse.out + 0.5))
  )
  stops(
    'a border',
    [...northShrubs, goldConifer, ...bedShrubs].map((s) => s.at)
  )

  const p = ring('w329732238')
  for (const [i, bays] of [
    [14, courtBays],
    [10, [hallBay]],
  ] as const) {
    const w = Math.hypot(p[i + 1][0] - p[i][0], p[i + 1][1] - p[i][1]),
      at = frameOf(p[i], p[i + 1])
    for (const x of bays) {
      stops('a stone bay', [at(x - w / 2 - 1, 0.5), at(x - w / 2, 0.5), at(x - w / 2 + 1, 0.5)], 0)
      leaves('West Court', [at(x - w / 2, 1)])
    }
  }
  stops('the bed of Little Trinity', [
    ...wallYews.map(([u, v]) => inGarden(u, v)),
    ...bedHedge.line.map(([u, v]) => inGarden(u, v)),
  ])
  // Round the chapel of St John's each buttress reaches 1.4 m from the wall.
  stops('a buttress', [...plan.buttresses.map((u) => chapelAt(u, plan.half + 1.2)), chapelAt(16.6, -7.7)], 0)
})
