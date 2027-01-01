import type { Kit } from '../kit'
import { clump, foliage, leafyShrub } from '../plants'
import { dormer, oxblood, paint, pointed, rooms, russet, sash, terra, tiles } from './girtonJoinery'
import { pitched, sheet } from './placeParts'
import { climber, glass, hole, pierced, quad, type Hole } from './wychfieldParts'

// The 1873 ranges meet at the corner of Emily Davies Court. Hospital
// Wing has a darker pitch with broad dormers on each side of the stack.
// https://www.cambridge2000.com/cambridge2000/html/0007/P7281931.html
export const hospitalRoof = 'slate:#817c75'

// A short lead-topped dormer. The single pitch runs into the main slope.
export function shedLight(k: Kit, x: number, eaves: number, w: number, n: number) {
  k.at(x, eaves, -0.039, 0, () => {
    const g = hole(0, w - 0.184, 0.229, 1.396, 0.109)
    pierced(k, [-w / 2, w / 2], [0, 1.748], [g], paint)
    glass(k, g, -0.105, { frame: paint, lights: n, bars: [0.623, 0.827], bar: 0.053 })
    k.box(0, 2.129, -1.112, w + 0.229, 0.132, 2.661, 'metal:#756963', 0.261)
    for (const s of [-1, 1]) {
      const u = (s * w) / 2
      sheet(
        k,
        [
          [u, 0, 0],
          [u, 0, -2.34],
          [u, 2.363, -2.34],
          [u, 1.769, 0],
        ],
        '#bcbab2'
      )
    }
  })
}

// Only the short western corner appears at right in the Chapel Wing view.
// Its ridge continues east at the same height, but the court eaves are
// lower and its white attic sashes follow the slope. Keep the rear eaves.
// https://www.cambridge2000.com/cambridge2000/html/0007/P7281929.html
export const woodlandsEave = 7.816
export function woodlandsCorner(k: Kit, w: number, base: number) {
  const b = w / 2 + 0.064,
    eave = woodlandsEave,
    ridge = 12.9,
    forward = 0.163,
    rear = -7.53,
    peak = -3.74
  rooms(k, w, base, eave, 4, false)
  for (let i = 0; i < 4; i++) shedLight(k, ((i - 1.5) * w) / 4, eave, 1.31, 2)
  sheet(
    k,
    [
      [-b, eave - 0.201, forward],
      [b, eave - 0.201, forward],
      [b, ridge, peak],
      [-b, ridge, peak],
    ],
    tiles
  )
  sheet(
    k,
    [
      [b, 10.32, rear],
      [-b, 10.32, rear],
      [-b, ridge, peak],
      [b, ridge, peak],
    ],
    tiles
  )
  k.box(0, eave - 0.199, forward, w + 0.189, 0.121, 0.159, 'metal:#514740')
  k.rod(-b, ridge, peak, b, ridge, peak, 0.086, oxblood, 6)
  for (const x of [-b, b]) {
    sheet(
      k,
      [
        [x, eave, 0],
        [x, eave, rear],
        [x, 10.32, rear],
        [x, ridge, peak],
      ],
      russet
    )
  }
  k.at(0.371, 0, peak, 0, () => {
    k.box(0, 13.36, 0, 1.094, 2.421, 0.741, russet)
    for (const y of [14.241, 14.553]) k.box(0, y, 0, 1.238, 0.157, 0.84, oxblood)
  })
}

