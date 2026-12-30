import type { Feature, Vec2 } from '../../geo'
import { opening, panel, type Point } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { areaRail, stoop } from './clarendonParts'
import { chimney, gutter, ridgeTiles } from './earlStreetParts'
import { streetPlate } from './emmanuelRoadParts'
import { glazedLeaf, kiteGlass } from './kiteJoinery'
import { company } from './kiteSalons'
import { roundHead } from './jesusLaneHouses'
import { both, brick, downpipe, floor as paving, gable, onFront, strip, wall, type Grade } from './parkerParts'
import {
  buff,
  coat,
  coping,
  dim,
  face,
  gault,
  iron,
  lead,
  letters,
  lid,
  neck,
  pane,
  red,
  slates,
  type Entry,
  type Light,
} from './prospectParts'
import { binWall, row, rowGate, rowLines, rowOpen, rowSteps, shop, shopDoor } from './prospectPlan'
import { slope } from './wesleyCourt'

// The corner shop at 1 Prospect Row and the white houses beside it, 1 to 6 Prospect Row.
// https://www.geograph.org.uk/photo/5469593 (20 July 2017), the shop, the west gable and the row
// https://www.geograph.org.uk/photo/7299143 (2 October 2022), the corner door of the shop
// https://www.geograph.org.uk/photo/7527429 (28 June 2023), its window in Eden Street
// https://www.geograph.org.uk/photo/1257484 (17 February 2009), all of its Eden Street side
// https://www.geograph.org.uk/photo/5469602 (20 July 2017) and
// https://www.geograph.org.uk/photo/710695 (22 February 2008), 1 to 3 from the east
// https://www.geograph.org.uk/photo/3820953 (26 October 2013), 1 with its area and railings
// https://www.geograph.org.uk/photo/7088374 (5 February 2022), 3 to 6 straight on
// https://www.geograph.org.uk/photo/7784217 (28 May 2024), the north end of the rear wing of 6
// No photograph shows the backs of 1 to 5. Their windows are estimates. The area is not cut into
// the ground, so that the cellar windows stand a little too high.
const steel = 'enamel:#75818f',
  dark = 'enamel:#1e2125',
  taupe = 'paintedStock:#c9c5bd'

