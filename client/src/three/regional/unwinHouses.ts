import { panel, sheet, type Point } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { face } from './chieftainJoinery'
import { doorColours, type House } from './places/plans/unwinSquare'
import { boards, brick, door, hip, casement, pipe, pipework, plaster, slate, trim } from './unwinJoinery'

// EA TL4060 shows the two rows sharing a ridge at 9.2 to 9.3 m.
// The boxed dormers sit behind the front gutter, below a line of solar panels.
// https://www.rightmove.co.uk/house-prices/details/93d17ac5-23f8-45fc-b48d-7fdb1b1cc926
const depth = 8.78
const eave = 5.681
const ridge = 9.267
const tall = 8.467
const edge = 0.219
const projection = edge + 0.083
const middle = depth / 2
const slope = (ridge - eave) / (middle + edge)
const pitchHeight = (d: number) => eave + slope * (edge + d)

function dormer(k: Kit, x: number) {
  const front = -0.422
  const bottom = pitchHeight(-front) - 0.053
  const top = bottom + 1.49
  const back = edge - (top - eave) / slope
  const cheek = 'render:#a39c8e'
  k.at(x, 0, front, 0, () => {
    panel(k, 0, (bottom + top) / 2, 0, 1.646, top - bottom, cheek)
    casement(k, 0, bottom + 0.106, 1.306, 1.178, 5)
  })
  for (const side of [-1, 1]) {
    const u = x + 0.823 * side
    k.tri([u, bottom, front], [u, top, side < 0 ? front : back], [u, top, side < 0 ? back : front], cheek)
  }
  k.box(x, top - 0.045, (front + back) / 2, 1.725, 0.112, front - back + 0.157, trim)
  k.box(x, top + 0.036, (front + back) / 2, 1.805, 0.064, front - back + 0.226, 'metal:#e6dfcf')
}

function pitched(k: Kit, w: number, paired: boolean) {
  const a: Point = [0, eave, edge]
  const b: Point = [w, eave, edge]
  const c: Point = [w, eave, -depth - edge]
  const d: Point = [0, eave, -depth - edge]
  const p: Point = [0, ridge, -middle]
  const q: Point = [w, ridge, -middle]
  sheet(k, a, b, q, p, slate)
  sheet(k, p, q, c, d, slate)
  k.tri(a, p, d, brick)
  k.tri(b, c, q, brick)
  for (const z of [edge, -depth - edge]) {
    k.box(w / 2, eave - 0.087, z, w, 0.123, 0.115, pipe)
    k.box(w / 2, eave - 0.086, z > 0 ? 0.104 : -depth - 0.104, w, 0.097, 0.23, '#756e61')
  }
  if (paired) return
  dormer(k, w / 2)
  const glass = (x: number, d: number): Point => [x, pitchHeight(d) + 0.056, -d]
  const n = (w - 0.85) / 4
  for (let i = 0; i < 4; i++) {
    const x = 0.425 + n * i
    sheet(
      k,
      glass(x, 3.12),
      glass(x + n - 0.026, 3.12),
      glass(x + n - 0.026, 4.187),
      glass(x, 4.187),
      'metal:#36415d'
    )
  }
}

// The paired projections are two halves of one cream bay. Each piece
// ends at its own party wall. The lower roof closes behind both halves.
function pair(k: Kit, w: number, left: boolean) {
  const axis = left ? w : 0
  const lo = left ? w / 2 : 0
  const hi = left ? w : w / 2
  const centre = (lo + hi) / 2
  // The rendered bay projects beyond the neighbouring pair of gutters.
  k.box(centre, tall / 2 - 0.27, (projection - middle) / 2, w / 2, tall + 0.54, middle + projection, plaster)
  hip(k, left ? lo - 0.155 : lo, left ? hi : hi + 0.155, axis, projection + 0.155, -4.64, tall, 10.116)
  k.at(centre, 0, projection, 0, () => {
    for (let i = 0; i < 3; i++) casement(k, 0, 0.899 + 2.744 * i, 0.857, 1.177, 7 + i)
  })
}

function returnWall(k: Kit, w: number, right: boolean, timber: boolean) {
  face(k, right ? [w, 0] : [0, depth], right ? [w, depth] : [0, 0], (length) => {
    if (timber) boards(k, length / 2, length, -0.545, tall, true)
    for (const x of [2.16, 5.946]) for (const i of [1, 2]) casement(k, x, 0.918 + 2.744 * i, 0.74, 1.131, 8 + i)
  })
}

export function unwinHouse(k: Kit, h: House) {
  const { width: w, form, at, yaw, left, offset, colour } = h
  const x = left ? offset : w - offset
  const other = w - x
  const end = form === 'timber' || form === 'render'
  const height = end ? tall : eave
  const [u, v] = at(0, 0)
  k.at(u, 0, v, yaw, () => {
    k.box(w / 2, height / 2 - 0.27, -middle, w, height + 0.54, depth, form === 'render' ? plaster : brick)
    if (end) {
      hip(k, -0.125, w + 0.125, w / 2, 0.213, -depth - 0.213, tall, 9.973)
      if (form === 'timber') boards(k, w / 2, w, -0.545, tall, true)
      returnWall(k, w, left, form === 'timber')
      for (const c of [x, other]) casement(k, c, 6.387, 1.031, 1.243, 9)
    } else pitched(k, w, form === 'pair')
    door(k, x, doorColours[colour], left)
    casement(k, x, 3.388, form === 'pair' ? 0.805 : 1.03, 1.262, 4)
    if (form === 'pair') pair(k, w, left)
    else {
      if (!end) boards(k, other, 1.074, 2.133, 3.393)
      casement(k, other, 0.805, 1.033, 1.325, 3)
      casement(k, other, 3.388, 1.035, 1.26, colour === 'green' ? 6 : 5)
      k.cyl(w / 2, 2.112, 0.063, 0.074, 0.074, 0.13, pipe, 7, Math.PI / 2)
    }
    if (form !== 'pair' || left) pipework(k, end && left ? w - 0.068 : 0.068, height)
    // Utility boxes and warm clay vents flank the projecting porches.
    if (!end) {
      panel(k, x + (left ? -0.844 : 0.844), 0.82, 0.018, 0.391, 0.544, 'enamel:#f8f3e9')
      for (const side of [-1, 1]) panel(k, x + side * 0.864, 2.44, 0.019, 0.133, 0.151, '#bba173')
      if (form === 'pair')
        k.cyl(left ? w - 0.31 : 0.31, 2.183, projection + 0.043, 0.071, 0.071, 0.086, pipe, 7, Math.PI / 2)
    }
    // The private gardens are only glimpsed from the side passages.
    face(k, [w, depth], [0, depth], () => {
      for (const u of [w * 0.292, w * 0.712]) {
        casement(k, u, 3.381, 1.038, 1.226, 4)
        if (end) casement(k, u, 6.185, 1.056, 1.22, 5)
      }
      casement(k, w * 0.311, 0.156, 1.762, 2.032, 5)
      panel(k, w * 0.311, 1.17, 0.064, 0.052, 2.013, pipe)
      casement(k, w * 0.741, 0.95, 0.904, 1.147, 7)
    })
  })
}
