import type { Feature, Vec2 } from '../../geo'
import { panel } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { bush } from './orchardPlants'
import { chimney, gutter, ridgeTiles, roof, type Plan, type Section } from './earlStreetParts'
import { downpipe, onFront, type Grade } from './parkerParts'
import { buff, chalk, coat, face, gault, iron, lead, red, slates, type Entry, type Light } from './prospectParts'
import { cityBack } from './prospectPlan'
import { slope } from './wesleyCourt'

// Homes at the south end of City Road: 25a, 25b and 25c beside the planted end of the street and
// 26 to 30 north of them.
// https://www.geograph.org.uk/photo/710689 (22 February 2008), 25a with the edge of 25b
// https://www.geograph.org.uk/photo/6559354 (4 August 2020), the street from the north. The row
// 26 to 30 is far off on the right: white houses, then yellow brick with white lintels.
// Heights follow the 2022 height survey. The colours of single houses, the fronts of 25b and 25c
// and all rear windows are estimates.
const cream = 'paintedStock:#ebe5d2',
  mixed = 'stock:#d9a585'

/** The house front and rear with a pitched roof between its two party walls. */
function shell(
  k: Kit,
  p: Plan,
  section: Section,
  tint: string,
  base: number,
  front: Light[],
  doors: Entry[],
  rear: Light[],
  rearDoors: Entry[] = [],
  side: [string, string] = [tint, gault]
) {
  const [d, y] = section[0],
    end = section.at(-1)!,
    at = (t: number, s: 'l' | 'r'): Vec2 =>
      s === 'l' ? [p.l + ((p.L - p.l) * t) / p.dl, -t] : [p.r + ((p.R - p.r) * t) / p.dr, -t]
  face(k, at(d, 'l'), at(d, 'r'), base, y, tint, front, doors)
  face(k, [p.R, -p.dr], [p.L, -p.dl], base, end[1], gault, rear, rearDoors)
  roof(k, p, section, side, { ends: [base, base], near: 0.15, rear: 0.12 })
}

