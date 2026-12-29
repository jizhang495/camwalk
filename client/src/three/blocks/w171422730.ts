import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { length, yawOf } from '../streetPlan'
import { windowGlass } from '../wallPanel'
import type { BuildingDetail } from './types'

// 69 Rock Road, east side. The regional fallback establishes the right-hand
// door and stepped silhouette. Here the screens have open holes, the long
// window heads stand back from the stonework and the garden has its own doors.
// Original plans and front, south and garden views, pp. 3–7, approved June 2017.
// https://friendsofrockroadlibrary.wordpress.com/wp-content/uploads/2014/10/rock_road_library4.pdf
// John Sutton, 25 May 2021, https://www.geograph.org.uk/photo/6848087
// The sign, side entrance, closed outer doors and brick return follow this
// view. The 5.55 m setback, light-well positions and colours are estimates.
const centre = 7.36,
  recess = 5.55,
  // The designation describes mixed red, grey and brown faces on the
  // street and the first part of the return, then more even red rustics.
  brick = 'mixedStock:#f5b9aa:#a38f7f:0.98',
  rustic = 'brick:#ebc8b5:#997865:0.72',
  dress = 'castConcrete:#b6b4aa',
  steel = 'enamel:#e8e6d9',
  frame = 'metal:#3b4040',
  glass = 'glass:#516673',
  deck = 4.16

/** Front Crittalls have larger centre panes. The garden lights have an even grid. */
function window(k: Kit, x: number, w: number, base: number, top: number, front?: string) {
  const y = (base + top) / 2,
    h = top - base,
    paint = front ? 'enamel:#fffdf6' : steel
  k.box(x, y, 0.032, w + 0.09, h + 0.09, 0.072, frame)
  if (front) windowGlass(k, x, y, 0.084, w, h, 3 + Math.sign(x), false, front)
  else k.box(x, y, 0.073, w, h, 0.024, glass)
  for (const s of [-1, 1]) {
    k.box(x + (s * w) / 2, y, 0.101, 0.054, h + 0.048, 0.056, paint)
    k.box(x, y + (s * h) / 2, 0.105, w, 0.05, 0.057, paint)
    if (front) k.box(x + s * (w / 2 + 0.106), y, 0.096, 0.164, h + 0.08, 0.24, dress)
  }
  for (const at of front ? [-0.248, 0.248] : [-0.25, 0, 0.25])
    k.box(x + at * w, y, 0.102, front ? 0.044 : 0.032, h, 0.045, paint)
  for (const at of front ? [0.132, 0.32, 0.68, 0.868] : [0.2, 0.4, 0.6, 0.8])
    k.box(x, base + at * h, 0.106, w, front ? 0.044 : 0.034, 0.05, paint)
  k.box(x, base - 0.108, 0.143, w + (front ? 0.51 : 0.29), 0.151, 0.318, dress)
  k.box(x, top + 0.106, 0.09, w + (front ? 0.38 : 0.21), 0.14, 0.24, front ? dress : brick)
}

/** Diagonals stand above the actual roof, with daylight between them. */
function pierced(k: Kit, x: number, w: number) {
  for (const s of [-1, 1]) k.box(x + s * (w / 2 - 0.235), 4.53, -0.07, 0.47, 0.76, 0.3, brick)
  k.box(x, 4.268, -0.032, w, 0.216, 0.388, dress)
  const pitch = (w - 0.94) / 5,
    span = Math.hypot(pitch, 0.48),
    tilt = Math.atan(pitch / 0.48)
  for (let i = -2; i <= 2; i++)
    for (const s of [-1, 1]) k.box(x + i * pitch, 4.607, -0.02, 0.092, span, 0.155, '#603e36', 0, 0, s * tilt)
  k.box(x, 4.896, -0.02, w + 0.05, 0.154, 0.4, '#68534b')
}

/** Panelled outer leaves. The automatic doors are inside. */
function leaf(k: Kit, x: number, w: number) {
  k.box(x, 1.18, 0.1, w, 2.19, 0.072, '#884b2d')
  for (const y of [0.5, 1.21, 1.92]) {
    k.box(x, y, 0.14, w - 0.15, 0.59, 0.025, '#552e1f')
    k.box(x, y, 0.155, w - 0.205, 0.535, 0.027, '#9e5b36')
  }
}

