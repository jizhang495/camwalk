import { rng } from '../../art/pixel'
import type { Kit } from '../kit'
import { windowGlass } from '../wallPanel'
import { masonry, opening, panel, sheet, type Point } from './botolphMasonry'
import { collegeGlazing } from './collegeGlazing'
import {
  between,
  downpipe,
  edge,
  granaryDoor,
  lead,
  light,
  pitch,
  sash,
  stock,
  stone,
  wall,
} from './darwinCollege'
import type { BuildingDetail } from './types'

const eave = 8.116
const top = 12.03
const tile = 'agedClay:#735644'
const gault = 'mixedStock:#a9ac90:#8e7e67:1'
const infill = 'mixedStock:#b9bda4:#8c806b:0.93'
const patched = 'mixedStock:#e4d9b4:#b19e83:0.91'
const band = 'honedStone:#c4b693'
const trim = '#fffdf2'
const iron = 'enamel:#303131'
const sides = [-1, 1]
const impost = 3.945
const recess = 0.155
const slotSill = 5.372

// The heads are weathered brick like the piers. Turn the courses round
// the arch and carry the dark soffit back to the later brick blocking.
function archHead(k: Kit, x: number, r: number, height: number) {
  const ring = 'mixedStock:#9da594:#887b64:0.93'
  const count = 22
  const step = (Math.PI * (r + 0.107)) / count
  const arc = (i: number, radius: number, z: number): Point => {
    const angle = (Math.PI * i) / count
    return [x + radius * Math.cos(angle), impost + radius * Math.sin(angle), z]
  }
  for (let i = 0; i < count; i++) {
    const a = arc(i, r, 0),
      b = arc(i + 1, r, 0)
    const c = arc(i + 1, r, -recess),
      d = arc(i, r, -recess)
    const l: Point = [b[0], height, 0],
      h: Point = [a[0], height, 0]
    k.tri(b, a, l, gault)
    k.tri(a, h, l, gault)
    k.tri(
      [x, impost, -recess],
      d,
      c,
      infill,
      [
        [0, impost],
        [d[0] - x, d[1]],
        [c[0] - x, c[1]],
      ],
      k.scope === 'district' ? [0.79, 0.38, 0.38] : undefined
    )
    k.tri(a, b, c, '#42392e')
    k.tri(a, c, d, '#42392e')
    const v = i * step
    const p = arc(i, r, 0.01),
      q = arc(i + 1, r, 0.01)
    const s = arc(i, r + 0.214, 0.01),
      t = arc(i + 1, r + 0.214, 0.01)
    k.tri(p, s, t, ring, [
      [0, v],
      [0.214, v],
      [0.214, v + step],
    ])
    k.tri(p, t, q, ring, [
      [0, v],
      [0.214, v + step],
      [0, v + step],
    ])
  }
}

// Narrow three-pane lights, with a deep white lower rail and a stone sill.
function slot(k: Kit, x: number) {
  const y = slotSill + 0.284
  k.box(x, y, -0.09, 1.207, 0.57, 0.048, sash)
  windowGlass(k, x, y + 0.033, -0.06, 1.085, 0.39, 2, true, 'glass:#646459')
  for (const side of sides) k.box(x + side * 0.181, y + 0.033, -0.039, 0.033, 0.414, 0.045, trim)
  k.box(x, slotSill + 0.049, -0.029, 1.201, 0.111, 0.087, trim)
  k.box(x, slotSill - 0.06, 0.011, 1.396, 0.116, 0.215, band)
  k.box(x, slotSill + 0.576, -0.018, 1.225, 0.054, 0.101, '#c2bca7')
}

function arcade(k: Kit, w: number, street: boolean) {
  const r = street ? 1.023 : 0.96
  const head = impost + r + 0.089
  const centres = street ? [-1.642, 1.642] : [-1.227, 1.246]
  const holes = centres.flatMap((x) => [
    opening(x, 2 * r, -1.3, head, recess),
    opening(x, 1.204, slotSill, slotSill + 0.568, 0.106),
  ])
  masonry(k, w, -1.3, eave, gault, holes, '#5e5648')
  let previous = -w / 2
  for (const x of centres) {
    const width = x - r - previous
    k.box(previous + width / 2, impost - 0.036, 0.024, width, 0.14, 0.169, band)
    previous = x + r
    k.at(x, 0, -recess, 0, () => {
      const low = x < 0 ? opening(0, 1.183, 0.098, 2.565, 0.073) : opening(0, 1.2, 1.461, 2.761, 0.073)
      masonry(k, 2 * r, -1.3, impost, infill, street ? [low] : [], '#696453')
      if (street) {
        if (x < 0) streetDoor(k)
        else lowerWindow(k)
      }
    })
    archHead(k, x, r, head)
    slot(k, x)
  }
  k.box((previous + w / 2) / 2, impost - 0.036, 0.024, w / 2 - previous, 0.14, 0.169, band)
}

