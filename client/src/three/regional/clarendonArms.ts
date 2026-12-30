import type { Feature, Vec2 } from '../../geo'
import { opening, panel, type Opening, type Point } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { yawOf } from '../streetPlan'
import { bays, gates, leanTo, yard } from './clarendonPlan'
import { backs, coat, rear, stacks, yellow } from './clarendonParts'
import {
  buff,
  chimney,
  front,
  gault,
  gutter,
  mixed,
  red,
  ridgeTiles,
  roof,
  slates,
  smoke,
  type House,
  type Look,
  type Plan,
  type Section,
} from './earlStreetParts'
import { floor, groove, brick, both, downpipe, gable, onFront, wall } from './parkerParts'
import { streetPlate } from './emmanuelRoadParts'
import { houseSash, panelledDoor } from './jesusLaneHouses'
import { kiteGlass } from './kiteJoinery'
import { adam } from './kiteSalons'
import { clarendonBar } from './kiteTaprooms'
import { slope } from './wesleyCourt'

// 35 to 40 Clarendon Street: the Clarendon Arms, three houses and Park Cottage.
// https://www.geograph.org.uk/photo/5365240 (21 April 2017), the public house and No. 37
// https://www.geograph.org.uk/photo/6676328 (15 November 2020), its hanging sign
// https://www.geograph.org.uk/photo/710736 (22 February 2008), 38 to 40 from the south
// https://www.geograph.org.uk/photo/5513934 (27 August 2017), the bays of Park Cottage
// Party lines, eaves and ridges follow the 2022 height survey. The wall of the yard in
// Victoria Street is seen in https://www.geograph.org.uk/photo/5365210 (21 April 2017).
const chalk = '#efece4',
  cream = '#ece5d2',
  stone = '#e9e3d6',
  pub = 'paintedStock:#d0d4d8',
  blue = 'paintedStock:#aebfd2',
  black = '#26272a',
  iron = 'metal:#1f2122',
  cottage = 'stock:#fffdf0'
/** Party lines from the south: 40, 39, 38, 37, then both halves of the public house. */
export const lines = [0, 9.2, 14.45, 19.6, 24.9, 30.6]

const look: Look = {
  top: 5.85,
  upper: [3.6, 5.2, 0.95],
  lower: [0.95, 2.55, 1],
  spring: 2.2,
  half: 0.43,
  step: 0.14,
}
const usual: Section = [
  [0, 5.85],
  [3.35, 7.2],
  [0, 5.75],
]
type Own = { house: Omit<House, 'w'>; roof: Section; look?: Partial<Look>; sides?: string }
const list: Own[] = [
  // Park Cottage. Its bays and door are drawn apart.
  {
    house: {
      wall: cottage,
      upper: [{ at: 4.6, w: 0.75, sill: 3.65, head: 5.3 }],
      lower: [],
      doors: [{ at: 4.6, tint: '#7a4f33', ring: 'stock:#e4dfce', w: 1.02 }],
      scraper: false,
    },
    roof: [
      [0, 5.95],
      [3.2, 7.35],
      [0, 5.2],
    ],
    look: { top: 5.95, sill: cream },
    sides: cottage,
  },
  // 39, pale blue.
  {
    house: {
      wall: blue,
      arch: 'none',
      upper: [0.9, 2.65, 4.4],
      lower: [2.65, 4.4],
      doors: [{ at: 0.9, tint: 'enamel:#2f4a7c', square: true, light: 0.3, w: 0.88 }],
      cellar: [3.5],
    },
    roof: usual,
  },
  // 38, white, with tall windows behind small balconies.
  {
    house: {
      wall: coat,
      arch: 'none',
      upper: [
        { at: 1.35, w: 0.95, sill: 3.05, head: 5.2 },
        { at: 3.85, w: 0.95, sill: 3.05, head: 5.2 },
      ],
      lower: [3.85],
      doors: [{ at: 1.2, tint: 'enamel:#33383c', square: true, light: 0.3, w: 0.88 }],
      scraper: false,
    },
    roof: usual,
  },
  // 37, clean yellow brick over the front of a shop.
  {
    house: {
      wall: yellow,
      arch: yellow,
      upper: [
        { at: 1.35, w: 1.05, sill: 3.85, head: 5.4 },
        { at: 3.9, w: 1.05, sill: 3.85, head: 5.4 },
      ],
      lower: [],
      doors: [],
      scraper: false,
    },
    roof: usual,
    look: { sill: cream },
  },
  // The Clarendon Arms.
  {
    house: {
      wall: pub,
      arch: 'none',
      upper: [
        { at: 1.9, w: 1 },
        { at: 4.45, w: 0.95 },
      ],
      lower: [],
      doors: [],
      scraper: false,
    },
    roof: usual,
    look: { sill: black },
    sides: gault,
  },
  {
    house: {
      wall: pub,
      arch: 'none',
      upper: [
        { at: 2.05, w: 0.95, sill: 3.6, head: 5.2 },
        { at: 5.2, w: 0.95, sill: 3.6, head: 5.2 },
      ],
      lower: [],
      doors: [],
      scraper: false,
    },
    roof: [
      [0, 5.95],
      [3.35, 7.75],
      [0, 5.75],
    ],
    look: { top: 5.95, sill: black },
    sides: gault,
  },
]

