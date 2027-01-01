import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { chair } from '../regional/girtonReading'
import { glass as pane, hole, pierced } from '../regional/wychfieldParts'
import { sheet, type P3 } from '../regional/placeParts'
import { deck, from, glass, lion, rect, seen, shell } from '../regional/wolfsonParts'
import type { BuildingDetail } from './types'

// Lee Seng Tee Hall, Wolfson College, 1990. A broad tiled roof with a small gable at each
// end of its ridge, on red posts round brick walls and red glazed screens.
// The entrance and marble lions are visible in the gallery’s December 2020 folder.
// Exposure undated. Long side in November 2004, roof in an air photograph of about 2018.
// https://www.cambridge-colleges.co.uk/wolfson-college/
// https://commons.wikimedia.org/wiki/File:Wolfson_College,_Cambridge_(1).jpg
// https://www.wolfson.cam.ac.uk/about/our-history
// Measured: ridge 8.5 m, roof edge 2.7 m, side room 4.3 m. Environment Agency lidar, 2019.
// Estimated: the east end, the north side as the south, and the side room.
const tile = seen('plain:#745343'),
  brick = seen('gault:#b08a66'),
  red = 'enamel:#ad2725',
  dark = 'matte:#26282a',
  white = '#ece7d6'

/**
 * Roof over a rectangle with its ridge along Z. Both ends are hipped up to a small gable.
 * Heights are the edge, the foot of the gable and the ridge.
 */
function gablet(
  k: Kit,
  [x, X, z, Z]: [number, number, number, number],
  [low, mid, top]: [number, number, number]
) {
  const half = (X - x) / 2,
    c = (x + X) / 2,
    slope = (top - low) / half,
    run = (mid - low) / slope,
    wide = half - run
  const p = (u: number, y: number, v: number): P3 => [u, y, v]
  for (const s of [-1, 1]) {
    const [e, end] = [c + s * half, s > 0]
    // Long slope, below and above the foot of the gables
    const lower = [p(e, low, Z), p(e, low, z), p(c + s * wide, mid, z + run), p(c + s * wide, mid, Z - run)]
    sheet(k, end ? lower : [lower[1], lower[0], lower[3], lower[2]], tile)
    const upper = [
      p(c + s * wide, mid, Z - run),
      p(c + s * wide, mid, z + run),
      p(c, top, z + run),
      p(c, top, Z - run),
    ]
    sheet(k, end ? upper : [upper[1], upper[0], upper[3], upper[2]], tile)
    // Hip and gable at one end
    const edge = end ? Z : z,
      foot = edge - s * run
    const hip = [p(c - half, low, edge), p(c + half, low, edge), p(c + wide, mid, foot), p(c - wide, mid, foot)]
    sheet(k, end ? hip : [hip[1], hip[0], hip[3], hip[2]], tile)
    k.at(c, 0, foot + s * 0.05, end ? 0 : Math.PI, () => {
      sheet(k, [p(-wide, mid, 0), p(wide, mid, 0), p(0, top + 0.05, 0)], dark)
      const q = 0.62
      sheet(
        k,
        [
          p(-wide * q, mid + 0.28, 0.02),
          p(wide * q, mid + 0.28, 0.02),
          p(0, mid + 0.28 + (top - mid) * q, 0.02),
        ],
        white
      )
      if (end && half > 5) {
        // A small enamel shield on the front gable, with the red chevron
        // and three touches of gold seen at this scale.
        const y = mid + 1.063
        sheet(
          k,
          [
            [-0.113, y + 0.121, 0.036],
            [-0.106, y - 0.069, 0.036],
            [0, y - 0.145, 0.036],
            [0.106, y - 0.069, 0.036],
            [0.113, y + 0.121, 0.036],
          ],
          '#eadbb9'
        )
        for (const side of [-1, 1]) {
          k.box(side * 0.052, y, 0.052, 0.127, 0.031, 0.019, red, 0, 0, -0.515 * side)
          k.box(side * 0.057, y + 0.075, 0.053, 0.055, 0.033, 0.016, '#ba842b')
          k.cyl(side * 0.955, mid + 0.157, 0.05, 0.058, 0.058, 0.117, 'metal:#4a4540', 8, Math.PI / 2)
        }
        k.box(0, y - 0.071, 0.056, 0.054, 0.055, 0.014, '#bf8b37')
      }
    })
    for (const side of [-1, 1])
      k.rod(c + side * half, low + 0.013, edge, c + side * wide, mid + 0.026, foot, 0.079, '#ac7758', 7)
    k.box(e, low - 0.02, (z + Z) / 2, 0.14, 0.2, Z - z + 0.1, dark)
    k.box(c, low - 0.02, edge, X - x, 0.2, 0.14, dark)
  }
  deck(k, rect(x, X, z, Z), low - 0.05, white, true)
  k.rod(c, top + 0.02, z + run, c, top + 0.02, Z - run, 0.1, tile, 6)
}

