import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { nine, northLines } from './victoriaPlan'
import { bayRoof, both, cantedBay, flowers, iron, shutters, stack, white, type Light } from './victoriaParts'
import {
  grandHouse,
  paintHouse,
  paintWings,
  terrace,
  type Doorway,
  type Fitting,
  type House,
} from './victoriaRow'
import { opening, panel } from '../blocks/botolphMasonry'

// Nos 2 to 18 Victoria Street, the north side, from the middle of the 19th century.
// Storeys, doors and dressings: Kite Conservation Area Appraisal, pages 69 and 70 (2014).
// https://democracy.cambridge.gov.uk/documents/s22224/Kite%20Appendix%202_CAA.pdf
// https://www.geograph.org.uk/photo/1131402 (No 8, 23 December 2008)
// https://www.geograph.org.uk/photo/1131399 (the row from the west, 23 December 2008)
// https://www.geograph.org.uk/photo/710731 (No 18 and its end wall, 22 February 2008)
// Later paint, window bars and pots follow estate agents' views of 2020 to 2025.
// Heights follow the 2022 height survey. The rear windows are estimates, apart
// from the wing of No 5. The doors of Nos 10 and 11 are read from a small view.
const W = northLines.west,
  E = northLines.east
// The scan behind `stock` is a warm brown, so grey gault needs a cool tint.
const grey = 'stock:#c3c2bb',
  brown = 'stock:#d3cdbd',
  gold = 'stock:#e2d8c0',
  cream = 'stock:#f6ecd0',
  mauve = 'paintedStock:#a19b9a',
  red = 'enamel:#a51f33'

/** Two sashes above, one below and a round-headed door. */
function pair(window: number, door: number, glaze: Light['glaze'], w = 0.92): Light[] {
  return [
    { x: window, w, sill: 0.86, head: 2.5, glaze },
    { x: window, w, sill: 3.62, head: 5.12, glaze },
    { x: door, w: w - 0.06, sill: 3.62, head: 5.12, glaze },
  ]
}
const rear = (w: number, side: -1 | 1): Light[] => [
  { x: side * w * 0.24, w: 0.9, sill: 3.55, head: 4.85, glaze: 'two' },
  { x: side * w * 0.24, w: 1.3, sill: 0.25, head: 2.25, glaze: 'two' },
]
const west: House['roof'] = [
  [0, 5.5],
  [3.9, 7.35],
  [7.65, 5.45],
]
const round = (x: number, tint: string, more: Partial<Extract<Doorway, { kind: 'round' }>> = {}): Doorway => ({
  kind: 'round',
  x,
  a: 0.46,
  spring: 2.22,
  tint,
  top: 'glass',
  imposts: true,
  ...more,
})
const westHouses: House[] = [
  // The painted front of No 2 takes in the plank door to its yard on the left.
  {
    from: W[0],
    to: W[1],
    datum: 15,
    roof: west,
    wall: mauve,
    lights: [
      { x: 3.32, w: 0.9, sill: 0.8, head: 2.45, dress: 'none', glass: 'glass:#6c7376' },
      { x: 3.32, w: 0.86, sill: 3.62, head: 5.15, dress: 'none' },
      { x: 5.62, w: 0.84, sill: 3.62, head: 5.15, dress: 'none', glass: 'glass:#8d9291' },
    ],
    doors: [round(0.82, red, { top: 'white', leaf: 'plank' }), round(5.62, red, { a: 0.44 })],
    rear: rear(6.3, 1),
    back: grey,
  },
  {
    from: W[1],
    to: W[2],
    datum: 15,
    roof: west,
    wall: brown,
    lights: pair(1.25, 3.55, 'two'),
    doors: [round(3.55, 'enamel:#a9cfd6')],
    rear: rear(4.85, 1),
    pipes: [0.05],
  },
  {
    from: W[2],
    to: W[3],
    datum: 15,
    roof: west,
    wall: grey,
    lights: pair(1.25, 3.6, 'two'),
    doors: [round(3.6, 'enamel:#1f4a36', { painted: true })],
    rear: rear(4.85, 1),
  },
  {
    from: W[3],
    to: W[4],
    datum: 15,
    roof: west,
    wall: brown,
    lights: pair(1.05, 3.65, 'plain'),
    doors: [round(3.65, 'enamel:#1f3b96')],
    rear: rear(4.9, 1),
    pipes: [2.2],
  },
  {
    from: W[4],
    to: W[5],
    datum: 15,
    roof: west,
    wall: grey,
    lights: pair(1.35, 3.8, 'plain', 0.98),
    doors: [round(3.8, 'enamel:#7c1f28')],
    rear: rear(4.85, 1),
  },
  {
    from: W[5],
    to: W[6],
    datum: 15,
    roof: west,
    wall: 'stock:#bfbdb5',
    lights: pair(3.4, 0.95, 'plain', 0.98),
    doors: [round(0.95, 'enamel:#a3222f', { painted: true, imposts: false })],
    rear: rear(4.85, -1),
    pipes: [4.78],
  },
]

