import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { foot, quad } from '../regional/mathsCentreParts'
import { glazed, sheet, type P3 } from '../regional/placeParts'
import { windowGlass } from '../wallPanel'
import { newtonAtrium, newtonTiles } from './newtonAtrium'
import { newtonCourt, newtonCourtLights } from './newtonCourt'
import type { BuildingDetail } from './types'

// Isaac Newton Institute for Mathematical Sciences, opened in July 1992, by Duncan
// Annand of Annand and Mustoe (keithmoffatt.com/newton-institute). Buff brick under a
// slate pyramid with a glazed cap, and a lower ground floor under its own slate skirt.
// Measured: eaves, slopes, cap and skirts, Environment Agency 1 m lidar, December 2019.
// South front, corner bay, dormers and cap: Isaac_Newton_Institute_building.jpg on
// Wikimedia Commons, 13 March 2008. Entrance, lights, flashings and roof breaks:
// John Sutton, 2 January 2022, https://www.geograph.org.uk/photo/7058758.
// Clerestory of the court sides and roof gablets:
// aerial view on cullinanstudio.com/project-cms.
// Entrance and north wall: AccessAble, September 2024.
// Estimated: the windows of the ground floor on the east and west.
const middle: [number, number] = [-996, -625.2],
  yaw = -0.3424,
  brick = 'stock:#ffdda9:#b89f7d:0.67',
  slate = 'slate:#736d6a',
  gutter = 'enamel:#51483f',
  lead = 'metal:#98938d',
  white = '#eceae3',
  trim = 'enamel:#c6c1b4',
  frame = '#3b4043',
  low = 4.8,
  // Upper floors stand a little north and east of the middle
  shift: [number, number] = [0.2, -0.6],
  upper = 11.8,
  lower = 13.5,
  // Local to the upper storeys. Four half dormers at the same pitch as the lights below.
  dormers = [-6, -2.7, 0.6, 3.9]

/** Pyramid slopes from a square eaves line to a smaller square, or to a point. */
function hip(k: Kit, out: number, y: number, within: number, Y: number, breaks: number[] = []) {
  for (let s = 0; s < 4; s++)
    k.at(0, 0, 0, (s * Math.PI) / 2, () => {
      // On the south face, stop the gutter and overhang at each pair of jambs.
      const open = s === 0 ? breaks : []
      const edge = open.length ? upper : out
      const high = y + ((out - edge) * (Y - y)) / (out - within)
      sheet(
        k,
        [
          [-edge, high, edge],
          [edge, high, edge],
          [within, Y, within],
          [-within, Y, within],
        ],
        slate
      )
      let l = -out
      for (const r of [...open.map((x) => x - 0.67), out]) {
        if (open.length)
          sheet(
            k,
            [
              [l, y, out],
              [r, y, out],
              [Math.min(r, edge), high, edge],
              [Math.max(l, -edge), high, edge],
            ],
            slate
          )
        k.box((l + r) / 2, y - 0.03, out - 0.35, r - l, 0.06, 0.7, '#ad9f8d')
        // Short stop ends beside the half dormers. The gutter should not wrap across the lights.
        const a = l + (l === -out ? 0 : 0.12)
        const b = r - (r === out ? 0 : 0.12)
        k.box((a + b) / 2, y - 0.03, out + 0.03, b - a, 0.085, 0.08, gutter)
        l = r + 1.34
      }
    })
}

const win = { frame, sill: 'stone:#dcd0b8', lights: 1 }