export function cornerShop(k: Kit, site: Feature) {
  onFront(k, site, shop.edge, (_, base, grade) => {
    const z = shop.front,
      y = grade(4, z + 0.3),
      right = shop.right,
      high = y + 3.55,
      corner: Vec2 = [-1.49, shop.side],
      { l, r, deep } = shopDoor

    // Prospect Row: two wide windows with a recessed door between them.
    k.at(0, 0, z, 0, () => {
      const show = (a: number, b: number) => window(k, a, b, y, base)
      show(0.42, l)
      show(r, right - 0.42)
      // The recess with its glazed side, a door on the left and two thin iron posts in front.
      const mid = (l + r) / 2,
        step = grade(mid, z - 0.2) + 0.06
      const side = r - 0.5
      k.box(side, y + 0.32, -deep, 1, 0.66, 0.06, dark)
      k.box(mid, y + 2.7, -deep, r - l, 0.3, 0.06, dark)
      for (const x of [l + 0.09, r - 0.08]) k.box(x, y + 1.29, -deep, 0.17, 2.58, 0.08, dark)
      k.box(l + 1.082, y + 1.29, -deep, 0.16, 2.58, 0.066, dark)
      for (const x of [l + 0.02, r - 0.02]) k.box(x, y + 1.4, -deep / 2, 0.05, 2.9, deep, dark)
      k.box(mid, y + 2.82, -deep / 2, r - l, 0.05, deep, dark)
      k.box(mid, step - 0.08, -deep / 2, r - l, 0.16, deep, 'stone:#9d9a92')
      glazedLeaf(k, l + 0.6, step, 0.06 - deep, 0.856, y + 2.15 - step, dark, 0.56, 0.55, 1.3)
      panel(k, l + 0.6, y + 2.35, 0.06 - deep, 0.86, 0.4, kiteGlass)
      k.box(l + 0.6, y + 2.15, 0.077 - deep, 0.88, 0.08, 0.08, dark)
      panel(k, side, y + 1.6, 0.012 - deep, 0.72, 1.9, kiteGlass)
      for (const v of [1.25, 1.95]) panel(k, r - 0.5, y + v, 0.02 - deep, 0.36, 0.5, '#d9dfdd')
      for (const x of [l + 0.12, r - 0.12]) k.cyl(x, y + 1.38, -0.05, 0.035, 0.035, 2.9, '#1b1d20', 8)
      pilaster(k, 0.2, y, base)
      pilaster(k, right - 0.2, y, base)
      cornice(k, right / 2, right, y)
      // Black board with the name in white and a red crescent on either side, seen in 2017.
      k.box(mid, y + 3.0, 0.11, 2.5, 0.4, 0.06, '#1a1c1f')
      letters(k, mid, y + 3.02, 0.143, [1.36, 0.36], 'company', '#eceae4', { weight: 400, height: 0.72 })
      for (const s of both)
        for (let i = 0; i < 9; i++) {
          const a = (s > 0 ? 0 : Math.PI) + 0.7 + (i / 9) * 4.9,
            b = a + 4.9 / 9,
            at = (t: number, q: number): Point => [
              mid + s * 0.98 + q * Math.cos(t),
              y + 3.01 + q * Math.sin(t),
              0.143,
            ]
          k.tri(at(a, 0.06), at(a, 0.13), at(b, 0.13), '#c6353b')
          k.tri(at(a, 0.06), at(b, 0.13), at(b, 0.06), '#c6353b')
        }
      for (const x of [1.75, right - 1.5]) neck(k, x, y + 2.95, 'enamel:#8b97a2', 0.4)
    })

    // The corner: an arched doorway between two grey pilasters over a half round step.
    const across: [Vec2, Vec2] = [corner, [0, z]]
    brick(
      k,
      ...across,
      base,
      high - 0.05,
      steel,
      [opening(1.06, 1.06, y + 0.12, y + 2.66, 0.55)],
      (o) => {
        roundHead(k, o.x, o.head - 0.53, 0.53, 0.53, 0.55, steel, steel)
        k.box(o.x, y + 2.395, -0.535, 1.06, 0.53, 0.05, '#17191b')
        for (const s of both) {
          k.box(o.x + s * 0.485, y + 1.13, -0.51, 0.09, 2.02, 0.07, dark)
          glazedLeaf(k, o.x + s * 0.22, y + 0.12, -0.49, 0.44, 2.01, 'enamel:#22262b', 0.26, 0.855, 1.05)
        }
        k.cyl(o.x, y + 0.03, 0.02, 0.72, 0.74, 0.17, 'stone:#aaa495', 20)
      },
      steel
    )
    wall(k, ...across, (w) => {
      for (const s of both) pilaster(k, s * (w / 2 - 0.19), y, base)
      cornice(k, 0, w + 0.02, y)
      k.box(0, y + 2.98, 0.03, w - 0.7, 0.4, 0.05, steel)
    })

    // Eden Street: a passage door, a tall window and the last bay of the shop.
    const west: [Vec2, Vec2] = [[-1.97, -8.87], corner],
      w = 5.79
    const latch = grade(-2.2, -8.1) + 0.06
    brick(
      k,
      ...west,
      base,
      high - 0.12,
      taupe,
      [opening(2.6, 1.3, y + 0.92, y + 2.72, 0.13), opening(4.575, 1.65, y + 0.85, y + 2.75, 0.11)],
      (o) => {
        if (o.w === 1.3)
          pane(
            k,
            o,
            { ...o, cols: 2, rows: 1, rise: 0.16, trim: '#3b4148', ledge: '#33383d', glass: kiteGlass },
            taupe
          )
      }
    )
    wall(k, ...west, () => {
      k.box(0.72 - w / 2, (latch + y + 2.3) / 2, 0.005, 0.94, y + 2.3 - latch, 0.05, '#2a2423')
      for (let i = -2; i <= 2; i++)
        k.box(0.72 - w / 2 + i * 0.17, (latch + y + 2.3) / 2, 0.033, 0.014, y + 2.2 - latch, 0.01, '#191515')
      k.at(0, 0, 0.02, 0, () => {
        window(k, 3.72 - w / 2, w / 2 - 0.36, y, base)
        pilaster(k, 3.62 - w / 2, y, base)
        pilaster(k, w / 2 - 0.19, y, base)
        cornice(k, (3.42 - w / 2 + w / 2) / 2, w - 3.42, y)
      })
    })

    brick(k, [right, z], [8.55, -9.4], base, high - 0.12, coat)
    brick(k, [8.81, -9.93], [-1.97, -8.87], base, high - 0.12, taupe)
    brick(k, [8.55, -9.4], [8.81, -9.93], base, high - 0.12, taupe)
    const ring: Vec2[] = [[0, z], [right, z], [8.55, -9.4], [8.81, -9.93], [-1.97, -8.87], corner]
    lid(k, ring, high - 0.3, lead)
    const inside: Vec2[] = [[0, z], [l, z], [l, z - deep], [r, z - deep], [r, z], ...ring.slice(1)]
    lid(k, inside, y + 0.055, '#b3977a')
    lid(k, inside, y + 3.0, '#e8e1d5')
    k.box(3.46, y + 1.5, -8.354, 9.98, 2.96, 0.08, '#e6dfd5')
    k.at(0, y + 0.055, 0, 0, () => company(k))
    coping(k, ...west, high - 0.13, 'stone:#a39d91', 0.26, 0.07)
    coping(k, [8.81, -9.93], [-1.97, -8.87], high - 0.13, 'stone:#a39d91', 0.26, 0.07)
    // Red tiles end the parapet over both corners of the front.
    for (const [u, v] of [
      [0.1, z - 0.2],
      [right - 0.1, z - 0.2],
      [-1.4, shop.side - 0.1],
    ])
      k.box(u, high + 0.05, v, 0.5, 0.09, 0.42, '#a5503f')
    k.box(4.5, high - 0.1, -6, 1.6, 0.35, 1, dim)
  })
  return true
}

