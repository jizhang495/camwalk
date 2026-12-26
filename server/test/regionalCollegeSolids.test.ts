import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { chapelAt, plan } from '../../client/src/three/regional/johnsChapelPlan'
import { flowerBed } from '../../client/src/three/regional/chapelCourtLevels'
import { axis, gardenTurret, porch, westAt } from '../../client/src/three/regional/chapelCourtPlan'
import {
  arms,
  beam,
  beams,
  flightOf,
  flights as openStairs,
  gaps,
  seatOut,
  spot,
  winding,
  type Arm,
} from '../../client/src/three/regional/crippsPlan'
import { toMap as fisherAt, bench, benchOn, rough } from '../../client/src/three/regional/fisherPlan'
import {
  cornerButtress,
  cornerLine,
  libraryButtress,
  libraryGarden,
  on,
  raking,
  rampWall,
  westRiver,
  wharf,
} from '../../client/src/three/regional/johnsThirdPlan'
import { flights as steps, onHouse, reach } from '../../client/src/three/regional/mertonPlan'
import { bed, roses } from '../../client/src/three/regional/places/plans/mertonGarden'
import { pythagorasSolids } from '../../client/src/three/regional/pythagorasPlan'
import {
  bayOut,
  bays as hallBays,
  gardenFrame,
  hall,
  rakes,
  solarRoom,
} from '../../client/src/three/regional/mertonHallPlan'
import {
  corner as cornerPier,
  corners as cornerPiers,
  doorBay,
  eastLink,
  gatehouse,
  gates,
  shrubs,
  toMap,
  tower,
  turrets,
  westBay,
  wing,
} from '../../client/src/three/regional/newCourtPlan'
import { chapelSolids } from '../../client/src/three/regional/jesusChapelPlan'
import { cutEnds, porchEnds } from '../../client/src/three/regional/jesusPassagePlan'
import {
  bedShrubs,
  breast,
  goldConifer,
  jesusCourtSolids,
  shrubAt,
  spruces,
  wallShrubs,
} from '../../client/src/three/regional/jesusCourtsPlan'
import { chapterHouse, northShrubs } from '../../client/src/three/regional/jesusPlan'
import { carriage, libraryPorch, lodgePath, notches } from '../../client/src/three/regional/jesusRingsPlan'
import { adcAt, adcDoor } from '../../client/src/three/regional/parkStreetPlan'
import { bedHedge, inGarden, wallYews } from '../../client/src/three/regional/littleTrinityPlan'
import { frameOf } from '../../client/src/three/regional/solidSpans'
import {
  courtBays,
  flights,
  gardenAt,
  hallBay,
  lodgeBreast,
  terrace,
} from '../../client/src/three/regional/wesleyRangesPlan'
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

/** Metres along one side of an outline from its left end, seen from outdoors, and out from the wall. */
const along = (id: string, i: number) => {
  const p = ring(id),
    [a, b] = [p[i], p[(i + 1) % p.length]],
    w = Math.hypot(b[0] - a[0], b[1] - a[1]),
    at = frameOf(a, b)
  return { w, at: (x: number, out: number) => at(x - w / 2, out) }
}

test('Buttresses, chimney breasts, shrubs and terrace walls at Jesus and Wesley House stop walkers', () => {
  stops(
    'a buttress of the chapel',
    chapelSolids.map((s) => s.centre),
    0
  )
  const west = along('w161063754', 13)
  stops('the west gable of Second Court', [west.at(west.w / 2, breast.out - 0.05)], 0)
  const lodge = along('w408942231', 3)
  stops('the breast of the lodge', [lodge.at(lodgeBreast.at * lodge.w, lodgeBreast.out - 0.05)], 0)
  stops('a shrub', [...wallShrubs.map(shrubAt), ...spruces.map((s) => s.at)])
  stops(
    'the library gate',
    jesusCourtSolids.filter((s) => s.id === 'jesus-library-gate').map((s) => s.centre),
    0
  )
  const { east, west: end, north } = terrace,
    { east: e, west: w } = flights
  stops('the terrace of the café', [
    ...[3, 8, 13, 17].map((u) => gardenAt(u, north)),
    ...[2, 6, 10].flatMap((v) => [gardenAt(east, v), gardenAt(end, v)]),
    ...[e.to, w.from, w.to].map((u) => gardenAt(u, north - 0.6)),
  ])
  for (const f of [e, w])
    leaves(
      'a flight of steps',
      [f.head - 0.5, (f.head + f.foot) / 2, f.foot, f.foot + 0.6].map((v) => gardenAt((f.from + f.to) / 2, v))
    )
  stops('the wedge beside the ADC Theatre', [adcAt(-0.6, -0.3), adcAt(-1.4, -3)], 0)
})