/** Ground floor with its skirt of slate. The west half of the south front stands back. */
function groundFloor(k: Kit) {
  const eaves = 9.45,
    top = 10.75
  // One run of wall in its own frame, seen from outside, with the slope to the upper wall
  const run = (
    x: number,
    z: number,
    turn: number,
    w: number,
    deep: number,
    ends: [number, number],
    paint: (base: number) => void
  ) =>
    k.at(x, 0, z, turn, () => {
      const base = Math.min(low, foot(k, -w / 2, w / 2) - 0.2)
      const [l, r] = [-w / 2 - 0.55, w / 2 + 0.55]
      sheet(
        k,
        [
          [l, eaves, 0.55],
          [r, eaves, 0.55],
          [r - ends[1], top, -deep],
          [l + ends[0], top, -deep],
        ],
        slate
      )
      sheet(
        k,
        [
          [l, eaves - 0.04, -0.02],
          [r, eaves - 0.04, -0.02],
          [r, eaves - 0.04, 0.55],
          [l, eaves - 0.04, 0.55],
        ],
        white
      )
      k.box(0, eaves - 0.02, 0.58, r - l, 0.12, 0.1, 'metal:#3a3d3f')
      k.box(0, eaves - 0.32, 0.03, w, 0.14, 0.06, brick)
      paint(base)
    })
  const row = (places: number[], y = 6.1, h = 1.85, w = 1.15) => {
    for (const x of places) glazed(k, x, y, w, h, { ...win, frame: white })
  }
  const n = upper - shift[1],
    e = upper + shift[0],
    q = upper - shift[0],
    s = upper + shift[1]
  // North, towards the court
  run(0, -lower, Math.PI, 2 * lower, lower - n, [lower - e + 0.55, lower - q + 0.55], (base) =>
    newtonCourt(k, base, brick)
  )
  run(lower, 0, Math.PI / 2, 2 * lower, lower - e, [lower - s + 0.55, lower - n + 0.55], (base) => {
    quad(k, -lower, lower, base, eaves + 0.05, 0, brick)
    row([-11.3, -8.4, -5.5, -2.6, 0.3, 3.2, 6.1, 9, 11.6])
  })
  run(-lower, -0.55, -Math.PI / 2, 25.9, lower - q, [lower - n + 0.55, 1.75], (base) => {
    quad(k, -12.95, 12.95, base, eaves + 0.05, 0, brick)
    row([-11, -8, -5, -2, 4, 7, 10])
  })
  southFloor(k)
}

type Light = [centre: number, width: number, sill: number, head: number, blind?: number]

// A pale blind seen through glass, with a narrow band of clear pane below.
// Carry the reflection over both parts. The exterior rails sit proud of the glass.
function blindLight(k: Kit, x: number, y: number, w: number, h: number, drop: number, rail: number) {
  const edge = y + h - drop
  windowGlass(k, x, edge + drop / 2, 0.02, w, drop, 0, false, 'glass:#cccbbe')
  windowGlass(k, x, (edge + y) / 2, 0.02, w, edge - y, 0, true, 'glass:#51606b')
  for (const m of [-1, 1]) k.box(x + (m * (w - 0.05)) / 2, y + h / 2, 0.04, 0.05, h, 0.06, frame)
  for (const v of [0.027, rail * h, h - 0.027]) k.box(x, y + v, 0.042, w, 0.054, 0.065, frame)
  k.box(x, edge, 0.026, w - 0.09, 0.024, 0.012, '#938e80')
}

/** Clear openings with dark frames set back a brick course and a pale roller blind where visible. */
function lights(k: Kit, l: number, r: number, y: number, Y: number, openings: Light[]) {
  for (const [x, w, foot, head, blind] of openings) {
    const a = x - w / 2,
      b = x + w / 2
    quad(k, l, a, y, Y, 0, brick)
    quad(k, a, b, y, foot, 0, brick)
    quad(k, a, b, head, Y, 0, brick)
    l = b
    for (const side of [a, b])
      k.box(side, (head + foot) / 2, -0.081, 0.025, head - foot, 0.154, 'stock:#cfa673')
    k.box(x, head, -0.079, w, 0.035, 0.15, '#785c41')
    k.box(x, foot, -0.05, w + 0.07, 0.065, 0.25, lead)
    k.at(0, 0, -0.15, 0, () => {
      if (blind) blindLight(k, x, foot, w, head - foot, blind, 0.47)
      else glazed(k, x, foot, w, head - foot, { ...win, glass: 'glass:#465761', transom: 0.66, sill: '' })
    })
  }
  quad(k, l, r, y, Y, 0, brick)
}