/** Shop window of two lights: a black stall, frosted glass, a transom and the blinds over it. */
function window(k: Kit, a: number, b: number, y: number, base: number) {
  const mid = (a + b) / 2,
    w = b - a
  k.box(mid, (base + y + 0.78) / 2, -0.06, w, y + 0.78 - base, 0.12, dark)
  for (const v of [0.2, 0.42, 0.64]) k.box(mid, y + v, 0.012, w - 0.16, 0.035, 0.04, '#33373d')
  k.box(mid, y + 0.82, 0.05, w, 0.1, 0.2, dark)
  panel(k, mid, y + 1.8, -0.06, w - 0.06, 1.9, kiteGlass, 1, 0.8)
  const n = Math.max(1, Math.round(w / 1.25)),
    step = w / n
  for (let i = 0; i < n; i++) {
    const x = a + (i + 0.5) * step
    // Privacy film below eye level, narrow slats inside the upper glass.
    panel(k, x, y + 1.132, -0.068, step - 0.09, 0.494, '#a8b7b4', 0.95, 0.8)
    panel(k, x, y + 1.415, -0.068, step - 0.09, 0.029, '#a8b7b4')
    for (let j = 0; j < 9; j++)
      panel(k, x, y + 1.932 + j * 0.047, -0.095, step - 0.09, 0.027, '#d7d6c9', 0.67, 1)
  }
  for (let i = 0; i <= n; i++) k.box(a + i * step, y + 1.82, -0.02, 0.055, 1.95, 0.08, dark)
  for (const v of [2.36, 2.76]) k.box(mid, y + v, -0.02, w, 0.06, 0.09, dark)
}
/** Grey pilaster with a moulded head and a console below the cornice. */
function pilaster(k: Kit, x: number, y: number, base: number) {
  k.box(x, (base + y + 2.7) / 2, 0.05, 0.34, y + 2.7 - base, 0.14, steel)
  k.box(x, (base + y + 0.32) / 2, 0.07, 0.42, y + 0.32 - base, 0.19, steel)
  k.box(x, y + 1.45, 0.125, 0.2, 1.9, 0.02, 'enamel:#828e9b')
  k.box(x, y + 2.68, 0.09, 0.46, 0.1, 0.24, steel)
  k.box(x, y + 2.77, 0.07, 0.4, 0.08, 0.2, steel)
  k.box(x, y + 3.0, 0.13, 0.32, 0.44, 0.26, steel)
  k.box(x, y + 3.25, 0.19, 0.38, 0.16, 0.38, steel)
}
/** Dark fascia under a deep ogee cornice. */
function cornice(k: Kit, x: number, w: number, y: number) {
  k.box(x, y + 3.0, 0.0, w, 0.52, 0.12, dark)
  k.box(x, y + 3.24, 0.1, w, 0.07, 0.24, dark)
  k.box(x, y + 3.32, 0.15, w, 0.1, 0.34, 'enamel:#2c3036')
  k.box(x, y + 3.42, 0.21, w, 0.11, 0.46, 'enamel:#3a4048')
  k.box(x, y + 3.51, 0.19, w, 0.08, 0.5, '#4a4f55')
}

