import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { foliage, leafyShrub } from '../plants'
import { deck, pane, soffit } from '../regional/quaysideLaneParts'
import { axes } from '../regional/quaysidePlan'
import { along } from '../regional/wallFrame'

// Public-facing rooms at Wilde Cambridge. The two views of the bar and
// the view out to the terrace give the furniture and finishes. The locations
// of the divisions, shop shelves and reception are estimates.
// https://www.wilde.com/oscars-cambridge
// https://www.wilde.com/cambridge/city-centre
const plaster = '#f0e1c9',
  marble = '#dfc7a1',
  mahogany = '#66351f',
  dark = '#362a23',
  brass = 'metal:#b4945d',
  linen = '#efe3c0',
  light = '#fff4db',
  rose = '#b96340',
  sage = '#7c8870'
const sides = [-1, 1]
const floor = 0.17,
  ceiling = 3.13

/** The oak boards run parallel to the bar and stop at the tiled lobby. */
function boards(k: Kit) {
  const oak = ['#af7952', '#a56d44', '#ae754b', '#b07d50', '#a87146']
  const y = 0.008
  for (let i = 0; i < 84; i++) {
    const front = 0.19 + i * 0.169,
      back = front + 0.167
    const left = front > 4.91 ? -1.22 : 0.19,
      right = front > 3.42 ? 23.27 : 16.95
    const start = (i % 7) * 0.31,
      end = start + right - left
    const tint = 'weatheredOak:' + oak[(i * 3 + Math.floor(i / 4)) % oak.length]
    k.tri([left, y, -front], [right, y, -front], [right, y, -back], tint, [
      [0, start],
      [0, end],
      [0.167, end],
    ])
    k.tri([left, y, -front], [right, y, -back], [left, y, -back], tint, [
      [0, start],
      [0.167, end],
      [0.167, start],
    ])
  }
  k.box(5.63, 0.008, -3.41, 3.04, 0.015, 4.71, '#685242')
  k.box(5.63, 0.017, -3.41, 2.86, 0.005, 4.53, '#926d4d')
  k.box(5.63, 0.02, -3.41, 2.79, 0.004, 4.46, '#76583d')
}

/** An upholstered stool facing the bar at -Z. */
function stool(k: Kit) {
  for (const s of sides)
    for (const t of sides)
      k.box(s * 0.183, 0.362, t * 0.174, 0.033, 0.73, 0.037, mahogany, t * -0.074, 0, s * 0.056)
  k.box(0, 0.736, 0, 0.471, 0.093, 0.443, '#b49776')
  k.box(0, 0.96, 0.22, 0.448, 0.41, 0.043, '#d8c099', 0.12)
  for (const s of sides) k.box(0.218 * s, 0.888, 0.103, 0.038, 0.256, 0.235, '#cfb58d', 0.42)
  for (let i = -3; i <= 3; i++) {
    const l = i * 0.058 - 0.004,
      r = l + 0.008
    k.tri([l, 0.77, 0.224], [r, 0.77, 0.224], [r, 1.15, 0.27], '#9e7d5a')
    k.tri([l, 0.77, 0.224], [r, 1.15, 0.27], [l, 1.15, 0.27], '#9e7d5a')
  }
}