// Three unequal rows of recessed panels and a dark letter slot in the
// broad lock rail. Keep the later Henry Morris plaque over the door.
function streetDoor(k: Kit) {
  // The leaf and stiles are painted alike. Keep the recess shallow.
  k.box(0, 1.328, -0.071, 1.184, 2.474, 0.057, '#f6f5ec')
  for (const x of [-0.506, 0, 0.506]) k.box(x, 1.33, -0.052, x === 0 ? 0.115 : 0.177, 2.474, 0.046, '#faf9ef')
  for (const [base, head] of [
    [0.098, 0.356],
    [0.893, 1.284],
    [1.82, 2.027],
    [2.322, 2.565],
  ])
    k.box(0, (base + head) / 2, -0.042, 1.182, head - base, 0.038, '#faf9ef')
  for (const side of sides) {
    for (const y of [0.359, 1.286, 2.03]) k.box(side * 0.236, y, -0.044, 0.352, 0.026, 0.047, '#eeeade')
    const repairs = side < 0 ? [0.537, 0.769, 1.538] : [0.846, 1.692, 1.923]
    for (const y of repairs) panel(k, side * 0.797, y, 0.009, 0.391, 0.154, patched)
  }
  k.box(0, 1.113, -0.011, 0.437, 0.097, 0.038, iron)
  k.box(0, 1.136, 0.007, 0.378, 0.025, 0.017, '#645e53')
  k.ball(-0.496, 1.111, 0.002, 0.038, 0.038, 0.052, iron)
  k.box(0, 0.096, 0.029, 1.243, 0.114, 0.281, stone)
  k.box(0, 2.712, -0.028, 1.489, 0.268, 0.118, 'honedStone:#a99b7c')
  k.cyl(0, 3.88, 0.036, 0.248, 0.248, 0.067, 'enamel:#3f6b9a', 20, Math.PI / 2)
}

function lowerWindow(k: Kit) {
  k.box(0, 2.111, -0.082, 1.204, 1.304, 0.052, sash)
  for (const s of sides) {
    const x = s * 0.306
    windowGlass(k, x, 2.135, -0.047, 0.424, 1.169, 0, true, 'glass:#232725')
    k.box(x, 2.135, -0.026, 0.028, 1.17, 0.036, trim)
    k.box(x, 2.341, -0.021, 0.435, 0.027, 0.034, trim)
    k.box(x, 1.946, -0.007, 0.441, 0.055, 0.051, trim)
  }
  k.box(0, 2.11, -0.017, 0.187, 1.303, 0.086, trim)
  k.box(0, 1.511, -0.007, 1.199, 0.095, 0.104, trim)
  k.box(0, 1.394, 0.047, 1.372, 0.139, 0.255, band)
  k.box(0, 2.798, 0.005, 1.316, 0.071, 0.104, '#63584a')
  k.box(0, 0.174, 0.019, 0.25, 0.131, 0.06, iron)
}

// The left gable light has drawn curtains. The two others show six
// clear panes each and a small circular fitting at the top right.
function triplet(k: Kit) {
  k.box(0, 8.425, -0.01, 4.392, 2.028, 0.096, 'honedStone:#aea184')
  for (const i of [-1, 0, 1]) {
    const x = i * 1.596
    k.box(x, 8.425, 0.048, 1.161, 2.011, 0.062, trim)
    if (i < 0) {
      // The folded curtain reads grey through glass. The white bars
      // still stand out against it in the winter photograph.
      for (let j = 0; j < 12; j++) {
        const u = x + (j - 5.5) * 0.076
        panel(k, u, 8.402, 0.093, 0.076, 1.742, j % 2 ? 'glass:#8b8c80' : 'glass:#787d76', 0.83, 1.03)
      }
    } else
      collegeGlazing(k, x, 8.402, 0.102, 0.915, 1.742, {
        style: 'sash',
        seed: i + 9,
        curtain: 'open',
        rail: 1 / 3,
      })
    k.box(x, 8.402, 0.121, 0.034, 1.751, 0.032, trim)
    for (const side of sides) {
      k.box(x + side * 0.522, 8.412, 0.101, 0.113, 1.994, 0.077, trim)
      k.box(x, 8.402 + side * 0.29, 0.136, 0.922, side > 0 ? 0.032 : 0.047, 0.039, trim)
    }
    k.box(x, 9.348, 0.098, 1.117, 0.124, 0.086, '#d1c8b7')
    k.box(x, 7.486, 0.127, 1.184, 0.078, 0.148, trim)
  }
  k.cyl(1.815, 8.971, 0.107, 0.139, 0.139, 0.038, '#313331', 14, Math.PI / 2)
  k.box(0, 7.375, 0.064, 4.473, 0.099, 0.208, band)
  k.box(0, 9.47, 0.084, 4.465, 0.073, 0.202, band)
}