function entrance(k: Kit, x: number) {
  k.box(x, 1.47, 0.037, 1.782, 2.98, 0.096, frame)
  for (const s of [-1, 1]) {
    const jamb = x + s * 1.015
    k.box(jamb, 1.52, 0.117, 0.25, 3.04, 0.31, dress)
    k.box(jamb + s * 0.178, 1.64, 0.063, 0.104, 3.28, 0.215, dress)
    k.box(jamb, 0.217, 0.141, 0.308, 0.434, 0.362, 'stone:#bcb5a5')
    leaf(k, x + s * 0.4, 0.786)
    k.box(x + s * 0.073, 1.102, 0.189, 0.035, 0.35, 0.109, 'metal:#d0ba88')
  }
  k.box(x, 0.031, 0.132, 1.904, 0.11, 0.336, 'stone:#91897b')
  k.box(x, 3.137, 0.111, 2.289, 0.376, 0.33, dress)
  k.box(x, 3.384, 0.143, 2.563, 0.124, 0.446, dress)
  k.box(x, 2.61, 0.095, 1.624, 0.506, 0.039, glass)
  // Geometrical fanlight above the double doors.
  for (const centre of [-0.54, 0, 0.54])
    for (let j = 0; j < 4; j++) {
      const a = Math.PI / 4 + (j * Math.PI) / 2
      k.box(
        x + centre + Math.cos(a) * 0.183,
        2.61 + Math.sin(a) * 0.183,
        0.139,
        0.033,
        0.373,
        0.045,
        steel,
        0,
        0,
        a
      )
    }
}

/** Ironwork at the edge of the mapped building. The garden gate on Rock
 * Road stays open. This ramp is behind the existing collision line. */
function ramp(k: Kit, w: number) {
  const rail = 'metal:#797b75',
    iron = 'enamel:#242826',
    run = recess - 1.32
  k.box(0, 0.04, 0.66, w, 0.38, 1.32, dress)
  k.box(0, 0.05, 1.32 + run / 2, w, 0.15, Math.hypot(run, 0.21), dress, Math.atan(0.21 / run))
  for (const s of [-1, 1]) {
    const x = s * 1.02
    for (const z of [1.32, 1.32 + run / 2, recess - 0.12]) {
      k.cyl(x, 0.69 - ((z - 1.32) * 0.21) / run, z, 0.026, 0.026, 0.94, rail, 6)
    }
    k.rod(x, 1.15, 1.32, x, 0.94, recess - 0.12, 0.026, rail, 6)
  }
  // Enclose the opening and its long south edge only.
  const guard = (width: number) => {
    for (const y of [0.18, 1.12]) k.box(0, y, 0, width, 0.045, 0.052, iron)
    const bars = Math.round(width / 0.115)
    for (let i = 0; i <= bars; i++) {
      const x = (i / bars - 0.5) * width
      if (i % 12 === 0 || i === bars) k.box(x, 0.55, 0, 0.052, 1.35, 0.032, iron)
      else k.box(x, 0.67, 0, 0.022, 1.04, 0.032, iron)
    }
  }
  k.at(0, 0, recess - 0.035, 0, () => guard(w))
  k.at(w / 2 - 0.04, 0, recess / 2, Math.PI / 2, () => guard(recess))
}

function rockRoad(k: Kit, wing: number) {
  // The central face stands proud of both wings. Leave deep openings in
  // its face for the three high lights instead of glazing over a flat wall.
  const sill = 1.7,
    base = sill - 0.135,
    head = 4.157
  k.box(0, (base - 0.105) / 2, 0.117, centre, base + 0.105, 0.278, brick)
  k.box(0, 0.161, 0.159, centre + 0.043, 0.316, 0.247, 'brick:#bd967a')
  for (const s of [-1, 1]) {
    k.box(s * 3.143, (base + head) / 2, 0.117, 1.074, head - base, 0.278, brick)
    k.box(s * 1.068, (base + head) / 2, 0.117, 0.406, head - base, 0.278, brick)
  }
  // The small northern door and light can both be seen above the front hedge.
  const north = -(centre + wing) / 2
  pierced(k, north, wing)
  window(k, north - 0.78, 0.64, 0.95, 2.67)
  leaf(k, north + 0.52, 0.92)
  window(k, north + 0.52, 0.8, 2.42, 2.79)
  k.cyl(north + 0.52, 3.24, 0.087, 0.135, 0.135, 0.131, '#e0dbbd', 10, Math.PI / 2)
  k.at(0, 0, 0.104, 0, () => {
    window(k, -1.98, 1.104, sill, 4.1, 'glass:#858e88')
    window(k, 0, 1.43, sill, 4.1, 'glass:#2b3037')
    window(k, 1.98, 1.104, sill, 4.1, 'glass:#343537')
  })
  k.box(0, 4.747, 0.013, centre, 1.18, 0.486, brick)
  k.box(0, 4.482, 0.109, centre + 0.137, 0.225, 0.433, dress)
  k.box(0, 4.333, 0.149, centre + 0.078, 0.069, 0.386, dress)
  k.box(0, 5.61, 0.022, 5.2, 0.548, 0.468, brick)
  for (const s of [-1, 1]) k.box(s * 3.14, 5.359, 0.011, 1.132, 0.112, 0.574, dress)
  k.box(0, 5.924, 0.02, 5.32, 0.112, 0.573, dress)
  k.box(0, 5.238, 0.28, 1.51, 0.518, 0.132, dress)
  k.sign(0, 5.238, 0.352, 1.17, 0.373, '1935', 'transparent', '#807767', 0, {
    tracking: 0.15,
    weight: 700,
  })
  // The 2020 and 2021 photographs place the blue board on this pier.
  k.box(3.16, 3.36, 0.304, 0.82, 1.11, 0.074, 'enamel:#2359a6')
  for (const [i, word] of ['Rock', 'Road', 'Library'].entries())
    k.sign(3.16, 3.55 - i * 0.268, 0.354, 0.76, 0.257, word, 'transparent', '#fbfaf6', 0, {
      font: 'Arial,sans-serif',
      height: 0.93,
      weight: 600,
    })
  k.sign(3.16, 3.8, 0.354, 0.72, 0.106, 'Cambridgeshire County Council', 'transparent', '#fbfaf6', 0, {
    font: 'Arial,sans-serif',
  })
}

