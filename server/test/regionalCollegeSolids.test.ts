import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { chapelAt, plan } from '../../client/src/three/regional/johnsChapelPlan'
import { flowerBed } from '../../client/src/three/regional/chapelCourtLevels'
import { westAt } from '../../client/src/three/regional/chapelCourtPlan'
import { arms, beam, beams, gaps, seatOut, spot, type Arm } from '../../client/src/three/regional/crippsPlan'
import { libraryButtress, libraryGarden, on } from '../../client/src/three/regional/johnsThirdPlan'
import {
  bayOut,
  bays as hallBays,
  gardenFrame,
  hall,
  rakes,
  solarRoom,
} from '../../client/src/three/regional/mertonHallPlan'
import { eastLink, toMap } from '../../client/src/three/regional/newCourtPlan'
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

test('Drawn walls of the courts of St John’s College and of Merton Hall stop walkers', () => {
  for (const { arm, side, from, to } of beams) {
    const v = arms[arm][side] - (side === 'front' ? beam.inset : -beam.inset)
    for (const [a, b] of gaps(arm, side, from, to))
      stops(
        'a beam of the Cripps Building',
        [a + 0.1, (a + b) / 2, b - 0.1].map((u) => spot(arms[arm], u, v)),
        0
      )
  }
  let seats = 0
  for (const arm of Object.values(arms) as Arm[]) {
    if (!arm.rooms) continue
    const { side, from, to } = arm.rooms,
      s = side === 'front' ? 1 : -1
    for (const bay of side === 'front' ? arm.fronts : arm.backs) {
      const u = (bay.from + bay.to) / 2
      if (bay.kind !== 'box' || u < from || u > to) continue
      seats++
      stops('a window seat', [spot(arm, u, arm[side] + s * (seatOut - 0.05))], 0)
      // Behind the long range they stand over water.
      if (arm === arms.garden) leaves('the lawn', [spot(arm, u, arm[side] + s * (seatOut + 0.5))])
    }
  }
  assert.equal(seats, 8)

  const [, corner, , end] = eastLink
  stops('the east link', [toMap([corner[0] - 2, end[1] + 0.1]), toMap([end[0] + 2, end[1] + 0.1])], 0)
  leaves('the garden behind it', [toMap([corner[0] - 2, end[1] - 0.5]), toMap([corner[0] - 1.5, -40])])

  const { l, r, wall, deep } = flowerBed
  stops(
    'the bed of Chapel Court',
    [l + 0.5, r - 0.5].map((u) => westAt(u, wall + deep - 0.1)),
    0
  )
  stops(
    'a buttress of the Old Library',
    libraryButtress.at.map((x) => on(libraryGarden, x, libraryButtress.out - 0.1)),
    0
  )

  const front = gardenFrame(ring('w136442240'))
  for (const [, b, c] of Object.values(hallBays))
    stops('a bay of Merton Hall', [front((b + c) / 2, bayOut - 0.1)], 0)
  stops('the solar', [front(solarRoom.l + 0.2, 0.9), front(solarRoom.r - 0.2, 0.9)], 0)
  stops(
    'the shaped gable',
    rakes.map(([a, b]) => front(-0.8, (a + b) / 2 - hall.gable)),
    0
  )
})
