import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { pitch, plate, rect, wall } from '../regional/magdaleneRiver'
import { origin, yaw } from '../regional/places/plans/langdonHouse'
import { pierced, type Hole } from '../regional/quaysideParts'
import { panel, windowGlass } from '../wallPanel'
import type { BuildingDetail } from './types'

// The entrance photographs are from the inner court. Retain the private
// perimeter and show only the shallow lobby behind the glazed doors.
// https://www.carehomeprofessional.com/double-care-home-acquisition-for-athena-care-home-group/
// https://lottie.org/care-home/england/1-16124582904/langdon-house/
const stock = 'mixedStock:#eddcb5:#ac967c:0.24'
const tile = 'concreteTile:#785746'
const white = 'enamel:#eeeede'
const board = 'weatheredOak:#463734'
const lining = 'metal:#5a5550'
const eaves = 5.442
const width = 29.482
const depth = 13.546
const run = 5.46
const valley = 7.079
const crest = 7.884
const east = 8.682
const centre = 23.16
const door = { x: centre, w: 3.76, sill: 0.053, h: 2.354 }
const casement = (x: number, sill = 3.392, w = 1.453, h = 1.417): Hole => ({ x, sill, w, h })

function windows(k: Kit, face: Vec2[], lights: Hole[], seed: number, entry = false) {
  pierced(k, face, entry ? [...lights, door] : lights, stock, 0.144)
  for (const { x, w, h, sill } of lights) {
    const y = sill + h / 2
    panel(k, x, y, -0.152, w + 0.024, h + 0.024, '#343537')
    windowGlass(k, x, y, -0.124, w, h, seed++, sill < 2)
    for (const s of [-1, 1]) {
      k.box(x + s * (w / 2 - 0.034), y, -0.076, 0.071, h, 0.086, white)
      k.box(x, y + s * (h / 2 - 0.037), -0.079, w - 0.125, 0.079, 0.085, white)
    }
    if (w > 3) {
      for (const s of [-1, 1]) k.box(x + (s * w) / 6, y, -0.079, 0.077, h - 0.133, 0.083, white)
    } else if (w > 1.09) k.box(x + 0.151 * w, y, -0.079, 0.079, h - 0.133, 0.083, white)
    if (entry && w < 0.8 && h > 1.3) {
      panel(k, x, sill + h - 0.19, -0.083, w - 0.122, 0.23, '#464239')
      k.box(x, sill + h - 0.332, -0.071, w - 0.125, 0.062, 0.081, white)
    }
    k.box(x, sill - 0.022, -0.019, w + 0.061, 0.064, 0.31, white)
  }
}

// The cadence of the back and outside lights is estimated from the
// court. The turns between wings use the mapped wall lengths.
function elevation(k: Kit, a: Vec2, b: Vec2, count: number) {
  wall(k, a, b, (w) => {
    const lights: Hole[] = []
    for (let i = 0; i < count; i++) {
      const x = ((i + 0.5) / count - 0.5) * w
      lights.push(casement(x), casement(x, 0.781))
    }
    windows(k, rect(-w / 2, -0.64, w / 2, eaves), lights, Math.round(w * 61))
    k.box(0, eaves - 0.073, 0.058, w, 0.184, 0.179, lining)
    for (const sign of [-1, 1]) k.cyl(sign * (w / 2 - 0.517), 2.527, 0.095, 0.052, 0.059, 5.773, lining, 6)
  })
}