// The sloped recess at the front of the lobby. AccessAble's photograph of
// 5 September 2024 resolves the transoms and the single door right of centre.
// The potted trees sit within the footprint, clear of the walk from the bridge.
function entrance(k: Kit) {
  const floor = k.ground(0, 0) + 0.116,
    head = 3.018,
    depth = 1.93,
    paint = 'enamel:#e8e1d5',
    stone = 'honedStone:#e6d8bb',
    returnBrick = 'stock:#f7d5a3:#b49a7b:0.54'
  k.at(0, floor, 0, 0, () => {
    newtonTiles(k, 5.458, depth, 0.116)
    k.box(0, head + 0.176, -0.96, 5.688, 0.352, 1.988, stone)
    k.box(0, head + 0.367, 0.039, 5.739, 0.037, 0.124, lead)
    k.box(0, head - 0.016, -0.886, 5.448, 0.033, 1.699, paint)
    k.sign(
      0,
      head + 0.167,
      0.041,
      5.2,
      0.268,
      'Isaac Newton Institute for Mathematical Sciences',
      'transparent',
      '#434347',
      0,
      { border: false, weight: 500 }
    )
    for (const x of [-2.147, -0.71, 0.71, 2.147])
      k.cyl(x, head - 0.04, -0.426, 0.096, 0.096, 0.024, '#d1c8b1', 9)
    quad(k, -3.275, -2.731, -0.58, 3.377, 0, brick)
    quad(k, 2.731, 3.275, -0.58, 3.377, 0, brick)
    quad(k, -3.275, 3.275, 3.377, 8.9 - floor, 0, brick)
    for (const m of [-1, 1]) {
      k.box(m * 2.786, 1.341, -0.978, 0.116, 3.766, 1.947, returnBrick)
      const x = m < 0 ? -2.427 : 2.831,
        y = k.ground(x, 0.411) - floor
      k.cyl(x, y + 0.212, 0.411, 0.247, 0.17, 0.424, '#444247', 12)
      k.cyl(x, y + 0.427, 0.411, 0.231, 0.232, 0.013, '#514937', 12)
      k.rod(x, y + 0.424, 0.411, x + 0.032, y + 1.339, 0.411, 0.022, 'bark:#766753', 6)
      k.ball(x + 0.032, y + 1.505, 0.411, 0.386, 0.336, 0.367, 'foliage:#547748')
      k.ball(x - 0.103, y + 1.514, 0.473, 0.241, 0.267, 0.317, 'foliage:#5d8150')
      // The clipped bay has clusters of narrow leaves beyond the crown.
      for (let i = 0; i < 32; i++) {
        const a = i * 2.4,
          h = (0.402 * ((i % 7) - 3)) / 4,
          r = Math.sqrt(0.395 ** 2 - h * h)
        k.at(x + r * Math.cos(a), y + 1.508 + h, 0.411 + r * Math.sin(a), Math.PI / 2 - a, () => {
          const tint = i % 3 ? '#3f5e3c' : '#526c49'
          k.tri([-0.032, 0, -0.051], [0.021, -0.026, -0.051], [0.031, 0.103, 0.049], tint)
          k.tri([0, -0.029, -0.041], [0.052, -0.047, -0.041], [0.043, 0.051, 0.067], tint)
        })
      }
    }
    // Plaque, bell and rail on the inner face of the east return.
    k.at(2.722, 0, -0.927, -Math.PI / 2, () => {
      k.box(0, 1.708, 0.027, 0.884, 0.329, 0.054, 'metal:#c3bead')
      k.box(0.514, 0.8, 0.022, 0.089, 0.086, 0.049, frame)
      k.box(0.514, 0.8, 0.053, 0.023, 0.025, 0.017, white)
      k.box(-0.212, 1.073, 0.02, 0.206, 0.116, 0.039, lead)
      k.rod(0, 0.789, 0.727, 0, -0.042, 0.727, 0.017, lead, 6)
      k.rod(0, 0.789, 0.727, 0, 0.789, 0, 0.017, lead, 6)
    })
    newtonAtrium(k)
  })
}

function pipe(k: Kit, x: number, y: number, Y: number) {
  k.rod(x, y, 0.08, x, Y - 0.22, 0.08, 0.057, gutter)
  k.rod(x, Y - 0.22, 0.08, x, Y, 0.5, 0.057, gutter)
  for (const h of [y + 0.22, Y - 0.36]) k.box(x, h, 0.077, 0.135, 0.054, 0.15, gutter)
}