/** Three lights with small panes along the top, on a black sill. */
function pubWindow(k: Kit, x: number, y: number, w: number) {
  const low = y + 0.95,
    high = y + 2.48,
    n = 3,
    h = high - low
  panel(k, x, low + h / 2, 0.012, w, h, kiteGlass, 1, 0.8)
  for (const s of both) k.box(x + s * (w / 2), low + h / 2, 0.03, 0.09, h + 0.09, 0.08, chalk)
  for (const v of [low, high]) k.box(x, v, 0.03, w + 0.08, 0.09, 0.08, chalk)
  k.box(x, low + h * 0.68, 0.032, w, 0.07, 0.07, chalk)
  for (let i = 1; i < n; i++) k.box(x + (i / n - 0.5) * w, low + h / 2, 0.03, 0.075, h, 0.07, chalk)
  for (let i = 0; i < n * 2; i++)
    if (i % 2 === 0)
      k.box(x + ((i + 1) / (n * 2) - 0.5) * w, low + h * 0.34, 0.022, 0.026, h * 0.64, 0.03, chalk)
  for (let i = 0; i < n; i++)
    for (const s of both) {
      const u = x + ((i + 0.5) / n - 0.5) * w + s * (w / n / 2 - 0.13)
      for (let j = -1; j <= 1; j++)
        panel(
          k,
          u + j * 0.053,
          low + h * 0.34,
          j ? -0.08 : -0.069,
          0.059,
          h * 0.62,
          j ? '#e7e4d9' : '#bcb8ac',
          0.83,
          1
        )
    }
  k.box(x, low - 0.017, -0.11, w, 0.086, 0.224, black)
  if (x < lines[4] + 2)
    for (const u of [x - w / 3, x]) {
      k.box(u, low + 0.229, -0.132, 0.428, 0.406, 0.046, '#252321')
      for (const [j, width] of [0.24, 0.31, 0.12, 0.29, 0.18].entries())
        panel(k, u, low + 0.346 - j * 0.054, -0.107, width, j ? 0.012 : 0.027, '#e8e1cb')
    }
  k.box(x, low - 0.09, 0.07, w + 0.24, 0.1, 0.18, black)
}

function lamp(k: Kit, x: number, y: number) {
  k.box(x, y + 0.24, 0.12, 0.03, 0.03, 0.24, iron)
  k.box(x, y + 0.1, 0.02, 0.05, 0.3, 0.03, iron)
  k.cyl(x, y, 0.24, 0.1, 0.06, 0.3, '#d9d2b4', 6)
  k.cyl(x, y + 0.2, 0.24, 0.02, 0.13, 0.12, iron, 6)
  k.cyl(x, y - 0.17, 0.24, 0.07, 0.03, 0.05, iron, 6)
}