const mid: House['roof'] = [
  [0, 5.7],
  [3.85, 7.5],
  [7.4, 5.55],
]
const square = (x: number, tint: string): Doorway => ({
  kind: 'square',
  x,
  w: 0.94,
  head: 2.5,
  light: 0.42,
  tint,
})
const low: House['roof'] = [
  [0, 5.3],
  [3.6, 6.75],
  [7.05, 5],
]
/** One sash up, one down, and a door under a blank white arch. */
const single = (window: number, glaze: Light['glaze'], w = 1): Light[] => [
  { x: window, w, sill: 0.8, head: 2.35, glaze },
  { x: window, w, sill: 3.35, head: 4.85, glaze },
]
const arched = (x: number, tint: string, leaf: 'six' | 'four' = 'six'): Doorway => ({
  kind: 'round',
  x,
  a: 0.47,
  spring: 2.02,
  tint,
  top: 'white',
  leaf,
})
const [n10, n11, n12, n13, n14, n15, n16, n17]: House[] = [
  {
    from: E[2],
    to: E[3],
    datum: 21,
    roof: mid,
    wall: grey,
    lights: pair(1.3, 3.55, 'four'),
    doors: [square(3.6, 'enamel:#2c3a33')],
    rear: rear(4.8, -1),
    pipes: [0.1, 4.7],
  },
  {
    from: E[3],
    to: E[4],
    datum: 21,
    roof: mid,
    wall: brown,
    lights: pair(3.35, 1.05, 'six'),
    doors: [square(1.0, 'enamel:#59616a')],
    rear: rear(4.8, -1),
  },
  {
    from: E[4],
    to: E[5],
    datum: 21,
    roof: mid,
    wall: gold,
    lights: pair(3.4, 1.1, 'six'),
    doors: [square(1.05, 'enamel:#2f5596')],
    rear: rear(4.8, 1),
  },
  {
    from: E[5],
    to: E[6],
    datum: 21,
    roof: mid,
    wall: grey,
    lights: pair(1.3, 3.5, 'six'),
    doors: [square(3.75, 'enamel:#24508c')],
    rear: rear(4.7, 1),
    pipes: [0.08],
  },
  {
    from: E[6],
    to: E[7],
    datum: 40,
    roof: low,
    wall: cream,
    lights: single(1.4, 'six', 0.86),
    doors: [arched(2.95, 'enamel:#23355e')],
    rear: rear(3.8, 1),
  },
  {
    from: E[7],
    to: E[8],
    datum: 40,
    roof: low,
    wall: gold,
    lights: single(1.2, 'six', 0.96),
    doors: [arched(2.98, 'enamel:#373b3f', 'four')],
    rear: rear(3.85, -1),
    pipes: [3.78],
  },
  {
    from: E[8],
    to: E[9],
    datum: 40,
    roof: low,
    wall: 'stock:#dcd4c0',
    lights: single(1.2, 'plain', 1),
    doors: [arched(2.98, 'enamel:#c3cdbf', 'four')],
    rear: rear(3.85, 1),
  },
  {
    from: E[9],
    to: E[10],
    datum: 40,
    roof: low,
    wall: gold,
    lights: single(1.35, 'six', 1.08),
    doors: [arched(3.12, 'enamel:#5b8791')],
    rear: rear(4, -1),
  },
]
const n18: House = {
  from: E[10],
  to: E[11],
  datum: 50,
  roof: [
    [0, 6.05],
    [2.9, 7.1],
    [6.85, 5.5],
  ],
  wall: gold,
  lights: [
    { x: 2.05, w: 1.08, sill: 1.2, head: 2.72, glaze: 'margin', dress: 'case' },
    { x: 6.75, w: 1.08, sill: 1.2, head: 2.72, glaze: 'margin', dress: 'case' },
    { x: 2.05, w: 1.08, sill: 3.95, head: 5.5, glaze: 'margin', dress: 'case' },
    { x: 6.75, w: 1.08, sill: 3.95, head: 5.5, glaze: 'margin', dress: 'case' },
  ],
  doors: [{ kind: 'square', x: 4.55, w: 0.98, head: 2.62, light: 0.38, tint: 'enamel:#e6e3da', dress: 'none' }],
  rear: rear(8.2, 1),
  // The end wall was rendered white in 2008.
  right: 'paintedStock:#eceae3',
}

