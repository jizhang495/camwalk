import type { Feature, Vec2 } from '../../geo'
import { opening, panel, stroke, type Opening, type Point } from '../blocks/botolphMasonry'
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
import { floor, groove, brick, both, downpipe, gable, onFront, wall, type Grade } from './parkerParts'
import { streetPlate } from './emmanuelRoadParts'
import { houseSash, panelledDoor } from './jesusLaneHouses'
import { kiteGlass } from './kiteJoinery'
import { adam } from './kiteSalons'
import { clarendonBar } from './kiteTaprooms'
import { lantern } from './mitreParts'
import { slope } from './wesleyCourt'

// 35 to 40 Clarendon Street: the Clarendon Arms, three houses and Park Cottage.
// https://www.geograph.org.uk/photo/5365240 (21 April 2017), the public house and No. 37
// https://www.geograph.org.uk/photo/6676328 (15 November 2020), its hanging sign
// https://www.geograph.org.uk/photo/6698941 (6 December 2020), the corner and Victoria Street gable
// https://www.geograph.org.uk/photo/8438690 (19 October 2026), bare notices and painted-out lettering
// https://www.geograph.org.uk/photo/710736 (22 February 2008), 38 to 40 from the south
// https://www.geograph.org.uk/photo/5513934 (27 August 2017), the bays of Park Cottage
// Party lines, eaves and ridges follow the 2022 height survey. The wall of the yard in
// Victoria Street is seen in https://www.geograph.org.uk/photo/5365210 (21 April 2017).
const chalk = '#efece4',
  cream = '#ece5d2',
  stone = '#e9e3d6',
  pub = 'paintedStock:#c9d4d9',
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
        { at: 2.38, w: 0.95 },
        { at: 4.68, w: 0.95 },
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
        { at: 2.12, w: 0.95 },
        { at: 5.16, w: 0.95 },
      ],
      lower: [],
      doors: [],
      scraper: false,
    },
    roof: [
      [0, 5.74, 'slate:#a3877b'],
      [3.35, 8.06],
      [0, 5.75],
    ],
    look: { top: 5.74, upper: [3.56, 5.34, 0.95], sill: black },
  },
]

/** Three lights with small panes along the top, on a black sill. */
function pubWindow(k: Kit, { x, w, sill: low, head: high }: Opening, notices: boolean) {
  const h = high - low
  panel(k, x, low + h / 2, 0.012, w, h, kiteGlass, 1, 0.8)
  for (const v of [low, high]) k.box(x, v, 0.03, w + 0.07, 0.07, 0.08, chalk)
  k.box(x, low + h * 0.71, 0.034, w, 0.064, 0.08, chalk)
  // The faint square lead pattern is confined to the narrow lights above the transom.
  for (const side of [-1, 0, 1]) {
    const mid = x + (side * w) / 3
    for (const i of [-1, 0, 1]) panel(k, mid + (i * w) / 12, low + h * 0.855, 0.021, 0.009, 0.405, '#595956')
    for (const s of both) panel(k, mid, low + h * 0.855 + s * 0.063, 0.022, w / 3 - 0.065, 0.009, '#595956')
  }
  for (const s of both) {
    k.box(x + s * (w / 2), low + h / 2, 0.03, 0.07, h + 0.07, 0.08, chalk)
    k.box(x + s * (w / 6), low + h / 2, 0.03, 0.055, h, 0.07, chalk)
    // The curtains gather at the jambs. Leave three tall, clear panes in front of the bar.
    for (let j = 0; j < 4; j++)
      panel(
        k,
        x + s * (w / 2 - 0.026 - j * 0.04),
        low + h * 0.35,
        j % 2 ? -0.085 : -0.065,
        0.046,
        h * 0.68,
        j % 2 ? '#8f887e' : '#c8c3b5',
        0.83,
        1
      )
  }
  k.box(x, low - 0.017, -0.11, w, 0.086, 0.224, black)
  if (notices)
    for (const u of [x - w / 3, x]) {
      k.box(u, low + 0.229, -0.132, 0.428, 0.406, 0.046, '#252321')
      for (const [j, width] of [0.24, 0.31, 0.12, 0.29, 0.18].entries())
        panel(k, u, low + 0.346 - j * 0.054, -0.107, width, j ? 0.012 : 0.027, '#e8e1cb')
    }
  k.box(x, low - 0.09, 0.07, w + 0.24, 0.1, 0.18, black)
}