/** Green hanging sign with the arms, seen from both ways along the street. */
function pubSign(k: Kit, x: number, y: number) {
  const green = '#15392b',
    gold = '#c9a54a'
  k.box(x, y + 0.62, 0.04, 0.06, 1.5, 0.05, iron)
  k.box(x, y + 1.28, 0.5, 0.045, 0.05, 0.98, iron)
  k.rod(x, y - 0.02, 0.05, x, y - 0.1, 0.2, 0.014, iron, 5)
  k.box(x, y + 0.55, 0.58, 0.07, 1.36, 0.86, green)
  for (const s of both)
    k.at(x + s * 0.037, y + 0.55, 0.58, (s * Math.PI) / 2, () => {
      k.sign(0, 0.56, 0.003, 0.76, 0.17, 'GREENE KING', '#15392b', '#e9e3cf', 0, {
        border: false,
        height: 0.5,
        weight: 700,
        pixelsPerMetre: 340,
      })
      panel(k, 0, 0.02, 0.003, 0.7, 0.86, '#e6e0cc')
      k.sign(0, -0.54, 0.003, 0.78, 0.22, 'THE CLARENDON ARMS', '#15392b', '#e9e3cf', 0, {
        border: false,
        height: 0.34,
        weight: 700,
        pixelsPerMetre: 340,
      })
      // Shield between two supporters, with a crest above.
      const shape = (pts: Vec2[], tint: string, z: number) => {
        for (let i = 2; i < pts.length; i++)
          k.tri([...pts[0], z] as Point, [...pts[i - 1], z] as Point, [...pts[i], z] as Point, tint)
      }
      shape(
        [
          [-0.15, 0.2],
          [-0.15, -0.06],
          [0, -0.22],
          [0.15, -0.06],
          [0.15, 0.2],
        ],
        '#2f6b45',
        0.006
      )
      shape(
        [
          [0, 0.2],
          [0, -0.22],
          [0.15, -0.06],
          [0.15, 0.2],
        ],
        gold,
        0.008
      )
      shape(
        [
          [-0.15, 0.09],
          [-0.15, -0.0],
          [0.15, -0.0],
          [0.15, 0.09],
        ],
        '#a93a34',
        0.01
      )
      for (const u of both) {
        shape(
          u < 0
            ? [
                [-0.29, -0.2],
                [-0.19, -0.2],
                [-0.17, 0.12],
                [-0.25, 0.24],
              ]
            : [
                [0.19, -0.2],
                [0.29, -0.2],
                [0.25, 0.24],
                [0.17, 0.12],
              ],
          '#b98a35',
          0.006
        )
        k.ball(u * 0.225, 0.26, 0.006, 0.05, 0.05, 0.01, '#b98a35')
      }
      shape(
        [
          [-0.07, 0.24],
          [0.07, 0.24],
          [0.04, 0.37],
          [-0.04, 0.37],
        ],
        '#a93a34',
        0.006
      )
      shape(
        [
          [-0.27, -0.33],
          [0.27, -0.33],
          [0.24, -0.25],
          [-0.24, -0.25],
        ],
        gold,
        0.006
      )
    })
}

function pubFront(k: Kit, w: number, grade: (x: number, z: number) => number, lift: number) {
  const l = lines[4],
    y = lift
  for (const [x, wide] of [
    [l + 1.65, 2.1],
    [l + 7.35, 2],
    [w - 1.45, 1.75],
  ])
    pubWindow(k, x, y, wide)
  // Door with a square porch light, up one step, and its lantern on the left.
  const x = l + 4.6,
    d = grade(x, 0.3) + 0.16
  k.box(x, d + 1.12, 0.004, 1.02, 2.24, 0.02, '#1b1a19')
  for (const s of both) k.box(x + s * 0.52, d + 1.14, 0.03, 0.09, 2.3, 0.07, pub)
  k.box(x, d + 2.29, 0.03, 1.13, 0.09, 0.07, pub)
  panelledDoor(
    k,
    x,
    d + 0.01,
    0.9,
    2.02,
    0.02,
    'enamel:#23211f',
    [
      [0.06, 0.42],
      [0.5, 0.94],
    ],
    '#0f0e0e'
  )
  for (let i = 0; i < 9; i++)
    k.box(
      x + ((i % 3) - 1) * 0.2,
      d + 1.3 + Math.floor(i / 3) * 0.22,
      0.055,
      0.12,
      0.13,
      0.012,
      'glass:#b7a067'
    )
  k.box(x, d - 0.06, 0.16, 1.2, 0.18, 0.36, 'stone:#a8a092')
  lamp(k, l + 3.5, y + 2.35)
  // Blackboard, plates and the round ale sign.
  k.box(l + 5.75, y + 1.72, 0.03, 0.62, 0.95, 0.04, '#2f2a26')
  panel(k, l + 5.75, y + 1.72, 0.052, 0.54, 0.86, '#23282a')
  for (const [v, long] of [
    [0.3, 0.4],
    [0.16, 0.32],
    [0.02, 0.42],
    [-0.12, 0.26],
    [-0.26, 0.38],
  ])
    k.box(l + 5.75, y + 1.72 + v, 0.054, long, 0.035, 0.004, '#c4c8c4')
  k.box(l + 5.7, y + 1.05, 0.02, 0.4, 0.2, 0.02, '#1b2b24')
  k.ball(w - 2.75, y + 1.75, 0.02, 0.16, 0.22, 0.03, '#d6cfae')
  // Black fascia with gilt letters over the middle.
  const [a, b] = [l + 3.05, l + 9.15],
    mid = (a + b) / 2
  k.box(mid, y + 2.92, 0.1, b - a, 0.56, 0.2, '#1c2421')
  k.box(mid, y + 3.22, 0.14, b - a + 0.14, 0.08, 0.32, '#171c1a')
  k.box(mid, y + 2.65, 0.12, b - a + 0.08, 0.06, 0.25, '#171c1a')
  for (const u of [a, b]) k.box(u, y + 2.92, 0.13, 0.12, 0.62, 0.28, '#2c5a44')
  k.sign(mid, y + 2.93, 0.204, b - a - 0.3, 0.42, 'THE CLARENDON ARMS', '#1c2421', '#dfcf9d', 0, {
    font: 'Georgia,serif',
    height: 0.6,
    weight: 700,
    border: false,
    pixelsPerMetre: 300,
  })
  for (const u of [-1.9, 0, 1.4]) {
    k.box(mid + u, y + 3.36, 0.24, 0.03, 0.16, 0.03, iron)
    k.box(mid + u, y + 3.42, 0.34, 0.1, 0.08, 0.16, iron)
  }
  pubSign(k, l + 8.05, y + 3.35)
  lamp(k, w - 1.95, y + 4.35)
  // Black plinth, broken at the door.
  for (const [u, v] of [
    [l, x - 0.6],
    [x + 0.6, w],
  ])
    k.box((u + v) / 2, grade((u + v) / 2, 0.3) + 0.12, 0.014, v - u, 0.62, 0.034, '#232427')
  k.box(l + 0.02, y + 2.9, 0.05, 0.05, 5.7, 0.05, '#c9c9c6')
}