type House = {
  trim: string
  /** Paint of the wedges over the lower openings. */
  cap?: string
  ledge: string
  windows: number[]
  door: Omit<Entry, 'floor' | 'head'>
}
const slate = '#8a939d',
  leaf = '#bccab6'
/** Middles of the openings, from the west end of the row. */
const raised: House[] = [
  {
    trim: '#e7e6e0',
    cap: '#3e4247',
    ledge: '#2d3034',
    windows: [1.75],
    door: { x: 4.95, w: 0.95, tint: 'enamel:#24272a', cap: '#3e4247', light: 0.36 },
  },
  {
    trim: '#ece9e0',
    cap: leaf,
    ledge: leaf,
    windows: [7.9, 14.3],
    door: { x: 10.95, w: 0.95, tint: 'enamel:#cbd3c4', cap: leaf, light: 0.36 },
  },
  {
    trim: slate,
    cap: slate,
    ledge: slate,
    windows: [20.75],
    door: { x: 17.75, w: 0.95, tint: 'enamel:#ecebe6', light: 0.02 },
  },
  {
    trim: slate,
    cap: slate,
    ledge: slate,
    windows: [28.1],
    door: { x: 24.1, w: 0.95, tint: 'enamel:#eceef0', light: 0.02 },
  },
]