export function cityRoadRow(k: Kit, site: Feature) {
  onFront(k, site, 3, (_, base, grade) => {
    const step = 20.65 / 5,
      y0 = grade(10, 0.5)
    const looks = [
      { tint: coat, trim: '#e9e6dd', door: 'enamel:#39444c' },
      { tint: cream, trim: chalk, door: 'enamel:#6b2f2c' },
      { tint: coat, trim: '#e2dfd6', door: 'enamel:#40594c' },
      { tint: gault, trim: chalk, door: 'enamel:#5ea6bd', cap: chalk, round: true },
      { tint: gault, trim: chalk, door: 'enamel:#9ec4c4', cap: chalk },
    ]
    looks.forEach(({ tint, trim, door, cap, round }, i) => {
      const l = i * step,
        r = l + step,
        y = grade((l + r) / 2, 0.5),
        last = i === 4,
        ridge = y0 + (last ? 7.9 : 7.1)
      // Rear corners along the mapped wall, which falls back a little to the north.
      const back = (u: number) => 7.9 + (u / 20.65) * 0.45,
        p: Plan = { l, r, L: l, R: last ? r + 0.14 : r, dl: back(l), dr: back(r) }
      const light = (x: number, w: number, sill: number, head: number, n = 2): Light => ({
        x,
        w,
        sill: y + sill,
        head: y + head,
        cols: n,
        rows: 2,
        trim,
        ledge: trim,
        cap,
      })
      const foot = grade(l + 0.85, 0.4) + 0.12
      shell(
        k,
        p,
        [
          [0, y0 + 5.62],
          [4, ridge],
          [8, y0 + 5.7],
        ],
        tint,
        base,
        [light(0.88, 0.8, 3.45, 5.0), light(2.8, 0.95, 3.45, 5.0, 3), light(2.8, 1.05, 0.95, 2.6, 3)],
        [{ x: 0.88, w: 0.86, floor: foot, head: foot + (round ? 2.55 : 2.35), tint: door, light: 0.28, cap: round ? undefined : cap, round }],
        [light(1.1, 0.85, 3.5, 4.9), light(3, 0.85, 3.5, 4.9), light(3, 0.95, 1, 2.3)],
        [],
        [tint, last ? gault : tint]
      )
      ridgeTiles(k, l, r, 4, ridge)
      gutter(k, l, r, 0, y0 + 5.62)
      downpipe(k, r - 0.12, 0, grade(r, 0.3) + 0.04, y0 + 5.55, i % 2 ? iron : '#d9d6cd')
      // Hoop of a foot scraper beside the door.
      k.box(l + 1.52, foot + 0.06, 0.01, 0.2, 0.24, 0.05, chalk)
      k.box(l + 1.52, foot + 0.05, 0.03, 0.12, 0.15, 0.04, '#26282a')
      if (i < 4) chimney(k, r, 4, [0.62, 1.15], y0 + 6.4, y0 + 8.3 + (i === 3 ? 0.55 : 0), i % 2 ? [red, buff] : [buff, buff, red], gault, 0.5)
    })
    chimney(k, 20.3, 4, [0.58, 0.95], y0 + 7.2, y0 + 8.95, [red, buff], gault, 0.5)
    // The south end is cut back from the pavement to the corner of the house.
    const s = y0 + 5.62
    face(k, [-1.85, -0.88], [0, 0], base, s, coat, [])
    face(k, [0.14, -7.8], [-1.85, -0.88], base, s, coat, [
      { x: 2.4, w: 0.9, sill: y0 + 3.5, head: y0 + 4.9, cols: 2, rows: 2 },
      { x: 2.4, w: 0.95, sill: y0 + 1, head: y0 + 2.4, cols: 2, rows: 2 },
    ])
    const top = y0 + 6.6
    slope(k, slates, [-1.95, s - 0.05, -0.8], [0, s - 0.02, 0.12], [0.06, top, -2.7])
    slope(k, slates, [-1.95, s - 0.05, -0.8], [0.06, top, -2.7], [0.06, top, -5.6])
    slope(k, slates, [-1.95, s - 0.05, -0.8], [0.06, top, -5.6], [0.1, s - 0.05, -7.9])
    // Lower rooms behind.
    const wing = (l: number, r: number, from: number, to: number, high: number) => {
      const w = r - l,
        y = y0 + high,
        lights: Light[] = [{ x: w / 2, w: 0.95, sill: y0 + 1, head: y0 + 2.3, cols: 2, rows: 1 }]
      if (high > 4.5) lights.push({ x: w / 2, w: 0.85, sill: y0 + high - 1.6, head: y0 + high - 0.35, cols: 2, rows: 1 })
      face(k, [r, -from], [r, -to], base, y, gault)
      face(k, [r, -to], [l, -to], base, y, gault, lights)
      face(k, [l, -to], [l, -from], base, y, gault)
      slope(k, lead, [l - 0.08, y + 0.02, -to - 0.08], [r + 0.08, y + 0.02, -to - 0.08], [r + 0.08, y + 0.35, -from], [l - 0.08, y + 0.35, -from])
    }
    wing(2.08, 5.86, 7.9, 12.3, 3.5)
    wing(13.5, 16.45, 8.1, 11.2, 4.8)
    wing(17.4, 20.8, 8.2, 13.6, 5.3)
  })
  return true
}