/** The hairdresser at No. 37: one wide window between cream posts, and the house door. */
function shop(k: Kit, grade: (x: number, z: number) => number, lift: number) {
  const l = lines[3],
    a = l + 1.55,
    b = lines[4] - 0.55,
    mid = (a + b) / 2,
    y = lift
  panel(k, mid, y + 1.7, 0.02, b - a - 0.1, 1.8, kiteGlass, 1, 0.75)
  for (const u of [a, b]) k.box(u, y + 1.62, 0.05, 0.14, 2.2, 0.14, cream)
  k.box(mid, y + 0.72, 0.08, b - a + 0.22, 0.12, 0.22, cream)
  k.box(mid, y + 2.66, 0.05, b - a + 0.1, 0.1, 0.13, cream)
  k.box(mid - 0.6, y + 1.7, 0.03, 0.05, 1.86, 0.06, cream)
  k.box(l + 2.65, y + 2.95, 0.12, 4.75, 0.42, 0.24, '#33302f')
  k.box(l + 2.65, y + 3.2, 0.17, 4.9, 0.08, 0.36, '#4b5257')
  k.sign(l + 2.65, y + 2.95, 0.244, 4.5, 0.34, 'hair & beauty', '#33302f', '#e8e3d8', 0, {
    font: 'Arial,sans-serif',
    height: 0.62,
    weight: 500,
    border: false,
    pixelsPerMetre: 280,
  })
  const x = l + 0.75,
    d = grade(x, 0.3) + 0.14
  k.box(x, d + 1.045, 0.008, 1.02, 2.09, 0.03, cream)
  for (const s of both) k.box(x + s * 0.46, d + 2.24, 0.008, 0.1, 0.3, 0.03, cream)
  k.box(x, d + 2.435, 0.008, 1.02, 0.09, 0.03, cream)
  panelledDoor(
    k,
    x,
    d + 0.02,
    0.84,
    2.02,
    0.02,
    'enamel:#4a4d4a',
    [
      [0.06, 0.4],
      [0.5, 0.94],
    ],
    groove('enamel:#4a4d4a')
  )
  panel(k, x, d + 2.24, 0.026, 0.82, 0.3, kiteGlass)
  k.box(x, d - 0.06, 0.12, 1.15, 0.16, 0.3, 'stone:#a8a092')
}

