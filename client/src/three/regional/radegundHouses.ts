import type { Feature } from '../../geo'
import { panel } from '../blocks/botolphMasonry'
import { plainSash } from '../blocks/sashWindow'
import type { Kit } from '../kit'
import { flatArch, guard, outline } from './jesusLaneHouses'
import {
  apron,
  backing,
  balcony,
  blue,
  dark,
  dormer,
  downpipe,
  entrance,
  face,
  flags,
  flight,
  gardenGault,
  gravel,
  gutter,
  handrail,
  hole,
  iron,
  laneGault,
  lattice,
  lay,
  levels,
  light,
  nosing,
  railing,
  ridgeRoll,
  rubbed,
  shelf,
  slates,
  slopes,
  slot,
  slotHole,
  stack,
  stone,
  sunk,
  wall,
  white,
  whitewash,
  window,
  worn,
  type Face,
  type Hole,
  type Iron,
  type Roof,
} from './radegundParts'
import { floor, frontOf, fronts, railings, reach, wallOf } from './radegundPlan'
import { slope } from './wesleyCourt'

// Radegund Buildings, 50 to 61 Jesus Lane: a terrace of the early nineteenth
// century in soot-dark gault brick. Nos 50 to 53 and 58 to 60 have two broad bays
// between narrow recesses, a landing in front of the door and steps beside it.
// Nos 54 to 57 stand one metre taller, with three windows, sunk panels under
// the eaves and lead dormers. No. 61 at the corner of Belmont Place is one bay
// wider and carries the name of the terrace. Photographs show the numbers 51, 54,
// 57, 58, 60 and 61 in the lights over the doors. The others follow by counting.
// https://www.geograph.org.uk/photo/8221969 (26 December 2025, Nos 54 to 57)
// https://www.geograph.org.uk/photo/5377257 (14 January 2017, Nos 54 to 57 from the west)
// https://www.geograph.org.uk/photo/3821513 (26 October 2013, Nos 51 to 57)
// https://www.geograph.org.uk/photo/3821517 (26 October 2013, Nos 58 to 61)
// https://www.geograph.org.uk/photo/709777 (22 February 2008, Nos 60 and 61)
// https://www.geograph.org.uk/photo/5377259 (14 January 2017, No. 61 with its name board and end wall)
// https://www.geograph.org.uk/photo/626211 (2007, stacks and the gable of No. 57)
// https://cambridge2000.com/cambridge2000/html/0009/P9062394.html (2000, No. 54)
// Positions come from these views fitted together to the mapped party lines.
// The ridges follow the Environment Agency surface of 2022. The garden side
// is not photographed, so its openings are an estimate.
export const datum = 2.06
const low: Roof = { eave: 6.93, ridge: 9.7, at: 4.72, back: 9.44, rear: 6.93 },
  tall: Roof = { eave: 7.95, ridge: 10.55, at: 4.72, back: 9.44, rear: 7.95 }

