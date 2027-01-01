import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { curtains, glass, openWall, pierced, plane, quad, upright } from './clareHallParts'
import { coat, soldiers } from './homeFinish'
import { surveyFrame, type Grade, type Plan } from './surveyFrame'
import { strip } from './wallFrame'
import { hole, type Hole } from './wychfieldParts'

// Stephen Taylor Court, King's College. FCBStudios plans and sections, James Newton photographs:
// https://architecturetoday.co.uk/feilden-clegg-bradley-studios-stephen-taylor-court-kings-college-cambridge/
// The red villa and three buff crescents share joinery, banded spandrels and rainwater goods.
const buff = coat('gault:#d6bf9f:#d0b89f:0.36')
export const gault = buff.tint,
  gaultGain = buff.gain,
  clay = 'brick:#f2dee8:#a68672:0.75',
  tile = 'plain:#514a4d',
  metal = 'metal:#433f40',
  timber = 'wood:#79563f'
const sash = '#493731',
  pane = 'plateGlass:#9baebc'

// King's lists the furnishings for a study bedroom, including the double bed and desk lamp.
// The family sitting room follows Newton's interior photograph. Both are private, seen
// from outside only. The furniture positions are approximate.
function room(k: Kit, flat: boolean, hand: number) {
  const plaster = '#ada395',
    oak = 'wood:#b89165',
    charcoal = '#363638'
  const half = flat ? 2.1 : 1.46
  for (const x of [-half, half]) k.box(x, 1.38, -2.17, 0.06, 2.76, 3.68, plaster)
  k.box(0, 1.38, -4.01, half * 2, 2.76, 0.09, plaster)
  k.box(0, -0.04, -2.17, half * 2, 0.08, 3.68, 'wood:#90714f')
  k.box(0, 2.77, -2.17, half * 2, 0.06, 3.68, '#c3baaf')

  const desk = hand * (half - 0.45)
  k.box(desk, 0.75, -1.42, 0.8, 0.055, 1.65, oak)
  for (const z of [-0.66, -2.14]) k.box(desk, 0.36, z, 0.69, 0.72, 0.055, oak)
  const lamp = desk - hand * 0.29
  k.box(lamp, 0.79, -1.97, 0.2, 0.025, 0.2, charcoal)
  k.box(lamp, 1.01, -1.97, 0.019, 0.44, 0.019, charcoal)
  k.cyl(lamp, 1.24, -1.97, 0.08, 0.14, 0.16, hand === 1 ? '#e1c797' : '#618884', 8)
  k.box(desk, 1.08, -1.58, 0.055, 0.34, 0.54, charcoal)
  k.box(desk, 0.85, -1.58, 0.045, 0.14, 0.08, metal)
  const chair = desk - 0.61 * hand
  k.box(chair, 0.44, -1.51, 0.44, 0.08, 0.48, charcoal)
  k.box(chair - 0.22 * hand, 0.73, -1.51, 0.08, 0.57, 0.48, charcoal)
  k.box(chair, 0.22, -1.51, 0.09, 0.44, 0.09, metal)

  const pos = -hand * (half - 0.74)
  if (flat) {
    k.box(pos, 0.26, -2.33, 1.05, 0.42, 2.02, '#586266')
    k.box(pos - 0.47 * hand, 0.69, -2.33, 0.16, 0.52, 2.04, '#50575c')
    for (const z of [-3.26, -1.4]) k.box(pos, 0.55, z, 1.05, 0.34, 0.18, '#50575c')
    k.box(pos, 0.71, -1.85, 0.22, 0.43, 0.54, '#cfa963', 0.1, 0, -0.16 * hand)
    k.box(-0.34 * hand, 0.45, -2.31, 0.64, 0.06, 1.16, oak)
    for (const z of [-2.8, -1.82]) k.box(-0.34 * hand, 0.21, z, 0.53, 0.42, 0.06, oak)
    k.box(-0.36 * hand, 0.5, -2.12, 0.28, 0.04, 0.34, '#9b6552')
    k.box(-0.38 * hand, 0.538, -2.12, 0.24, 0.036, 0.28, '#edd5a6', 0, 0.21)
    k.cyl(-0.45 * hand, 0.58, -2.62, 0.081, 0.11, 0.2, '#e4ddce', 8)
    for (const lean of [-0.08, 0.03, 0.11])
      k.box(-0.45 * hand + lean / 2, 0.8, -2.62, 0.011, 0.32, 0.011, '#8b9063', 0, 0, -lean * 3)
    k.box(0.91 * hand, 0.44, -3.69, 1.36, 0.88, 0.52, oak)
    k.box(0.91 * hand, 0.9, -3.69, 1.4, 0.04, 0.56, '#bbad98')
    for (const x of [0.55, 1.27]) k.box(x * hand, 0.66, -3.42, 0.15, 0.025, 0.04, charcoal)
    k.box(0, 2.49, -2.25, 0.02, 0.54, 0.02, metal)
    k.cyl(0, 2.21, -2.25, 0.1, 0.33, 0.22, charcoal, 10)
  } else {
    k.box(pos, 0.21, -2.55, 1.36, 0.42, 2.04, oak)
    k.box(pos, 0.54, -2.55, 1.36, 0.24, 2, '#d6cfbe')
    k.box(pos, 0.71, -3.24, 1.21, 0.12, 0.45, '#ede5cf')
    k.box(pos, 0.65, -2.06, 1.39, 0.1, 0.92, hand === 1 ? '#678381' : '#8b5950')
    k.box(desk, 1.11, -3.43, 0.83, 2.22, 0.89, oak)
    k.box(desk, 1.09, -2.96, 0.03, 0.22, 0.05, metal)
  }
  // Books and a small framed print break up the far wall.
  for (const y of [1.25, 1.68]) k.box(pos, y, -3.83, 1.12, 0.04, 0.26, oak)
  const books = ['#3d4e62', '#9b6254', '#68837e', '#cca14d', '#dbc9ad']
  books.forEach((paint, i) => {
    const h = 0.22 + ((i * 3) % 5) * 0.03
    k.box(pos - 0.34 + i * 0.071, 1.27 + h / 2, -3.81, 0.068, h, 0.17, paint)
  })
  k.box(pos + hand * 0.18, 1.73, -3.82, 0.25, 0.055, 0.18, books[3])
  k.box(pos + hand * 0.16, 1.78, -3.82, 0.28, 0.045, 0.16, books[1])
  const print = hand * (flat ? 0.63 : 0.21)
  k.box(print, 1.82, -3.94, 0.43, 0.63, 0.04, charcoal)
  k.box(print, 1.82, -3.91, 0.38, 0.58, 0.03, '#c5bba9')
  k.box(print, 1.82, -3.89, 0.3, 0.5, 0.02, hand === 1 ? '#657882' : '#965b42')
  k.box(print, 1.7, -3.877, 0.3, 0.16, 0.01, hand === 1 ? '#9c785c' : '#587273')
}

