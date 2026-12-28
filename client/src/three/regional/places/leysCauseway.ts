import type { Vec2 } from '../../../geo'
import { region } from '../../../geo/region'
import { terrain, type Kit } from '../../kit'
import { clippedHedge } from '../clippedHedge'
import { footwayBack, forecourt } from '../footwayBack'
import { spears } from '../groveJudgeParts'
import { parkedCar } from '../parking'
import type { Place } from '../placePainters'
import { alongParts, gardenWall, hedge, pave } from '../placeParts'
import { walkFinish } from '../roadFinish'
import { roadSection } from '../roadSection'
import { strip } from '../ruralParts'
import { behind, cars, clipped, creeper, front, gate, high, lodge, piers, railed } from './plans/leysCauseway'

// Front of the Leys School on The Fen Causeway. Geograph 3922383, 3922385 and
// 3922387 (12 January 2014) and 6007084 (29 August 2018) show brick gate piers
// with no-entry signs, a low brick wall with railings and a hedge before the car
// park, a clipped hedge at the lodge, a high wall of pale brick before North House
// and creeper on the pool's gable. The line of the walls behind the shared path,
// the bays and the size of the piers are estimates.
// https://www.geograph.org.uk/photo/3922383
// https://www.geograph.org.uk/photo/3922385
// https://www.geograph.org.uk/photo/6007084
const brick = 'brick:#a98a7c',
  cap = 'brick:#7e6d66',
  pale = 'stock:#dbe0e4',
  tarmac = 'asphalt:#a5a4a2'

/** N Chadwick's January view shows a single faded yellow line on the
 * school side. The strip ends and the depth of the shared walk are estimates. */
function schoolWalk(k: Kit) {
  const id = 'w33167970',
    road = region.roads.find((f) => f.id === id)!,
    back = footwayBack(id, 1)
  terrain(k, () => {
    forecourt(back, railed, (a, b, c) => k.tri(a, b, c, walkFinish(id, 1, 1)))
    for (const i of [0, 1]) {
      const section = roadSection(road, i)
      const { half, d } = section
      strip(k, section, half - 0.31, half - 0.21, 'marking:#c8a747', -0.002, i ? 0 : 1 - 7 / d, i ? 34 / d : 1)
    }
  })
}

/** The low clipped line sits just below the spearheads, with cars visible above. */
function carParkHedge(k: Kit) {
  // A narrow strip of soil under the shrubs, just inside the plinth.
  const [[a], [b]] = behind
  pave(k, [front(a, 3.08), front(b, 3.08), front(b, 3.56), front(a, 3.56)], -0.003, 'aggregate:#6c5946')
  clippedHedge(k, behind, 1.18, 0.38, '#77855f')
}

export default {
  *paint(k) {
    schoolWalk(k)
    yield
    const park: Vec2[] = [
      [149.6, 742.4],
      [209.7, 737.7],
      [210.4, 751],
      [202.4, 751.6],
      [195.1, 751.2],
      [186.8, 752.1],
      [186.6, 750.5],
      [179.2, 751],
      [179.4, 752.7],
      [174.7, 753.2],
      [174.5, 751.5],
      [167.2, 752],
      [167.2, 748.4],
      [147.9, 747.8],
    ]
    pave(k, park, -0.019, tarmac)
    yield
    // Marked bays on the north side of the lane
    for (let x = 153; x < 200; x += 2.5) {
      if (x > 188 && x < 193) continue
      const z = 743.6 - (x - 150) * 0.03
      const bay: Vec2[] = [
        [x, z - 2.2 - (x - 150) * 0.035 + 1.2],
        [x + 0.07, z - 2.2 - (x - 150) * 0.035 + 1.2],
        [x + 0.07, z + 1.5],
        [x, z + 1.5],
      ]
      pave(k, bay, -0.013, 'marking:#a5a298')
    }
    yield
    for (const car of cars) parkedCar(k, car)
    yield
    gardenWall(k, railed, 0.065, brick, cap, 0.21)
    spears(k, railed, 0.12, 1.5)
    yield
    carParkHedge(k)
    yield
    for (const [line, height, finish] of [
      [lodge, 0.85, brick],
      [high, 2.15, pale],
    ] as const) {
      gardenWall(k, [...line], height, finish, finish === pale ? 'portland:#cfc6b2' : cap, 0.32)
      yield
    }
    hedge(k, clipped, 1.9, 0.9, '#42603a')
    yield
    hedge(k, creeper, 2.9, 0.32, '#77803f')
    yield
    for (const pier of piers) {
      const [x, z] = pier
      yield* alongParts(k, [[x - 0.3, z], [x + 0.3, z]], 2, () => {
        k.box(0, 0.8, 0, 0.58, 2, 0.58, brick)
        k.box(0, 1.84, 0, 0.68, 0.1, 0.68, cap)
        k.box(0, 1.93, 0, 0.5, 0.1, 0.5, cap)
        // No-entry signs face the road at the main gate.
        if (gate.includes(pier)) {
          k.cyl(0, 1.35, -0.31, 0.25, 0.25, 0.03, '#c4262c', 18, Math.PI / 2)
          k.box(0, 1.35, -0.335, 0.34, 0.08, 0.02, '#f2f0ea')
        }
      }) // prettier-ignore
    }
  },
} satisfies Place
