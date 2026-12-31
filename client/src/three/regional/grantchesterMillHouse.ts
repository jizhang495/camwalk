import type { Feature } from '../../geo'
import { entrance, lime, run, stack } from '../blocks/grantchesterCottages'
import type { Kit } from '../kit'
import { sheet, type P3 } from './placeParts'
import { casement } from './annsCourt'

// No. 79 Mill Way. The old cottage and the taller house are now one
// dwelling. Local +X follows the south wall towards the millpond.
// https://historicengland.org.uk/listing/the-list/list-entry/1309403
// https://www.geograph.org.uk/photo/8270647 (14 March 2026, east gable)
const clay = 'agedClay:#996e54'
const iron = 'metal:#433f3b'
const trim = '#ebe8de'
const brick = 'stock:#ba9b82'
const depth = 6.58
const mid = depth / 2
const joint = 15.4

function light(k: Kit, x: number, sill: number, w: number, h: number, panes = 2) {
  const opening = { x, sill, spring: sill + h, w, depth: -0.032, rise: 0 }
  k.box(x, sill + h / 2, 0.009, w + 0.076, h + 0.074, 0.033, '#726c61')
  casement(k, opening, panes, [sill + h / 2], trim)
  k.box(x, sill - 0.045, 0.083, w + 0.148, 0.088, 0.182, trim)
  k.box(x, sill + h + 0.036, 0.044, w + 0.144, 0.053, 0.133, trim)
}

// Each dormer has its own short ridge running into the main pitch.
function dormer(k: Kit, x: number, eave: number) {
  const head = eave + (eave < 4 ? 2.02 : 1.93)
  const peak = head + 0.44
  k.box(x, head - 0.62, -1.52, 1.31, 1.24, 1.48, lime)
  k.at(x, 0, -0.78, 0, () => light(k, 0, head - 1.05, 1.08, 0.91))
  const peakFront: P3 = [x, peak, -1.26]
  const peakBack: P3 = [x, peak, -2.72]
  const left: P3 = [x - 0.765, head, -0.67]
  const right: P3 = [x + 0.765, head, -0.67]
  sheet(k, [left, right, peakFront], clay)
  sheet(k, [right, [right[0], head, -2.36], peakBack, peakFront], clay)
  sheet(k, [[left[0], head, -2.36], left, peakFront, peakBack], clay)
  k.box(x, head - 0.027, -0.737, 1.53, 0.068, 0.14, iron)
}

// The half hip stops above the attic casement. The dark horizontal line
// below it continues across the white gable, level with the gutters.
function range(k: Kit, a: number, b: number, eave: number, ridge: number, hip?: number) {
  const x = (a + b) / 2
  const w = b - a
  const spring = eave + ((ridge - eave) * 0.16) / (mid + 0.16)
  k.box(x, (spring + 0.23) / 2, -mid, w, spring - 0.23, depth, lime)
  k.box(x, -0.29, -mid, w + 0.01, 1.08, depth + 0.03, 'paintedStock:#403d38')
  const inset = hip ? ((mid + 0.16) * (hip - eave)) / (ridge - eave) - 0.16 : mid
  const clip = hip ?? ridge
  const l = a - 0.105
  const r = b + (hip ? 0.105 : 0)
  const left: P3 = [l, ridge, -mid]
  const end: P3 = [r - (hip ? 1.12 : 0), ridge, -mid]
  const front: P3 = [r, clip, -inset]
  const back: P3 = [r, clip, inset - depth]
  sheet(k, [[l, eave, 0.16], [r, eave, 0.16], front, end, left], clay)
  sheet(k, [[r, eave, -depth - 0.16], [l, eave, -depth - 0.16], left, end, back], clay)
  sheet(
    k,
    [
      [a, spring, -depth],
      [a, spring, 0],
      [a, ridge, -mid],
    ],
    lime
  )
  k.rod(...left, ...end, 0.078, '#a07259')
  for (const z of [0.105, -depth - 0.105]) k.box(x, eave - 0.036, z, w + 0.24, 0.104, 0.22, iron)
  if (!hip) return
  sheet(k, [front, back, end], clay)
  for (const corner of [front, back]) k.rod(...corner, ...end, 0.067, '#a07259')
  k.at(b, 0, 0, Math.PI / 2, () => {
    sheet(
      k,
      [
        [0, spring, 0],
        [depth, spring, 0],
        [depth - inset, hip, 0],
        [inset, hip, 0],
      ],
      lime
    )
    k.box(mid, eave - 0.015, 0.049, depth + 0.21, 0.09, 0.11, iron)
    k.box(mid, hip - 0.036, 0.049, depth - 2 * inset + 0.04, 0.097, 0.132, iron)
    light(k, mid, 2.94, 1.16, 1.42)
    light(k, mid, hip - 1.14, 0.92, 0.98)
  })
}