/** The slender casements sit well back behind an oak liner. */
export function windowBay(k: Kit, h: Hole, seed: number, interior?: 'study' | 'flat', red = false) {
  const { l, r, y, Y } = h
  const hand = seed % 2 ? 1 : -1,
    x = (l + r) / 2
  const deep = h.deep ?? 0.33
  const bay = r - l > 1.8
  glass(k, h, -deep, { frame: sash, bar: 0.069, lights: bay ? 2 : 1, tint: pane })
  if (!bay && (red || y < 1)) {
    const brick = red ? { tint: clay, gain: 1, scale: 1 } : buff
    soldiers(
      k,
      [
        [l, Y, 0.006],
        [r, Y, 0.006],
        [r, Y + 0.15, 0.006],
        [l, Y + 0.15, 0.006],
      ],
      brick,
      0.15,
      0,
      r - l
    )
  }
  for (const edge of [l + 0.02, r - 0.02]) k.box(edge, (y + Y) / 2, -deep + 0.07, 0.04, Y - y, 0.16, timber)
  k.box(x, y + 0.018, -deep / 2, r - l, 0.038, deep + 0.06, 'stock:#909cc4:#8d8078:0.4')
  k.at(0, 0, -deep + 0.1, 0, () =>
    curtains(k, h, interior ? 0.18 : [0.19, 0.29, 0.2, 0.94, 0.23, 0.43, 0.28][seed % 7], [
      '#bdb5aa',
      '#827b75',
    ])
  )
  if (interior) k.at(x, 0.18, 0, 0, () => room(k, interior === 'flat', hand))
  else quad(k, l, r, y, Y, -deep - 0.15, ['#262325', '#2e3135', '#272827'][seed % 3])
}

/** Courses of Staffordshire blue quarry tiles run up to the next sill.
 * https://www.dreadnought-tiles.co.uk/Stephens-Taylor-Court-Kings-College-Cambridge1 */
export function bands(k: Kit, x: number, w: number, y: number, n: number, red = false) {
  const course = red ? 0.075 : 2 / 26
  const paint = red ? 'stock:#b3bdca:#ac8a7b:0.44' : 'stock:#d6cfd5:#ac9c96:0.29'
  for (let j = 0; j < n; j++) {
    const start = y + j * course * 2
    quad(k, x - w / 2, x + w / 2, start, start + course, 0.008, paint)
  }
}