// The view through the left cheek gives about half the width of the
// front pane. The depth and cants are estimated from that oblique view.
function oriel(k: Kit) {
  const back = 0.479,
    face = 0.32,
    depth = 0.56
  function pane(width: number, side: boolean) {
    k.box(0, 4.529, -0.049, width, 1.414, 0.074, sash)
    windowGlass(
      k,
      0,
      4.534,
      0.002,
      width - (side ? 0.174 : 0.137),
      1.144,
      0,
      true,
      side ? 'glass:#4b5150' : 'glass:#5d6260'
    )
    for (const s of sides) {
      k.box(s * (width / 2 - 0.031), 4.534, 0.013, 0.086, 1.237, 0.059, trim)
      k.box(0, 4.534 + s * 0.613, 0.007, width + 0.047, 0.094, 0.083, trim)
    }
    k.box(0, 3.817, 0.007, width + 0.068, 0.116, 0.123, trim)
    k.box(0, 3.742, -0.016, width + 0.042, 0.049, 0.097, band)
    k.box(0, 5.241, 0.008, width + 0.072, 0.085, 0.133, lead)
  }
  k.at(0, 0, depth, 0, () => pane(2 * face, false))
  for (const s of sides) {
    k.at((s * (face + back)) / 2, 0, depth / 2, s * Math.atan2(depth, back - face), () =>
      pane(Math.hypot(depth, back - face), true)
    )
  }
  sheet(k, [-back, 3.73, 0], [back, 3.73, 0], [face, 3.73, depth], [-face, 3.73, depth], '#b9ad9a')
  sheet(k, [-face, 5.27, depth], [face, 5.27, depth], [back, 5.27, 0], [-back, 5.27, 0], lead)
}

// Exposed buff repairs are concentrated near the pavement and below
// the high sashes. Pick out whole faces in the same 13 courses per metre
// as the backing, leaving all the mortar on the original wall.
function wornStock(k: Kit, w: number) {
  const random = rng(138164885)
  const brown = 'mixedStock:#bf8d68:#8f765b:0.86'
  const burnt = 'mixedStock:#76756a:#7e7060:0.84'
  const buff = 'mixedStock:#faebca:#c2b198:0.97'
  function patch(left: number, right: number, low: number, high: number, density: number) {
    for (let row = Math.ceil(low * 13); row < Math.floor(high * 13); row++) {
      const y = (row + 0.5) / 13
      for (let pair = Math.floor(left * 3); pair <= Math.ceil(right * 3); pair++) {
        if (random(1) > density) continue
        const header = random(1) < 0.42
        const x = (pair + (header ? 5 / 6 : 1 / 3) - ((row + 1) % 2) / 2) / 3
        const width = header ? 0.093 : 0.202
        if (x - width / 2 < left || x + width / 2 > right) continue
        const tone = random(1)
        const tint = tone < 0.21 ? brown : tone < 0.53 ? burnt : buff
        panel(k, x, y, 0.008, width, 0.059, tint)
      }
    }
  }
  patch(-w / 2, -2.665, 0.3, 1.54, 0.74)
  patch(-w / 2, -2.665, 1.54, 3.82, 0.16)
  patch(-0.619, 0.619, 0.38, 1.11, 0.66)
  patch(-0.619, 0.619, 1.11, 3.82, 0.13)
  patch(2.665, w / 2, 0.37, 3.82, 0.15)
  for (const s of sides) patch(s * 3.18 - 0.73, s * 3.18 + 0.73, 5.39, 7.87, 0.13)
  patch(-2.37, 2.37, 6.05, 7.25, 0.28)
}

