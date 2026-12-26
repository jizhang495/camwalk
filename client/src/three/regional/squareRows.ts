import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { chalk, front, oval, ridgeTiles, roof, type House, type Light, type Look } from './earlStreetParts'
import { streetPlate } from './emmanuelRoadParts'
import { both, brick, downpipe, flight, floor, onFront, strip, type Grade } from './parkerParts'
import { east, eastPlots, garden, south, southPlots, type Plot } from './squareRowsPlan'
import {
  arches,
  bracketed,
  clean,
  dark,
  dentils,
  partyStack,
  pediment,
  section,
  sooty,
  white,
  yardRooms,
  yardSide,
  type Room,
} from './squareRowParts'

// 5 to 20 New Square, the south terrace of about 1825 to 1830, and 21 to 32, the east terrace of
// 1834. Both were laid out by Jesus College and are listed Grade II.
// https://www.geograph.org.uk/photo/6671307 (7 August 2019), the middle of the south terrace
// https://www.geograph.org.uk/photo/3815345 (5 October 2013), the same terrace across the square
// https://www.geograph.org.uk/photo/3820967 (5 October 2013), its east end and front gardens
// https://www.geograph.org.uk/photo/1162660 (8 February 2008), middle and north of the east terrace
// https://www.geograph.org.uk/photo/6671303 (7 August 2019), the same from the north
// https://www.geograph.org.uk/photo/8098545 (July 2025), No. 21 and the south gable
// Eaves, ridges, stacks and rear rooms follow the 2022 height survey. Party lines come from equal
// widths. Door colours away from the photographs and all openings in the yards are estimates.
type Terrace = {
  edge: number
  look: Look
  ridge: number
  back: number
  plots: Plot[]
  middle: number
  doors: string[]
  /** Depth of the main range from one distance to another, and its rear eaves. */
  runs: [l: number, r: number, depth: number, rear: number][]
  rooms: Room[]
}

const southRow: Terrace = {
  edge: south.edge,
  look: {
    top: 5.85,
    upper: [3.72, 5.56, 1.08],
    lower: [0.98, 2.82, 1.08],
    spring: 2.42,
    half: 0.46,
    step: 0.14,
  },
  ridge: 7.4,
  back: 4.25,
  plots: southPlots,
  middle: 7,
  // From the east: grey, then the three blue doors of 2013, the black ones of the middle, and white.
  doors: [
    '#39444a',
    '#dcdcd4',
    '#26282b',
    '#dcdcd4',
    '#4f86b8',
    '#4f86b8',
    '#4f86b8',
    '#1d1e20',
    '#1d1e20',
    '#dfe2da',
    '#cfdcd2',
    '#dfe2da',
    '#e4e3da',
    '#e4e3da',
    '#33424d',
    '#26282b',
  ],
  runs: [
    [0, 12.6, 8.8, 5.45],
    [12.6, 43.55, 9.3, 5.35],
    [43.55, 46.95, 10, 5.2],
    [46.95, 61.9, 8.95, 5.4],
    [61.9, 90.05, 8.55, 5.5],
  ],
  rooms: [
    { l: 7.3, r: 11.3, from: 8.8, to: 12.3, eaves: 5, ridge: 5.75 },
    { l: 12.6, r: 16.9, from: 9.3, to: 13.1, eaves: 4.6, ridge: 5.4 },
    { l: 34.9, r: 38.05, from: 9.3, to: 12.35, eaves: 4.4, ridge: 5.1 },
    { l: 38.05, r: 43.55, from: 9.3, to: 19.4, eaves: 5.15, ridge: 6.1 },
    { l: 46.95, r: 54.8, from: 8.95, to: 13.1, eaves: 4.5 },
    { l: 56.6, r: 60.25, from: 8.95, to: 12.6, eaves: 4.4, ridge: 5.2 },
    { l: 61.9, r: 65.6, from: 8.55, to: 11.4, eaves: 4.3, ridge: 5.1 },
    { l: 61.9, r: 65.6, from: 11.4, to: 15.95, eaves: 2.8 },
    { l: 67.8, r: 71.45, from: 8.55, to: 11.5, eaves: 4.4, ridge: 5.15 },
    { l: 67.8, r: 71.45, from: 11.5, to: 21.2, eaves: 2.75 },
    { l: 73.1, r: 76.6, from: 8.55, to: 12.1, eaves: 4.4, ridge: 5.2 },
    { l: 78.7, r: 82.55, from: 8.55, to: 14.5, eaves: 4.7, ridge: 5.45 },
    { l: 83.9, r: 86.8, from: 8.55, to: 12, eaves: 4.9, ridge: 5.6 },
  ],
}
const eastRow: Terrace = {
  edge: east.edge,
  look: {
    top: 5.75,
    upper: [3.66, 5.46, 1.04],
    lower: [0.9, 2.72, 1.04],
    spring: 2.36,
    half: 0.46,
    step: 0.14,
  },
  ridge: 7.05,
  back: 4.15,
  plots: eastPlots,
  middle: 4,
  // From the north. The green door and the black one of No. 21 are those of the photographs.
  doors: [
    '#3c4a57',
    '#dcdcd4',
    '#e6e4da',
    '#2f5a47',
    '#2b2c30',
    '#2b2c30',
    '#dcdcd4',
    '#7f97a5',
    '#e6e4da',
    '#7c2f33',
    '#dcdcd4',
    '#1f2022',
  ],
  runs: [
    [0, 20.4, 8.1, 5.35],
    [20.4, 33.4, 8.7, 5.25],
    [33.4, 68.57, 9.22, 4.95],
  ],
  rooms: [
    { l: 20.45, r: 26.05, from: 8.7, to: 14.6, eaves: 5.05, ridge: 6.2 },
    { l: 33.45, r: 39.5, from: 9.22, to: 13.8, eaves: 4.6, ridge: 5.6 },
    { l: 54.8, r: 62.2, from: 9.22, to: 13.3, eaves: 2.9 },
  ],
}

