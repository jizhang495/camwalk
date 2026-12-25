import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { archBehind, foldBack, type Room } from './jesusPassage'
import {
  archLine,
  both,
  courtPlinth,
  courtStone,
  courtWorn,
  crocket,
  haunches,
  headAt,
  moulding,
  sheet,
  type Arch,
  type Hole,
} from './jesusWork'

// Stone archways through the cloister range of Jesus College. A way through
// the range stands open. Every other arch is a shallow recess with closed leaves.
// The Royal Commission describes the ogee, the standards and the stepped
// label of the way into the cloister. Their sizes are estimates.
// https://www.british-history.ac.uk/rchme/cambs/pp81-98
const oak = '#5f5140',
  dark = '#443a2f'

/** Boarded leaves under a four-centred head, with iron straps. */
export function boards(
  k: Kit,
  { half, spring, rise }: Arch,
  foot: number,
  z: number,
  tint = oak,
  leaves: readonly (-1 | 1)[] = [-1, 1]
) {
  const n = Math.max(4, 2 * Math.round(half / 0.19)),
    w = (2 * half) / n,
    head = (u: number) => spring + rise * headAt(Math.min(1, Math.abs(u) / half))
  for (let i = 0; i < n; i++) {
    if (!leaves.includes(i < n / 2 ? -1 : 1)) continue
    const a = -half + i * w,
      b = a + w
    sheet(k, [a, foot, z], [b, foot, z], [b, head(b), z], [a, head(a), z], tint)
    if (i) k.box(a, (foot + head(a)) / 2, z + 0.008, i === n / 2 ? 0.05 : 0.018, head(a) - foot, 0.02, dark)
  }
  for (const s of leaves) {
    for (const y of [foot + 0.35, spring - 0.1])
      k.box(s * half * 0.55, y, z + 0.02, half * 0.86, 0.045, 0.02, '#2a2825')
    k.ball(s * 0.09, foot + 1.05, z + 0.04, 0.03, 0.03, 0.03, '#2a2825')
  }
}

export type Archway = {
  x: number
  half: number
  spring: number
  rise: number
  jamb: number
  /** The passage behind the arch, when it leads through the range. */
  room?: Room
  /** The gates belong to this end of the passage and stand open. */
  gates?: boolean
}
/** How far the stonework reaches in. */
export const archwayDeep = 0.52
export const archwayHole = ({ x, half, spring, rise, jamb }: Archway, base: number): Hole => ({
  x,
  w: 2 * (half + jamb),
  low: base,
  high: spring + rise + jamb,
})
/** Chamfered stone archway in a square hole of the wall. */
export function archway(k: Kit, o: Archway, base: number, step: number, brick: string, tint = oak) {
  const line = (g: number) => archLine(o, base, g, 6),
    j = o.jamb
  k.at(o.x, 0, 0, 0, () => {
    moulding(
      k,
      [j, j * 0.62, j * 0.5, j * 0.2, 0, 0].map(line),
      [0.02, 0.02, -0.07, -0.09, -0.26, -0.52],
      courtStone
    )
    for (const s of both) {
      k.box(s * (o.half + j * 0.6), (base + 0.42) / 2, -0.02, j * 0.86, 0.42 - base, 0.16, courtPlinth)
      for (let i = 0; i < 4; i++)
        k.box(s * (o.half + j + 0.07), 0.72 + i * 0.5, -0.045, 0.18, 0.26, 0.118, courtStone)
    }
    if (o.room) {
      archBehind(k, o, base, archwayDeep, o.room)
      if (o.gates)
        foldBack(k, o.half, -archwayDeep, o.spring, (s) => boards(k, o, step + 0.03, 0, tint, [s]), dark)
    } else boards(k, o, step, -0.5, tint)
    k.box(0, step - 0.06, -0.2, 2 * o.half + 0.1, 0.12, 0.7, 'portland:#b9ad96')
  })
  haunches(k, o.x, line(j), o.spring + o.rise + j, brick)
}