/** Plans of the three narrow homes, whose party walls run aslant. */
const narrow: Record<'a' | 'b' | 'c', Plan> = {
  a: { l: 0, r: 3.58, L: 1.1, R: 4.83, dl: 12.44, dr: 12.4 },
  b: { l: 0, r: 3.72, L: 1.12, R: 4.84, dl: 12.41, dr: 12.41 },
  c: { l: 0, r: 3.67, L: 1.78, R: 5.46, dl: 12.4, dr: 12.2 },
}
/** The white walls stand behind the low planters. */
const set = cityBack
const section = (y: number): Section => [
  [set, y + 5.12],
  [5, y + 7.7],
  [12.4, y + 4.72],
]
const rears = (y: number): Light[] => [
  { x: 1.1, w: 0.9, sill: y + 2.9, head: y + 4.2, cols: 2, rows: 1 },
  { x: 2.7, w: 0.9, sill: y + 2.9, head: y + 4.2, cols: 2, rows: 1 },
  { x: 1.1, w: 1.1, sill: y + 1, head: y + 2.2, cols: 2, rows: 1 },
]

/** Low brick planter with shrubs, or a hooped rail, before the wall. */
function planter(k: Kit, l: number, r: number, grade: Grade, green: boolean) {
  const v = grade((l + r) / 2, 0),
    front = -0.08
  k.box((l + r) / 2, v + 0.22, front, r - l, 0.6, 0.12, 'stock:#c3b092')
  k.box((l + r) / 2, v + 0.54, front, r - l + 0.03, 0.06, 0.16, '#a89a83')
  for (const x of [l + 0.06, r - 0.06]) k.box(x, v + 0.22, (front - set) / 2, 0.12, 0.6, set + front, 'stock:#c3b092')
  if (green) {
    k.box((l + r) / 2, v + 0.42, (front - set) / 2, r - l - 0.2, 0.1, set + front - 0.1, '#4a4034')
    for (let x = l + 0.35, i = 0; x < r - 0.2; x += 0.5, i++)
      bush(k, x, -0.38, 0.95 + (i % 2) * 0.12, 0.62, ['#4d6238', '#5d7142', '#39502f'])
    return
  }
  const n = Math.round((r - l) / 0.3)
  for (let i = 0; i < n; i++) {
    const a = l + ((i + 0.1) / n) * (r - l),
      b = l + ((i + 1.05) / n) * (r - l)
    for (let j = 0; j < 6; j++) {
      const p = (t: number): [number, number] => [(a + b) / 2 - ((b - a) / 2) * Math.cos(t), 0.55 + 0.34 * Math.sin(t)],
        [x, h] = p((j * Math.PI) / 6),
        [u, g] = p(((j + 1) * Math.PI) / 6)
      k.rod(x, v + h, front, u, v + g, front, 0.012, iron, 4)
    }
  }
}