/** Canted bay of Park Cottage: two glazed storeys on a brick foot, under the eaves. */
function bay(k: Kit, base: number, y: number, { at, half, front: narrow, out }: (typeof bays)[number]) {
  const line: Vec2[] = [
    [at - half, 0],
    [at - narrow, out],
    [at + narrow, out],
    [at + half, 0],
  ]
  line.slice(1).forEach((b, i) => {
    const a = line[i],
      w = Math.hypot(b[0] - a[0], b[1] - a[1]),
      middle = i === 1,
      inset = middle ? 0.24 : 0.2
    brick(k, a, b, base, y + 0.72, cottage)
    wall(k, a, b, () => k.box(0, y + 0.74, 0.04, w + 0.06, 0.1, 0.16, stone))
    for (const [low, high, sill, head] of [
      [0.72, 3.62, 0.86, 2.62],
      [3.62, 5.62, 3.74, 5.3],
    ]) {
      brick(
        k,
        a,
        b,
        y + low,
        y + high,
        stone,
        [opening(w / 2, w - inset, y + sill, y + head, 0.09)],
        (o) => sashOfBay(k, o, middle),
        stone
      )
      wall(k, a, b, () => {
        k.box(0, y + head + 0.12, 0.02, w + 0.04, 0.07, 0.09, stone)
        k.box(0, y + sill - 0.07, 0.03, w + 0.05, 0.07, 0.13, stone)
      })
    }
  })
  // Lead top, just under the slates.
  const [p, q, s, t] = line.map(([x, z]): Point => [x, y + 5.63, z])
  k.tri(p, q, s, 'matte:#77756f')
  k.tri(p, s, t, 'matte:#77756f')
}
function sashOfBay(k: Kit, o: Opening, middle: boolean) {
  houseSash(k, o, { columns: middle ? 3 : 1, rows: 1, trim: stone, sill: stone, glass: 'glass:#48525a' })
  // Net curtains.
  for (const s of both)
    panel(
      k,
      o.x + s * (o.w / 2 - 0.2),
      (o.sill + o.head) / 2,
      0.03 - o.depth,
      0.2,
      o.head - o.sill - 0.24,
      '#b9bbb6',
      0.9,
      0.7
    )
}