export function prospectTerrace(k: Kit, site: Feature) {
  onFront(k, site, row.edge, (_, base, street) =>
    // The walls stand behind the railings. All that follows is measured from them.
    k.at(0, 0, -row.back, 0, () => {
      const grade: Grade = (x, z) => street(x, z - row.back),
        y = grade(15, 1.8),
        deep = row.deep,
        [, , , three, west, four, five, end] = rowLines,
        eaves = y + 6.72
      const sixes = (x: number, w: number, sill: number, head: number, h: House, cap?: string): Light => ({
        x,
        w,
        sill: y + sill,
        head: y + head,
        cols: 3,
        rows: 2,
        trim: h.trim,
        ledge: h.ledge,
        cap,
      })
      // 1, 1a, 2 and 3 over a basement.
      const lights: Light[] = [],
        doors: Entry[] = []
      for (const h of raised) {
        for (const x of [...h.windows, h.door.x]) lights.push(sixes(x, 0.98, 4.85, 6.55, h))
        for (const x of h.windows) {
          lights.push(sixes(x, 1.06, 1.98, 3.9, h, h.cap))
          lights.push({ ...sixes(x, 0.94, 0.12, 0.92, h, h.cap), rows: 1 })
        }
        const at = rowSteps.find((s) => s.at === h.door.x)!,
          foot = grade(at.at, 1.7)
        doors.push({ ...h.door, floor: foot + at.top + 0.03, head: foot + at.top + 2.08 + (h.door.light ?? 0) })
      }
      face(k, [0, 0], [west, 0], base, eaves, coat, lights, doors)
      for (const x of [rowLines[1], rowLines[2]]) strip(k, x, 0.42, 0.09, base, eaves - 0.1, coat)
      for (const x of [12.45, rowLines[3], west - 0.2])
        downpipe(k, x, 0, grade(x, 1) + 0.05, eaves - 0.1, '#dcdad3')
      downpipe(k, west - 0.42, 0, grade(west, 1) + 0.05, eaves - 0.1, '#7d8a97')
      hood(k, 17.75, y + 3.72)
      streetPlate(k, 0.95, y + 4.42, 1.3, 'PROSPECT ROW')

      // 4 rises a storey higher. 5 and 6 are low, with their doors at the pavement.
      const pair = (x: number, sill: number, head: number, w = 0.92): Light => ({
        x,
        w,
        sill: y + sill,
        head: y + head,
        cols: 2,
        rows: 1,
        trim: '#5d5f60',
        ledge: '#dedcd4',
      })
      const tall = y + 8.4,
        cottage = y + 5.7,
        level = (x: number) => grade(x, 1.8) + 0.12
      const p = level(32.1)
      face(
        k,
        [west, 0],
        [four, 0],
        base,
        tall,
        coat,
        [1.1, 4.25].flatMap((x) => [pair(x, 3.5, 5.15), pair(x, 6.2, 7.85)]).concat(pair(4.25, 0.95, 2.6)),
        [{ x: 1.1, w: 0.95, floor: p, head: p + 2.4, tint: 'enamel:#9aa39f', light: 0.4 }]
      )
      k.box(34, y + 3.55, 0.01, 0.42, 0.26, 0.03, '#dddbd2')
      const q = level(38.05),
        s = level(42.1)
      const plastic = (x: number, w: number, sill: number, head: number): Light => ({
        x,
        w,
        sill: y + sill,
        head: y + head,
        cols: 1,
        rows: 1,
        ledge: '#e9e7e1',
      })
      face(
        k,
        [four, 0],
        [end, 0],
        base,
        cottage,
        coat,
        [
          plastic(2.7, 0.9, 3.5, 4.95),
          plastic(2.8, 1.05, 0.95, 2.5),
          plastic(6.9, 1, 3.5, 4.95),
          plastic(7, 1.2, 0.95, 2.55),
        ],
        [
          { x: 1.05, w: 0.92, floor: q, head: q + 2.3, tint: 'enamel:#e8e6e0', light: 0.28 },
          { x: 5.1, w: 0.92, floor: s, head: s + 2.3, tint: 'enamel:#3a4650', light: 0.28 },
        ]
      )
      streetPlate(k, end - 0.85, y + 3.15, 1.25, 'PROSPECT ROW')
      downpipe(k, five, 0, q, cottage - 0.1, '#dcdad3')
      downpipe(k, four + 0.12, 0, q, cottage - 0.1, '#e4e2da')

      // Roofs with their gables and party walls, from the street to the yards.
      const roof = (l: number, r: number, [a, b, d]: number[], back: number, ends: [string, string]) => {
        const mid = 3.75,
          rise = (b - a) / mid,
          drop = (b - d) / (deep - mid),
          c = b - drop * (back - mid)
        slope(k, slates, [l, a - 0.18 * rise, 0.18], [r, a - 0.18 * rise, 0.18], [r, b, -mid], [l, b, -mid])
        slope(
          k,
          slates,
          [r, c - 0.15 * drop, -back - 0.15],
          [l, c - 0.15 * drop, -back - 0.15],
          [l, b, -mid],
          [r, b, -mid]
        )
        ridgeTiles(k, l, r, mid, b)
        const line: [number, number][] = [
          [0, a - 0.05],
          [mid, b - 0.05],
          [back, c - 0.05],
        ]
        gable(k, [r, 0], [r, -back], base, line, ends[1])
        gable(
          k,
          [l, -back],
          [l, 0],
          base,
          line.map(([d, v]): [number, number] => [back - d, v]).reverse(),
          ends[0]
        )
      }
      const render = 'plaster:#c9c2b2'
      roof(0, three, [eaves + 0.04, y + 8.32, y + 6.5], deep, [coat, gault])
      roof(three, west, [eaves + 0.04, y + 8.32, y + 6.5], row.short[0], [gault, gault])
      roof(west + 0.012, four, [tall + 0.04, y + 9.75, y + 8.25], deep, [render, render])
      roof(four + 0.012, row.wing, [cottage + 0.04, y + 6.55, y + 5.6], row.short[1], [coat, coat])
      roof(row.wing, end, [cottage + 0.04, y + 6.55, y + 5.6], deep, [coat, coat])
      gutter(k, 0, west, 0, eaves, 'metal:#6f7678', '#6f767a')
      gutter(k, west, four, 0, tall)
      gutter(k, four, end, 0, cottage)

      // Stacks. The first stands white on the west gable, as wide as the shop below is deep.
      k.box(0.36, y + 8.1, -3.55, 0.7, 1.7, 2.9, coat)
      chimney(k, 0.36, 3.55, [0.7, 2.9], y + 8.96, y + 9.55, [red, buff, red, buff, red], gault, 0.68)
      for (const [x, size, top, pots] of [
        [rowLines[1] + 0.1, [0.66, 1.15], 9.4, [red, red, red]],
        [rowLines[2] + 0.1, [0.66, 1.15], 9.3, [buff, buff, red]],
        [rowLines[3], [0.7, 1.1], 9.55, [buff, buff]],
        [west - 0.36, [0.62, 1.2], 10.35, [red, buff]],
        [four - 0.36, [0.62, 1], 10.4, []],
        [five - 0.3, [0.62, 1], 7.95, [red, buff]],
      ] as [number, [number, number], number, string[]][])
        chimney(k, x, 3.75, size, y + 6, y + top, pots, gault, 0.62)

      rears(k, base, y, grade)
      areas(k, grade)
    })
  )
  return true
}