function paint(
  k: Kit,
  site: Feature,
  row: Terrace,
  deep: (u: number) => number,
  centre: (k: Kit, base: number, grade: Grade) => void
) {
  onFront(k, site, row.edge, (_, base, grade) => {
    const { look, plots, runs, rooms, ridge, back } = row,
      eaves = look.top,
      foot = (x: number) => Math.max(grade(x, 0.3) + 0.15, 0.12)
    let n = 0
    plots.forEach(({ l, w, doors, lights }, i) => {
      const pair = i === row.middle
      const house: House = {
        w,
        wall: sooty,
        arch: arches,
        upper: [...doors, ...lights].map(
          (at): Light => ({
            at,
            cap: 'none',
            ...(pair && row === eastRow && { w: doors.includes(at) ? 0.82 : 1.25 }),
          })
        ),
        lower: lights.map(
          (at, j): Light => ({
            at,
            cap: pair && row === southRow && j ? sooty : arches,
            ...(pair && row === eastRow && { w: 1.4 }),
          })
        ),
        doors: doors.map((at) => {
          const tint = 'enamel:' + row.doors[n++ % row.doors.length]
          return {
            at,
            tint,
            impost: chalk,
            ribs: 4,
            ...(row === eastRow && i === plots.length - 1 && { ring: chalk }),
          }
        }),
        scraper: false,
      }
      front(k, l, 0, house, look, base, foot)
    })
    // The roof goes over each stretch of equal depth. Where one is deeper its end shows to the yard.
    for (const [l, r, depth, rear] of runs) {
      roof(k, { l, r, L: l, R: r, dl: depth, dr: depth }, section(eaves, ridge, back, depth, rear), sooty, {
        near: 0.28,
        ends: [base, base],
      })
      ridgeTiles(k, l, r, back, ridge)
      const own = plots.map((p) => ({ l: p.l, r: p.l + p.w, two: p.w > 8 }))
      const spots = own.flatMap(({ l, r, two }) =>
        two
          ? [
              [l, (l + r) / 2],
              [(l + r) / 2, r],
            ]
          : [[l, r]]
      )
      const at = (f: number) => spots.map(([a, b]) => a + (b - a) * f).filter((u) => u > l && u < r)
      yardSide(
        k,
        l,
        r,
        depth,
        base,
        rear,
        { upper: [...at(0.25), ...at(0.76)], lower: at(0.27), doors: at(0.78) },
        rooms,
        {
          upper: [3.6, 5.02],
          lower: [0.95, 2.5],
          floor: grade((l + r) / 2, -depth - 0.5) + 0.1,
        }
      )
      k.box((l + r) / 2, rear - 0.05, -depth - 0.15, r - l, 0.1, 0.1, dark)
    }
    yardRooms(k, rooms, base)
    centre(k, base, grade)
    const mid = plots[row.middle]
    bracketed(k, 0, mid.l, eaves)
    bracketed(k, mid.l + mid.w, row === southRow ? south.w : east.w, eaves)
    // Stacks stand on every party wall, a little behind the ridge.
    const lines = plots.map((p) => p.l).slice(1)
    lines.forEach((u, i) =>
      partyStack(k, u, back + 0.35, ridge - 0.7, ridge + 1.3 + ((i * 5) % 3) * 0.06, i * 2 + 1)
    )
    lines.forEach((u, i) => {
      if (i % 2 === 0 || Math.abs(u - mid.l) < 0.1) downpipe(k, u, 0, grade(u, 0.2), eaves - 0.1, dark)
    })
    // Gardens: gravel, earth or slabs, with a paved path and a step at each door.
    plots.forEach(({ l, w, doors }, i) => {
      const parts = w > 8 ? 2 : 1
      let bed = -Infinity
      for (let j = 0; j < parts; j++) {
        const a = l + (w * j) / parts,
          b = a + w / parts,
          m = (a + b) / 2,
          y = grade(m, 0.8) + 0.02
        bed = Math.max(bed, y)
        floor(
          k,
          [a, b, 0, deep(m) - 0.1],
          y,
          ['aggregate:#c2b294', 'grass:#83805c', 'pavement:#aaa191'][(i + j) % 3]
        )
      }
      for (const at of doors) {
        const u = l + at,
          ground = grade(u, 0.8),
          top = foot(u)
        floor(k, [u - 0.5, u + 0.5, 0, deep(u) + 0.2], Math.max(ground, bed) + 0.03, 'pavement:#b9b2a3')
        if (top - ground > 0.2) flight(k, u, 1.16, 0.14, top, Math.max(base, ground), 0.27)
      }
    })
  })
}

