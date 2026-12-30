import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { foliage, leafyShrub } from '../plants'
import type { Hole } from '../regional/downingEast'
import { curve, deck, foot, joinery, light, onWall, plate, white } from '../regional/howardParts'
import { steps } from '../regional/places/plans/hotelRow'
import { panel, sheet } from './botolphMasonry'
import { radialStock } from './radialStock'

// No. 17 and the coach arch seen from the south, Geograph 7185745,
// N Chadwick, 24 December 2021. The inner pattern and depths are estimates.
const segments = 24
const lip = 0.21

// The brick face turns under the arch, with a dark lining farther in.
function hotelHead(k: Kit, hole: Hole, spring: number, width: number, brick: string, rubbed: string) {
  const { x, w, head, depth = 0.16 } = hole
  const arc = (extra: number) => curve(x, w / 2 + extra, spring, head - spring + extra, segments)
  const inner = arc(0)
  const back = -Math.min(lip, depth)
  radialStock(k, inner, arc(width), rubbed, { front: 0.014, back, rim: 0 })
  for (let i = 1; i < inner.length; i++) {
    const a = inner[i - 1],
      b = inner[i]
    plate(k, [a, b, [b[0], head], [a[0], head]], 0, brick)
    if (depth > lip)
      sheet(k, [...b, back], [...a, back], [...a, -depth], [...b, -depth], 'matte:#454343', 1, 0.52)
  }
}

export function hotelDoor(k: Kit, entry: Hole, brick: string, rubbed: string) {
  const spring = 3.35
  hotelHead(k, entry, spring, 0.3, brick, rubbed)
  // Fan and sidelights sit forward of the dark inner leaves. The timber
  // returns fill the difference in depth either side of those leaves.
  k.at(entry.x, 0, -(entry.depth ?? 0.16), 0, () => {
    const outer = curve(0, 1.235, spring + 0.066, 0.594, 16)
    plate(k, curve(0, 1.35, spring, 0.75, segments).reverse(), 0, joinery)
    plate(k, [...outer].reverse(), 0.012, 'glass:#333b38')
    // Overlapping bowed bars and a fine bead on the outer ellipse.
    const arc = (points: Vec2[], r: number) => {
      for (let i = 1; i < points.length; i++) k.rod(...points[i - 1], 0.033, ...points[i], 0.033, r, white, 5)
    }
    arc(outer, 0.022)
    for (let j = 1; j < 8; j++) {
      const [u, y] = outer[j * 2]
      const base = 0.86 * u
      for (const s of [-1, 1]) {
        const x = base + s * 0.19
        arc(
          [
            [x, spring + 0.068],
            [0.83 * x + 0.17 * u, (spring + 0.068 + y) / 2],
            [u, y],
          ],
          0.014
        )
      }
    }
    k.box(0, spring, 0.055, 2.7, 0.14, 0.14, joinery)
    k.box(0, spring + 0.068, 0.084, 2.68, 0.033, 0.138, 'enamel:#363433')
    for (const s of [-1, 1]) {
      const x = s * 0.945
      k.box(x, 2.08, -0.038, 0.81, 2.42, 0.08, joinery)
      k.box(s * 1.295, 2.08, 0.068, 0.108, 2.42, 0.171, joinery)
      light(
        k,
        { x, w: 0.55, sill: 1.83, head: 3.24, depth: -0.016 },
        { across: 2, up: 3, kind: 'fixed', tint: 'glass:#39423f' }
      )
      k.box(s * 0.595, 2.08, -0.077, 0.12, 2.42, 0.36, joinery)
      k.box(x, 1.345, 0.015, 0.47, 0.738, 0.032, 'matte:#28292a')
      k.box(s * 0.275, 2.08, -0.246, 0.55, 2.42, 0.05, 'matte:#181818')
      panel(k, s * 0.275, 2.32, -0.218, 0.398, 1.55, 'glass:#292824')
      k.rod(s * 0.059, 1.84, -0.199, s * 0.059, 2.18, -0.199, 0.017, 'metal:#ae965f')
    }
    k.box(0, 3.241, -0.118, 1.14, 0.078, 0.316, joinery)
    k.box(0, 0.872, -0.038, 2.7, 0.084, 0.433, 'honedStone:#c0b298')
  })
}