/** Small hipped lead roof over the door of No. 2, its edge cut into scallops. */
function hood(k: Kit, x: number, y: number) {
  const w = 0.84,
    out = 0.82,
    [a, b, c, d]: Point[] = [
      [x - w, y, out],
      [x + w, y, out],
      [x + w, y, 0],
      [x - w, y, 0],
    ],
    p: Point = [x - 0.3, y + 0.42, 0],
    q: Point = [x + 0.3, y + 0.42, 0]
  const zinc = 'metal:#b9bcbc'
  slope(k, zinc, a, b, q, p)
  slope(k, zinc, b, c, q)
  slope(k, zinc, d, a, p)
  k.tri(a, b, c, '#8f938f')
  k.tri(a, c, d, '#8f938f')
  for (let i = 0; i < 9; i++)
    k.cyl(x - w + ((i + 0.5) / 9) * 2 * w, y - 0.02, out, 0.094, 0.094, 0.02, '#8d959b', 10, Math.PI / 2)
  for (const s of both)
    for (let i = 0; i < 4; i++)
      k.cyl(x + s * w, y - 0.02, ((i + 0.5) / 4) * out, 0.1, 0.1, 0.02, '#8d959b', 10, 0, 0, Math.PI / 2)
  for (const s of both) {
    k.box(x + s * 0.66, y - 0.3, 0.05, 0.07, 0.62, 0.09, '#6b737b')
    k.rod(x + s * 0.66, y - 0.55, 0.08, x + s * 0.66, y - 0.06, 0.6, 0.026, '#6b737b', 6)
  }
}