/** Four brick pilasters, a dentilled cornice and the carved arms in the gable. */
function southCentre(k: Kit, base: number, grade: Grade) {
  const c = south.centre,
    top = southRow.look.top,
    line = top + 0.12,
    apex = 8.3,
    g = 4.5
  for (const u of [-4.25, -1.38, 1.38, 4.25]) {
    strip(k, c + u, 0.46, 0.15, Math.max(base, grade(c + u, 0.3) - 0.12), top - 0.14, 'stock:#cdd0c4')
    k.box(c + u, top - 0.09, 0.105, 0.58, 0.11, 0.21, chalk)
  }
  k.box(c, line - 0.1, 0.15, 2 * g + 0.4, 0.09, 0.3, '#b9b4a6')
  k.box(c, line - 0.02, 0.2, 2 * g + 0.6, 0.09, 0.44, '#d5d1c6')
  dentils(k, c, g, line - 0.16, 0.14)
  for (const s of both) k.box(c + s * 5.45, top - 0.1, 0.13, 1.5, 0.05, 0.28, '#b9b3a4')
  for (const s of both) k.box(c + s * 5.6, top - 0.09, 0.3, 1.2, 0.11, 0.11, dark)
  const z = 0.05
  pediment(k, {
    at: c,
    g,
    line,
    apex,
    z,
    eaves: top,
    ridge: southRow.ridge,
    back: southRow.back,
    rear: [9.3, 5.35],
    through: false,
    tint: sooty,
  })
  // A second, sunk line inside the raking boards.
  for (const s of both) {
    const a = Math.atan2(apex - line, g)
    k.box(
      c + (s * g) / 2.2,
      line + 0.02 + (apex - line) * 0.42,
      z + 0.03,
      g * 0.86,
      0.06,
      0.06,
      sooty,
      0,
      0,
      -s * a
    )
  }
  // Shield under a mitre, worn pale stone.
  const y = line + 0.98
  k.box(c, y + 0.05, z + 0.03, 0.36, 0.3, 0.06, '#ddd5c0')
  k.box(c, y - 0.13, z + 0.03, 0.24, 0.12, 0.06, '#ddd5c0')
  k.box(c, y - 0.22, z + 0.03, 0.12, 0.1, 0.06, '#ddd5c0')
  k.box(c, y + 0.27, z + 0.035, 0.2, 0.14, 0.07, '#e6dfcc')
  k.box(c, y + 0.37, z + 0.035, 0.09, 0.1, 0.06, '#e6dfcc')
  k.box(c, y + 0.05, z + 0.065, 0.05, 0.28, 0.02, '#a58f6d')
  k.box(c, y + 0.09, z + 0.065, 0.32, 0.05, 0.02, '#a58f6d')
}