/** 25a: white, with a brick part in front that carries a roofed balcony. */
export function cityRoadA(k: Kit, site: Feature) {
  onFront(k, site, 0, (_, base, grade) => {
    const y = grade(2, 0.5),
      p = narrow.a,
      foot = grade(2.1, 0.3) + 0.1
    shell(
      k,
      p,
      section(y),
      coat,
      base,
      [
        { x: 2.86, w: 0.78, sill: y + 0.95, head: y + 2.3, cols: 2, rows: 1, trim: '#ded9cc' },
        { x: 2.45, w: 0.86, sill: y + 3.15, head: y + 4.65, cols: 2, rows: 1, trim: '#ded9cc' },
        { x: 0.75, w: 1, sill: y + 2.75, head: y + 4.55, cols: 2, rows: 1 },
      ],
      [{ x: 1.95, w: 0.8, floor: foot, head: foot + 2.05, tint: 'enamel:#742c28', light: 0.02 }],
      rears(y)
    )
    // The brick part, its floor the balcony of the room above.
    const r = 1.5,
      deck = y + 2.62
    face(k, [0, 0], [r, 0], base, deck, mixed, [
      { x: 0.68, w: 1.02, sill: y + 0.85, head: y + 2.35, cols: 2, rows: 2, ledge: '#8d8478' },
    ])
    face(k, [r, 0], [r, -set - 0.05], base, y + 5.0, mixed)
    face(k, [r - 0.24, -set], [r - 0.24, 0], deck, y + 5.0, mixed)
    face(k, [r - 0.24, 0], [r, 0], deck, y + 5.0, mixed)
    face(k, [0, -set - 0.05], [0, 0], base, deck, mixed)
    k.box(r / 2, deck + 0.03, -set / 2, r + 0.04, 0.1, set + 0.06, '#8f8a80')
    // Dark rails with scrolls, a corner post and the lean-to over them.
    const low = deck + 0.18,
      high = deck + 1.05
    for (const h of [low, high]) {
      k.box((r - 0.24) / 2, h, -0.05, r - 0.24, 0.035, 0.035, iron)
      k.box(0.05, h, -set / 2, 0.035, 0.035, set, iron)
    }
    for (let i = 0; i <= 10; i++) {
      const x = 0.05 + (i / 10) * (r - 0.34)
      k.rod(x, low, -0.05, x, high, -0.05, 0.009, iron, 4)
      if (i < 10) k.cyl(x + 0.058, high - 0.12, -0.05, 0.05, 0.05, 0.015, iron, 8, Math.PI / 2)
    }
    for (let i = 1; i < 5; i++) k.rod(0.05, low, -set * (i / 5), 0.05, high, -set * (i / 5), 0.009, iron, 4)
    k.box(0.06, deck + 1.15, -0.06, 0.08, 2.25, 0.08, iron)
    slope(k, slates, [-0.12, y + 4.72, 0.2], [r + 0.1, y + 4.72, 0.2], [r + 0.1, y + 5.24, -set - 0.1], [-0.12, y + 5.24, -set - 0.1])
    k.box(r / 2, y + 4.73, 0.12, r + 0.2, 0.12, 0.05, '#26282a')
    gutter(k, r, 3.58, -set, y + 5.12, iron, iron)
    downpipe(k, r + 0.14, -set, grade(r, 0) + 0.05, y + 5, '#d8d4c8')
    // Bulkhead lamp and number plate beside the door.
    k.box(2.42, foot + 1.85, 0.06 - set, 0.12, 0.2, 0.12, '#cfd3d2')
    k.box(2.41, foot + 1.5, 0.015 - set, 0.14, 0.12, 0.02, '#31363a')
    chimney(k, 3.58, 5, [0.55, 0.9], y + 7, y + 8.6, [red, red], gault, 0.4)
    planter(k, 2.45, 3.56, grade, true)
  })
  return true
}