/** Rear walls and the lower rooms behind, along the mapped outline. */
function rears(k: Kit, base: number, y: number, grade: Grade) {
  const deep = row.deep,
    back = (d: number) => d - row.back
  const yard: [number, number, number, string][] = [
    [0, 22.8, 6.5, gault],
    [22.8, 31, 7, gault],
    [31, 37, 8.25, gault],
    [37, row.wing, 6.25, coat],
  ]
  const wings: [l: number, r: number, to: number, eaves: number, ridge: number | undefined, tint: string][] = [
    [18.25, 23.1, back(14.55), 5.1, 6, gault],
    [25.95, 32.87, back(11.65), 4.6, 5.5, gault],
    [27.36, 32.87, back(22.3), 2.8, undefined, gault],
    [32.87, 35.66, back(16.93), 4.9, undefined, gault],
    [35.66, 37.75, back(10.41), 3.2, undefined, gault],
  ]
  for (const [i, [l, r, top, tint]] of yard.entries()) {
    const deep = i % 2 ? row.short[(i - 1) / 2] : row.deep
    const n = Math.round((r - l) / 3.4)
    face(
      k,
      [r, -deep],
      [l, -deep],
      base,
      y + top,
      tint,
      Array.from(
        { length: n },
        (_, i): Light => ({
          x: ((i + 0.5) / n) * (r - l),
          w: 0.92,
          sill: y + top - 1.75,
          head: y + top - 0.25,
          cols: 3,
          rows: 2,
        })
      ).filter(
        ({ x, sill }) =>
          !wings.some(([a, b, , h, v]) => r - x > a - 0.5 && r - x < b + 0.5 && sill < y + (v ?? h) + 0.2)
      )
    )
  }
  for (const [l, r, to, low, ridge, tint] of wings) {
    // The last low room fills the corner behind No. 5.
    const near =
        r === 37.75 ? row.short[1] : l === 27.36 ? back(11.65) : l > 22 && l < 27 ? row.short[0] : deep,
      top = y + low,
      w = r - l,
      mid = (l + r) / 2,
      n = Math.max(1, Math.round(w / 3.6))
    const holes = Array.from({ length: n }, (_, i): Light[] => {
      const x = ((i + 0.5) / n) * w
      return [
        { x, w: 0.95, sill: y + 1, head: y + 2.3, cols: 2, rows: 1 },
        ...(low > 4 ? [{ x, w: 0.9, sill: y + 3.35, head: y + 4.45, cols: 2, rows: 1 }] : []),
      ]
    }).flat()
    face(k, [r, -near], [r, -to], base, top, tint)
    face(k, [r, -to], [l, -to], base, top, tint, holes)
    face(k, [l, -to], [l, -near], base, top, tint)
    const o = 0.08
    if (ridge) {
      const drop = ((ridge - low) / (w / 2)) * 0.12
      for (const s of both) {
        const u = s < 0 ? l - 0.12 : r + 0.12
        slope(
          k,
          slates,
          [u, top - drop + 0.03, -near],
          [u, top - drop + 0.03, -to - 0.1],
          [mid, y + ridge + 0.03, -to - 0.1],
          [mid, y + ridge + 0.03, -near]
        )
      }
      gable(
        k,
        [r, -to],
        [l, -to],
        top - 0.02,
        [
          [0, top],
          [w / 2, y + ridge],
          [w, top],
        ],
        tint
      )
    } else
      slope(
        k,
        lead,
        [l - o, top + 0.02, -to - o],
        [r + o, top + 0.02, -to - o],
        [r + o, top + 0.2, -near],
        [l - o, top + 0.2, -near]
      )
  }

  // The two-storey wing behind 6, with a plain gable to the north.
  const [l, r, to] = [row.wing, 45.46, back(13.92)],
    top = y + 5.35,
    peak = y + 6.35,
    mid = (l + r) / 2
  face(k, [r, -deep], [r, -to], base, top, coat, [
    { x: 2.2, w: 0.9, sill: y + 3.5, head: y + 4.8, cols: 1, rows: 1 },
    { x: 2.2, w: 1, sill: y + 1, head: y + 2.4, cols: 1, rows: 1 },
  ])
  face(k, [r, -to], [l, -to], base, top, coat, [
    { x: 1.8, w: 0.95, sill: y + 3.4, head: y + 4.7, cols: 1, rows: 1 },
    { x: 1.8, w: 1, sill: y + 1, head: y + 2.3, cols: 1, rows: 1 },
  ])
  face(
    k,
    [l, -to],
    [l, -row.short[1]],
    base,
    top,
    coat,
    [{ x: 2.4, w: 0.9, sill: y + 3.5, head: y + 4.7, cols: 1, rows: 1 }],
    [{ x: 4.2, w: 0.9, floor: grade(41.5, -9) + 0.08, head: y + 2.2, tint: 'enamel:#4d564f', light: 0.02 }]
  )
  gable(
    k,
    [r, -to],
    [l, -to],
    top - 0.02,
    [
      [0, top],
      [(r - l) / 2, peak],
      [r - l, top],
    ],
    coat
  )
  face(k, [l, -deep], [r, -deep], y + 4.9, y + 5.5, coat)
  const drop = ((peak - top) / ((r - l) / 2)) * 0.14
  for (const s of both) {
    const u = s < 0 ? l - 0.14 : r + 0.14
    slope(
      k,
      slates,
      [u, top - drop + 0.03, 0.6 - deep],
      [u, top - drop + 0.03, -to - 0.12],
      [mid, peak + 0.03, -to - 0.12],
      [mid, peak + 0.03, 0.6 - deep]
    )
  }
  k.box(mid, peak + 0.05, -(deep - 0.6 + to) / 2, 0.2, 0.09, to - deep + 0.7, 'slate:#6d6b69')
  k.at(r, 0, -to, Math.PI / 2, () => {
    for (const x of [0.12, 0.42]) k.box(x, y + 3, 0.06, 0.09, 5.9, 0.09, x > 0.3 ? iron : '#d9d7cf')
  })
}