const model: BuildingDetail = {
  id: 'w171422730',
  name: 'Rock Road Library',
  view: [1668.4, 1972.83, 1683.15, 1968.8, 2.72],
  wall: rustic,
  roof: 'metal:#787771',
  eaves: deck,
  roofRise: 0,
  // Leave the mapped outer corners and all collision in place. In the
  // visible shell, cut the ramp out of the south-west corner of the roof.
  shell(site) {
    const [a, b, c, d] = site.points,
      w = length(d, a),
      turn = (w - centre) / (2 * w),
      u = recess / length(a, b)
    const corner: Vec2 = [a[0] + turn * (d[0] - a[0]), a[1] + turn * (d[1] - a[1])]
    const back = ([x, z]: Vec2): Vec2 => [x + u * (b[0] - a[0]), z + u * (b[1] - a[1])]
    return { ...site, points: [back(a), b, c, d, corner, back(corner)] }
  },
  facade(k, { w, yaw }) {
    if (Math.sin(yaw) < -0.95) {
      if (w > centre) k.at((w - centre) / 2, 0, 0, 0, () => rockRoad(k, w - centre))
      else {
        pierced(k, 0, w)
        ramp(k, w)
        k.at(0, 0.22, 0, 0, () => entrance(k, 0))
      }
      return true
    }
    if (w < 8 && Math.cos(yaw) > 0.95) {
      // Blank south return of the reading room. Continue the cement band
      // over the mixed reds and browns to the lower pierced parapet.
      k.box(-0.125, 2.6, -0.085, w + 0.25, 5.47, 0.216, brick)
      k.box(-0.1, 4.482, 0.03, w + 0.22, 0.225, 0.15, dress)
      k.box(-0.1, 4.333, 0.034, w + 0.22, 0.069, 0.175, dress)
      k.box(0, 5.359, -0.096, w + 0.06, 0.112, 0.34, dress)
      return true
    }
    k.box(0, 4.31, -0.1, w, 0.31, 0.26, brick)
    k.box(0, 4.5, -0.1, w + 0.038, 0.092, 0.345, dress)
    k.box(0, 0.146, 0.028, w, 0.307, 0.079, 'brick:#915946')
    if (w > 16) {
      // Three glazed elevations. The wall hard against the houses on the
      // north side stays blind. Only the front end has decorative banding.
      if (Math.cos(yaw) > 0) {
        for (let i = 0; i < 6; i++) window(k, ((i - 2.5) * w) / 6, 2.082, 1.309, 3.654)
      }
      for (const s of [-1, 1]) k.cyl(s * (w / 2 - 0.408), 2.024, 0.092, 0.052, 0.052, 4.112, frame, 7)
    } else {
      // Crittall-style garden doors inserted in 2014.
      for (const x of [-4.441, -1.962, 4.441]) window(k, x, 1.764, 1.309, 3.654)
      window(k, 1.303, 2.232, 0.148, 3.654)
      k.box(1.303, 1.238, 0.131, 0.093, 2.216, 0.08, steel)
      k.box(1.303, 2.303, 0.138, 2.26, 0.091, 0.091, steel)
      for (const s of [-1, 1]) k.box(1.303 + s * 0.101, 1.04, 0.211, 0.044, 0.36, 0.09, frame)
    }
    return true
  },
  extra(k, { points: [a, , , d] }) {
    k.at((a[0] + d[0]) / 2, deck, (a[1] + d[1]) / 2, yawOf(d, a), () => {
      for (const z of [-7.18, -13.61, -20.04])
        for (const x of [-3.63, 0, 3.63]) {
          k.box(x, 0.186, z, 1.747, 0.39, 2.104, 'metal:#72746e')
          k.box(x, 0.407, z, 1.857, 0.09, 2.21, 'metal:#b6b9b5')
          k.box(x, 0.469, z, 1.676, 0.066, 2.023, 'glass:#adbfbe')
          k.box(x, 0.507, z, 0.067, 0.05, 2.057, steel)
        }
    })
  },
}
export default model