test('Doors, arches and notches that stand behind the mapped outline can be walked into', () => {
  const court = along('w13208181', 3)
  leaves(
    'a notch of Library Court',
    notches.flatMap((x) => [court.at(x, 0), court.at(x, -0.5)])
  )
  const front = along('w13208132', 10)
  leaves('the library porch', [front.at(libraryPorch.x, 0), front.at(libraryPorch.x, -0.8)])
  const offices = along('w161063751', 5)
  leaves(
    'the carriage arch',
    [0.4, 0, -1.5, -3].map((v) => offices.at(carriage.x, v))
  )
  const path = (lodgePath[0] + lodgePath[1]) / 2
  leaves('the path to the Master’s Lodge', [
    [path, -549.7],
    [path, -551.4],
  ])
  const [a, b] = porchEnds(ring('w161063724'))
  leaves('the porch of the lodge', [frameOf(a, b)(0, 0.4)])
  leaves(
    'the entrance of the theatre',
    [
      [(adcDoor.from + adcDoor.inner) / 2, 0.3],
      [(adcDoor.from + adcDoor.inner) / 2, -0.9],
    ].map(([u, v]) => adcAt(u, v))
  )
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

test('Buttresses, turrets and benches of St John’s beyond the river stop walkers, and its doors stay open', () => {
  const [sin, cos] = [Math.sin, Math.cos]
  for (const [u, v, turn] of Object.values(cornerPiers).flat()) {
    const out = (d: number) => toMap([u + d * sin(turn), v + d * cos(turn)])
    stops('a corner of New Court', [out(cornerPier.out - 0.1)], 0)
  }
  stops('the west bay', [toMap([westBay.face - westBay.forward + 0.05, westBay.v])], 0)
  stops(
    'the west wing',
    wing.at.map((x) => toMap([wing.u - wing.out + 0.1, wing.v + x])),
    0
  )
  for (const s of [-1, 1]) {
    const { half, forward, at, out } = doorBay
    stops('the bay of the tower door', [toMap([tower.axis + s * (half - 0.1), tower.south + forward - 0.1])], 0)
    stops('a buttress by the door', [toMap([tower.axis + s * at, tower.south + forward + out - 0.1])], 0)
    stops('a garden turret', [toMap([tower.axis + s * turrets.span, turrets.v - turrets.b + 0.1])], 0)
    // The splays of the gate and the leaves folded back inside it.
    const g = gatehouse,
      wall = s < 0 ? g.west + g.thick : g.east - g.thick
    stops('a leaf of the gate', [toMap([wall - s * gates.gap, g.south - g.deep - gates.depth])], 0)
    leaves('the hall of the gate', [toMap([wall - s * 0.45, g.north + g.thick + 0.45])])
    leaves('the arch to the court', [toMap([g.middle + s * (g.back + 0.35), g.north - 0.35])])
  }
  leaves('the tower door', [toMap([tower.walk, tower.south + 1]), toMap([tower.walk, tower.south - 1])])
  stops(
    'a laurel',
    shrubs.filter(([, , , h]) => h > 1.2).map(([u, v]) => toMap([u, v]))
  )

  // Below the low half of each stair people see the paving, and the main stair starts in a recess.
  for (const flight of openStairs) {
    const { end } = flightOf(flight),
      { arm, rect, up } = flight
    stops('a stair', [spot(arms[arm], end - up * 0.4, rect[2] + 0.3)], 0)
  }
  leaves('the foot of the main stair', [spot(arms.middle, winding.u + 0.7, winding.south - 0.6)])

  for (let i = 1; i < rough.length; i++) {
    if (!benchOn(i)) continue
    const [a, b] = [rough[i - 1], rough[i]]
    assert.ok(benchOn(i)! >= bench.long / 3)
    stops('a seat of the Fisher Building', [fisherAt([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2])], 0.2)
  }
})

test('The walls of Third Court, the library, Merton House and the School of Pythagoras stop walkers', () => {
  const mix = ([a, b]: Vec2, [c, d]: Vec2, t = 0.5): Vec2 => [a + (c - a) * t, b + (d - b) * t]
  stops('the range on the wharf', [on(westRiver, wharf.from + 1, wharf.out - 0.1), on(westRiver, wharf.to - 1, wharf.out - 0.1)], 0) // prettier-ignore
  stops('the raking buttress', [on(westRiver, 0, raking.out - 0.8)], 0)
  for (const s of [-1, 1]) {
    stops('a corner of the Old Library', [mix(...cornerLine(s), 1 - 0.1 / cornerButtress.out)], 0)
    stops('a wall of the ramp', [mix(...rampWall(s))], 0)
    // Low walls of the porch, with the glass door between them.
    stops('a wall of the porch', [westAt(axis + s * (porch.cheek[0] + 0.1), porch.back - 0.1)], 0)
  }
  leaves('the ramp', [mix(mix(...rampWall(-1)), mix(...rampWall(1)))])
  leaves('the porch', [westAt(axis, porch.back), westAt(axis + 2, porch.back), westAt(axis - 2, porch.back)])
  stops('the garden turret', [westAt(gardenTurret.u, gardenTurret.v), westAt(-0.3, gardenTurret.v)], 0)

  for (const f of Object.values(steps)) {
    const ends = [f.landing + 0.4, reach(f) - 0.2]
    for (const s of [-1, 1])
      stops(
        'a rail of Merton House',
        ends.map((out) => onHouse(f.u + s * (f.half - 0.03), f.v - out)),
        0
      )
    leaves(
      'a stair of Merton House',
      ends.map((out) => onHouse(f.u, f.v - out))
    )
  }
  const [a, , c, d] = bed
  stops('the bed of Merton House', [onHouse((a[0] + d[0]) / 2, (c[1] + d[1]) / 2)])
  leaves('the paved edge', [onHouse(1.5, -0.45), onHouse(4.5, -0.45)])
  stops(
    'a rose',
    roses.map(([at]) => at),
    0
  )
  assert.equal(pythagorasSolids.length, 15)
  stops(
    'a buttress of the School of Pythagoras',
    pythagorasSolids.map((s) => s.centre),
    0
  )
})
