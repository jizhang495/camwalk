import type { Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import { arburySchoolMark } from '../arburySchoolMark'
import { bay, layPavement, layRoad, noWaiting, twenty } from '../laidPavement'
import { behind, edge } from '../laidStreet'
import { column, parked, plate, wirePole } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { glazed, pitched } from '../placeParts'
import { tiled } from '../stationRoadParts'
import { paintYard } from '../yardParts'
import {
  cars,
  garageYard,
  lamps,
  left,
  offsets,
  plates,
  poles,
  right,
  street,
  type Side,
} from './plans/arburyCarlton'

// 5 September 2017, looking towards the school. 20 roundels on plain
// patched tar, no centre stripe. The lamp positions and stretch of the
// road lettering are estimates from the paired roofs and drives.
// https://www.geograph.org.uk/photo/5527969
// The 2025 permit works are later. Use the measured runs in sheets
// 1 and 2 as a guide, not an assertion about every installed sign.
// https://www.greatercambridge.org.uk/news/milton-road-residents-parking-scheme-progresses
// https://www.cambridgeshire.gov.uk/residents/travel-roads-and-parking/parking-services/resident-parking-scheme-reviews
// The old chicane is gone. Leave the approach open.
// https://arera.org.uk/traffic-calming-on-arbury-road-east-announced/
const { at, yaw, long } = street

// Break both kerbs across the side roads. At the two larger turns
// carry a rounded end back into the street mouth.
const walks: Record<Side, Vec2[]> = {
  [-1]: [
    [7.42, 202.64],
    [214.22, 257.81],
    [262.03, 327.11],
    [333.84, 359.38],
    [366.26, 401.18],
    [406.16, 431.19],
    [433.62, 497],
  ],
  1: [
    [1.14, 136.28],
    [141.43, 268.51],
    [278.95, 329.9],
    [336.43, 462.55],
    [467.84, 497],
  ],
}
const drives: Record<Side, number[]> = {
  [-1]: [
    24.5, 44.3, 63.8, 84.6, 104.4, 124.9, 143.4, 157.1, 169.1, 180.5, 188.3, 197.8, 304.7, 341.24, 348.1, 371.3,
    420.2,
  ],
  1: [134.65, 222.1, 231.75, 238.56, 246.36, 265.78, 314.7, 325.9, 337.9, 382.9, 407.5],
}
function* pavement(k: Kit, side: Side) {
  const line = side < 0 ? left : right,
    back = offsets(side, 2)
  for (const [a, b] of walks[side]) {
    const [start, end] = side < 0 ? [a, b] : [b, a]
    const kerb = edge(street, line, start, end)
    const rear = edge(street, back, start, end)
    for (const s of [start, end]) {
      if (![202.64, 214.22, 268.51, 278.95].includes(s)) continue
      const dir = s === a ? -1 : 1
      const p = (along: number, out: number) => behind(street, line, s + along * dir, out)
      const turn = [p(0.71, 0.13), p(1.34, 0.55), p(1.76, 1.16), p(1.91, 1.9)]
      layRoad(k, [p(-0.1, -0.21), p(4.89, -0.21), p(4.89, 2.4), p(0, 2.4)])
      if (s === start) kerb.unshift(...turn.reverse())
      else kerb.push(...turn)
    }
    const drops = drives[side].filter((s) => s > a && s < b).map((s) => behind(street, line, s, 0))
    yield* layPavement(k, { kerb, back: rear, yaw: yaw((a + b) / 2), finish: 'tar', drops })
  }
}

function lines(k: Kit) {
  // The resurfaced strip down the nearside and transverse repairs
  // around the paired 20s in 5527969. Leave the Austin Court crossing.
  for (const [a, b, r, w] of [
    [303.6, 310.4, 1.55, 1.91],
    [310.4, 318.34, 1.55, 1.39],
    [318.34, 323.47, 1.68, 1.56],
    [323.47, 329.51, 1.68, 1.74],
    [319.63, 320.04, 3.27, 0.31],
  ]) {
    tiled(k, [at(a, r), at(b, r), at(b, r + w), at(a, r + w)], -0.009, 'asphalt:#b4a795')
  }
  arburySchoolMark(k, behind(street, left, 19.61, -0.45), yaw(20), 1.14)
  for (const [a, b] of [
    [32.84, 143.4],
    [148.6, 202.3],
    [214.45, 257.6],
    [262.37, 326.8],
    [334.1, 359.26],
    [366.6, 400.96],
    [406.4, 430.95],
    [433.88, 496.4],
  ])
    noWaiting(k, edge(street, left, a, b))
  for (const [a, b] of [
    [197.1, 221.42],
    [266, 268.34],
    [279.15, 315.98],
    [341.86, 363.16],
    [451.68, 462.13],
    [468.17, 496.4],
  ])
    noWaiting(k, edge(street, right, b, a))
  for (const [a, b, w] of [
    [7.53, 123.93, 2],
    [147.1, 196.7, 1.8],
    [223.68, 229.78, 2],
    [239.89, 244.69, 2],
    [249.18, 259.13, 2],
    [316.42, 322.02, 1.8],
    [336.81, 341.63, 2],
    [363.78, 378.18, 2],
    [387.81, 405.21, 2],
    [409.01, 449.81, 2],
  ])
    bay(k, edge(street, right, b, a), w)
  for (const side of [-1, 1]) twenty(k, (r, a) => at(326.22 - side * a, side * (1.76 - r)))
}

// 12 September 2021, the white twin garage seen over the timber fence.
// https://www.geograph.org.uk/photo/7053179
// The dark openings are visible only above the boards. Estimate the
// closed doors beneath, and use the height survey for the gable pitch.
function garage(k: Kit) {
  const wall = 'render:#e5e2d7',
    trim = 'enamel:#315a4f'
  k.at(1112.9, 0, -1939.75, Math.atan2(-5.4, 4.5), () => {
    k.box(0, 1.12, 0, 7.02, 2.82, 8.23, wall)
    k.at(0, 0, 0, Math.PI / 2, () =>
      pitched(k, {
        w: 4.115,
        d: 3.51,
        eaves: 2.53,
        ridge: 3.76,
        wall,
        finish: 'slate:#736b60',
        over: 0.16,
        verge: 0.16,
        trim,
      })
    )
    for (const side of [-1, 1]) {
      const x = side * 1.72
      k.box(x, 1.1, 4.128, 2.86, 2.22, 0.034, '#323632')
      k.box(x, 1.065, 4.154, 2.67, 2.13, 0.036, trim)
      for (let j = 1; j < 7; j++) k.box(x, 0.305 * j, 4.177, 2.66, 0.014, 0.008, '#243b34')
      k.box(x, 0.91, 4.195, 0.16, 0.037, 0.035, 'metal:#a49b87')
      k.box(x, 2.26, 4.17, 3.05, 0.145, 0.117, wall)
      k.cyl(side * 3.565, 1.21, 3.84, 0.044, 0.044, 2.53, '#282f2e', 7)
    }
    // Pale high lights above the fence on the eastern flank.
    k.at(3.51, 0, 0, Math.PI / 2, () => {
      for (const x of [-1.2, 0.92, 2.67]) glazed(k, x, 1.54, 1.24, 0.72, { lights: 2, frame: '#fffdf2' })
      k.box(0.46, 2.41, 0.14, 5.39, 0.14, 0.33, wall)
    })
    k.box(0, 3.79, 0, 0.19, 0.094, 8.63, '#c9c6b8')
  })
}

// The public brochure for 100 shows a slender pale door on the right
// of the brick garage, behind the drive dividing it from the next pair.
// https://media.onthemarket.com/properties/8878348/1305359323/document-0.pdf#page=1
function sideGarage(k: Kit) {
  k.at(897.25, 0, -2258.9, Math.atan2(-3.8, 3.1), () => {
    k.box(0, 1.26, 0, 4.9, 3.11, 5.12, 'brick:#864d3e')
    k.box(0, 2.85, 0, 5.07, 0.091, 5.26, '#534d47')
    k.box(0.86, 1.12, 2.581, 2.55, 2.25, 0.066, '#dddace')
    k.box(0.86, 1.04, 2.623, 2.36, 2.13, 0.028, '#c8baab')
    for (let i = 1; i < 7; i++) k.box(0.86, i * 0.3, 2.643, 2.35, 0.018, 0.021, '#948475')
    k.box(-1.37, 1.01, 2.592, 1.13, 2.08, 0.086, '#e7e2d2')
    k.box(-1.37, 0.97, 2.638, 0.96, 1.96, 0.036, '#6b4040')
    k.box(-1.37, 1.48, 2.662, 0.83, 0.74, 0.018, '#565a56')
  })
}

export default {
  homes: { w162261072: garage, w162277045: sideGarage },
  *paint(k) {
    // Short panels keep the tar against the rising ground. Hand the
    // last metres back to the ordinary width at the Milton Road join.
    for (let a = 0; a < long; a += 11) {
      const b = Math.min(a + 11, long)
      layRoad(k, [...edge(street, left, a, b), ...edge(street, right, b, a)])
    }
    yield
    yield* pavement(k, -1)
    yield* pavement(k, 1)
    lines(k)
    yield
    for (const car of cars) {
      parked(k, [car])
      yield
    }
    for (const { at, yaw } of lamps) column(k, at, yaw)
    for (const { at, yaw } of plates) plate(k, at, yaw)
    yield
    wirePole(k, poles[0], [end(270, -12.5, 5.48), end(280, -13.23, 5.51), end(293, -14.42, 5.55)])
    wirePole(k, poles[1], [end(421, -16.16, 5.48), end(445, -8.35, 3.36)])
    yield* paintYard(k, garageYard)
  },
} satisfies Place

function end(s: number, r: number, y: number): [number, number, number] {
  const [x, z] = at(s, r)
  return [x, y, z]
}