/** Consoles, frieze and cornice round the door of No 18, and its band of yellow brick. */
function doorHood(k: Kit, { w, foot }: Fitting) {
  const x = 4.55 - w / 2,
    floor = foot(x) + 0.08
  for (const s of both) {
    k.box(x + s * 0.6, (floor + 2.7) / 2, 0.03, 0.2, 2.7 - floor, 0.07, white)
    // Scrolled bracket in three steps.
    k.box(x + s * 0.62, 2.68, 0.09, 0.17, 0.2, 0.2, white)
    k.box(x + s * 0.62, 2.52, 0.075, 0.15, 0.14, 0.13, white)
    k.box(x + s * 0.62, 2.4, 0.06, 0.12, 0.12, 0.09, white)
  }
  k.box(x, 2.72, 0.03, 1.1, 0.2, 0.07, white)
  k.box(x, 2.86, 0.12, 1.66, 0.09, 0.27, white)
  k.box(x, 2.94, 0.14, 1.78, 0.07, 0.33, white)
  panel(k, 0, 3.4, 0.004, w, 0.2, 'stock:#f8edcf')
}

/** Light iron guard with a wavy top across the upper window of No 14. */
function windowGuard(k: Kit, x: number, sill: number) {
  const l = x - 0.95,
    r = x + 0.95
  for (const [y, h] of [
    [sill - 0.12, 0.025],
    [sill + 0.42, 0.03],
  ])
    k.box(x, y, 0.2, 1.9, h, 0.03, iron)
  for (let i = 0; i <= 10; i++) {
    const u = l + (i / 10) * 1.9
    k.box(u, sill + 0.15, 0.2, 0.014, 0.54, 0.014, iron)
    if (i < 10) k.box(u + 0.095, sill + 0.16, 0.2, 0.012, 0.52, 0.012, iron, 0, 0, i % 2 ? 0.36 : -0.36)
  }
  for (const u of [l, r]) k.box(u, sill + 0.42, 0.1, 0.03, 0.03, 0.2, iron)
}

function bayHouse(k: Kit, row: Parameters<typeof paintHouse>[1]) {
  const tint = 'portland:#cfb688',
    { set } = nine
  const roof: House['roof'] = [
    [set, 5.45],
    [3.95, 7.4],
    [7.6, 5.4],
  ]
  paintHouse(
    k,
    row,
    {
      from: E[1],
      to: E[2],
      datum: 8.6,
      set,
      roof,
      wall: grey,
      lights: [],
      doors: [round(4.45, 'enamel:#264f86', { a: 0.45, spring: 2.2, imposts: true })],
      rear: rear(5.3, -1),
      pipes: [5.2],
    },
    ({ w, base, foot }) => {
      const x = nine.u - w / 2
      const line = cantedBay(
        k,
        x,
        nine.wide,
        nine.front,
        nine.out,
        base,
        5.42,
        tint,
        [
          { sill: 0.95, head: 2.5, rise: 0.2 },
          { sill: 3.55, head: 4.95, rise: 0.2 },
        ],
        {
          bands: [
            [0.87, 0.12, 0.13],
            [3.0, 0.16, 0.08],
            [3.47, 0.12, 0.14],
          ],
          glaze: 'plain',
        }
      )
      // Brick panels between the storeys and a brick foot, set in the stone frame.
      for (let i = 1; i < 4; i++) {
        const [a, b] = [line[i - 1], line[i]]
        const run = Math.hypot(b[0] - a[0], b[1] - a[1])
        k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, Math.atan2(a[1] - b[1], b[0] - a[0]), () => {
          panel(k, 0, 3.24, 0.006, run - 0.26, 0.3, grey)
          panel(k, 0, 0.4, 0.006, run - 0.16, 0.8, grey)
          // A small carved lily over each window.
          for (const [u, v, h] of [
            [0, 2.84, 0.12],
            [-0.05, 2.8, 0.07],
            [0.05, 2.8, 0.07],
          ])
            k.box(u, v, 0.02, 0.035, h, 0.03, 'portland:#b89b68')
        })
      }
      const slope = (7.4 - 5.45) / (3.95 - set),
        back = -1.25
      bayRoof(k, line, 5.46, [
        [x - 0.75, 5.5 - back * slope, back],
        [x + 0.75, 5.5 - back * slope, back],
      ])
      // Two clay pots by the door stand clear of the pavement.
      k.box(3.7 - w / 2, foot(0) + 0.1, 0.3, 0.3, 0.2, 0.3, 'stone:#a59c8b')
    }
  )
}