/** Green hanging sign with the arms, seen from both ways along the street. */
function pubSign(k: Kit, x: number, y: number) {
  const green = '#132a23',
    gold = '#d0a341'
  k.box(x, y + 0.92, 0.04, 0.095, 0.76, 0.08, iron)
  k.box(x, y + 0.99, 0.56, 0.05, 0.048, 1.16, iron)
  k.rod(x, y + 0.64, 0.05, x, y + 0.99, 0.39, 0.018, iron, 5)
  k.box(x, y + 1.18, 0.58, 0.07, 0.27, 0.86, green)
  for (const z of [0.24, 0.92]) k.box(x, y + 0.99, z, 0.03, 0.19, 0.03, iron)
  k.box(x, y + 0.37, 0.58, 0.07, 1.12, 0.86, green)
  for (const s of both)
    k.at(x + s * 0.037, y + 0.47, 0.58, (s * Math.PI) / 2, () => {
      k.sign(0, 0.71, 0.003, 0.76, 0.2, 'GREENE KING', green, '#e9e3cf', 0, {
        border: false,
        height: 0.5,
        weight: 700,
        pixelsPerMetre: 340,
      })
      panel(k, 0, 0.02, 0.003, 0.7, 0.86, '#e6e0cc')
      k.sign(0, -0.53, 0.003, 0.78, 0.18, 'THE CLARENDON ARMS', green, '#e9e3cf', 0, {
        border: false,
        height: 0.41,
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
      panel(k, 0, 0.147, 0.011, 0.31, 0.079, '#9e3d2f')
      panel(k, 0, 0.214, 0.009, 0.4, 0.035, gold)
      for (const u of both) {
        stroke(k, 0, -0.23, u * 0.16, -0.061, 0.009, 0.026, green)
        stroke(k, u * 0.16, -0.07, u * 0.16, 0.2, 0.009, 0.026, green)
        stroke(k, u * 0.126, 0.074, -u * 0.096, -0.111, 0.012, 0.034, gold)
        stroke(k, u * 0.18, -0.2, u * 0.27, 0.08, 0.006, 0.086, '#90462c')
        stroke(k, u * 0.3, -0.1, u * 0.205, 0.19, 0.01, 0.074, green)
        stroke(k, u * 0.21, 0.17, u * 0.28, 0.27, 0.013, 0.068, '#93402f')
        stroke(k, u * 0.27, 0.25, u * 0.11, 0.22, 0.016, 0.033, gold)
        stroke(k, u * 0.25, 0.08, u * 0.139, 0.016, 0.017, 0.03, gold)
        stroke(k, u * 0.08, -0.27, u * 0.27, -0.19, 0.006, 0.046, gold)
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

/** Both elevations carry the same lettering under a slim strip light. */
function fascia(k: Kit, a: number, b: number, y: number) {
  const mid = (a + b) / 2,
    w = b - a,
    board = '#1e342d'
  k.box(mid, y, 0.091, w, 0.52, 0.18, board)
  for (const s of both) {
    k.box(mid, y + s * 0.251, 0.112, w + 0.08, 0.06, 0.235, iron)
    k.box(mid + s * (w / 2), y, 0.105, 0.12, 0.61, 0.245, iron)
    k.box(mid + s * (w / 2 - 0.42), y + 0.341, 0.149, 0.035, 0.14, 0.046, iron)
    panel(k, mid, y + s * 0.194, 0.189, w - 0.41, 0.012, '#8a7f59')
  }
  k.box(mid, y + 0.414, 0.146, w - 0.37, 0.062, 0.071, '#d3dedb')
  k.sign(mid, y, 0.188, 3.9, 0.36, 'THE CLARENDON ARMS', board, '#f2efe7', 0, {
    font: 'Arial,sans-serif',
    height: 0.73,
    weight: 500,
    tracking: 0.035,
    border: false,
    pixelsPerMetre: 300,
  })
}

function pubFront(k: Kit, w: number, grade: Grade, y: number) {
  const l = lines[4]
  const light = (x: number, width: number) => opening(x, width, y + 1, y + 2.56)
  const left = light(l + 2.24, 2.04),
    centre = light(l + 7.83, 2.42),
    right = light(w - 1.41, 1.61)
  for (const o of [left, centre, right]) pubWindow(k, o, o === left)
  // Door with a square porch light, up one step, and its lantern on the left.
  const x = l + 4.15,
    d = grade(x, 0.3) + 0.16,
    entry = opening(x, 1.13, d, d + 2.24, 0.31)
  k.box(x, d + 1.12, -entry.depth, 1.13, 2.24, 0.02, '#1b1a19')
  panelledDoor(
    k,
    x,
    d + 0.01,
    0.9,
    2.02,
    0.02 - entry.depth,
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
      0.08 - entry.depth,
      0.12,
      0.13,
      0.012,
      'glass:#b7a067'
    )
  k.box(x, d - 0.086, -0.09, 1.18, 0.18, 0.46, 'stone:#77716c')
  for (const [u, v, size] of [
    [l + 3.42, y + 2.25, 0.88],
    [w - 2.61, y + 4.45, 1],
  ]) {
    k.box(u, v + 0.16, 0.022, 0.082, 0.56, 0.055, iron)
    k.box(u, v + 0.45 * size, 0.123, 0.033, 0.042, 0.26, iron)
    lantern(k, u, v, 0.43, size)
  }
  // Blackboard, plates and the round ale sign.
  k.box(l + 5.53, y + 1.65, 0.03, 0.73, 0.95, 0.04, '#2f2a26')
  panel(k, l + 5.53, y + 1.65, 0.055, 0.63, 0.86, '#202f2c')
  k.box(l + 4.96, y + 1.56, 0.02, 0.29, 0.18, 0.02, '#1b2b24')
  k.ball(w - 2.71, y + 1.75, 0.028, 0.18, 0.29, 0.037, '#d6cfae')
  k.ball(w - 2.71, y + 1.75, 0.045, 0.119, 0.206, 0.032, '#354934')
  k.box(l + 8.05, y + 0.42, 0.037, 1.12, 0.67, 0.057, black)
  for (const u of [l + 4.93, l + 9.35]) k.box(u, y + 2.56, 0.047, 0.33, 0.31, 0.09, '#38312b')
  fascia(k, l + 3.19, l + 9.9, y + 2.99)
  pubSign(k, l + 7.01, y + 3.75)
  // Black plinth, broken at the door.
  for (const [u, v] of [
    [l, x - 0.6],
    [x + 0.6, w],
  ])
    k.box((u + v) / 2, grade((u + v) / 2, 0.3) + 0.12, 0.014, v - u, 0.62, 0.034, '#232427')
  k.box(l + 0.02, y + 2.9, 0.05, 0.05, 5.7, 0.05, '#c9c9c6')
  // Masonry openings are measured from the start of each house in the row.
  const local = (from: number, ...holes: Opening[]) => holes.map((o) => ({ ...o, x: o.x - from }))
  return [local(l, left, entry), local(lines[5], centre, right)]
}

/** The return on Victoria Street. Its doorway is closed against the end of the existing bar lining. */
function pubEnd(k: Kit, depth: number, base: number, y: number, grade: Grade) {
  const x = 3.4,
    d = grade(x, 0.16) + 0.17,
    door = opening(x, 0.89, d, d + 2.16, 0.118)
  brick(k, [0, 0], [depth, 0], base, y + 5.5, pub, [door])
  for (const [a, b] of [
    [0, x - door.w / 2],
    [x + door.w / 2, depth],
  ]) {
    const mid = (a + b) / 2
    k.box(mid, grade(mid, 0.24) + 0.12, 0.014, b - a, 0.62, 0.034, '#232427')
  }
  k.box(x, d - 0.081, -0.028, 0.94, 0.17, 0.22, 'stone:#514e4b')
  k.box(x, d + 1.08, -0.112, 0.9, 2.16, 0.031, 'enamel:#181c1f')
  for (const s of both) k.box(x + s * 0.41, d + 1.08, -0.074, 0.07, 2.16, 0.064, black)
  k.box(x, d + 2.115, -0.072, 0.82, 0.09, 0.068, black)
  k.box(x, d + 0.89, -0.078, 0.24, 0.082, 0.045, 'metal:#ab926c')
  panel(k, x, d + 0.89, -0.049, 0.19, 0.044, '#24211b')
  k.ball(x + 0.315, d + 0.96, -0.065, 0.033, 0.033, 0.044, 'metal:#af9872')

  fascia(k, 0.56, depth - 0.71, y + 2.95)
  streetPlate(k, 1, y + 2.54, 1.21, 'VICTORIA STREET')
  // In October 2026 the boards were blank and the brewery name had been painted out.
  k.box(1.66, y + 1.81, 0.044, 1.41, 1.14, 0.087, '#14271f')
  panel(k, 1.66, y + 1.81, 0.093, 1.31, 1.04, '#161d1f')
  k.sign(1.66, y + 2.19, 0.1, 1.2, 0.15, 'THE CLARENDON ARMS', '#161d1f', chalk, 0, {
    border: false,
    pixelsPerMetre: 360,
  })
  const repaint = 'paintedStock:#e3e7e6'
  panel(k, x, y + 4.53, 0.008, 1.42, 0.089, repaint)
  panel(k, x - 0.06, y + 4.45, 0.008, 0.97, 0.071, repaint)
  panel(k, x + 0.035, y + 4.96, 0.008, 0.19, 0.052, repaint)
  const board = '#203e52'
  k.box(1.21, y + 4.82, 0.046, 0.88, 1.37, 0.09, '#111a19')
  panel(k, 1.21, y + 4.82, 0.096, 0.8, 1.28, board)
  for (const [v, text] of [
    [5.19, 'Home cooked'],
    [5.045, 'food'],
    [4.76, 'Patio garden'],
    [4.49, 'Real ales'],
  ] as const)
    k.sign(1.21, y + v, 0.103, 0.75, 0.14, text, board, chalk, 0, {
      border: false,
      weight: 500,
      pixelsPerMetre: 320,
    })
  k.box(1.21, y + 5.7, 0.06, 0.17, 0.11, 0.15, black, -0.25)
  for (const u of [2.35, 5.86]) k.box(u, y + 0.73, 0.023, 0.11, 0.13, 0.046, iron)
  pubSign(k, 5.34, y + 4.17)
  downpipe(k, 0.115, 0, grade(0.115, 0.25), y + 5.18, iron)
  k.rod(0.115, y + 5.18, 0.07, -0.16, y + 5.51, 0.024, 0.044, iron, 6)
  k.box(-0.16, y + 5.62, 0.024, 0.088, 0.245, 0.088, iron)
  // A single small light high in the gable, framed by a pale lip and black sill.
  panel(k, x, y + 6.75, 0.015, 0.62, 0.82, 'glass:#8f8679', 0.84, 0.4)
  panel(k, x, y + 6.75, 0.024, 0.6, 0.03, '#443a33')
  for (const s of both) k.box(x + s * 0.295, y + 6.75, 0.05, 0.042, 0.82, 0.11, chalk)
  k.box(x, y + 7.15, 0.046, 0.63, 0.04, 0.11, chalk)
  k.box(x, y + 6.32, 0.068, 0.71, 0.058, 0.16, black)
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
  onFront(k, site, 2, (w, base, grade) => {
    const at = [...lines, w]
    const lift = grade(18, 0.6)
    const rearAt = (u: number) => (u < 5.28 ? 7.28 : u < 14.4 ? 7.6 : u < 20.4 ? 8.3 : 6.83)
    // The upper sashes are shared with the row. The salon and both bar
    // rooms below them have their own lights, cut to the existing joinery.
    const fan = grade(lines[3] + 0.75, 0.3) + 0.14
    const [left, right] = pubFront(k, w, grade, lift)
    const shopWindows: Record<number, Opening[]> = {
      3: [opening(3.15, 3.1, lift + 0.8, lift + 2.6), opening(0.75, 0.82, fan + 2.09, fan + 2.39)],
      4: left,
      5: right,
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
      const section: Section = own.roof.map(([d, y, finish], j, all) => [
        j === all.length - 1 ? plan.dr : d,
        up(y),
        finish,
      ])
      roof(k, plan, section, i === 5 ? [gault, pub] : (own.sides ?? gault), {
        near: i ? 0.16 : 0.42,
        from: up(4),
        ends: [i ? up(4) : base, i === 5 ? up(5.5) : up(4)],
      })
      if (i === 5)
        k.at(r, 0, 0, Math.PI / 2, () => {
          pubEnd(k, plan.dr, base, lift, (x, z) => grade(r + z, -x))
          for (const j of [0, 1]) {
            const [u, v] = section[j],
              [a, b] = section[j + 1]
            stroke(k, u, v - 0.021, a, b - 0.021, 0.007, 0.078, '#4b3934')
          }
        })
      ridgeTiles(k, l, r, section[1][0], section[1][1], i === 5 ? '#945737' : undefined)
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
      [lines[5] - 0.41, 2.7, [0.66, 1.48], s(8.17), [red, red]],
      [lines[5] + 1.99, 2.86, [0.68, 1.84], s(8.62), [red, buff]],
    ])
    for (const x of [lines[1] + 0.08, lines[2] + 2.6, lines[4] - 0.12])
      downpipe(k, x, 0, grade(x, 0.3) + 0.04, s(5.7))
  })
  if (k.scope === 'district') onFront(k, site, 3, (_w, _base, grade) => yardWall(k, site, grade))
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