/** The U-shaped counter has a brass foot rail along each return. */
function bar(k: Kit) {
  const front = -9.78
  const board = (w: number) => {
    k.box(0, 0.49, 0, w - 0.1, 0.98, 0.59, mahogany)
    k.box(0, 0.08, 0, w - 0.08, 0.16, 0.6, dark)
    k.box(0, 1.015, 0, w, 0.088, 0.77, marble)
    k.box(0, 0.245, 0.475, w - 0.14, 0.036, 0.036, brass)
    for (const s of sides) k.box(s * (w / 2 - 0.14), 0.245, 0.34, 0.03, 0.039, 0.27, brass)
  }
  k.at(11.42, 0, front, 0, () => board(6.8))
  for (const s of sides)
    k.at(11.42 + 3.025 * s, 0, front - 1.62, (s * Math.PI) / 2, () => {
      board(2.47)
      for (const x of [-0.44, 0.44]) k.at(x, 0, 0.891, 0, () => stool(k))
    })
  for (let i = 0; i < 8; i++) k.at(8.69 + i * 0.78, 0, front + 0.87, 0, () => stool(k))
  // Leave the daylight openings on both sides of the back bar.
  k.at(12.81, 0, -14.43, 0, () => {
    k.box(0, 1.574, -0.24, 2.04, 3.082, 0.084, mahogany)
    k.box(0, 0.5, 0, 2.04, 1, 0.49, dark)
    for (const x of [-1, 0, 1]) k.box(x, 2, 0, 0.049, 2.07, 0.46, mahogany)
    for (let n = 0; n < 4; n++) {
      const h = 1.025 + n * 0.514
      k.box(0, h, 0, 2.064, 0.052, 0.482, mahogany)
      if (n === 3) break
      k.box(0, h + 0.405, -0.13, 1.94, 0.026, 0.077, light)
      for (let i = 0; i < 8; i++) {
        const x = i * 0.228 - 0.799,
          tint = ['#546941', '#924e26', '#446458', '#eac677'][(i + n) % 4],
          b = 0.189 + 0.047 * ((i + n) % 3)
        k.box(x, h + 0.026 + b / 2, 0.04, 0.103, b, 0.111, tint)
        k.box(x, h + b + 0.066, 0.04, 0.044, 0.09, 0.057, tint)
        pane(k, x - 0.047, h + 0.08, x + 0.047, h + 0.172, 0.099, i % 2 ? linen : '#c99061')
      }
    }
  })
  // Plants flank the bottle shelves and shaded lamps light the counter.
  k.cyl(8.628, 0.366, -13.83, 0.358, 0.279, 0.734, dark, 9)
  leafyShrub(k, [8.628, 0.624, -13.83], 1.36, 2.183, foliage('#7a9156'), { seed: 35, sides: 6, cards: 18 })
  for (const x of [8.78, 10.74, 13.64]) {
    k.cyl(x, 1.308, front, 0.018, 0.018, 0.51, brass, 6)
    k.cyl(x, 1.619, front, 0.11, 0.19, 0.234, light, 9)
  }
}

// Long upholstered seats and a few plain cushions, in place of identifiable
// upholstery patterns. The seat faces +Z.
function seating(k: Kit, w: number, tint: string, backs: number) {
  k.box(0, 0.158, 0, w - 0.07, 0.282, 0.73, tint)
  k.box(0, 0.619, -0.322, w, 0.526, 0.211, tint, -0.12)
  for (let i = 0; i < backs; i++) {
    const step = w / backs,
      x = (i + 0.5) * step - w / 2
    k.box(x, 0.358, 0.052, step - 0.017, 0.164, 0.743, tint)
    if (i % 3 !== 1) {
      const cover = [sage, '#d5a585', linen, rose][i % 4]
      k.box(x + 0.07, 0.644, -0.092, 0.425, 0.432, 0.152, cover, -0.248, 0.18, 0.16 * ((i % 3) - 1))
    }
  }
  for (const s of sides) k.box(s * (w / 2 - 0.065), 0.421, -0.045, 0.136, 0.486, 0.77, tint)
}

function pendant(k: Kit, x: number, z: number, y: number, r: number, tint: string) {
  k.cyl(x, (y + ceiling) / 2, z, 0.008, 0.008, ceiling - y, brass, 5)
  k.cyl(x, y + 0.054, z, r * 0.43, r, 0.165, tint, 12)
  k.cyl(x, y - 0.067, z, r, r * 0.78, 0.088, light, 12)
}

function lowTable(k: Kit, x: number, z: number) {
  k.box(x, 0.194, z, 0.525, 0.388, 0.42, dark)
  k.box(x, 0.416, z, 1.377, 0.077, 0.726, mahogany)
  k.box(x + 0.235, 0.47, z, 0.246, 0.032, 0.274, linen, 0, 0.18)
  k.box(x + 0.225, 0.5, z - 0.013, 0.246, 0.03, 0.27, sage, 0, 0.09)
}

