import {
  curtains,
  fill,
  glass,
  openWall,
  pale,
  plane,
  quad,
  ridged,
  seams,
  slab,
  slate,
  white,
} from './clareHallParts'
import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { surveyFrame, type Plan } from './surveyFrame'
import { hole, type Hole } from './wychfieldParts'

// Paul Mellon Building, West Court, Clare Hall. Nicholas Ray Associates, 1999 to 2000.
//   Court side, September 2000: https://www.cambridge2000.com/cambridge2000/html/0009/P9212578.html
//   Original development: https://www.e-architect.com/cambridge/clare-hall-west-court
//   Current ten flats and photographs of the court, fittings and plans: https://www.clarehall.cam.ac.uk/residential/
//   Roofs in the drawing of 2025: https://www.alliesandmorrison.com/projects/hinsley-lane
// Seen: the court walls, their coloured doors and the metal storey set back above them.
// Measured in the height survey of December 2019: ridges at 7.1 m and the lower east end.
// Estimates: the outer walls and the east end.
// People live in all of it, so it stays a home of the place and out of search.
const metal = 'metal:#b0b6bb',
  steel = 'metal:#7f868a',
  frame = '#7b8388'
const lilac = 'matte:#cfc3dc',
  sky = 'matte:#b9cde4'
type Bay = [at: number, kind: 'square' | 'pair' | 'blue' | 'living' | 'door', paint?: string]

/** Representative living space behind the full-height doors to the court. */
function living(k: Kit) {
  const oak = 'wood:#ae804d'
  const plaster = '#ab9e88'
  k.box(0, 0.11, -2.15, 3.28, 0.08, 3.86, oak)
  k.box(0, 2.39, -2.15, 3.28, 0.06, 3.86, plaster)
  k.box(0, 1.32, -4.08, 3.28, 2.34, 0.06, plaster)
  for (const sign of [-1, 1]) k.box(sign * 1.61, 1.32, -2.15, 0.06, 2.34, 3.86, plaster)
  k.box(-1.18, 0.71, -1.42, 0.74, 1.12, 1.61, oak)
  k.box(-1.18, 1.29, -1.42, 0.77, 0.04, 1.64, '#b78c59')
  k.box(0.47, 0.89, -1.74, 1.33, 0.06, 0.83, oak)
  for (const x of [-0.12, 1.06]) for (const z of [-2.09, -1.39]) k.box(x, 0.51, z, 0.06, 0.72, 0.06, oak)
  for (const x of [0.16, 0.78]) {
    k.box(x, 0.61, -2.38, 0.45, 0.07, 0.41, '#84666a')
    k.box(x, 0.86, -2.56, 0.43, 0.47, 0.06, '#84666a')
    for (const dx of [-0.17, 0.17])
      for (const z of [-2.55, -2.2]) k.box(x + dx, 0.36, z, 0.043, 0.43, 0.045, oak)
  }
  k.box(0, 0.47, -3.5, 1.86, 0.41, 0.87, '#493d38')
  k.box(0, 0.86, -3.89, 1.86, 0.55, 0.17, '#493d38')
  k.box(1.23, 0.91, -3.49, 0.025, 1.51, 0.025, '#3c3634')
  k.box(1.23, 1.65, -3.49, 0.23, 0.14, 0.16, '#79695d')
}