// Only the entrance glazing is clear. The private lobby ends at the
// second pair of closed doors. Its depth and furnishing are estimates.
function lobby(k: Kit) {
  const plaster = 'render:#d8d2ba'
  k.box(0, -0.023, -1.499, 4.079, 0.144, 3.035, 'stone:#aca599')
  k.box(0, 2.483, -1.548, 4.047, 0.146, 3.047, plaster)
  k.box(0, 1.22, -3.037, 4.023, 2.433, 0.124, plaster)
  k.box(0, 0.055, -0.687, 1.894, 0.015, 0.97, 'matte:#554946')
  for (const s of [-1, 1]) {
    k.box(1.944 * s, 1.224, -1.518, 0.102, 2.44, 3.032, plaster)
    k.box(0.467 * s, 1.184, -2.964, 0.927, 2.237, 0.067, white)
    panel(k, 0.467 * s, 1.571, -2.922, 0.763, 1.193, 'glass:#626a68')
    k.box(0.103 * s, 1.019, -2.908, 0.041, 0.197, 0.083, lining)
    k.box(1.497 * s, 0.453, -1.974, 0.627, 0.113, 0.569, '#934443')
    k.box(1.497 * s, 0.735, -2.222, 0.62, 0.513, 0.112, '#a24f4e', -0.114)
    for (const side of [-1, 1]) {
      k.box(1.497 * s + side * 0.267, 0.276, -1.974, 0.065, 0.441, 0.509, board)
      k.box(1.497 * s + side * 0.267, 0.521, -1.974, 0.101, 0.302, 0.539, '#994343')
    }
  }
  for (let i = 0; i < 4; i++) {
    const x = (i - 1.5) * 0.94
    const z = i === 1 || i === 2 ? -0.048 : -0.109
    panel(k, x, 1.229, z, 0.945, 2.346, 'plateGlass:#adc4c5')
    for (const s of [-1, 1]) {
      k.box(x + s * 0.442, 1.227, z + 0.008, 0.061, 2.357, 0.061, white)
      k.box(x, 1.227 + s * 1.125, z + 0.009, 0.833, 0.097, 0.064, white)
    }
    for (const y of [0.931, 1.595])
      for (const s of [-1, 1]) panel(k, x + s * 0.221, y, z + 0.013, 0.077, 0.072, '#d7d5c5')
  }
  k.box(0, 2.373, 0.038, 3.844, 0.123, 0.134, white)
  k.box(0, 2.333, 0.124, 0.231, 0.057, 0.087, 'matte:#393935')
  k.box(-1.994, 1.249, 0.047, 0.159, 0.307, 0.116, lining)
}

function entrance(k: Kit) {
  const lights = [
    casement(19.997, 0.126, 1.47, 2.253),
    casement(22.405, 3.792, 0.768, 1.062),
    casement(24.288, 3.391, 0.769),
    casement(26.112, 3.391, 0.78),
    casement(27.857, 1.448, 0.757, 0.732),
  ]
  for (const x of [2.712, 7.357, 14.111, 18.773]) lights.push(casement(x, 3.347, 3.451, 1.519))
  for (const x of [2.715, 7.361]) lights.push(casement(x, 0.766, 2.194))
  windows(k, rect(0, -0.631, width, eaves), lights, 537, true)
  k.at(centre, 0, 0, 0, () => lobby(k))
  k.box(width / 2, eaves - 0.079, 0.067, width, 0.178, 0.183, lining)
  // Dark boarded bays end against the white frame. Leave the
  // entrance head plain as in the later Athena photograph.
  for (const [x, w] of [
    [14.815, 8.881],
    [21.003, 0.531],
  ]) {
    k.box(x, 1.129, 0.042, w, 2.597, 0.077, board)
    for (let y = 0.114; y < 2.381; y += 0.147) panel(k, x, y, 0.084, w, 0.014, '#231e1d')
  }
  k.box(17.795, 2.648, 0.091, 14.829, 0.425, 0.211, board)
  k.box(27.254, 2.663, 0.061, 4.112, 0.335, 0.132, board)
  k.box(26.694, 1.182, 0.027, 2.633, 0.274, 0.061, 'metal:#413d38')
  for (const x of [11.823, 16.427, 20.976, 29.241]) {
    k.cyl(x, 2.534, 0.157, 0.093, 0.096, 5.652, board, 8)
    k.cyl(x, 5.006, 0.157, 0.103, 0.104, 0.228, 'metal:#9d9997', 8)
  }
  for (const x of [0.72, 10.271, 25.245]) k.cyl(x, 2.534, 0.134, 0.066, 0.069, 5.749, lining, 7)
}

// EA TL4555 / TL4560 cross-sections show two unequal slopes with
// a vertical step. The lower planes meet in the two diagonal valleys,
// while both wing ridges stand higher than the middle one.
function step(k: Kit, a: Vec2, b: Vec2, y0: number, y1: number, high: number) {
  wall(k, a, b, (w) => {
    const left = -w / 2,
      right = w / 2
    plate(
      k,
      [
        [left, y0],
        [right, y1],
        [right, high],
        [left, high],
      ],
      [],
      lining
    )
    k.box(0, high, 0, w + 0.103, 0.101, 0.154, lining)
    const n = Math.ceil(w / 1.192)
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5) / n
      const y = y0 + t * (y1 - y0)
      k.box(left + t * w, (y + high) / 2, 0.018, 0.043, high - y, 0.064, 'metal:#858382')
    }
  })
}