type Stack = { x: number; from: number; to: number; high: number; pots: number; w?: number; rows?: number }
type Look = {
  /** Windows beside the door, from the left end. */
  windows: number[]
  slots?: number[]
  dormers?: number[]
  stacks: Stack[]
  iron: Iron
  /** Number shown over the door in a dated photograph. */
  text?: string
  panes?: { columns: number; rows: number }
  cellar: { door?: number; light?: number; tint?: string }
  pipes?: ('left' | 'right')[]
  gable?: 'left' | 'right'
  /** The slates turn round the east end over this length of the ridge. */
  hip?: number
  roof?: Partial<Roof>
}
const end = { eave: 6.78, ridge: 9.2, rear: 6.78 }
const twin = {
  windows: [4.98],
  slots: [3.32, 6.74],
  iron: 'spikes' as Iron,
  cellar: { door: 3.9, light: 5.25, tint: whitewash },
}
const looks: Record<number, Look> = {
  50: { ...twin, stacks: [{ x: 0, from: 2.75, to: 5.6, high: 10.2, pots: 6 }], gable: 'right' },
  51: {
    ...twin,
    text: '51',
    stacks: [{ x: 0, from: 2.75, to: 5.6, high: 10.25, pots: 5 }],
    pipes: ['left'],
    cellar: { light: 5.25 },
  },
  52: { ...twin, stacks: [{ x: 0, from: 2.75, to: 5.6, high: 10.25, pots: 6 }], pipes: ['left'] },
  53: { ...twin, stacks: [] },
  54: {
    windows: [3.7, 6.02],
    dormers: [2.65, 6.15],
    stacks: [
      { x: 0, from: 3.4, to: 5.7, high: 11, pots: 5 },
      { x: 7.6, from: 2.8, to: 6, high: 11.05, pots: 7 },
    ],
    iron: 'hoops',
    text: '54',
    panes: { columns: 2, rows: 1 },
    cellar: { door: 3.68, light: 6.0 },
    pipes: ['left', 'right'],
    gable: 'right',
  },
  55: {
    windows: [3.5, 5.88],
    dormers: [2.2, 5.9],
    stacks: [],
    iron: 'hoops',
    cellar: { door: 3.5, light: 5.88, tint: 'stock:#e6dfc6' },
  },
  56: {
    windows: [1.6, 3.96],
    dormers: [1.95, 6.2],
    stacks: [
      { x: 0, from: 2.6, to: 4.4, high: 11.6, pots: 3 },
      { x: 0, from: 5, to: 6.8, high: 11.1, pots: 3 },
      { x: 2.2, from: 6.4, to: 8.1, high: 11.1, pots: 4, w: 0.98, rows: 2 },
    ],
    iron: 'hoops',
    cellar: { door: 4.05, light: 1.72, tint: 'stock:#e6dfc6' },
    pipes: ['left'],
  },
  57: {
    windows: [1.57, 3.94],
    dormers: [2.15, 4.8],
    stacks: [{ x: 0.25, from: 2.8, to: 5.6, high: 11.05, pots: 5 }],
    iron: 'hoops',
    text: '57',
    cellar: { door: 3.94, light: 1.57, tint: whitewash },
    pipes: ['left'],
    gable: 'left',
  },
  58: {
    windows: [2.92],
    slots: [1.2, 4.55],
    stacks: [{ x: 0, from: 2.8, to: 5.7, high: 9.7, pots: 6 }],
    iron: 'spikes',
    text: '58',
    cellar: { light: 3.0, tint: 'stock:#e6dfc6' },
    roof: end,
  },
  59: {
    windows: [2.92],
    slots: [1.15, 4.6],
    stacks: [{ x: 0, from: 2.8, to: 5.7, high: 9.75, pots: 6 }],
    iron: 'spikes',
    cellar: { light: 3.0, tint: 'stock:#e6dfc6' },
    pipes: ['left'],
    roof: end,
  },
  60: {
    windows: [2.95],
    slots: [1.15, 4.75],
    stacks: [{ x: 0, from: 2.8, to: 5.7, high: 9.8, pots: 6 }],
    iron: 'spikes',
    text: '60',
    cellar: { light: 3.0, tint: 'stock:#e6dfc6' },
    pipes: ['left'],
    roof: end,
  },
  61: {
    windows: [1.67, 5.04],
    slots: [3.31, 6.75],
    stacks: [{ x: 3.5, from: 2.8, to: 5.6, high: 9.8, pots: 6 }],
    iron: 'spikes',
    text: '61',
    cellar: { light: 5.0, tint: whitewash },
    hip: 4.72,
    roof: end,
  },
}
const kerbs = { high: 0.24, tint: 'stone:#9ea196' }
const band = 1.2