/** Perforated brick panel over the communal stairs. */
export function screen(k: Kit, x: number, y: number) {
  for (let i = 0; i < 6; i++)
    for (let j = 0; j < 8; j++) {
      const centre = x + (i - 2.5) * 0.194
      const foot = y + j * 0.15
      quad(k, centre - 0.044, centre + 0.044, foot, foot + 0.078, 0.017, '#453d3b')
    }
}

export function pipe(k: Kit, x: number, foot: number, top: number) {
  k.cyl(x, (top + foot) / 2, 0.115, 0.059, 0.059, top - foot, metal, 7)
  for (const y of [1.06, 3.31, 5.49, top - 0.53])
    if (y > foot && y < top) k.box(x, y, 0.09, 0.15, 0.042, 0.19, metal)
  k.box(x, top - 0.14, 0.115, 0.22, 0.33, 0.24, metal)
}

export function entrance(k: Kit, { l, r, y, Y }: Hole) {
  const w = r - l,
    x = (l + r) / 2
  glass(k, { l, r, y, Y }, -0.48, { frame: '#302d2b', tint: 'glass:#272629', bar: 0.09 })
  k.box(x, Y + 0.04, 0.43, w + 0.5, 0.12, 0.93, metal)
  k.box(l + 0.16, y + 1.12, -0.36, 0.036, 0.58, 0.055, 'metal:#a1a098')
  for (const a of [0.86, 1.38]) k.box(l + 0.16, y + a, -0.41, 0.036, 0.036, 0.1, metal)
  k.box(l - 0.12, 1.23, 0.03, 0.12, 0.21, 0.065, metal)
}

/** Two floors of projecting timber bays above a recessed ground-floor light on Barton Road. */
export function oriel(k: Kit, x: number) {
  k.at(x, 0, 0, 0, () => {
    const w = 2.22,
      depth = 0.86
    for (const y of [2.75, 5.96, 9.17]) {
      k.box(0, y, depth / 2, w, 0.77, depth, timber)
      k.box(0, y - 0.37, depth / 2, w + 0.06, 0.065, depth + 0.07, metal)
      for (let i = -6; i <= 6; i++) k.box(i * 0.17, y, depth, 0.022, 0.69, 0.028, sash)
    }
    for (const y of [3.13, 6.34]) {
      glass(k, hole(0, w, y, 2.46), depth - 0.05, { frame: sash, lights: 2, bar: 0.1 })
      for (const s of [-1, 1])
        k.at(s * (w / 2), 0, depth / 2, (s * Math.PI) / 2, () =>
          glass(k, hole(0, depth, y, 2.46), -0.05, { frame: sash, bar: 0.1 })
        )
    }
    k.box(0, 9.58, depth / 2, w + 0.09, 0.085, depth + 0.1, metal)
    for (const x of [-1.06, 0, 1.06]) k.box(x, 6, depth, 0.085, 7.1, 0.09, sash)
  })
}

export const eaves = 7.41
const parapet = 9.37
export type Bay = [
  x: number,
  kind: 'pair' | 'leftDoor' | 'rightDoor' | 'single' | 'stair' | 'low' | 'rearDoor',
  study?: boolean,
]

/** A facet of a crescent runs from left to right in elevation. Dormers stop
 * at its ends, except for the centre pair which straddles a change of bearing. */