/** One side of the court: two floors of white brick, then sheet metal behind the eaves. */
function court(k: Kit, w: number, base: number, bays: Bay[], attic: number[]) {
  const holes: Hole[] = []
  for (const [i, [x, kind, paint]] of bays.entries()) {
    if (kind === 'door') {
      holes.push(hole(x, 1.05, 0.15, 2.15))
      const panel = paint ? sky : lilac
      k.box(x, 1.22, -0.08, 1.05, 2.15, 0.06, paint ?? '#3c5593')
      for (const dx of [-0.49, 0.49]) k.box(x + dx, 1.22, -0.037, 0.05, 2.15, 0.04, frame)
      k.box(x - 0.4, 1.2, -0.02, 0.055, 0.28, 0.076, '#b8b6a9')
      quad(k, x - 1.3, x - 0.525, 0.08, 2.3, 0.008, panel)
      quad(k, x - 1.3, x + 0.6, 2.3, 2.56, 0.008, panel)
      k.box(x - 0.95, 1.32, 0.031, 0.14, 0.29, 0.044, '#7a7569')
      for (const y of [1.26, 1.36]) k.box(x - 0.95, y, 0.056, 0.065, 0.035, 0.014, '#c3bcad')
      k.cyl(x + (paint ? 0.93 : -0.95), 2.1, 0.093, 0.177, 0.177, 0.132, '#ece7d4', 12, Math.PI / 2)
      continue
    }
    if (kind === 'square') {
      const pair = [hole(x, 0.56, 1.17, 0.59), hole(x, 0.56, 3.67, 0.59)]
      holes.push(...pair)
      fill(k, pair, { frame, lights: 1, sill: steel })
      continue
    }
    const tall = kind === 'blue' || kind === 'living'
    const centre = tall ? x - 0.35 : x
    const width = tall ? 1.45 : 1.08
    // The game terrain reaches 0.39 m above the foundation in the
    // living room corner. Allow for that rise under the glazed doors.
    const floor = kind === 'living' ? 0.46 : 0.15
    const head = kind === 'living' ? 2.5 : 2.3
    if (tall) {
      quad(k, x + 0.375, x + 0.95, 0.15, 4.7, 0.006, sky)
      quad(k, x - 1.075, x + 0.375, head, 3.08, 0.006, sky)
    }
    for (const h of [
      hole(centre, width, tall ? floor : 0.93, tall ? head - floor : 1.14),
      hole(centre, width, 3.08, 1.26),
    ]) {
      holes.push(h)
      const furnished = kind === 'living' && h.y === floor
      glass(k, h, -0.1, { frame, lights: 2, tint: 'plateGlass:#a3adb7', bar: 0.045 })
      k.box(centre, h.y - 0.02, 0.018, width + 0.035, 0.055, 0.1, steel)
      curtains(k, h, furnished ? 0.35 : [0.78, 0.46, 0.92, 0.25][(i + (h.y > 3 ? 1 : 0)) % 4])
      if (furnished) k.at(centre, floor - 0.15, 0, 0, () => living(k))
      else quad(k, h.l, h.r, h.y, h.Y, -0.24, '#2a2928')
    }
  }
  openWall(k, w, base, 4.85, holes, white, [], 0.24)
  // Metal storey, 40 cm behind the wall, with its windows in line with the rooms.
  k.at(0, 0, -0.42, 0, () => {
    const lights = attic.map((x) => hole(x, 1.57, 5.29, 0.96))
    openWall(k, w, 5.1, 6.78, lights, metal, [], 0.08)
    fill(k, lights, { frame, lights: 2, deep: 0.06 })
    seams(k, -w / 2, w / 2, 5.15, 6.75, 0, metal, 0.41, lights)
    k.box(0, 6.8, 0.06, w, 0.1, 0.16, '#c9cccb')
  })
}