function southFloor(k: Kit) {
  // Clarkson Road. Keep the footprint step and the opening onto the approach from w37617246.
  k.at(0, 0, 12.4, 0, () => {
    lights(k, -lower, -4.34, low, 8.9, [
      [-11.85, 0.9, 6.1, 7.8],
      [-8.53, 0.9, 6.1, 7.8],
      [-5.48, 0.94, 5.88, 7.88],
    ])
    k.at(-1.065, 0, 0, 0, () => entrance(k))
    pipe(k, -4.233, k.ground(-4.233, 0), 8.9)
    lights(k, 2.21, 3.4, low, 8.9, [[2.91, 0.65, 6.58, 7.7]])
    pipe(k, 2.47, k.ground(2.47, 0), 8.9)
  })
  k.at(3.4, 0, 12.95, -Math.PI / 2, () => quad(k, -0.55, 0.55, low, 8.9, 0, brick))
  k.at(0, 0, lower, 0, () => {
    lights(k, 3.4, lower, low, 9.45, [
      [3.94, 0.65, 6.59, 7.7],
      [6.51, 1.06, 5.87, 8.27],
      [9.79, 1.99, 5.78, 8.55],
      [12.68, 1.05, 5.87, 8.27],
    ])
    for (const x of [4.92, 8.35, 11.15, 13.33]) pipe(k, x, k.ground(x, 0), 9.45)
  })
  frontSkirt(k)
}

/** South apron. EA first returns at 12.2–12.3 m out from the centre give
 * 9.2–9.3 m above Cam over the doors but 10.3 m on the projecting wing.
 * The lower roof turns up beside the stair and meets a flashed step on the east. */
function frontSkirt(k: Kit) {
  const west: P3 = [-14.05, 9.45, 12.95],
    corner: P3 = [-11.6, 10.75, 11.2],
    left: P3 = [-8.8, 8.9, 12.95],
    right: P3 = [3.4, 8.9, 12.95],
    start: P3 = [-8.8, 9.78, 11.2],
    end: P3 = [5.1, 9.78, 11.2],
    step: P3 = [3.4, 9.95, 12.95],
    high: P3 = [5.1, 10.75, 11.2],
    outer: P3 = [3.4, 9.45, 14.05],
    east: P3 = [14.05, 9.45, 14.05],
    shoulder: P3 = [3.4, 9.45, 13.5]
  sheet(k, [west, left, corner], slate)
  sheet(k, [left, start, corner], slate)
  sheet(k, [left, right, end, start], slate)
  sheet(k, [outer, east, [12, 10.75, 11.2], high, step], slate)
  sheet(k, [right, step, high, end], lead)
  sheet(k, [right, [3.4, 8.9, 13.5], shoulder, step], lead)
  sheet(k, [step, shoulder, outer], lead)
  // A shallow folded gutter clear of the soffit, with a rolled outer lip.
  k.rod(...west, ...left, 0.052, gutter)
  for (const [a, b] of [
    [left, right],
    [outer, east],
  ]) {
    const x = (a[0] + b[0]) / 2,
      width = b[0] - a[0]
    k.box(x, a[1] - 0.04, a[2] + 0.05, width, 0.096, 0.086, gutter)
    k.box(x, a[1] + 0.008, a[2] + 0.083, width, 0.026, 0.049, 'metal:#746b62')
  }
  // Close the soffits at the same intersections, including the step in the west wall.
  k.box(-2.7, 8.87, 12.67, 12.2, 0.06, 0.58, '#736654')
  k.box(8.73, 9.42, 13.77, 10.65, 0.06, 0.58, '#736654')
  sheet(
    k,
    [
      [-14.05, 9.41, 12.38],
      [-8.8, 8.86, 12.38],
      [-8.8, 8.86, 12.95],
      [-14.05, 9.41, 12.95],
    ],
    '#736654'
  )
  k.tri([-13.5, 8.9, 12.4], [-8.8, 8.9, 12.4], [-13.5, 9.4, 12.4], brick)
  k.box(-1.85, 9.82, 11.23, 13.9, 0.13, 0.08, lead)
  k.box(8.55, 10.79, 11.23, 6.9, 0.13, 0.08, lead)
  k.rod(...step, ...high, 0.05, lead)
}