// Half of the ogee, from its stop beside the springing to the stem.
const label: Vec2[] = [
  [1.36, 1.84],
  [1.33, 2.14],
  [1.21, 2.44],
  [0.98, 2.68],
  [0.7, 2.86],
  [0.43, 3.02],
  [0.22, 3.2],
  [0.1, 3.4],
  [0.03, 3.56],
]
/** Bar of stone between two points of a face, with a worn upper edge. */
function rib(k: Kit, [a, p]: Vec2, [b, q]: Vec2, wide: number, deep: number) {
  const w = Math.hypot(b - a, q - p) + 0.03,
    turn = Math.atan2(q - p, b - a)
  k.box((a + b) / 2, (p + q) / 2, deep / 2, w, wide, deep + 0.04, courtStone, 0, 0, turn)
}
export const cloisterDoor: Archway = { x: 0, half: 0.95, spring: 1.8, rise: 0.66, jamb: 0.3 }
/** The way into the cloister, about 1500: ogee, two standards and a label that steps up over the finial. */
export function ogeeDoor(k: Kit, x: number, base: number, step: number, room: Room) {
  archway(k, { ...cloisterDoor, x, room, gates: true }, base, step, courtStone)
  k.at(x, 0, 0, 0, () => {
    const top = cloisterDoor.spring + cloisterDoor.rise + cloisterDoor.jamb,
      side = 1.66,
      field: Vec2[] = [
        [-side, 3.42],
        [-0.42, 3.42],
        [-0.42, 3.82],
        [0.42, 3.82],
        [0.42, 3.42],
        [side, 3.42],
      ]
    // Dressed stone fills the label.
    sheet(k, [-side, top, 0.012], [side, top, 0.012], [side, 3.42, 0.012], [-side, 3.42, 0.012], courtStone)
    for (const s of both) {
      const [l, r] = [s * (cloisterDoor.half + cloisterDoor.jamb), s * side].sort((p, q) => p - q)
      sheet(k, [l, 1.9, 0.012], [r, 1.9, 0.012], [r, top, 0.012], [l, top, 0.012], courtStone)
    }
    sheet(k, [-0.42, 3.42, 0.012], [0.42, 3.42, 0.012], [0.42, 3.82, 0.012], [-0.42, 3.82, 0.012], courtStone)
    for (let i = 1; i < field.length; i++) {
      const [a, p] = field[i - 1],
        [b, q] = field[i]
      if (a === b) k.box(a, (p + q) / 2, 0.05, 0.1, Math.abs(q - p) + 0.1, 0.16, courtWorn)
      else {
        k.box((a + b) / 2, p, 0.05, b - a + 0.1, 0.1, 0.16, courtWorn)
        k.box((a + b) / 2, p - 0.07, 0.035, b - a, 0.05, 0.11, courtStone)
      }
    }
    for (const s of both) {
      k.box(s * side, (3.42 + 1.9) / 2 + 0.02, 0.04, 0.09, 1.52, 0.14, courtWorn)
      k.box(s * (side + 0.05), 1.9, 0.05, 0.2, 0.08, 0.16, courtWorn)
      for (let i = 1; i < label.length; i++) {
        const [a, p] = label[i - 1],
          [b, q] = label[i]
        rib(k, [s * a, p], [s * b, q], 0.1, 0.09)
      }
      // Standards with set-offs and small pinnacles.
      k.box(s * 1.51, (base + 0.9) / 2, 0.06, 0.2, 0.9 - base, 0.2, courtStone)
      k.box(s * 1.51, 1.65, 0.05, 0.14, 1.5, 0.15, courtStone)
      k.box(s * 1.51, 0.92, 0.065, 0.23, 0.07, 0.22, courtWorn)
      k.box(s * 1.51, 2.42, 0.06, 0.18, 0.07, 0.18, courtWorn)
      k.box(s * 1.51, 2.7, 0.045, 0.1, 0.52, 0.12, courtStone)
      k.cyl(s * 1.51, 3.1, 0.05, 0.01, 0.07, 0.36, courtStone, 6)
      // Shields between the label and the ogee.
      const u = s * 1.06,
        ring: Vec2[] = [
          [-0.13, 0.15],
          [-0.13, -0.02],
          [-0.08, -0.13],
          [0, -0.19],
          [0.08, -0.13],
          [0.13, -0.02],
          [0.13, 0.15],
        ]
      for (let i = 1; i < ring.length - 1; i++)
        k.tri(
          [u + ring[0][0], 3.1 + ring[0][1], 0.045],
          [u + ring[i][0], 3.1 + ring[i][1], 0.045],
          [u + ring[i + 1][0], 3.1 + ring[i + 1][1], 0.045],
          courtWorn
        )
      for (const [a, y] of [
        [1.27, 2.5],
        [0.84, 2.88],
        [0.36, 3.2],
      ])
        crocket(k, s * a, y, 0.07, 0.17, -s * 0.7, courtWorn)
      crocket(k, s * 0.07, 3.54, 0.06, 0.18, -s * 0.9, courtStone)
    }
    k.rod(0, 3.4, 0.05, 0, 3.72, 0.05, 0.03, courtStone, 6)
    k.ball(0, 3.7, 0.06, 0.06, 0.08, 0.06, courtStone)
  })
}