function streetGable(k: Kit, w: number) {
  arcade(k, w, true)
  wornStock(k, w)
  const apex: Point = [0, top, 0]
  const foot: Point = [0, eave, 0]
  const upper = 'mixedStock:#c9c8b6:#998874:1'
  k.tri(
    [-w / 2, eave, 0],
    foot,
    apex,
    upper,
    undefined,
    k.scope === 'district' ? [0.61, 1.08, 0.77] : undefined
  )
  k.tri(foot, [w / 2, eave, 0], apex, upper, undefined, k.scope === 'district' ? [1.08, 0.61, 0.77] : undefined)
  const slope = Math.atan2(top - eave, w / 2)
  const length = Math.hypot(w / 2, top - eave) + 0.268
  for (const side of sides) {
    const x = (side * length * Math.cos(slope)) / 2
    const y = top - (length * Math.sin(slope)) / 2
    k.box(x, y, 0.084, length, 0.216, 0.311, '#413a31', 0, 0, -side * slope)
    k.box(x, y + 0.183, 0.118, length, 0.084, 0.326, tile, 0, 0, -side * slope)
  }
  k.rod(0, top + 0.056, -0.09, 0, top + 0.056, 0.292, 0.152, '#5d5042', 8)
  triplet(k)
  k.at(-3.215, 0, 0, 0, () => oriel(k))

  // The shouldered stack rises through the left slope. The former
  // ridge-centred stack was almost completely hidden by the gable.
  k.at(-2.083, 0, -3.019, 0, () => {
    k.box(0, 10.483, 0, 0.818, 3.51, 0.732, gault)
    k.box(0, 11.815, 0, 0.962, 0.096, 0.84, infill)
    k.box(0, 12.155, 0, 1.008, 0.132, 0.897, gault)
    k.box(0, 12.284, 0, 1.053, 0.112, 0.939, '#6e6254')
    for (const [x, z, h] of [
      [-0.225, -0.166, 0.303],
      [-0.134, 0.171, 0.473],
      [0.188, 0.065, 0.783],
    ]) {
      k.cyl(x, 12.33 + h / 2, z, 0.117, 0.144, h, '#865344', 10)
      k.cyl(x, 12.302 + h, z, 0.139, 0.139, 0.079, '#6d4439', 10)
    }
  })
}

function linkBay(k: Kit, w: number) {
  wall(k, w, 3.035, 'mixedStock:#f6f7ec:#b9ad94:0.7')
  k.box(0, 3.045, 0.008, w + 0.12, 0.161, 0.299, stone)
}

const model: BuildingDetail = {
  id: 'w138164885',
  name: 'Old Granary street gable',
  view: [-204.781, 293.328, -195.426, 306.179, 5.21],
  mass(k, { points: p }) {
    const ridge = between(p[0], p[1]),
      joint = between(p[5], p[7])
    edge(k, p[0], p[1], (w) => streetGable(k, w))
    edge(k, p[1], p[4], (w) => {
      arcade(k, w, false)
      k.at(0, 0, -recess, 0, () => granaryDoor(k, 1.391, 0.129, 1.038, 2.354))
      downpipe(k, -w / 2 + 0.143, eave)
      k.box(0, eave - 0.046, 0.072, w + 0.11, 0.188, 0.238, '#544637')
    })
    edge(k, p[4], p[5], (w) => wall(k, w, eave, gault))
    edge(k, p[5], p[7], (w) => wall(k, w, eave, gault))
    edge(k, p[7], p[8], (w) => {
      wall(k, w, eave, gault)
      light(k, 0, 2.336, 1.178, 0.763, 1, 1)
      light(k, 0, 4.843, 1.262, 1.89, 3, 4)
      k.box(0, 7.429, 0.215, 1.383, 1.704, 0.53, sash)
      k.at(0, 0, 0.471, 0, () => light(k, 0, 7.399, 1.219, 1.536, 3, 3))
      k.box(0, 8.275, 0.198, 1.604, 0.134, 0.746, lead)
    })
    edge(k, p[8], p[9], (w) => {
      wall(k, w, eave, stock)
      light(k, -0.951, 4.979, 1.25, 1.849, 3, 4)
      downpipe(k, -w / 2 + 0.113, eave)
    })
    edge(k, p[9], p[0], (w) => {
      wall(k, w, eave, gault)
      light(k, w / 2 - 1.884, 4.908, 1.061, 1.628, 2, 3)
      downpipe(k, w / 2 - 0.144, eave)
      k.box(0, impost - 0.036, 0.03, w, 0.138, 0.159, band)
      k.box(0, eave - 0.046, 0.072, w + 0.11, 0.188, 0.238, '#544637')
    })
    // Small link to the library, below the white oriel seen from the street.
    edge(k, p[11], p[0], (w) => linkBay(k, w))
    edge(k, p[9], p[10], (w) => linkBay(k, w))
    edge(k, p[10], p[11], (w) => linkBay(k, w))
    pitch(k, p[11], p[0], 3.081, p[10], p[9], 3.113, lead)

    // At the turn towards the pond the ridge meets the long balcony range.
    const valley = between(ridge, joint, 0.79)
    const bend = between(ridge, joint, 0.538),
      hip = between(ridge, joint, 0.897)
    pitch(k, p[1], p[4], eave, ridge, valley, top, tile)
    pitch(k, p[4], p[5], eave, valley, joint, top, tile)
    pitch(k, p[7], p[8], eave, joint, hip, top, tile)
    pitch(k, p[8], p[9], eave, hip, bend, top, tile)
    pitch(k, p[9], p[0], eave, bend, ridge, top, tile)
    k.rod(ridge[0], top, ridge[1], joint[0], top, joint[1], 0.104, '#78634e', 6)
    return true
  },
}
export default model