// The returns are mostly hidden by the tall hedge. Keep the steps of the
// mapped north wall and estimate their roof lines from the 1 m survey.
function back(k: Kit, a: number, b: number, front: number, d: number, height: number) {
  const w = b - a
  const x = (a + b) / 2
  k.box(x, (height - 0.81) / 2, -(front + d) / 2, w, height + 0.81, d - front, lime)
  const top = height + 0.58
  sheet(
    k,
    [
      [b, height, -d - 0.13],
      [a, height, -d - 0.13],
      [a, top, -front],
      [b, top, -front],
    ],
    clay
  )
  k.tri([a, height, -d], [a, height, -front], [a, top, -front], lime)
  k.tri([b, height, -front], [b, height, -d], [b, top, -front], lime)
  k.box(x, height - 0.034, -d - 0.062, w + 0.04, 0.096, 0.141, iron)
  k.at(b, 0, -d, Math.PI, () => {
    const count = Math.round(w / 3.8)
    for (let i = 0; i < count; i++) light(k, ((i + 0.5) * w) / count, 0.89, 1.18, 1.13)
  })
}

export function millHouse(k: Kit, building: Feature) {
  run(k, building.points[1], building.points[2], (w) => {
    range(k, 0, joint, 3.04, 6.41)
    range(k, joint, w, 4.76, 7.64, 6.72)
    for (const x of [2.44, 7.96, 12.93]) {
      dormer(k, x, 3.04)
      light(k, x, 0.91, 1.55, 1.19, 3)
    }
    for (const x of [18.03, 26.94]) {
      dormer(k, x, 4.76)
      light(k, x, 0.81, 1.72, 1.46, 3)
      light(k, x, 2.96, 1.64, 1.38, 3)
    }
    const door = 22.49
    light(k, door, 2.96, 1.21, 1.38)
    entrance(k, door, 0.08, '#484c42')
    for (const sign of [-1, 1]) {
      const u = door + sign * 0.83
      const brace = door + sign * 0.65
      k.rod(brace, 1.94, 0.04, brace, 2.24, 0.74, 0.062, trim)
      const slope: P3[] = [
        [u, 2.22, 0.95],
        [u, 2.22, 0],
        [door, 2.69, 0],
        [door, 2.69, 0.95],
      ]
      sheet(k, sign > 0 ? slope : slope.reverse(), clay)
      k.rod(u, 2.22, 0.95, door, 2.69, 0.95, 0.064, trim)
    }
    stack(k, 5.56, -mid, 7.98, 2, brick)
    stack(k, 14.3, -mid, 7.54, 1, brick)
    stack(k, 21.42, -mid, 9.04, 3, brick)
    for (const sign of [-1, 1]) k.box(21.42, 8.22, -mid + sign * 0.341, 0.183, 1.09, 0.018, 'stock:#8f735e')
    back(k, -2.84, 9.91, depth, 12.34, 2.58)
    back(k, 9.91, 18.08, depth, 10.85, 2.78)
    back(k, 18.08, 26.3, depth, 13.09, 3.89)
    back(k, -3.99, 0, 3.76, 7.76, 2.52)
    k.at(26.3, 0, -depth, Math.PI / 2, () => light(k, 3.34, 2.79, 1.08, 0.91))
  })
}