// The shell closes the first centimetre. The exposed brick jamb and
// blue-grey painted return share the rest without overlapping it.
export const reveal = 0.01
export function coachPassage(k: Kit, arch: Hole, brick: string, rubbed: string) {
  const half = arch.w / 2,
    rise = 0.68,
    spring = arch.head - rise,
    back = -(arch.depth ?? 2.6) + 0.02
  hotelHead(k, arch, spring, 0.34, brick, rubbed)
  // A closed glazed pair at the end of the return. Leave the middle
  // clear to see through to the host desk and the wine racks.
  const surround = 'matte:#23211f'
  panel(k, arch.x, (arch.head + 2.4) / 2, back, arch.w, arch.head - 2.4, surround)
  panel(k, arch.x, 0.05, back, 1.5, 0.1, surround)
  for (const s of [-1, 1]) {
    panel(k, arch.x + (s * (half + 0.75)) / 2, 1.2, back, half - 0.75, 2.4, surround)
    k.box(arch.x + s * 0.087, 1.2, back + 0.091, 0.107, 0.056, 0.056, 'metal:#c79f5e')
  }
  panel(k, arch.x, 1.25, back + 0.02, 1.5, 2.3, 'plateGlass:#b0ada3')
  for (const s of [-0.5, 0, 0.5]) k.box(arch.x + s * 1.5, 1.25, back + 0.05, 0.08, 2.4, 0.06, 'matte:#4a3423')
  k.box(arch.x, 2.42, back + 0.05, 1.6, 0.12, 0.06, 'matte:#4a3423')
  deck(k, { x: [arch.x - half, arch.x + half], z: [back, 0] }, 0.02, 'flags:#a69c8c')
  for (const s of [-1, 1]) {
    const x = arch.x + s * half
    const jamb = spring - 0.21
    onWall(k, [x, s < 0 ? -reveal : -lip], [x, s < 0 ? -lip : -reveal], (w) => {
      // The worn return is darker towards the springing than at the foot.
      panel(k, w / 2, jamb / 2, 0, w, jamb, 'stock:#a69f94:#897b67:0.63', 0.82, 0.41)
    })
    k.box(x + s * 0.16, spring - 0.105, -0.098, 0.332, 0.21, 0.224, 'honedStone:#736552')
    onWall(k, [x, s < 0 ? -lip : back], [x, s < 0 ? back : -lip], (w) => {
      // Shade towards the closed lobby, symmetrically on both walls.
      sheet(
        k,
        [0, spring, 0],
        [0, 0, 0],
        [w, 0, 0],
        [w, spring, 0],
        'paintedStock:#828887',
        s < 0 ? 0.88 : 0.43,
        s < 0 ? 0.43 : 0.88
      )
      k.box(w / 2, 0.086, 0.006, w, 0.143, 0.026, 'paintedStock:#626969')
      k.box(w / 2, spring - 0.034, 0.014, w, 0.069, 0.04, 'enamel:#3c4447')
    })
    k.box(arch.x + s * 1.21, 1.18, -1.1, 0.06, 2.3, 1.15, 'matte:#606b6e')
    k.box(arch.x + s * 1.17, 1.18, -1.1, 0.02, 0.1, 1.1, 'matte:#4c565b')
  }
}

/** The clipped shrubs in the tubs and the narrow planting at the
 * sills share the same leaf cards as the street planting. */
export function hotelTub(k: Kit, x: number, z: number, base: number, onStep = false) {
  const h = onStep ? 0.83 : 1.056
  const half = onStep ? 0.235 : 0.294
  const foot = onStep ? 0.167 : 0.207
  const rim = base + h
  k.cyl(x, base + h / 2, z, half * Math.SQRT2, foot * Math.SQRT2, h, 'matte:#191a1a', 4, 0, Math.PI / 4)
  k.box(x, base + 0.007, z, foot * 2, 0.062, foot * 2, 'matte:#111211')
  k.box(x, rim, z, 2 * half + 0.01, 0.029, 2 * half + 0.01, 'enamel:#252525')
  leafyShrub(k, [x, rim + 0.009, z], half * 2.23, half * 1.56, foliage(onStep ? '#48532a' : '#69672c'), {
    sides: 9,
    cards: onStep ? 43 : 72,
    size: 0.139,
    seed: x,
  })
}

export function sillBox(k: Kit, { x, sill }: Hole) {
  k.box(x, sill + 0.114, 0.169, 1.065, 0.235, 0.243, joinery)
  for (const v of [0.028, 0.216]) k.box(x, sill + v, 0.171, 1.094, 0.024, 0.265, 'enamel:#343638')
  for (let i = -2; i <= 2; i++) {
    const u = x + i * 0.199
    leafyShrub(
      k,
      [u, sill + 0.226, 0.177],
      0.25,
      0.407 + 0.057 * Math.cos(13 * x + i),
      foliage(i % 2 ? '#778836' : '#64782b'),
      { cards: 19, size: 0.135, seed: u }
    )
  }
}

export function hotelSteps(k: Kit) {
  const [[x, half, out]] = steps
  // Keep a level seat beside the upper flight at each end of tread two.
  const widths = [half, 1.325, 0.887, 0.865, 0.848]
  for (const [i, w] of widths.entries()) {
    const reach = out - i * 0.3
    const low = i ? i * 0.18 : foot
    const top = (i + 1) * 0.18
    k.box(
      x,
      (low + top - 0.04) / 2,
      (reach - 0.026) / 2,
      2 * w - 0.033,
      top - low - 0.04,
      reach - 0.026,
      'honedStone:#b39e82'
    )
    k.box(x, top - 0.02, reach / 2, 2 * w, 0.04, reach, 'honedStone:#d4bfa1')
    for (const s of [-1, 1]) panel(k, x + s * w * 0.56, top - 0.106, reach - 0.024, 0.009, 0.128, '#766958')
  }
  for (const s of [-1, 1]) hotelTub(k, x + s * 1.093, 0.83, 0.36, true)
}