/** An uninterrupted light under each gable. The slate pitches meet the surveyed main slope. */
function dormer(k: Kit, blind: number) {
  const y = 14,
    peak = 14.72,
    cheek = y + (peak - y) * (1 - 0.67 / 0.8),
    depth = (h: number) => 0.5 - (h - 13.45) / 0.4625,
    crown: P3 = [0, peak, 0.41],
    ridge: P3 = [0, peak, depth(peak)]
  quad(k, -0.67, 0.67, 12.57, y, 0.08, brick)
  k.at(0, 0, 0.09, 0, () => blindLight(k, 0, 12.65, 1.06, 1.33, blind, 0.57))
  k.box(0, 12.63, 0.14, 1.23, 0.07, 0.36, lead)
  sheet(
    k,
    [
      [-0.8, y, 0.24],
      [0.8, y, 0.24],
      [0, peak, 0.24],
    ],
    trim
  )
  sheet(
    k,
    [
      [-0.59, y + 0.015, 0.25],
      [0.59, y + 0.015, 0.25],
      [0, peak - 0.14, 0.25],
    ],
    'glass:#d4d2c7'
  )
  for (const m of [-1, 1]) {
    // End the brick jamb at the roof line so its end face cannot show through the cheek.
    k.box(m * 0.6, 12.995, 0.12, 0.14, 0.91, 0.24, brick)
    k.box(m * 0.6, 13.725, 0.166, 0.134, 0.55, 0.148, trim)
    const edge: P3 = [m * 0.8, y, 0.41],
      rear: P3 = [m * 0.8, y, depth(y)]
    const side: P3[] = [
      [m * 0.67, 13.45, 0.24],
      [m * 0.67, 13.45, depth(cheek)],
      [m * 0.67, cheek, depth(cheek)],
      [m * 0.67, cheek, 0.24],
    ]
    sheet(k, m > 0 ? side : side.reverse(), 'metal:#a9a9a4')
    sheet(k, m > 0 ? [edge, rear, ridge, crown] : [rear, edge, crown, ridge], slate)
    k.rod(...edge, ...crown, 0.033, trim)
    k.rod(m * 0.62, y, 0.26, 0, peak - 0.14, 0.26, 0.023, frame)
    k.rod(...edge, ...rear, 0.034, gutter)
  }
  k.rod(...crown, ...ridge, 0.044, lead)
}

function southUpper(k: Kit) {
  const bays = dormers.map<Light>((x, i) => [x + 0.17, 1.1, 9.94, 11.46, [1.35, 1.4, 1.34, 1.25][i]])
  lights(k, -upper, upper, 9.6, 13.68, [[-8.22, 0.52, 10.49, 11.39], ...bays, [7.42, 0.94, 11.03, 12.78, 1.59]])
  for (const [i, x] of dormers.entries()) k.at(x, 0, 0, 0, () => dormer(k, [1.17, 1.03, 1.16, 1.18][i]))
  for (const x of [-7.55, -4.38, -1.05, 2.24, 5.54, 9.5]) pipe(k, x, x > 5 ? 10.71 : 9.73, 13.44)
}