export function radegundHouse(k: Kit, site: Feature) {
  const { number: n, door, flight: steps } = fronts[site.id],
    look = looks[n],
    line = frontOf(site.id),
    { w } = line,
    raised = !!look.dormers
  const roof = { ...(raised ? tall : low), ...look.roof },
    tint = laneGault[n % 3],
    head = raised ? 6.64 : 6.42
  const upper = [door, ...look.windows].map((x) => hole(x, 1.02, levels.first[0], head)),
    lower = look.windows.map((x) => hole(x, 1.04, ...levels.ground))
  const way = hole(door, 0.99, floor, levels.door, 0.24),
    slots = (look.slots ?? []).map((x) => slotHole(x, 1.38, head)),
    panels = raised ? [door, ...look.windows].map(sunk) : []
  face(k, site, line, datum, (f) => {
    const cellar: Hole[] = []
    const { door: hatch, light: pane, tint: below = tint } = look.cellar
    // The pavement has risen before No. 61.
    if (pane) cellar.push(hole(pane, 1.1, n === 61 ? 0.42 : 0.24, 1.05))
    if (hatch) cellar.push(hole(hatch, 0.86, 0.12, 1.02, 0.12))
    wall(k, 0, w, f.base, band, below, cellar, true)
    wall(k, 0, w, band, roof.eave, tint, [...upper, ...lower, way, ...slots, ...panels])
    k.box(w / 2, band, 0.02, w, 0.07, 0.05, 'stock:#b9b6a4')
    if (pane) {
      light(k, cellar[0], n === 58 ? 5 : 4)
      if (n === 54) k.box(pane, 1.13, 0.008, 1.3, 0.14, 0.02, 'stock:#bdb8a2')
    }
    if (hatch) hatchway(k, cellar.at(-1)!)
    for (const o of upper) window(k, o, look.panes)
    for (const o of lower) window(k, o, look.panes)
    flatArch(k, way, 0.3, 0.12, rubbed)
    for (const o of slots) slot(k, o, tint)
    for (const o of panels) backing(k, o, tint)
    const side = steps === door ? (door < w / 2 ? 1 : -1) : steps > door ? 1 : -1
    entrance(k, way, look.text, n !== 54, side)
    balconies(k, n, upper, lower)
    gutter(k, look.gable === 'left' ? -0.1 : 0, look.gable === 'right' ? w + 0.1 : w, roof.eave)
    for (const p of look.pipes ?? [])
      downpipe(k, p === 'left' ? 0.06 : w - 0.1, f.ground(1, 0.1) - 0.05, roof.eave - 0.3)
    approach(k, f, n, door, steps)
    for (const [a, b] of railings(site.id)) railing(k, f, [a, reach], [b, reach], look.iron, kerbs)
    // Beside the lane they turn back to the wall.
    if (n === 50) railing(k, f, [w - 0.06, reach - 0.05], [w - 0.06, 0.08], look.iron, kerbs)

    const { hip = 0 } = look
    slopes(
      k,
      hip ? -0.24 : look.gable === 'left' ? -0.06 : -0.03,
      look.gable === 'right' ? w + 0.06 : w + 0.03,
      roof,
      hip || undefined
    )
    ridgeRoll(k, hip, w, roof.ridge, -roof.at)
    if (hip) hipEnd(k, hip, roof)
    for (const x of look.dormers ?? []) dormer(k, x, roof.eave + 0.13, roof)
    for (const s of look.stacks) {
      const foot = Math.min(
        ...[s.from, s.to].map((q) => roof.ridge - (Math.abs(q - roof.at) * (roof.ridge - roof.eave)) / roof.at)
      )
      stack(k, s.x, [s.from, s.to], foot - (hip ? 1.1 : 0.3), s.high, s.pots, tint, { w: s.w, rows: s.rows })
    }
  })
  gables(k, site, look, roof, tint)
  if (look.hip) eastEnd(k, site, roof, tint)
  garden(k, site, roof)
  apron(k, line, 0, w, reach + 0.08, flags)
  const { at } = line
  lay(k, [at(0, -0.05), at(w, -0.05), at(w, reach + 0.08), at(0, reach + 0.08)], gravel)
  return true
}

/** Boarded door of the basement, blue inside a white frame. */
function hatchway(k: Kit, { x, w, sill, head, depth }: Hole) {
  const y = (sill + head) / 2,
    h = head - sill
  k.box(x, y, 0.02 - depth, w, h, 0.05, blue)
  for (const s of [-1, 1]) k.box(x + s * (w / 2 - 0.04), y, 0.05 - depth, 0.08, h, 0.09, white)
  k.box(x, head - 0.035, 0.05 - depth, w - 0.16, 0.07, 0.09, white)
  for (const t of [-0.12, 0.12]) k.box(x + t, y, 0.047 - depth, 0.012, h - 0.1, 0.008, 'enamel:#152a63')
}
function balconies(k: Kit, n: number, upper: Hole[], lower: Hole[]) {
  if (n === 57) for (const o of upper) guard(k, o)
  if (n === 56) for (const o of upper) balcony(k, o)
  if (n === 55) for (const o of [...upper.slice(1), ...lower]) shelf(k, o)
  if (n === 51) guard(k, upper[0])
  if (n === 58) for (const o of [...upper, ...lower]) guard(k, o)
}