function crossGable(k: Kit, x: number, eaves: number, cover: string) {
  k.at(x, eaves, 0.259, 0, () => {
    const pane = hole(0, 1.49, 0.19, 2.15, 0.142)
    const half = 2.94,
      rise = 4.97
    pierced(k, [-1, 1], [0, 2.46], [pane], russet)
    sash(k, pane, 2, 3, 0.256)
    pointed(k, 0, 1.91, 1.72, 0.873, terra, 0.136, 0.055, false)
    for (const s of [-1, 1]) {
      const l = s < 0 ? -half : 1,
        r = s < 0 ? -1 : half
      sheet(
        k,
        [
          [l, 0, 0],
          [r, 0, 0],
          [s, 2.46, 0],
        ],
        russet
      )
      if (s < 0)
        sheet(
          k,
          [
            [-half, 0, 0],
            [-1, 2.46, 0],
            [0, rise, 0],
          ],
          russet
        )
      else
        sheet(
          k,
          [
            [half, 0, 0],
            [0, rise, 0],
            [1, 2.46, 0],
          ],
          russet
        )
    }
    sheet(
      k,
      [
        [-1, 2.46, 0],
        [1, 2.46, 0],
        [0, rise, 0],
      ],
      russet
    )
    k.at(0, 0, -2.381, Math.PI / 2, () =>
      pitched(k, {
        w: 2.16,
        d: half,
        eaves: 0,
        ridge: rise,
        finish: cover,
        wall: russet,
        trim: oxblood,
        over: 0.131,
        verge: 0.286,
      })
    )
  })
}

// Metres from the junction, with one or two sashes beneath each dormer.
// Keep the return doors and stair windows on their original edges.
const hospital = [
  2.7, 5.43, 9.75, 12.52, 15.25, 18.42, 21.68, 24.61, 26.94, 29.17, 32.12, 35.16, 38.58, 41.2, 44.34, 48.03,
]
const old = [
  1.36, 4.18, 7.83, 10.08, 13.18, 16.21, 19.59, 22.99, 25.65, 28.24, 31.06, 34.32, 37.22, 40.49, 44.23, 47.61,
  51.16, 54.38, 57.37, 60.86, 63.94,
]

export function early(k: Kit, w: number, base: number, eaves: number, west: boolean) {
  const course = west ? hospital : old,
    origin = west ? w / 2 : 17.8 - w / 2,
    span = (s: number) => origin + (west ? -s : s),
    cover = west ? hospitalRoof : tiles,
    openings: Hole[] = []
  const singles = west ? [0, 3, 4, 7, 11, 14] : [0, 5, 8, 11, 15, 19]
  const attics = west ? [1, 2, 5, 6, 10, 13, 15] : [0, 1, 4, 6, 7, 10, 12, 13, 16, 17, 20]
  for (const [i, s] of course.entries()) {
    const x = span(s),
      n = singles.includes(i) ? 1 : 2
    for (let j = 0; j < 2; j++) {
      const g = hole(x, n === 1 ? 0.861 : 1.57, 0.798 + (j * eaves) / 2, 2.18, 0.182)
      openings.push(g)
      sash(k, g, n, i * 5 + 17 * j, 0.22)
      if (j === 1 && n === 2) k.box(x, 3.927, 0.105, 1.62, 0.308, 0.35, '#58463b')
    }
    if (attics.includes(i)) dormer(k, x, eaves + 0.104, i < 2 ? 2.08 : 2.31, cover)
  }
  if (west) {
    const d = hole(span(0.82), 0.933, base, 2.52 - base, 0.19)
    openings.push(d)
    quad(k, d.l, d.r, base, 2.52, -0.188, 'weatheredOak:#513a2d')
    pointed(k, span(0.82), 2.08, 0.933, 0.48, terra)
  } else {
    // The exposed bays beyond the adjoining Hospital Wing.
    for (const x of [-w / 2 + 1.84, -w / 2 + 5.26, -w / 2 + 8.2])
      for (const y of [0.798, 4.47]) {
        const g = hole(x, 1.37, y, 2.18, 0.182)
        openings.push(g)
        sash(k, g, 2, 7)
      }
  }
  pierced(k, [-w / 2, w / 2], [base, eaves], openings, russet)
  for (const y of [3.64, eaves - 0.115]) k.box(0, y, 0.033, w, 0.136, 0.144, oxblood)
  for (let j = 2; j < course.length - 1; j += 4)
    k.cyl(
      span((course[j] + course[j + 1]) / 2),
      (eaves + base) / 2,
      0.104,
      0.051,
      0.051,
      eaves - base,
      'metal:#5f554f',
      7
    )
  crossGable(k, span(west ? 28.08 : 8.91), eaves, cover)
  for (const i of west ? [1, 4, 7, 12] : [4, 6, 9, 14]) {
    const x = span((course[i] + course[i + 1]) / 2)
    if (i === 4 && !west) climber(k, [x - 0.51, x + 0.47], [base, 3.96], { rooted: true, leaves: 8, seed: 17 })
    leafyShrub(k, [x, base, 0.644], 1.86, 1.28 + (i % 3) * 0.24, foliage('#617d46'), { cards: 32, seed: i })
    for (const s of [-1, 1]) {
      leafyShrub(k, [x + s * 1.27, base, 0.792], 1.35, 0.693 + (i % 2) * 0.192, foliage('#8c9e64'), {
        cards: 15,
        seed: i * 8 + s,
      })
      clump(k, [x + s * 0.69, base, 1.36], 0.552, 0.728, '#96a663', { cards: 12, seed: i * 4 + s })
    }
  }
}