function lounge(k: Kit) {
  // Wrap the lounge seating round three walls under a single broad pendant.
  k.box(1.54, ceiling / 2, -11.38, 0.15, ceiling, 6.11, plaster)
  k.at(2.08, 0, -11.38, Math.PI / 2, () => seating(k, 5.77, rose, 7))
  for (const s of sides) {
    k.at(4.41, 0, -11.38 + s * 2.59, s > 0 ? Math.PI : 0, () => seating(k, 3.64, rose, 4))
    lowTable(k, 4.51, -11.53 + s * 1.49)
    k.cyl(4.18, 0.218, -11.53 + s * 0.367, 0.255, 0.244, 0.44, s > 0 ? sage : dark, 9)
  }
  pendant(k, 4.46, -11.53, 2.452, 0.65, linen)
  // Four small picture frames suspended from hooks. No copied pictures.
  k.at(1.633, 0, -11.53, Math.PI / 2, () => {
    for (let i = 0; i < 4; i++) {
      const x = (i - 1.5) * 0.98,
        h = 0.58 + (i % 2) * 0.21
      k.box(x, 1.61, 0.045, 0.739, h, 0.078, mahogany)
      pane(k, x - 0.335, 1.64 - h / 2, x + 0.335, 1.58 + h / 2, 0.091, linen)
      pane(
        k,
        x - 0.278,
        1.71 - h / 2,
        x + 0.278,
        1.51 + h / 2,
        0.095,
        [sage, '#936858', '#586c73', '#b78450'][i]
      )
      for (const s of sides) k.rod(x, 2.644, 0.04, x + s * 0.315, 1.61 + h / 2, 0.04, 0.007, brass, 4)
    }
  })
  // The small window and curtain to the right of the open terrace doors
  // appear on both the operator's lounge photo and Studio Moren's elevation.
  k.box(3.641, ceiling / 2, -3.48, 0.103, ceiling, 6.56, plaster)
  k.at(4.19, 0, -2.22, Math.PI / 2, () => seating(k, 3.098, sage, 3))
  k.at(4.19, 0, -4.72, Math.PI / 2, () => seating(k, 1.821, '#897051', 2))
  k.at(6.791, 0, -2.17, -2.03, () => seating(k, 0.968, rose, 1))
  k.at(7.112, 0, -4.88, -Math.PI / 2, () => seating(k, 1.791, '#c58e58', 2))
  k.at(6.073, 0, -5.145, Math.PI / 2, () => lowTable(k, 0, 0))
  k.cyl(5.947, 0.229, -2.278, 0.192, 0.21, 0.459, '#c58e58', 9)
  k.cyl(5.947, 0.491, -2.278, 0.427, 0.427, 0.064, marble, 11)
  k.cyl(5.86, 0.215, -4.098, 0.291, 0.292, 0.431, sage, 10)
  k.box(7.083, 0.298, -3.59, 0.624, 0.594, 0.648, mahogany)
  k.cyl(7.086, 0.763, -3.59, 0.036, 0.118, 0.353, dark, 7)
  k.cyl(7.086, 0.965, -3.59, 0.118, 0.186, 0.197, '#70523d', 9)
  pendant(k, 5.455, -2.39, 2.353, 0.512, '#d39775')
  // Low ivory curtain below the mullion and a gathered ochre drape.
  k.box(4.7, 0.869, -0.341, 1.452, 1.731, 0.039, '#eae0c8')
  for (let i = 0; i < 14; i++) k.box(4.018 + i * 0.104, 0.869, -0.358, 0.038, 1.731, 0.042, '#dfd2bc')
  for (let i = 0; i < 4; i++)
    k.box(7.047 + i * 0.067, 1.34, -0.39, 0.08, 2.68, 0.104, i % 2 ? '#9a664b' : '#a77651')
  k.box(6.169, 1.508, -0.319, 0.567, 0.397, 0.079, mahogany)
  k.box(6.169, 1.508, -0.363, 0.51, 0.341, 0.02, '#927257')
  k.cyl(7.19, ceiling - 0.069, -0.81, 0.206, 0.161, 0.134, '#4f432e', 8)
  leafyShrub(k, [7.19, ceiling - 0.763, -0.81], 0.934, 0.666, foliage('#749043'), {
    seed: 36,
    sides: 5,
    cards: 15,
  })
  // Pairs of ivory shades on the brass arms over the banquette.
  k.cyl(11.763, 2.8, -7.465, 0.013, 0.013, 0.66, brass, 5)
  k.box(11.763, 2.52, -7.465, 0.022, 0.02, 1.282, brass)
  for (const s of sides) k.cyl(11.763, 2.504, -7.465 + s * 0.632, 0.076, 0.163, 0.181, light, 8)
  // Tables along the banquette on the other side of the aisle.
  k.at(10.23, 0, -6.4, Math.PI, () => seating(k, 5.56, sage, 6))
  for (let i = 0; i < 4; i++) {
    const x = 8.242 + i * 1.354
    k.cyl(x, 0.366, -7.36, 0.049, 0.069, 0.732, dark, 7)
    k.cyl(x, 0.736, -7.36, 0.396, 0.398, 0.057, mahogany, 10)
    k.cyl(x, 0.826, -7.36, 0.041, 0.061, 0.125, dark, 6)
  }
}