/** Red framed glass with square lights. */
function screen(k: Kit, x: number, X: number, y: number, Y: number, z = 0) {
  const n = Math.max(1, Math.round((X - x) / 0.75)),
    rows = Math.round((Y - y) / 0.6)
  k.box((x + X) / 2, (y + Y) / 2, z + 0.02, X - x, Y - y, 0.03, glass)
  for (let i = 0; i <= n; i++) {
    const wide = i % 2 ? 0.05 : 0.1
    k.box(x + ((X - x) * i) / n, (y + Y) / 2, z + 0.05, wide, Y - y, 0.07, red)
  }
  for (let j = 0; j <= rows; j++)
    k.box((x + X) / 2, y + ((Y - y) * j) / rows, z + 0.045, X - x, 0.055, 0.06, red)
}

// A wide foyer between the 80 cm entrance leaves and the inner pair
// of 75 cm leaves. Both pairs stay closed. The seating arrangement is estimated.
// https://www.wolfson.cam.ac.uk/wolfson-accessibility-guide-main-buildings
function lobby(k: Kit, w: number) {
  const wood = 'wood:#8a5838',
    plaster = '#c3b4a2'
  k.box(0, 0.001, -2.214, w, 0.061, 4.492, '#817263')
  k.box(0, 2.649, -2.214, w, 0.112, 4.51, plaster)
  k.box(0, 1.354, -4.352, w, 2.731, 0.156, '#a9967e')
  for (const side of [-1, 1]) {
    k.box(side * (w / 2 - 0.094), 1.358, -2.143, 0.187, 2.752, 4.418, plaster)
    k.box(side * 0.392, 1.073, -4.21, 0.754, 2.146, 0.111, wood)
    k.box(side * 0.503, 1.392, -4.139, 0.247, 0.806, 0.045, glass)
    k.box(side * 0.121, 1.03, -4.089, 0.037, 0.371, 0.091, 'metal:#b2aa8c')
    for (const x of [1.703, 2.273, 2.843]) k.at(x * side, 0.031, -3.78, 0, () => chair(k, '#633b37', dark))
    k.box(side * 1.854, 2.577, -2.044, 0.846, 0.073, 0.303, '#f4e5b6')
    k.box(side * 2.105, 1.589, -4.203, 1.705, 0.939, 0.111, wood)
    for (let i = 0; i < 3; i++)
      k.box(side * (1.651 + i * 0.432), 1.621, -4.139, 0.289, 0.404, 0.021, i === 1 ? '#b9b4a0' : '#d7d1b7')
  }
  k.box(0, 2.182, -4.156, 1.703, 0.107, 0.132, wood)
}

function entrance(k: Kit, w: number) {
  const c = w / 2
  pierced(k, [0, w], [-0.35, 3.6], [hole(c, 4.412, 0.032, 2.146)], brick, 0.105)
  for (const s of [-1, 1]) {
    screen(k, c + s * 3.57 - 1.31, c + s * 3.57 + 1.31, 1.872, 2.7)
    k.box(c + s * 2.28, 1.351, 0.154, 0.198, 2.71, 0.336, red)
    const x = c + s * 1.548
    pane(k, hole(x, 1.366, 0.052, 2.124), -0.034, {
      frame: red,
      bar: 0.059,
      bars: [0.203, 0.401, 0.601, 0.8],
      lights: 2,
      tint: 'plateGlass:#8a9992',
    })
    const u = c + s * 0.432
    pane(k, hole(u, 0.866, 0.052, 2.123), -0.026, {
      frame: red,
      bar: 0.066,
      bars: [0.202, 0.402, 0.602, 0.8],
      tint: 'plateGlass:#8a9992',
    })
    k.box(u, 0.124, 0.009, 0.857, 0.149, 0.068, red)
    k.box(c + s * 0.084, 1.156, 0.128, 0.025, 0.837, 0.031, 'metal:#c7bda8')
    for (const y of [0.793, 1.528]) k.box(c + s * 0.084, y, 0.083, 0.035, 0.031, 0.119, 'metal:#a29a8b')
  }
  k.box(c, 2.421, 0.227, 4.986, 0.519, 0.41, red)
  for (const s of [-1, 1]) {
    const x = c + s * 1.975
    k.cyl(x, 2.435, 0.463, 0.125, 0.125, 0.071, dark, 12, Math.PI / 2)
    k.cyl(x, 2.435, 0.507, 0.096, 0.091, 0.028, '#f1dfaf', 12, Math.PI / 2)
    for (const turn of [0, Math.PI / 3, -Math.PI / 3])
      k.box(x, 2.435, 0.524, 0.014, 0.188, 0.012, dark, 0, 0, turn)
  }
  k.sign(c, 2.407, 0.439, 2.787, 0.267, 'LEE SENG TEE HALL', '#ad2725', '#ddc180', 0, {
    border: false,
    tracking: 0.075,
  })
  k.at(c, 0, 0, 0, () => lobby(k, w))
}