function parkCottage(k: Kit, base: number, lift: number, grade: (x: number, z: number) => number) {
  const y = lift
  for (const b of bays) bay(k, base, y, b)
  // The timber door fills the round head too.
  const a = 0.49,
    spring = y + 2.22
  for (let i = 0; i < 16; i++) {
    const [t, u] = [i, i + 1].map((j) => (j * Math.PI) / 16)
    k.tri(
      [4.6, spring, -0.07],
      [4.6 + a * Math.cos(t), spring + a * Math.sin(t), -0.07],
      [4.6 + a * Math.cos(u), spring + a * Math.sin(u), -0.07],
      '#7a4f33'
    )
  }
  k.box(4.6, spring - 0.02, -0.075, 2 * a, 0.16, 0.03, '#7a4f33')
  k.box(4.6, spring + 0.2, -0.062, 0.02, 0.5, 0.02, '#573822')
  // Paired brackets under the wide eaves.
  for (let i = 0; i <= 22; i++) k.box(0.12 + i * 0.407, y + 5.8, 0.16, 0.08, 0.15, 0.3, '#57504a')
  k.box(lines[1] / 2, y + 5.94, 0.22, lines[1], 0.05, 0.5, '#4a4640')
  k.box(5.55, y + 1.7, 0.02, 0.16, 0.28, 0.03, '#2b2b2c')
  // Barred light of the cellar.
  k.box(2.15, y + 0.28, bays[0].out + 0.01, 0.8, 0.24, 0.02, chalk)
  for (let i = -3; i <= 3; i++)
    k.box(2.15 + i * 0.1, y + 0.28, bays[0].out + 0.03, 0.025, 0.24, 0.02, '#4d4d4b')
  // Great stack on the south gable, on brick shoulders.
  k.box(0.36, y + 6.75, -2.35, 0.78, 2.3, 2.5, cottage)
  chimney(k, 0.36, 2.3, [0.78, 1.95], y + 7.2, y + 9.4, [], cottage)
  k.box(0.34, y + 9.12, -2.3, 0.98, 0.1, 2.2, cottage)
  for (let i = 0; i < 4; i++) {
    const z = -1.6 - i * 0.46
    k.cyl(0.34, y + 9.78, z, 0.12, 0.17, 0.78, '#3d3d40', 8)
    k.cyl(0.34, y + 10.18, z, 0.17, 0.17, 0.08, '#3d3d40', 8)
  }
  // Lean-to beside the gable, slated, with two roof lights and a boarded end.
  const { l, r, near, far, low, high } = leanTo,
    g = grade(-1.2, -0.4)
  slope(
    k,
    slates,
    [l - 0.12, g + low - 0.06, near + 0.15],
    [l - 0.12, g + low - 0.06, far],
    [r, g + high, far],
    [r, g + high, near + 0.15]
  )
  const boards = (a: Vec2, b: Vec2, tops: Vec2, tint: string) =>
    gable(
      k,
      a,
      b,
      base,
      [
        [0, tops[0]],
        [Math.hypot(b[0] - a[0], b[1] - a[1]), tops[1]],
      ],
      tint
    )
  boards([l, near], [r, near], [g + low - 0.02, g + high - 0.04], '#a39f88')
  boards([r, far], [l, far], [g + high - 0.04, g + low - 0.02], gault)
  boards([l, far], [l, near], [g + low - 0.02, g + low - 0.02], gault)
  for (let i = 1; i < 12; i++) {
    const v = g + 0.05 + i * 0.19
    if (v < g + low - 0.05) k.box((l + r) / 2, v, near + 0.012, r - l - 0.06, 0.02, 0.03, '#77735f')
  }
  // Glazed end under the slope, in three panes.
  for (let i = 0; i < 3; i++) {
    const [a, b] = [0.42 + i * 0.68, 0.42 + (i + 1) * 0.68 - 0.07],
      rise = (high - low) / (r - l),
      top = (x: number) => g + low - 0.2 + x * rise
    k.tri(
      [l + a, g + low - 0.06, near + 0.02],
      [l + b, g + low - 0.06, near + 0.02],
      [l + b, Math.max(g + low - 0.06, top(b)), near + 0.02],
      'glass:#4a555c'
    )
    k.tri(
      [l + a, g + low - 0.06, near + 0.02],
      [l + b, Math.max(g + low - 0.06, top(b)), near + 0.02],
      [l + a, Math.max(g + low - 0.06, top(a)), near + 0.02],
      'glass:#4a555c'
    )
  }
  k.box(
    (l + r) / 2,
    g + (low + high) / 2 + 0.02,
    near + 0.16,
    Math.hypot(r - l, high - low) + 0.1,
    0.16,
    0.04,
    '#ddd6c4',
    0,
    0,
    Math.atan2(high - low, r - l)
  )
  const tilt = Math.atan2(high - low, r - l)
  for (const z of [-2, -3.5])
    k.box((l + r) / 2 + 0.1, g + (low + high) / 2 + 0.1, z, 1.15, 0.06, 0.8, 'glass:#a9bac4', 0, 0, tilt)
  // Paving before the lean-to and gravel behind the gates.
  floor(k, [l - 0.25, -0.02, near - 0.05, 0.02], g + 0.014)
  floor(k, [gates.outer + 0.2, l - 0.02, -5.6, -0.1], grade(-4.2, -2) + 0.014, 'aggregate:#b9ad97')
  // Iron gates between two brick piers, then the garden wall.
  const { inner, outer, size, high: tall, wall: end, at } = gates
  for (const u of [inner, outer]) {
    const v = grade(u, at)
    k.box(u, v + tall / 2 - 0.1, at, size, tall + 0.2, size, cottage)
    k.box(u, v + tall + 0.04, at, size + 0.1, 0.09, size + 0.1, 'stone:#a69e8c')
  }
  const from = outer + size / 2 + 0.04,
    to = inner - size / 2 - 0.04,
    v = grade((from + to) / 2, at),
    n = 16
  for (let i = 0; i <= n; i++) {
    const u = from + ((to - from) * i) / n,
      h = 1.75 - 0.35 * Math.sin((Math.PI * i) / n)
    k.box(u, v + 0.1 + h / 2, at, i % 8 ? 0.016 : 0.05, h, i % 8 ? 0.016 : 0.05, iron)
  }
  for (const h of [0.2, 0.95, 1.3]) k.box((from + to) / 2, v + h, at, to - from, 0.03, 0.035, iron)
  for (const s of both) {
    const [a, b] = s < 0 ? [from, (from + to) / 2] : [(from + to) / 2, to]
    k.rod(a, v + 0.22, at, b, v + 1.28, at, 0.012, iron, 5)
    k.rod(b, v + 0.22, at, a, v + 1.28, at, 0.012, iron, 5)
  }
  const u = (outer - size / 2 + end) / 2,
    long = outer - size / 2 - end
  k.box(u, grade(u, at) + 0.85, at, long, 2.1, 0.23, cottage)
  k.box(u, grade(u, at) + 1.92, at, long, 0.08, 0.3, 'stock:#a99f86')
}