function reception(k: Kit) {
  // Desk seen across the lobby, facing the corner entrance on Park Street.
  k.at(25.71, 0, -8.56, 2.595, () => {
    k.box(0, 0.458, 0, 2.76, 0.92, 0.709, mahogany)
    k.box(0, 0.953, 0, 2.87, 0.077, 0.85, marble)
    for (const x of [-0.61, 0.61]) {
      k.box(x, 1.075, -0.175, 0.048, 0.19, 0.05, dark)
      k.box(x, 1.219, -0.175, 0.484, 0.27, 0.035, dark)
      pendant(k, x, -0.055, 2.151, 0.217, linen)
    }
  })
  k.at(24.36, 0, -13.621, -0.458, () => seating(k, 1.179, '#c69840', 1))
  k.at(26.211, 0, -11.836, -1.56, () => seating(k, 0.974, '#b67647', 1))
  k.cyl(24.76, 0.316, -12.037, 0.059, 0.074, 0.632, dark, 7)
  k.cyl(24.76, 0.645, -12.037, 0.44, 0.44, 0.042, mahogany, 9)
  k.at(30.04, 0, -5.415, 2.005, () => {
    k.box(0, 1.224, 0, 2.832, 2.45, 0.096, mahogany)
    k.box(0, 0.275, 0.187, 2.84, 0.55, 0.463, mahogany)
    for (let i = 0; i < 4; i++) {
      const y = 0.58 + i * 0.452
      k.box(0, y, 0.187, 2.84, 0.052, 0.458, '#a37148')
      for (let j = 0; j < 9; j++) {
        const x = (j - 4) * 0.301,
          h = 0.186 + (j % 3) * 0.036
        k.box(x, y + 0.03 + h / 2, 0.274, 0.184, h, 0.16, [linen, sage, rose, '#c69750'][(i + j) % 4])
      }
    }
  })
  pendant(k, 29.46, -7.19, 2.46, 0.67, linen)
}

/** Align the room with the actual edges of the court, Park Street and
 * Round Church Street. Keep it entirely within the built side of the ring. */
export function oscarsCambridge(k: Kit, P: Vec2[], H: Vec2[]) {
  const court = axes(H[3], H[4]),
    park = axes(P[6], P[7]),
    round = axes(P[4], P[5])
  const ring = [
    park.map([25.0, 0.15]),
    park.map([0.04, 0.15]),
    round.map([round.w - 0.06, 0.17]),
    round.map([23.65, 0.17]),
    court.map([24, 3.4]),
    court.map([16.97, 0.17]),
    court.map([0.15, 0.17]),
    court.map([0.15, 4.9]),
    court.map([-1.272, 4.9]),
  ]
  deck(k, ring, floor, '#825a3d')
  soffit(k, ring, floor + ceiling, plaster)
  k.at(0, floor, 0, 0, () => {
    const wall = (l: number, r: number) => k.box((l + r) / 2, ceiling / 2, -0.22, r - l, ceiling, 0.12, plaster)
    for (const i of [3, 4, 6, 7, 8])
      along(k, ring[i], ring[(i + 1) % ring.length], (w) =>
        k.box(w / 2, ceiling / 2, 0, w + 0.032, ceiling, 0.11, plaster)
      )
    along(k, P[6], P[7], () => {
      k.box(13.55, 0.322, -0.22, 22.74, 0.703, 0.12, plaster)
      let l = 2.14
      for (let i = 1; i <= 6; i++) {
        const x = 1.18 + i * 3.74
        wall(l, x - 0.742)
        // Low curtains on the lounge windows, below the daylight openings.
        k.box(x, 1.016, -0.194, 1.395, 0.718, 0.032, '#dbd3bb')
        l = x + 0.742
      }
      wall(l, 25.0)
    })
    along(k, H[3], H[4], (w) => {
      wall(0.08, 3.922)
      wall(5.477, 7.28)
      wall(14.63, w - 0.025)
      k.box(4.7, 2.868, -0.22, 1.56, 0.53, 0.12, plaster)
      boards(k)
      bar(k)
      lounge(k)
      reception(k)
    })
  })
}