export function frontage(
  k: Kit,
  w: number,
  base: number,
  grade: Grade,
  bays: Bay[],
  drains: number[],
  run: number
) {
  // Courses project very slightly along the full wall and darken under the windows.
  for (const sill of [3.84, 6.99])
    for (let i = 0; i < 8; i++) {
      const y = sill - 1.16 + (i * 2) / 13
      quad(k, -w / 2, w / 2, y, y + 1 / 13, 0.004, gault, gaultGain * 0.88)
    }
  const lower: Hole[] = []
  const windows: Plan[] = []
  let start = -w / 2
  for (const [centre, kind, study] of bays) {
    const pair = kind === 'pair' || kind === 'leftDoor' || kind === 'rightDoor'
    const stair = kind === 'stair'
    const low = kind === 'low' || kind === 'rearDoor'
    const top: Hole[] = []
    for (const offset of pair ? [-0.97, 0.97] : [0]) {
      const x = centre + offset,
        seed = Math.round(1000 + 13 * x)
      const doorway =
        stair ||
        kind === 'rearDoor' ||
        (kind === 'leftDoor' && offset < 0) ||
        (kind === 'rightDoor' && offset > 0)
      if (doorway) {
        const door = hole(x, 1.31, grade(x) + 0.015, 2.35, 0.48)
        lower.push(door)
        entrance(k, door)
      } else {
        const ground = hole(x, 1.31, 0.69, 1.76)
        lower.push(ground)
        windowBay(k, ground, seed, study && offset <= 0 ? 'study' : undefined)
        bands(k, x, 1.31, 0.16, 3)
      }
      for (let floor = 1; floor <= 2; floor++) {
        const y = 0.69 + 3.15 * floor
        bands(k, x, 1.31, y - 1.16, 8)
        if (stair) {
          screen(k, x, y + 0.21)
          bands(k, x, 1.31, y + 0.08, 10)
        } else if (!low || floor === 1) {
          const light = hole(x, 1.31, y, 1.76)
          if (floor === 1) lower.push(light)
          else {
            top.push(light)
            windows.push([0.5 + (light.l - 0.04) / w, 0.5 + (light.r + 0.04) / w])
          }
          windowBay(k, light, seed + floor)
        }
      }
    }
    if (low) continue
    const half = pair ? 1.98 : 1.01
    const l = Math.max(-w / 2, centre - half),
      r = Math.min(w / 2, centre + half)
    quad(k, start, l, 6.46, eaves, 0, gault, gaultGain)
    pierced(k, [l, r], [6.46, parapet], top, gault, 0.33, gaultGain)
    k.box((l + r) / 2, parapet, -run / 2, r - l, 0.07, run, 'metal:#65646b')
    for (const edge of [l, r]) {
      if (Math.abs(edge) >= w / 2 - 0.001) continue
      k.at(edge, 0, 0, ((edge === l ? -1 : 1) * Math.PI) / 2, () => {
        const end = edge === l ? -run : run
        const a: [number, number, number] = [0, eaves, 0]
        const b: [number, number, number] = [end, parapet, 0]
        const c: [number, number, number] = [0, parapet, 0]
        k.tri(a, edge === l ? c : b, edge === l ? b : c, 'metal:#55545a')
      })
    }
    start = r
  }
  quad(k, start, w / 2, 6.46, eaves, 0, gault, gaultGain)
  pierced(k, [-w / 2, w / 2], [base, 6.46], lower, gault, 0.33, gaultGain)
  drains.forEach((x) => pipe(k, x, base, 7.11))
  return windows
}

// Windows have deep reveals. Stop the lowest strip of tiles at their jambs,
// then run a continuous roof above the backs of the reveals. Project the
// openings square to the eaves even where the ends of a slope are skew.
export function pitched(k: Kit, a: Plan, b: Plan, p: Plan, q: Plan, crest: number, windows: Plan[]) {
  if (!windows.length) {
    plane(
      k,
      [
        [...a, eaves],
        [...b, eaves],
        [...q, crest],
        [...p, crest],
      ],
      tile
    )
    return
  }
  const between = (l: Plan, r: Plan, t: number): Plan => [l[0] + t * (r[0] - l[0]), l[1] + t * (r[1] - l[1])]
  const height = eaves + 0.23 * (crest - eaves)
  const c = between(a, p, 0.23),
    d = between(b, q, 0.23)
  const dx = b[0] - a[0],
    dz = b[1] - a[1]
  const projection = ([x, z]: Plan) => ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz)
  const left = projection(c),
    right = projection(d)
  const back = (t: number) => between(c, d, Math.min(1, Math.max(0, (t - left) / (right - left))))
  let start = 0
  for (const [l, r] of [...windows, [1, 1]]) {
    plane(
      k,
      [
        [...between(a, b, start), eaves],
        [...between(a, b, l), eaves],
        [...(l === 1 ? d : back(l)), height],
        [...(start ? back(start) : c), height],
      ],
      tile
    )
    start = r
  }
  plane(
    k,
    [
      [...c, height],
      [...d, height],
      [...q, crest],
      [...p, crest],
    ],
    tile
  )
}