// The 2026 aerial shows short cross-gables and white dormers above the
// formal side of Chapel Wing. Keep its garden doors on the mapped returns.
export function chapelRooms(k: Kit, w: number, base: number, eaves: number, i: number) {
  if (i === 8) {
    // Three more dormers, then the party wall of Woodlands Wing.
    const run = 11.62
    k.at((run - w) / 2, 0, 0, 0, () => rooms(k, run, base, eaves, 3))
    quad(k, run - w / 2, w / 2, base, eaves, 0, russet)
    return true
  }
  const bays: Record<number, number> = { 0: 5, 2: 2, 4: 4, 6: 2, 11: 6, 16: 4 }
  const count = bays[i]
  if (!count) return false
  rooms(k, w, base, eaves, count, count !== 2)
  if (count === 2) woodlandsGable(k, w, eaves)
  if (i === 4 || i === 6) {
    for (const side of [-1, 1]) {
      const x = (side * w) / (i === 4 ? 4 : 2.32)
      climber(k, [x - 0.421, x + 0.407], [base, i === 4 ? 3.87 : 3.41], {
        rooted: true,
        seed: i * 8 + side,
        leaves: 8,
      })
      leafyShrub(k, [x, base, 0.562], 1.54, i === 4 ? 2.49 : 1.539, foliage('#57774a'), {
        cards: 37,
        seed: i + side,
      })
    }
  }
  return true
}

// Woodlands Court has larger cross-gables than the 1870s court. Two
// pairs of square-headed lights fill the upper storey of each projection.
// https://www.cambridge2000.com/cambridge2000/html/0007/P7281929.html
function woodlandsGable(k: Kit, w: number, eaves: number) {
  const width = w / 2,
    rise = 5.11,
    top = 2.241,
    inner = width * (1 - top / rise)
  k.at(0, eaves, -0.021, 0, () => {
    const pair = [-1, 1].map((s) => hole(s * 0.913, 1.315, 0.282, 1.854, 0.181))
    pierced(k, [-inner, inner], [0, top], pair, russet)
    pair.forEach((g, j) => sash(k, g, 2, 14 + j, 0))
    sheet(
      k,
      [
        [-width, 0, 0],
        [-inner, 0, 0],
        [-inner, top, 0],
      ],
      russet
    )
    sheet(
      k,
      [
        [inner, 0, 0],
        [width, 0, 0],
        [inner, top, 0],
      ],
      russet
    )
    sheet(
      k,
      [
        [-inner, top, 0],
        [inner, top, 0],
        [0, rise, 0],
      ],
      russet
    )
    for (const s of [-1, 1]) {
      k.box(
        (s * width) / 2,
        rise / 2,
        0.088,
        Math.hypot(width, rise) + 0.196,
        0.155,
        0.161,
        oxblood,
        0,
        0,
        -s * Math.atan2(rise, width)
      )
      k.box(s * 0.182, 3.145, 0.032, 0.086, 0.724, 0.087, oxblood)
      const z = s * width
      sheet(
        k,
        [
          [z, 0, -2.46 + s * 2.46],
          [z, 0, -2.46 - s * 2.46],
          [0, rise, -2.46 - s * 2.46],
          [0, rise, -2.46 + s * 2.46],
        ],
        tiles
      )
    }
    k.rod(0, rise, 0, 0, rise, -4.92, 0.084, oxblood, 6)
    k.box(0, 0.011, 0.034, w, 0.179, 0.117, '#ae7457')
  })
}