export function victoriaNorth(k: Kit, site: Feature) {
  terrace(k, site, 5, (row) => {
    for (const h of westHouses) paintHouse(k, row, h)
    const lift = row.grade(15 - row.w / 2)
    k.at(-row.w / 2, lift, 0, 0, () => {
      flowers(k, 3.32, 0.86, 0.8, 3)
      // Two stacks run from front to back over Nos 4 and 5.
      stack(k, W[3], -3.5, 0.62, 1.75, 6.4, 8.55, brown, 'bbbbbb', 0.5)
      stack(k, W[4], -3.6, 0.6, 1.5, 6.4, 8.45, grey, 'bbbb', 0.52)
    })
    paintWings(k, row, 'north', 5)
  })
  terrace(k, site, 0, (row) => {
    grandHouse(
      k,
      row,
      {
        scale: 0.94,
        house: {
          from: E[0],
          to: E[1],
          datum: 3,
          set: 1.45,
          roof: [
            [1.45, 9.95],
            [5.5, 12.75],
            [9.5, 9.9],
          ],
          wall: 'stock:#b9b7b0',
          rear: [
            { x: -1.4, w: 1, sill: 7.4, head: 9, glaze: 'two' },
            { x: 1.4, w: 1, sill: 7.4, head: 9, glaze: 'two' },
            { x: -1.4, w: 1, sill: 4.4, head: 6.1, glaze: 'two' },
            { x: 1.4, w: 1, sill: 4.4, head: 6.1, glaze: 'two' },
            { x: 0, w: 1, sill: 1.4, head: 3, glaze: 'two' },
          ],
        },
        ironwork: 'metal:#b3262e',
        railings: 'metal:#8f2b2c',
        door: 'enamel:#33211f',
        steps: 'flags:#d3a98a',
        shutter: '#a3242a',
      },
      ({ w, ...fit }) => {
        // The case is cut with the name, read from the view of 2008.
        k.sign(
          0.855 * w - w / 2,
          fit.case - 0.1,
          0.172,
          1.05,
          0.13,
          'Grantham House',
          'transparent',
          '#5b574f',
          0,
          {
            border: false,
            height: 0.8,
            pixelsPerMetre: 500,
          }
        )
        // Chimney breasts climb outside the west flank in two steps.
        const l = -w / 2
        k.box(l - 0.12, 8.2, -4, 0.26, 5.2, 1.9, 'stock:#b9b7b0')
        k.box(l - 0.08, 6.05, -4, 0.2, 1.5, 2.3, 'stock:#b9b7b0')
        stack(k, l + 0.24, -4, 0.98, 1.5, 9, 14.6, 'stock:#b9b7b0', 'bb', 0.4)
        stack(k, l + 0.3, -6.35, 0.86, 1.9, 9, 13.1, 'stock:#b9b7b0', 'bbb', 0.4)
        stack(k, w / 2 - 0.4, -4.7, 0.6, 1.2, 10, 13.5, 'stock:#b9b7b0', 'bb', 0.4)
      }
    )
    bayHouse(k, row)
    for (const h of [n10, n11, n12, n13]) paintHouse(k, row, h)
    paintHouse(k, row, n14, ({ w }) => {
      shutters(k, opening(1.4 - w / 2, 0.86, 0.8, 2.35), '#9d918c', 0.42)
      windowGuard(k, 1.4 - w / 2, 3.35)
    })
    for (const h of [n15, n16, n17]) paintHouse(k, row, h)
    paintHouse(k, row, n18, (fit) => doorHood(k, fit))
    const flues = (
      house: House,
      u: number,
      z: number,
      d: number,
      top: number,
      pots: string,
      tint = brown,
      wide = 0.6
    ) =>
      k.at(-row.w / 2, row.grade(house.datum - row.w / 2), 0, 0, () =>
        stack(k, u, z, wide, d, top - 2.3, top, tint, pots, 0.62)
      )
    flues(n10, E[1] + 0.35, -2.9, 1.3, 8.1, 'rrr', gold)
    flues(n10, E[2] + 0.3, -3.6, 1.5, 8.6, 'rrr', grey)
    flues(n10, E[3], -3.6, 1.3, 8.5, 'rrr', grey)
    flues(n10, E[4], -3.4, 1.3, 8.4, 'krr', grey)
    flues(n10, E[5], -3.4, 1.4, 8.4, 'rrr', grey)
    flues(n10, E[6] - 0.32, -3.3, 2.2, 8.5, 'rwrrwrw', 'stock:#b3b1aa')
    flues(n14, E[6] + 0.36, -3.4, 1.2, 8, 'wwk', grey)
    flues(n14, E[7], -3.4, 1.4, 7.9, 'rrr', brown)
    flues(n14, E[8], -3.4, 1.1, 7.8, 'rk', brown)
    flues(n14, E[9], -3.4, 1.2, 7.8, 'rrr', brown)
    flues(n18, E[10] + 0.1, -2.5, 1.2, 8.2, 'rr', gold)
    flues(n18, E[11] - 0.75, -3.1, 1.1, 8.1, 'bbr', gold, 0.85)
    paintWings(k, row, 'north', 0)
  })
  return true
}