/** 25b: white with a broad window under a cornice. */
export function cityRoadB(k: Kit, site: Feature) {
  onFront(k, site, 0, (_, base, grade) => {
    const y = grade(2, 0.5),
      p = narrow.b,
      foot = grade(3, 0.3) + 0.1
    shell(
      k,
      p,
      section(y),
      coat,
      base,
      [
        { x: 1.2, w: 0.86, sill: y + 3.15, head: y + 4.65, cols: 2, rows: 1 },
        { x: 3.0, w: 0.7, sill: y + 3.15, head: y + 4.65, cols: 2, rows: 1 },
      ],
      [{ x: 3.02, w: 0.82, floor: foot, head: foot + 2.4, tint: 'enamel:#3f5561', light: 0.32 }],
      rears(y)
    )
    // The bay: three lights between slim posts, boarded below, with a cornice.
    const [l, r, z] = [0.32, 2.12, -0.28],
      mid = (l + r) / 2,
      paint = 'enamel:#e3e8ea'
    k.box(mid, (base + y + 0.8) / 2, (z - set) / 2, r - l, y + 0.8 - base, z + set, paint)
    k.box(mid, y + 0.83, (z - set) / 2, r - l + 0.08, 0.07, z + set + 0.08, '#cfd6d8')
    k.box(mid, y + 1.65, (z - set) / 2 - 0.02, r - l - 0.06, 1.6, z + set - 0.04, '#3a4247')
    for (let i = 0; i < 3; i++) {
      panel(k, l + ((i + 0.5) / 3) * (r - l), y + 1.65, z - 0.03, (r - l) / 3 - 0.08, 1.54, 'glass:#4b565c', 1, 0.8)
      panel(k, l + ((i + 0.5) / 3) * (r - l), y + 0.42, z + 0.008, (r - l) / 3 - 0.14, 0.5, '#d3dadd')
    }
    for (let i = 0; i <= 3; i++) k.box(l + (i / 3) * (r - l), y + 1.65, z - 0.01, 0.07, 1.6, 0.09, paint)
    k.box(mid, y + 2.05, z - 0.02, r - l, 0.05, 0.06, paint)
    k.box(mid, y + 2.58, (z - set) / 2, r - l + 0.1, 0.3, z + set + 0.06, paint)
    k.box(mid, y + 2.77, (z - set) / 2 + 0.03, r - l + 0.24, 0.1, z + set + 0.2, '#d5dcde')
    slope(k, lead, [l - 0.1, y + 2.83, z + 0.13], [r + 0.1, y + 2.83, z + 0.13], [r + 0.1, y + 3.0, -set], [l - 0.1, y + 3.0, -set])
    gutter(k, 0, 3.72, -set, y + 5.12, iron, iron)
    downpipe(k, 3.6, -set, foot, y + 5, '#d8d4c8')
    chimney(k, 3.72, 5, [0.55, 0.9], y + 7, y + 8.6, [buff, red], gault, 0.4)
    planter(k, 0.1, 2.35, grade, false)
  })
  return true
}

/** 25c: the northern house, with a long low room behind it. */
export function cityRoadC(k: Kit, site: Feature) {
  onFront(k, site, 0, (_, base, grade) => {
    const y = grade(2, 0.5),
      p = narrow.c,
      foot = grade(0.8, 0.3) + 0.1
    shell(
      k,
      p,
      section(y),
      coat,
      base,
      [
        { x: 0.85, w: 0.8, sill: y + 3.15, head: y + 4.65, cols: 2, rows: 1 },
        { x: 2.65, w: 0.86, sill: y + 3.15, head: y + 4.65, cols: 2, rows: 1 },
        { x: 2.65, w: 1.0, sill: y + 0.95, head: y + 2.5, cols: 2, rows: 1 },
      ],
      [{ x: 0.85, w: 0.84, floor: foot, head: foot + 2.35, tint: 'enamel:#47564b', light: 0.3 }],
      rears(y).slice(0, 2),
      [],
      [coat, coat]
    )
    // The rear room follows the slant of the plot.
    const top = y + 2.7,
      ring: [Vec2, Vec2, Vec2, Vec2] = [
        [5.46, -12.2],
        [6.16, -17],
        [2.1, -17.48],
        [1.5, -12.4],
      ]
    face(k, ring[0], ring[1], base, top, gault, [{ x: 2.4, w: 1.2, sill: y + 0.95, head: y + 2.1, cols: 2, rows: 1 }])
    face(k, ring[1], ring[2], base, top, gault, [{ x: 2, w: 1.6, sill: y + 0.4, head: y + 2.2, cols: 3, rows: 1 }])
    face(k, ring[2], ring[3], base, top, gault)
    slope(k, lead, [6.24, top + 0.02, -17.08], [2.02, top + 0.02, -17.56], [1.44, top + 0.24, -12.3], [5.5, top + 0.24, -12.1])
    gutter(k, 0, 3.67, -set, y + 5.12, iron, iron)
    downpipe(k, 3.5, -set, grade(3.5, 0) + 0.05, y + 5, '#d8d4c8')
    chimney(k, 3.3, 5, [0.55, 0.9], y + 7, y + 8.6, [red, buff], gault, 0.4)
    planter(k, 1.6, 3.6, grade, true)
  })
  return true
}