// The two apartment buildings face one another. The two perforated stair
// panels are on the garden side, with flush rooflights on the outer slope.
export function apartments(k: Kit, site: Feature, west: boolean) {
  if (site.points.length !== 8) return false
  const court: Plan[] = west
    ? [
        [0, 0],
        [-0.43, 17.91],
        [1.04, 29.31],
        [4.39, 41.68],
      ]
    : [
        [10.32, 0],
        [10.42, 17.14],
        [8.84, 30.47],
        [5.55, 44],
      ]
  const outer: Plan[] = west
    ? [
        [9.59, 0],
        [9.18, 14.78],
        [11.1, 28.06],
        [14.11, 39.28],
      ]
    : [
        [0, 0],
        [0.1, 17.23],
        [-1.2, 29.18],
        [-4.23, 41.62],
      ]
  const crest = 12.22
  const ridge = court.map(([x, z], i): Plan => [(x + outer[i][0]) / 2, (z + outer[i][1]) / 2])
  surveyFrame(k, site, west ? 3 : 5, (wall) => {
    for (const side of [court, outer]) {
      const garden = side === court
      const reverse = west === garden
      for (let i = 0; i < 3; i++) {
        const a = side[i],
          b = side[i + 1],
          p = ridge[i],
          q = ridge[i + 1]
        const centres = [
          [0.183, 0.47, 0.74, 0.925],
          [0.18, 0.465, 0.755],
          [0.12, 0.45, 0.79],
        ][i]
        const windows: Plan[] = []
        wall(reverse ? b : a, reverse ? a : b, (w, base, grade) => {
          const pos = (f: number) => (reverse ? 0.5 - f : f - 0.5) * w
          const bays = centres.map((f, j): Bay => {
            const stair = (i === 0 && j === 2) || (i === 2 && j === 0)
            const end = (i === 0 && j === 0) || (i === 2 && j === 2)
            if (stair) return [pos(f), garden ? 'stair' : 'rearDoor']
            return [pos(f), end || !garden ? 'low' : 'single']
          })
          const pipes = centres.slice(1).map((f, j) => pos((centres[j] + f) / 2))
          if (i < 2 && garden) pipes.push(pos(i === 0 ? 0.997 : 0.96))
          windows.push(...frontage(k, w, base, grade, reverse ? bays.reverse() : bays, pipes, 2.11))
        })
        if (reverse) pitched(k, b, a, q, p, crest, windows)
        else pitched(k, a, b, p, q, crest, windows)
        if (garden) continue
        for (const centre of centres) {
          // Set the flashing on the same roof slope, even where the plan turns.
          const point = (t: number, v: number, h: number): [number, number, number] => [
            (a[0] + t * (b[0] - a[0])) * (1 - v) + (p[0] + t * (q[0] - p[0])) * v,
            (a[1] + t * (b[1] - a[1])) * (1 - v) + (p[1] + t * (q[1] - p[1])) * v,
            eaves + (crest - eaves) * v + h,
          ]
          const half = 0.58 / Math.hypot(b[0] - a[0], b[1] - a[1])
          for (const panel of [false, true]) {
            const w = half * (panel ? 0.85 : 1),
              low = panel ? 0.13 : 0.11,
              high = panel ? 0.33 : 0.35
            const h = panel ? 0.17 : 0.14
            plane(
              k,
              [
                point(centre - w, low, h),
                point(centre + w, low, h),
                point(centre + w, high, h),
                point(centre - w, high, h),
              ],
              panel ? 'zinc:#98a3ae' : 'zinc:#343537'
            )
          }
        }
      }
    }
    for (const north of [true, false]) {
      const i = north ? 0 : 3
      const a = west === north ? court[i] : outer[i]
      const b = west === north ? outer[i] : court[i]
      wall(a, b, (w, base) => {
        if (north) {
          const light = hole(0, 2.1, 0.45, 1.95)
          openWall(k, w, base, eaves, [light], gault, [[0, crest]], 0.33, gaultGain)
          windowBay(k, light, west ? 1 : 2, 'flat')
          oriel(k, 0)
        } else {
          const light = hole(0, 2.02, 6.99, 1.76)
          const high = crest - ((crest - eaves) * 3) / w
          pierced(k, [-1.5, 1.5], [base, high], [light], gault, 0.33, gaultGain)
          windowBay(k, light, 4)
          upright(
            k,
            [
              [-1.5, high],
              [1.5, high],
              [0, crest],
            ],
            gault,
            0,
            gaultGain
          )
          upright(
            k,
            [
              [-w / 2, base],
              [-1.5, base],
              [-1.5, high],
              [-w / 2, eaves],
            ],
            gault,
            0,
            gaultGain
          )
          upright(
            k,
            [
              [1.5, base],
              [w / 2, base],
              [w / 2, eaves],
              [1.5, high],
            ],
            gault,
            0,
            gaultGain
          )
        }
        for (const end of [-w / 2, w / 2]) strip(k, [end, eaves, 0], [0, crest, 0], 0.15, 0.14, '#cbb29a')
      })
    }
  })
  return true
}