export function clarendonSouth(k: Kit, site: Feature) {
  let lift = 0
  onFront(k, site, 2, (w, base, grade) => {
    const at = [...lines, w]
    lift = grade(18, 0.6)
    const rearAt = (u: number) => (u < 5.28 ? 7.28 : u < 14.4 ? 7.6 : u < 20.4 ? 8.3 : 6.83)
    // The upper sashes are shared with the row. The salon and both bar
    // rooms below them have their own lights, cut to the existing joinery.
    const fan = grade(lines[3] + 0.75, 0.3) + 0.14
    const pubLight = (x: number, width: number) => opening(x, width, lift + 0.95, lift + 2.48)
    const shopWindows: Record<number, Opening[]> = {
      3: [opening(3.15, 3.1, lift + 0.8, lift + 2.6), opening(0.75, 0.82, fan + 2.09, fan + 2.39)],
      4: [pubLight(1.65, 2.1)],
      5: [pubLight(1.65, 2), pubLight(w - lines[5] - 1.45, 1.75)],
    }
    k.at(lines[3], fan, 0, 0, () => adam(k))
    k.at(lines[4], lift + 0.13, 0, 0, () => clarendonBar(k, w - lines[4]))
    list.forEach((own, i) => {
      const [l, r] = [at[i], at[i + 1]],
        plan: Plan = { l, r, L: i ? l : 0.06, R: r, dl: rearAt(l + 0.01), dr: rearAt(r - 0.01) },
        shape: Look = { ...look, ...own.look },
        up = (v: number) => v + lift
      front(
        k,
        l,
        0,
        {
          ...own.house,
          shopWindows: shopWindows[i],
          w: r - l,
          upper: own.house.upper.map((v) =>
            typeof v === 'number' || v.sill === undefined ? v : { ...v, sill: up(v.sill), head: up(v.head!) }
          ),
        },
        {
          ...shape,
          top: up(shape.top),
          upper: [up(shape.upper[0]), up(shape.upper[1]), shape.upper[2]],
          lower: [up(shape.lower[0]), up(shape.lower[1]), shape.lower[2]],
          spring: up(shape.spring),
        },
        base,
        (x) => grade(x, 0.3) + 0.2
      )
      const section = own.roof.map(([d, y], j, all): [number, number] => [
        j === all.length - 1 ? plan.dr : d,
        up(y),
      ])
      roof(k, plan, section, own.sides ?? gault, {
        near: i ? 0.16 : 0.42,
        from: up(4),
        ends: [i ? up(4) : base, i === 5 ? base : up(4)],
      })
      ridgeTiles(k, l, r, section[1][0], section[1][1])
      rear(
        k,
        'south',
        plan,
        base,
        section[2][1],
        lift,
        grade(l + 1, -plan.dl - 0.4) + 0.06,
        i % 2 ? mixed : gault
      )
      if (i) gutter(k, l, r, 0, up(shape.top))
      else {
        k.box((l + r) / 2, up(5.86), 0.47, r - l + 0.1, 0.1, 0.11, 'metal:#2c2b29')
      }
    })
    parkCottage(k, base, lift, grade)
    shop(k, grade, lift)
    pubFront(k, w, grade, lift)
    // Balconies of 38, and flat arches over the windows of 37.
    for (const u of [1.35, 3.85]) {
      const x = lines[2] + u,
        y = lift + 3.02
      k.box(x, y, 0.16, 1.2, 0.06, 0.32, iron)
      for (const v of [0.14, 0.95]) k.box(x, y + v, 0.3, 1.2, 0.025, 0.025, iron)
      for (let i = 0; i <= 10; i++) k.box(x - 0.6 + i * 0.12, y + 0.5, 0.3, 0.016, 0.94, 0.016, iron)
      for (const s of both)
        for (const v of [0.14, 0.95]) k.box(x + s * 0.6, y + v, 0.15, 0.02, 0.025, 0.3, iron)
    }
    backs(k, 'south', base)
    const s = (more: number) => lift + more
    stacks(k, s(5.2), [
      [lines[1] - 0.1, 3.3, [0.72, 2], s(9.1), [red, smoke, smoke, smoke, smoke], cottage],
      [lines[2], 3.3, [0.62, 1.6], s(8.75), [smoke, buff, buff, smoke]],
      [lines[3], 3.3, [0.62, 1.5], s(8.65), [red, red, buff]],
      [lines[4] - 0.35, 3.3, [0.62, 1.5], s(8.7), [red, red, buff]],
      [lines[5] + 0.3, 3.2, [0.72, 2.1], s(9.1), [buff, buff, red]],
    ])
    for (const x of [lines[1] + 0.08, lines[2] + 2.6, lines[4] - 0.12])
      downpipe(k, x, 0, grade(x, 0.3) + 0.04, s(5.7))
  })
  // The end of the public house in Victoria Street, in the same paint.
  onFront(k, site, 3, (w, base, grade) => {
    const y = lift
    k.at(0, 0, 0.03, 0, () => {
      const line: [number, number][] = [
        [0, y + 5.93],
        [3.35, y + 7.68],
        [w, y + 5.73],
      ]
      gable(k, [0, 0], [w, 0], base, line, pub)
    })
    k.box(w / 2, grade(w / 2, 0.3) + 0.12, 0.036, w + 0.06, 0.62, 0.034, '#232427')
    for (const x of [1.9, 5])
      k.at(0, 0, 0.03, 0, () => {
        const o = opening(x, 0.9, y + 3.6, y + 5.1, 0.02)
        k.box(x, (o.sill + o.head) / 2, 0.012, 1.02, o.head - o.sill + 0.1, 0.03, chalk)
        for (const s of both) panel(k, x, (o.sill + o.head) / 2 + s * 0.37, 0.032, 0.8, 0.68, 'glass:#39434b')
        for (const s of both) panel(k, x + s * 0.13, (o.sill + o.head) / 2, 0.036, 0.025, 1.44, chalk)
        k.box(x, o.sill - 0.09, 0.06, 1.15, 0.09, 0.14, black)
      })
    streetPlate(k, 3.5, y + 3.15, 1.3, 'VICTORIA STREET', 0.05)
    if (k.scope === 'district') yardWall(k, site, grade)
  })
  return true
}