function approach(k: Kit, f: Face, n: number, door: number, steps: number) {
  const wide = 0.92
  const under = flight(k, f, steps, wide)
  if (steps === door) {
    for (const s of [-1, 1]) handrail(k, f, steps + s * (wide / 2 + 0.03), under, n !== 57)
    // A block of masonry ends the area of No. 57 beside its steps.
    if (n === 57) {
      const g = f.ground(5.42, reach)
      k.box(5.42, g + 0.32, reach - 0.28, 0.44, 1.1, 0.8, 'stone:#b0b2a6')
      k.box(5.42, g + 0.9, reach - 0.28, 0.5, 0.08, 0.86, worn)
    }
    return
  }
  // The landing carries on past the steps to the front of the door.
  const s = steps > door ? 1 : -1,
    near = steps - (s * wide) / 2,
    far = door - s * 0.64,
    deep = 1.08,
    mid = (near + far) / 2,
    run = Math.abs(near - far),
    g = f.ground(mid, deep)
  k.box(mid, floor - 0.09, deep / 2, run, 0.18, deep, stone)
  k.box(mid, floor - 0.02, deep / 2 + 0.03, run + 0.02, 0.05, deep, nosing)
  for (const x of [near - s * 0.12, far + s * 0.12])
    k.box(x, (floor - 0.18 + g - 0.2) / 2, deep / 2, 0.24, floor - 0.18 - g + 0.2, deep - 0.04, 'stock:#c9c9b8')
  panel(k, mid, (floor - 0.18 + g) / 2, 0.14, run - 0.3, floor - 0.18 - g, dark)
  k.box(mid, g + 0.12, deep - 0.12, run - 0.4, 0.24, 0.18, 'stock:#c9c9b8')
  k.at(mid, 0, deep - 0.05, 0, () => lattice(k, run, floor, floor + 0.93))
  k.at(far, 0, deep / 2, Math.PI / 2, () => lattice(k, deep - 0.1, floor, floor + 0.93))
  // The rail on the open side of the steps has one long lattice.
  const x = steps + s * (wide / 2 + 0.03),
    foot = f.ground(x, reach) + 0.98,
    top = floor + 0.93,
    from = 0.08
  for (const d of [0, -0.13, -0.8]) k.rod(x, top + d, from, x, foot + d, reach, 0.014, iron, 5)
  const at = (z: number) => top + ((foot - top) * (z - from)) / (reach - from)
  for (const z of [from, 0.7, 1.32, reach]) k.box(x, at(z) - 0.45, z, 0.028, 1, 0.028, iron)
  for (const z of [0.7, 1.32, reach])
    for (const t of [-1, 1])
      k.rod(x, at(z - 0.62) - 0.46 - t * 0.32, z - 0.62, x, at(z) - 0.46 + t * 0.32, z, 0.008, iron, 4)
  for (const z of [0.45, 1.05, 1.6])
    k.box(x, (under(z) + at(z) - 0.8) / 2, z, 0.02, Math.max(0.02, at(z) - 0.8 - under(z)), 0.02, iron)
}

/** Ends that rise over a lower roof or face the lane beside No. 49. */
function gables(k: Kit, site: Feature, { gable }: Look, { eave, ridge, at, back, rear }: Roof, tint: string) {
  if (!gable) return
  const { number: n } = fronts[site.id]
  face(k, site, wallOf(site.id, gable === 'left' ? 0 : 2), datum, (f) => {
    const top: [number, number][] =
      gable === 'right'
        ? [
            [0, eave],
            [at, ridge],
            [f.w, rear],
          ]
        : [
            [0, rear],
            [f.w - (at * f.w) / back, ridge],
            [f.w, eave],
          ]
    // The wall over the roof of No. 53 is rendered.
    const plain = n === 50
    k.at(f.w / 2, 0, 0, 0, () =>
      outline(
        k,
        f.w,
        plain ? f.base : 6.2,
        top,
        n === 54 ? 'plaster:#b6a78d' : tint,
        plain ? undefined : '#8f8a7c'
      )
    )
    if (!plain) return
    const s = gable === 'right' ? 1 : -1
    for (const [a, b] of [top.slice(0, 2), top.slice(1)]) {
      const [x, y] = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
      k.box(
        x,
        y - 0.03,
        0.03,
        Math.hypot(b[0] - a[0], b[1] - a[1]),
        0.1,
        0.07,
        '#3b3a37',
        0,
        0,
        Math.atan2(b[1] - a[1], b[0] - a[0])
      )
    }
    if (n === 50) k.box(s * 0.35, 4.3, 0.012, 0.7, 0.62, 0.02, 'plaster:#c9c2b0')
  })
}