export function paulMellon(k: Kit, site: Feature) {
  surveyFrame(k, site, 1, (wall) => {
    const west = -7.6,
      north = 7.9,
      south = -22.75,
      east = 22.8,
      ridge = 7.15,
      mid = 3.6
    wall([0, 0], [east, 0], (w, base) => {
      const x = (n: number) => n - w / 2
      court(
        k,
        w,
        base,
        [
          [x(1.5), 'door', '#2fa89b'],
          [x(4.6), 'living'],
          [x(8.6), 'pair'],
          [x(13.6), 'pair'],
          [x(17.4), 'blue'],
          [x(20.9), 'door', '#2fa89b'],
        ],
        [x(5.7), x(7.94), x(16.8), x(19.12)]
      )
      // The permanent dark plaque is still legible in the college gallery.
      k.box(x(2.75), 1.58, 0.03, 0.78, 0.49, 0.04, '#3b4045')
      for (const [i, title] of ['PAUL MELLON', 'BUILDING'].entries())
        k.sign(x(2.75), 1.67 - i * 0.17, 0.055, 0.69, 0.16, title, 'transparent', '#e8e5d8', 0, {
          border: false,
          height: 0.76,
        })
      for (const u of [0.09, 10.2]) k.box(x(u), 2.36, 0.07, 0.082, 4.76, 0.082, '#c7cbca')
      for (let i = 0; i < 10; i++) k.box(x(0.5), 5.45 + i * 0.1, -0.36, 0.29, 0.036, 0.074, steel)
      // The wires on the white wall flank the central window.
      for (const u of [11.39, 15.14]) {
        for (const v of [-0.61, 0.61]) k.box(x(u + v), 2.54, 0.08, 0.014, 3.36, 0.014, steel)
        for (let i = 0; i < 6; i++) k.box(x(u), 0.96 + i * 0.62, 0.08, 1.23, 0.013, 0.014, steel)
      }
    })
    wall([0, south], [0, 0], (w, base) => {
      const x = (n: number) => w / 2 - n
      court(
        k,
        w,
        base,
        [
          [x(0.9), 'square'],
          [x(2.8), 'pair'],
          [x(4.7), 'square'],
          [x(7), 'pair'],
          [x(9.8), 'square'],
          [x(12.14), 'door'],
          [x(14.4), 'square'],
          [x(16.4), 'pair'],
          [x(19), 'square'],
          [x(21), 'pair'],
        ],
        [x(3), x(6.59), x(8.69), x(13.4), x(18.6)]
      )
      for (const d of [5.98, 18.02]) k.box(x(d), 2.36, 0.07, 0.082, 4.76, 0.082, '#c7cbca')
    })
    slab(k, -0.21, 0.42, 5.1, 6.84, 0.42, 0.04, metal)
    slab(k, -0.42, 0.21, 5.1, 6.84, 0.04, 0.42, metal)
    // Metal eaves over the court.
    plane(
      k,
      [
        [-0.4, -0.4, 4.78],
        [east, -0.4, 4.78],
        [east, 0.44, 5.16],
        [-0.4, 0.44, 5.16],
      ],
      'zinc:#a3a7a8'
    )
    plane(
      k,
      [
        [0.4, 0.4, 4.78],
        [0.4, south, 4.78],
        [-0.44, south, 5.16],
        [-0.44, 0.4, 5.16],
      ],
      'zinc:#a3a7a8'
    )
    slab(k, east / 2 + 0.2, -0.42, 4.68, 4.82, east - 0.4, 0.08, steel)
    slab(k, 0.42, south / 2 - 0.2, 4.68, 4.82, 0.08, -south - 0.4, steel)
    // Low slope from the metal storey to the ridge, then slates down to the outer walls.
    const o = 0.35
    plane(
      k,
      [
        [-0.3, 0.3, 6.84],
        [east, 0.3, 6.84],
        [east, mid, ridge],
        [west + 4, mid, ridge],
      ],
      pale
    )
    plane(
      k,
      [
        [-0.3, south, 6.84],
        [-0.3, 0.3, 6.84],
        [west + 4, mid, ridge],
        [west + 4, south, ridge],
      ],
      pale
    )
    plane(
      k,
      [
        [east + 0.15, north + o, 5.05],
        [west - o, north + o, 5.05],
        [west + 4, mid, ridge],
        [east + 0.15, mid, ridge],
      ],
      slate
    )
    plane(
      k,
      [
        [west - o, north + o, 5.05],
        [west - o, south, 5.05],
        [west + 4, south, ridge],
        [west + 4, mid, ridge],
      ],
      slate
    )
    slab(k, (east + west) / 2, north + o, 4.93, 5.08, east - west + 0.5, 0.06, '#d6d8d4')
    slab(k, west - o, (north + south) / 2, 4.93, 5.08, 0.06, north - south + 0.5, '#d6d8d4')

    const rooms = (w: number, step: number) => {
      const n = Math.floor((w - 1.6) / step)
      return Array.from({ length: n }, (_, i) => (i - (n - 1) / 2) * step)
    }
    const outer = (a: Plan, b: Plan, top = 5.12, ways: number[] = []) =>
      wall(a, b, (w, base) => {
        const wide = rooms(w, 3.6).flatMap((x, i) =>
          i % 3 === 1
            ? [hole(x, 0.6, 1.35, 0.6), hole(x, 0.6, 3.55, 0.6)]
            : [hole(x, 1.2, 0.95, 1.3), hole(x, 1.2, 3.15, 1.3)]
        )
        const doors = ways.map((x) => hole(x, 1.05, 0.12, 2.15)),
          lights = wide.filter((h) => h.y > 2.5 || doors.every((d) => h.r < d.l - 0.1 || h.l > d.r + 0.1))
        openWall(k, w, base, top, [...lights, ...doors], white)
        fill(k, lights, { frame, lights: 2, sill: steel })
        for (const x of ways) {
          k.box(x, 1.2, -0.08, 1.05, 2.15, 0.06, '#2fa89b')
          k.box(x, 1.6, -0.04, 0.5, 0.9, 0.03, 'glass:#4a565d')
          k.box(x, 2.55, 0.45, 1.8, 0.07, 0.9, steel)
        }
      })
    // The mapped paths from the drive end at these two doors.
    outer([east, north], [west, north], 5.12, [5.8, -12.8])
    outer([west, north], [west, south])
    // Gable over the lower east end.
    wall([east, 0], [east, north], (w, base) => {
      quad(k, -w / 2, w / 2, base, 5.1, 0, white)
      k.tri([-w / 2 + 0.42, 5.1, 0], [w / 2, 5.1, 0], [mid - w / 2, ridge, 0], 'matte:#a3a7a8')
      k.tri([-w / 2 + 0.42, 5.1, 0], [mid - w / 2, ridge, 0], [-w / 2 + 0.42, 6.84, 0], 'matte:#a3a7a8')
    })
    wall([east, 2.2], [33.1, 2.2], (w, base) => {
      const lights = [-3.2, 0.2].flatMap((x) => [hole(x, 1.4, 0.95, 1.3), hole(x, 1.4, 3.1, 1.2)])
      openWall(k, w, base, 4.75, [...lights, hole(3.2, 1.05, 0.15, 2.15)], white)
      fill(k, lights, { frame, sill: steel })
      k.box(3.2, 1.22, -0.08, 1.05, 2.15, 0.06, '#625c98')
    })
    wall([33.1, 2.2], [33.1, north], (w, base) => {
      const lights = [hole(-0.4, 1.2, 0.95, 1.3), hole(-0.4, 1.2, 3.1, 1.2)]
      openWall(k, w, base, 4.75, lights, white, [[0, 6.1]])
      fill(k, lights, { frame, sill: steel })
    })
    outer([33.1, north], [east, north], 4.75)
    ridged(k, [east, 33.1], [2.2, north], 4.75, 6.1, 'u', slate, { verge: [0, 0.15], trim: '#d6d8d4' })
    // Metal shafts through the eaves.
    for (const [u, d] of [
      [6.87, 0.35],
      [18.6, 0.35],
      [-0.35, -7.64],
      [-0.35, -16],
    ]) {
      slab(k, u, d, 5, 7.16, 0.74, 0.74, metal)
      slab(k, u, d, 7.12, 7.19, 0.81, 0.81, steel)
      slab(k, u, d, 7.19, 7.62, 0.69, 0.69, '#6e7476')
      slab(k, u, d, 7.62, 7.7, 0.96, 0.96, metal)
      for (const a of [-0.35, 0.35])
        for (const b of [-0.35, 0.35]) slab(k, u + a, d + b, 7.18, 7.62, 0.043, 0.043, metal)
    }
  })
}