/** Two upper floors, the great slate roof and its glazed cap. */
function above(k: Kit) {
  const eaves = 13.45,
    out = upper + 0.5,
    fall = (17.15 - eaves) / (out - 4.3)
  for (let s = 0; s < 4; s++)
    k.at(0, 0, 0, (s * Math.PI) / 2, () =>
      k.at(0, 0, upper, 0, () => {
        if (!s) {
          southUpper(k)
          return
        }
        quad(k, -upper, upper, 9.6, eaves + 0.15, 0, brick)
        k.box(0, eaves - 0.3, 0.03, 2 * upper, 0.16, 0.07, brick)
        if (s === 2) return newtonCourtLights(k)
        // Pairs of small lights between the two roofs
        for (let i = 0; i < 6; i++) {
          const x = (i - 2.5) * 3.7
          for (const d of [-0.52, 0.52]) glazed(k, x + d, 11.35, 0.95, 1.15, { ...win, frame: white, sill: '' })
        }
      })
    )
  hip(k, out, eaves, 4.3, 17.15, dormers)
  // Glazed gablets on the slopes
  for (let s = 0; s < 4; s++)
    k.at(0, 0, 0, (s * Math.PI) / 2, () => {
      for (const x of [-3.1, 3.1]) {
        const z = 7.3,
          y = eaves + (out - z) * fall - 0.05,
          back = z - 1.15 / fall
        sheet(
          k,
          [
            [x - 1.1, y, z],
            [x + 1.1, y, z],
            [x, y + 1.15, z],
          ],
          'metal:#aaa69f'
        )
        sheet(
          k,
          [
            [x - 0.83, y + 0.14, z + 0.02],
            [x + 0.83, y + 0.14, z + 0.02],
            [x, y + 1, z + 0.02],
          ],
          'glass:#51616a'
        )
        sheet(
          k,
          [
            [x + 1.1, y, z],
            [x, y + 1.15, back],
            [x, y + 1.15, z],
          ],
          'metal:#8d9599'
        )
        sheet(
          k,
          [
            [x - 1.1, y, z],
            [x, y + 1.15, z],
            [x, y + 1.15, back],
          ],
          'metal:#8d9599'
        )
      }
      // Cap with a row of lights on each side
      k.at(0, 0, 4.25, 0, () => {
        quad(k, -4.25, 4.25, 17, 18.6, 0, trim)
        for (let i = 0; i < 6; i++)
          windowGlass(k, (i - 2.5) * 1.38, 17.86, 0.02, 1.25, 1.06, 0, false, 'glass:#899394')
      })
    })
  hip(k, 4.95, 18.55, 0.05, 20.35)
  k.rod(0, 20.3, 0, 0, 21.2, 0, 0.03, white, 5)
}

/** Canted stair bay on the south-west corner under a slate cap. */
function bay(k: Kit) {
  const [x, z] = [-10.9, 11.2],
    ring: [number, number][] = [
      [-2.1, -0.6],
      [-2.1, 1],
      [-1, 2.1],
      [1, 2.1],
      [2.1, 1],
      [2.1, -0.6],
    ],
    eaves = 13.5
  k.at(x, 0, z, 0, () => {
    ring.slice(1).forEach((b, i) => {
      const a = ring[i],
        w = Math.hypot(b[0] - a[0], b[1] - a[1])
      k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, Math.atan2(a[1] - b[1], b[0] - a[0]), () => {
        lights(k, -w / 2, w / 2, 9.55, eaves, i % 2 ? [[0, 0.71, 10.1, 12.83]] : [])
        k.box(0, 9.56, 0.015, w + 0.04, 0.16, 0.1, lead)
      })
      // Close the cantilever under the stair where it projects beyond the skirt.
      k.tri([0, 9.54, 0], [b[0], 9.54, b[1]], [a[0], 9.54, a[1]], '#867766')
      const o = (p: [number, number]): P3 => [p[0] * 1.2, eaves - 0.05, p[1] * 1.2]
      sheet(k, [o(a), o(b), [0, 15, -0.6]], slate)
      k.rod(...o(a), ...o(b), 0.064, gutter)
    })
    // Its back stands out past the corner of the upper floors
    k.at(0, 0, -0.6, Math.PI, () => {
      quad(k, -2.1, 2.1, 9.6, eaves, 0, brick)
      sheet(
        k,
        [
          [-2.52, eaves - 0.05, 0],
          [2.52, eaves - 0.05, 0],
          [0, 15, 0],
        ],
        slate
      )
    })
  })
}

const model: BuildingDetail = {
  id: 'w12861842',
  name: 'Isaac Newton Institute for Mathematical Sciences',
  aliases: ['Isaac Newton Institute', 'Newton Institute'],
  view: [-1003, -600, -999, -613, 6],
  wall: brick,
  eaves: 8,
  roofRise: 0,
  mass(k, site) {
    k.at(middle[0], -foundationLevel(site), middle[1], yaw, () => {
      groundFloor(k)
      k.at(shift[0], 0, shift[1], 0, () => above(k))
      bay(k)
    })
    return true
  },
}
export default model