/** Slates over the east end of No. 61, with lead rolls on both hips. */
function hipEnd(k: Kit, run: number, { eave, ridge, at, back }: Roof) {
  const over = 0.24,
    y = eave - ((ridge - eave) / at) * over,
    peak: [number, number, number] = [run, ridge, -at]
  slope(k, slates, [-over, y, -back - over], [-over, y, over], peak)
  for (const z of [over, -back - over]) k.rod(-over, y + 0.02, z, run, ridge + 0.03, -at, 0.05, '#74787b', 6)
}
/** The wall of No. 61 on Belmont Place. Its smaller openings were seen at a steep angle only. */
function eastEnd(k: Kit, site: Feature, roof: Roof, tint: string) {
  face(k, site, wallOf(site.id, 0), datum, (f) => {
    const { w } = f,
      sashes = [hole(w - 8.35, 0.98, 1.8, 3.5), hole(w - 8.35, 0.98, 4.7, 6.3)],
      small = hole(w - 6.1, 0.6, 5.7, 6.4),
      low = hole(w - 1.9, 1, 0.2, 0.78)
    wall(k, 0, w, f.base, band, tint, [low], true)
    wall(k, 0, w, band, roof.eave, tint, [...sashes, small])
    for (const o of sashes) window(k, o)
    window(k, small, { columns: 2, rows: 1 }, false)
    light(k, low)
    for (const u of [4.1, 5.2]) {
      k.at(w - u, 1.95, 0.012, 0, () => k.cyl(0, 0, 0, 0.09, 0.09, 0.03, dark, 10, Math.PI / 2))
    }
    gutter(k, 0, w, roof.eave)
    downpipe(k, 0.12, f.ground(0.2, 0.1) - 0.05, roof.eave - 0.3)
  })
  face(k, site, frontOf(site.id), datum, (f) => {
    // The railings turn back to the wall at the corner.
    railing(k, f, [0.06, 0.08], [0.06, reach - 0.05], 'spikes', kerbs)
    k.box(2.72, 4.02, 0.02, 0.78, 0.44, 0.03, '#e9e4d6')
    ;['RADEGUND', 'BUILDINGS'].forEach((text, i) =>
      k.sign(2.72, 4.11 - i * 0.19, 0.038, 0.74, 0.18, text, '#e9e4d6', '#26241f', 0, {
        font: 'Georgia,serif',
        height: 0.62,
        border: false,
        pixelsPerMetre: 420,
      })
    )
  })
}

/** The back of each house: an estimate from the plan and from its neighbours. */
function garden(k: Kit, site: Feature, { rear }: Roof) {
  const { number: n } = fronts[site.id]
  face(k, site, wallOf(site.id, 3), datum, (f) => {
    const turn = n % 2 ? 1 : -1,
      c = f.w / 2
    const sashes = [
      hole(c - 1.9, 0.98, 4.5, 6.05),
      hole(c + 1.9, 0.98, 4.5, 6.05),
      hole(c + turn * 1.9, 1.04, 1.5, 3.3),
      hole(c - turn * 0.45, 0.8, 3.2, 4.4),
    ]
    const g = Math.max(f.ground(c - turn * 1.9, 0.1), f.base + 0.1),
      exit = hole(c - turn * 1.9, 0.95, g + 0.05, g + 2.15, 0.12)
    wall(k, 0, f.w, f.base, rear, gardenGault, [...sashes, exit], true)
    for (const o of sashes) {
      plainSash(k, o.x, (o.sill + o.head) / 2, -0.09, o.w, o.head - o.sill)
      k.box(o.x, o.sill - 0.05, 0.02, o.w + 0.14, 0.1, 0.16, stone)
    }
    k.box(exit.x, (exit.sill + exit.head) / 2, -0.08, exit.w, exit.head - exit.sill, 0.06, blue)
    k.box(exit.x, exit.head - 0.28, -0.045, exit.w - 0.2, 0.36, 0.02, 'glass:#3a444a')
    gutter(k, 0, f.w, rear)
    downpipe(k, turn > 0 ? 0.1 : f.w - 0.1, g - 0.05, rear - 0.3)
  })
}