/** Railings, steps and paving before the houses, and the bin yard of No. 6. */
function areas(k: Kit, grade: Grade) {
  const { rail } = row,
    cuts = rowSteps.map(({ at, half }): Vec2 => [at - half, at + half]),
    spans: Vec2[] = []
  let from = 0.06
  for (const [l, r] of [...cuts, rowGate]) {
    if (l - from > 0.3) spans.push([from, l])
    from = r
  }
  spans.push([from, rowOpen])
  for (const [l, r] of spans) areaRail(k, l, r, rail, grade, 1.02)
  // The railings return to the wall at both ends and on both sides of the gate to No. 4.
  for (const x of [0.06, rowGate[0] - 0.04, rowGate[1] + 0.04, rowOpen - 0.04]) {
    for (let i = 0; i < 10; i++) {
      const z = 0.1 + i * 0.15
      k.box(x, grade(x, z) + 0.55, z, 0.019, 1, 0.019, iron)
    }
    for (const v of [0.3, 0.86]) k.box(x, grade(x, 0.8) + v, rail / 2, 0.036, 0.032, rail, iron)
  }
  for (const { at, half, top } of rowSteps) {
    const v = grade(at, 1.7)
    stoop(k, at, half, v + top, v, rail + 0.06)
  }
  for (let i = 0; i < 15; i++) {
    const [l, r] = [i * 3.03, (i + 1) * 3.03]
    paving(k, [l, r, 0.002, row.back + 0.02], grade((l + r) / 2, 0.8) + 0.022, 'pavement:#a39e92')
  }
  for (const x of [32.12, 38.07, 42.1]) {
    const v = grade(x, 1.7)
    k.box(x, v + 0.02, 0.3, 1.2, 0.18, 0.5, 'stone:#b3a78f')
  }
  // Low brick wall with red copings round the strip before the east end.
  const wallTint = 'stock:#cdb79a'
  const line = binWall.map(([u, v]): Vec2 => [u, v + row.back])
  for (const [i, b] of line.slice(1).entries()) {
    const a = line[i]
    const v = grade((a[0] + b[0]) / 2, (a[1] + b[1]) / 2)
    wall(k, a, b, (w) => {
      k.box(0, v + 0.33, 0, w, 1.02, 0.22, wallTint)
      k.box(0, v + 0.88, 0, w + 0.04, 0.09, 0.28, '#a4594a')
    })
  }
  for (const [x, tint] of [
    [43.6, '#2c3338'],
    [44.35, '#28456f'],
  ] as const) {
    const v = grade(x, 0.8)
    k.box(x, v + 0.52, 0.72, 0.56, 0.96, 0.6, tint)
    k.box(x, v + 1.04, 0.72, 0.6, 0.07, 0.68, tint)
  }
}