/** Painted wall of the yard towards the hall, with a black door and a pale green gate. */
function yardWall(k: Kit, site: Feature, grade: (x: number, z: number) => number) {
  const { line, high, deep } = yard
  const [a, b] = line,
    q = site.points[3],
    r = site.points[4],
    long = Math.hypot(r[0] - q[0], r[1] - q[1]),
    u = [(r[0] - q[0]) / long, (r[1] - q[1]) / long]
  const own = ([x, z]: Vec2): Vec2 => [
    (x - q[0]) * u[0] + (z - q[1]) * u[1],
    -(x - q[0]) * u[1] + (z - q[1]) * u[0],
  ]
  const [s, e] = [own(a), own(b)],
    w = Math.hypot(e[0] - s[0], e[1] - s[1])
  k.at(s[0], 0, s[1], yawOf(s, e), () => {
    const parts: [number, number, 'wall' | 'door' | 'gate'][] = [
      [0.02, 1.5, 'wall'],
      [1.5, 2.6, 'door'],
      [2.6, w - 1.5, 'wall'],
      [w - 1.5, w - 0.7, 'gate'],
      [w - 0.7, w - 0.02, 'wall'],
    ]
    for (const [l, r, kind] of parts) {
      const x = (l + r) / 2,
        d = r - l,
        g = grade(s[0] + x, 0.2)
      if (kind === 'wall') {
        k.box(x, g + high / 2 - 0.1, 0, d, high + 0.2, deep, 'paintedStock:#e6e7e4')
        k.box(x, g + high + 0.02, 0, d + 0.03, 0.09, deep + 0.09, 'brick:#d5a593')
        k.box(x, g + 0.12, 0, d + 0.012, 0.5, deep + 0.03, '#2a2b2d')
      } else if (kind === 'door') {
        k.box(x, g + 0.95, 0, d, 1.9, 0.06, '#1f2022')
        for (let i = 1; i < 8; i++) k.box(l + (i * d) / 8, g + 0.95, 0.034, 0.014, 1.84, 0.01, '#0f1011')
        panel(k, x, g + 1.45, 0.036, 0.3, 0.2, '#dcdcd6')
      } else {
        for (let i = 0; i < 7; i++)
          k.box(l + 0.07 + (i * (d - 0.14)) / 6, g + 0.88, 0, 0.07, 1.62, 0.025, '#a9cba4')
        for (const v of [0.35, 1.35]) k.box(x, g + v, -0.03, d, 0.09, 0.03, '#a9cba4')
      }
    }
  })
}