/** Five white pilasters and an oval light in the gable. */
function eastCentre(k: Kit, base: number, grade: Grade) {
  const { centre: c, half } = east,
    top = eastRow.look.top,
    line = top + 0.12,
    apex = 8.25,
    g = 4.6
  for (const u of [0.22 - half, -g + 0.05, 0, g - 0.05, half - 0.22]) {
    const foot = Math.max(base, grade(c + u, 0.3) - 0.1),
      w = 0.42
    k.box(c + u, (foot + top - 0.2) / 2, 0.06, w, top - 0.2 - foot, 0.12, white)
    k.box(c + u, top - 0.14, 0.09, w + 0.12, 0.12, 0.2, white)
    k.box(c + u, foot + 0.2, 0.08, w + 0.06, 0.24, 0.16, white)
  }
  k.box(c, line - 0.1, 0.15, 2 * half + 0.1, 0.09, 0.32, '#8f8d86')
  k.box(c, line - 0.02, 0.2, 2 * half + 0.1, 0.09, 0.46, '#7b7974')
  const z = 0.05
  pediment(k, {
    at: c,
    g,
    line,
    apex,
    z,
    eaves: top,
    ridge: eastRow.ridge,
    back: eastRow.back,
    rear: [8.7, 5.25],
    through: true,
    tint: sooty,
  })
  for (const s of both) {
    const a = Math.atan2(apex - line, g)
    k.box(
      c + (s * g) / 2.2,
      line + 0.02 + (apex - line) * 0.42,
      z + 0.03,
      g * 0.86,
      0.06,
      0.06,
      sooty,
      0,
      0,
      -s * a
    )
  }
  oval(k, c, line + 0.98, z + 0.01, 0.3, 0.42)
}

export function newSquareSouthRow(k: Kit, site: Feature) {
  paint(k, site, southRow, garden.south, southCentre)
  // The east end towards Jesus Terrace has its plate and no window.
  onFront(k, site, 42, (w) => streetPlate(k, w - 1.9, 4.35, 1.15, 'New Square', 0.02))
  return true
}
export function newSquareEastRow(k: Kit, site: Feature) {
  paint(k, site, eastRow, garden.east, eastCentre)
  // The end wall towards Portland Place was rebuilt in clean brick.
  onFront(k, site, 15, (w, base) => {
    const { look, ridge, back } = eastRow
    k.at(0, 0, 0.012, 0, () => brick(k, [0, 0], [w, 0], base, 4.9, clean))
    const line: [number, number][] = [
      [0, look.top - 0.06],
      [back, ridge - 0.06],
      [w, 4.9],
    ]
    for (let i = 1; i < line.length; i++) {
      const [a, p] = line[i - 1],
        [b, q] = line[i]
      k.tri([a, 4.9, 0.012], [b, 4.9, 0.012], [b, q, 0.012], clean)
      k.tri([a, 4.9, 0.012], [b, q, 0.012], [a, p, 0.012], clean)
      const d = Math.hypot(b - a, q - p)
      k.box((a + b) / 2, (p + q) / 2 + 0.02, 0.05, d, 0.12, 0.06, '#d8d4c8', 0, 0, Math.atan2(q - p, b - a))
    }
    // Its first brick course under the plate stands out a little.
    streetPlate(k, 1.5, 3.62, 1.5, 'Portland Place', 0.035)
  })
  return true
}