const model: BuildingDetail = {
  id: 'w24620646',
  name: 'Lee Seng Tee Hall',
  aliases: ['Lee Hall, Wolfson College'],
  view: [-1069, 573.5, -1059.6, 571.2, 3],
  wall: brick,
  roof: tile,
  eaves: 2.7,
  roofRise: 0,
  mass(k, site) {
    if (site.points.length !== 8) return false
    from(k, site.points[6], site.points[7], (w) => {
      const long = 30.3,
        c = w / 2
      gablet(k, [0, w, -long, 0], [2.75, 6.2, 8.5])
      // Slight fall towards the path across the two marble lions.
      k.box(c, -0.074, 0.114, w + 0.123, 0.181, 3.967, '#918274', 0.011)
      sheet(
        k,
        [
          [-0.06, -0.002, 2.093],
          [w + 0.06, -0.002, 2.093],
          [w + 0.06, 0.041, -1.866],
          [-0.06, 0.041, -1.866],
        ],
        'flags:#a2917c'
      )
      // Walls under the roof
      const [l, r, near, far] = [1.8, w - 1.8, -1.7, -long + 1.7]
      const end = (d: number) => {
        const m = d / 2
        for (const s of [-1, 1]) screen(k, m + s * 3.5 - 1.3, m + s * 3.5 + 1.3, 2.05, 2.7)
        screen(k, m - 2.15, m + 2.15, 0.05, 2.15, 0.06)
        for (const s of [-1, 1]) k.box(m + s * 2.25, 1.35, 0.22, 0.28, 2.8, 0.44, red)
        k.box(m, 2.46, 0.24, 4.8, 0.56, 0.42, red)
      }
      const flank = (d: number) => {
        const n = 6,
          bay = (d - 3.2) / n
        for (let i = 0; i < n; i++) screen(k, 1.6 + i * bay + 0.08, 1.6 + (i + 1) * bay - 0.08, 0.08, 2.65)
      }
      k.at(l, 0, near, 0, () => entrance(k, r - l))
      shell(k, rect(l, r, far, near), [-0.35, 3.6], brick, [null, flank, end, flank])
      // Posts at the edge of the roof
      for (const x of [0.25, w - 0.25]) {
        for (let i = 0; i <= 7; i++) {
          const z = -0.3 - (i * (long - 0.6)) / 7
          if (x > c && i > 0 && i < 3) continue
          k.box(x, 1.25, z, 0.24, 2.9, 0.24, red)
        }
      }
      for (const z of [-0.3, -long + 0.3]) for (const x of [4, w - 4]) k.box(x, 1.25, z, 0.2, 2.9, 0.2, red)
      // Marble lions. The low planters are in the hall grounds.
      for (const x of [3.1, w - 3.1]) {
        k.box(x, 0.2, -0.95, 0.72, 0.5, 0.95, '#cfcac0')
        lion(k, x, 0.45, -0.95, '#ece8df', 0.95)
      }
      // Side room to the south, with a small roof of the same form
      const [a, b] = [-10.25, -3.45]
      const room: Vec2[] = rect(w + 0.3, w + 4.9, a + 0.5, b - 0.5)
      shell(k, rect(w - 1.6, room[1][0], a + 0.5, b - 0.5), [-0.35, 2.8], brick, [
        (d) => screen(k, d - 2.6, d - 0.7, 0.9, 2.4),
        (d) => screen(k, d / 2 - 1.5, d / 2 + 1.5, 0.08, 2.4),
        (d) => screen(k, 0.7, 2.6, 0.9, 2.4),
        null,
      ])
      k.at(w + 1.8, 0, (a + b) / 2, Math.PI / 2, () => gablet(k, [-3.4, 3.4, -3.4, 3.4], [2.65, 3.7, 4.6]))
    })
    return true
  },
}
export default model