function gable(k: Kit, side: number, span: number, high: number, cut = 0) {
  const right = span * side
  const x = side * cut
  const peak = side * run
  const face: Vec2[] = [
    [x, -0.64],
    [right, -0.64],
    [right, eaves],
    [peak, high],
  ]
  if (cut < run) {
    const low = eaves + (cut * (valley - eaves)) / run
    face.push([peak, valley], [x, low])
    k.rod(x, low, 0, peak, valley, 0, 0.071, lining, 6)
  }
  k.rod(peak, high, 0, right, eaves, 0, 0.071, lining, 6)
  const lights: Hole[] = []
  for (const u of [3.025, span - 3.629]) {
    if (u > cut + 1.472) lights.push(casement(u * side), casement(u * side, 0.781))
  }
  windows(k, face, lights, Math.round(45 * right + 1462))
}

function wing(k: Kit, side: number, span: number, front: number, back: number, high: number) {
  const edge = side * span,
    peak = side * run
  const heel = side < 0 ? -2.485 : peak
  const drop = eaves + Math.abs(heel / run) * (valley - eaves)
  if (side < 0) {
    elevation(k, [0, front], [0, 0], 4)
    elevation(k, [edge, -back], [edge, front], 8)
    step(k, [peak, front], [peak, -run], valley, valley, high)
    step(k, [peak, -run], [peak, -depth], crest, eaves, high)
    step(k, [peak, -depth], [peak, -back], valley, valley, high)
    // Only the west return has a short length of the lower pitch at its rear.
    pitch(
      k,
      [
        [peak, valley, -back],
        [heel, drop, -back],
        [heel, drop, -depth],
        [peak, valley, -depth],
      ],
      tile
    )
    wall(k, [peak, -depth], [heel, -depth], (w) =>
      plate(
        k,
        [
          [-w / 2, eaves],
          [w / 2, eaves],
          [w / 2, drop],
          [-w / 2, valley],
        ],
        [],
        stock
      )
    )
    wall(k, [heel, -depth], [heel, -back], (w) => plate(k, rect(-w / 2, -0.64, w / 2, drop), [], stock))
  } else {
    elevation(k, [0, 0], [0, front], 5)
    elevation(k, [edge, front], [edge, -back], 9)
    step(k, [peak, -run], [peak, front], valley, valley, high)
    step(k, [peak, -depth], [peak, -run], eaves, crest, high)
    wall(k, [peak, -back], [peak, -depth], (w) => plate(k, rect(-w / 2, -0.64, w / 2, high), [], stock))
  }
  pitch(
    k,
    [
      [0, eaves, front],
      [0, eaves, 0],
      [peak, valley, -run],
      [peak, valley, front],
    ],
    tile
  )
  pitch(
    k,
    [
      [peak, high, front],
      [edge, eaves, front],
      [edge, eaves, -back],
      [peak, high, -back],
    ],
    tile
  )
  k.at(0, 0, front, 0, () => gable(k, side, span, high))
  k.at(0, 0, -back, Math.PI, () => gable(k, -side, span, high, Math.abs(heel)))
}

function covering(k: Kit) {
  pitch(
    k,
    [
      [0, eaves, 0],
      [width, eaves, 0],
      [width + run, valley, -run],
      [-run, valley, -run],
    ],
    tile
  )
  pitch(
    k,
    [
      [-run, crest, -run],
      [width + run, crest, -run],
      [width + run, eaves, -depth],
      [-run, eaves, -depth],
    ],
    tile
  )
  step(k, [-run, -run], [width + run, -run], valley, valley, crest)
  elevation(k, [width + run, -depth], [-2.485, -depth], 9)
  wing(k, -1, 13.762, 17.967, 16.568, 8.559)
  k.at(width, 0, 0, 0, () => wing(k, 1, 15.03, 23.184, 16.418, east))
}

export default {
  id: 'w60544154',
  name: 'Langdon House',
  view: [1431.882, -1638.836, 1415.769, -1649.396, 2.858],
  wall: stock,
  roof: tile,
  eaves,
  roofRise: east - eaves,
  mass(k, site) {
    if (site.points.length !== 12) return false
    k.at(origin[0], 0, origin[1], yaw, () => {
      entrance(k)
      covering(k)
    })
    return true
  },
} satisfies BuildingDetail
