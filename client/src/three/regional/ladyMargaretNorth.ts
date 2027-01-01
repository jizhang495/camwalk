import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { collegeGlazing } from '../blocks/collegeGlazing'
import { creeper } from './defrevilleParts'
import { stair } from './places/plans/ladyMargaretNorth'
import { beam, slope, studs } from './conduitShell'
import {
  black,
  brown,
  canted,
  opening,
  plate,
  red,
  roughcast,
  roundBay,
  tiles,
  white,
  type House,
} from './ladyMargaretParts'
import { coat, panel } from './homeFinish'

// Large houses north of Madingley Road, from The End House to Larmor Drive.
// Outlines from the map. Eaves, ridges and roof shapes: Environment Agency
// 1 m LiDAR of 11 December 2019. List entries: Elterholm (W. C. Marshall,
// 1888), Marshall House (J. J. Stevenson, about 1885) and The End House
// (M. H. Baillie Scott, 1911), all Grade II. No. 16 is by H. C. Hughes, 1929.
//   https://britishlistedbuildings.co.uk/101422165-elterholm-12-and-12a-madingley-road-cambridge-castle-ward
// Photographs: Commons, "Elterholm (12 Madingley Road, Cambridge)" and
// "Bene't House.jpg". Reference only.
// Estimated: every opening except on the south front of Elterholm and the
// east fronts of Benet House and The End House, and all finishes of the houses without a name.

/** Black posts, rails and one row of windows on a white upper wall. */
const timbered = (k: Kit, w: number, low: number, high: number, gap = 0.5) => {
  const ring: Vec2[] = [
    [-w / 2, low],
    [w / 2, low],
    [w / 2, high],
    [-w / 2, high],
  ]
  studs(k, ring, black, gap)
  for (const y of [low + 0.05, low + (high - low) * 0.42, high - 0.06]) k.box(0, y, 0.035, w, 0.14, 0.06, black)
}
/** White crosses on black, as on the two jettied bays of Elterholm. */
const crosses = (k: Kit, [l, r]: Vec2, [low, high]: Vec2, hole: [Vec2, Vec2]) => {
  const across = Math.round((r - l) / 0.52),
    up = Math.round((high - low) / 0.52)
  plate(
    k,
    [
      [l, low],
      [r, low],
      [r, high],
      [l, high],
    ],
    0.05,
    'board:' + black
  )
  for (let i = 0; i < across; i++)
    for (let j = 0; j < up; j++) {
      const x = l + ((i + 0.5) * (r - l)) / across,
        y = low + ((j + 0.5) * (high - low)) / up
      if (x > hole[0][0] && x < hole[0][1] && y > hole[1][0] && y < hole[1][1]) continue
      const a = 0.21,
        t = 0.075
      // Two crossed bars, wound to face outdoors
      for (const s of [-1, 1]) {
        const [n, m] = [s * t, s * a]
        const ring: [number, number, number][] = [
          [x - a - n, y - m + t, 0.056],
          [x - a + n, y - m - t, 0.056],
          [x + a + n, y + m - t, 0.056],
          [x + a - n, y + m + t, 0.056],
        ]
        for (const i of [1, 2]) k.tri(ring[0], ring[i], ring[i + 1], '#e9e5da')
      }
    }
}
/** Chevrons of black timber in a gable of half width r. */
const chevrons = (k: Kit, r: number, low: number, ridge: number) => {
  const rise = (ridge - low) / r
  k.box(0, (low + ridge) / 2, 0.04, 0.16, ridge - low - 0.2, 0.06, black)
  for (let x = 0.45; x < r - 0.4; x += 0.45)
    for (const s of [-1, 1])
      beam(k, [s * (r - x), low + 0.1, 0.035], [0, low + (r - x) * rise, 0.035], 0.13, 0.05, black)
}
/** A jettied bay with its gable: middle and front of the bay in the frame of the house. */
const jetty = (k: Kit, u: number, v: number, w: number, h: House, ridge: number, lights: number) =>
  k.at(u, 0, v, Math.PI, () => {
    const r = w / 2,
      from = 3.05,
      to = 5.05
    k.box(0, (from + to) / 2, -0.3, w, to - from, 0.6, coat(white).tint)
    k.box(0, from, 0.02, w + 0.1, 0.2, 0.2, black)
    k.box(0, to, 0.04, w + 0.1, 0.2, 0.18, black)
    const wide = 0.55 * lights
    crosses(
      k,
      [-r, r],
      [from + 0.12, to - 0.12],
      [
        [-wide / 2 - 0.2, wide / 2 + 0.2],
        [3.5, 5],
      ]
    )
    k.at(0, 0, 0.05, 0, () => opening(k, 0, 3.72, ['w', 0, 0, wide, 1.15, lights], h))
    k.at(0, 0, 0.12, 0, () => {
      chevrons(k, r, to + 0.1, ridge)
      opening(k, 0, ridge - 1.75, ['w', 0, 0, 0.6, 0.75, 1], h)
    })
    k.rod(0, ridge - 0.3, 0.3, 0, ridge + 0.55, 0.3, 0.06, black, 6)
  })

export const elterholm: House = {
  eaves: 4.9,
  wall: red,
  upper: white,
  split: 3,
  cover: brown,
  trim: black,
  frame: black,
  panes: [2, 4],
  door: '#3a3733',
  usual: { step: 3, w: 1.5, lights: 3, rows: [[0.8, 1.5]] },
  sides: {
    0: { open: [] },
    1: { open: [], draw: (k) => canted(k, 0, elterholm, { w: 3.6, out: 0.42, foot: -0.2, top: 2.85 }) },
    2: { open: [] },
    3: {
      wall: white,
      open: [
        ['w', 0.28, 0.75, 1.5, 1.5, 3],
        ['d', 0.8, 0, 0.9, 2.1],
        ['w', 0.3, 3.6, 1.1, 1.2, 2],
        ['p', 0.8, 3.1, 0.8, 1.8],
      ],
      draw: (k) => {
        // First-floor balcony over the entrance, between the small gable and the east bay
        k.box(0.95, 3.02, 0.75, 1.5, 0.2, 1.5, black)
        k.box(0.95, 3.95, 1.46, 1.5, 0.09, 0.09, black)
        for (let i = 0; i < 8; i++) k.box(0.25 + i * 0.2, 3.5, 1.46, 0.05, 0.85, 0.05, black)
        for (const [x, w] of [
          [-1.68, 0.14],
          [-0.02, 0.14],
        ])
          k.box(x, 4, 0.05, w, 1.9, 0.08, black)
        for (const y of [3.02, 4.9]) k.box(-0.85, y, 0.05, 1.8, 0.16, 0.08, black)
      },
    },
    4: { open: [] },
    5: { open: [['w', 0.5, 0.8, 2.6, 1.6, 4]] },
    6: { open: [] },
    7: {
      high: 3.1,
      wall: white,
      open: [
        ['n', 0.3, 0, 1.4, 2.2],
        ['n', 0.72, 0, 1.4, 2.2],
      ],
    },
    8: { high: 2.6, wall: white, open: [] },
    9: { high: 2.6, wall: white, open: [['n', 0.5, 0, 2, 2.2]] },
    10: { high: 2.6, wall: white },
    11: { high: 2.6, wall: white, open: [] },
    12: { high: 3.1 },
    13: { high: 3.1 },
    14: { high: 2.3 },
    15: { high: 2.3, open: [] },
    16: { high: 2.4 },
    17: { high: 2.4 },
    18: { high: 2.4 },
    19: { high: 2.4 },
    20: { high: 2.4 },
    21: { high: 5.6 },
    22: {
      top: [
        [0, 5.6],
        [0.6, 4.4],
        [1, 3.5],
      ],
    },
    23: { high: 3.6 },
    24: {
      top: [
        [0, 3.45],
        [0.1, 4.45],
        [1, 4.5],
      ],
      open: [
        ['w', 0.3, 0.8, 1.5, 1.5, 3],
        ['w', 0.75, 0.8, 2.2, 1.5, 4],
      ],
      draw: (k, w) => timbered(k, w, 3, 4.4),
    },
    25: { open: [['w', 0.5, 0.8, 2.8, 1.6, 5]], draw: (k, w) => timbered(k, w, 3, 4.9) },
  },
  roofs: [
    { at: [-18.6, 7.3, -0.25, 8.15], eaves: [4.9, 4.5], ridge: 8.5, off: 0.48, hips: [3.6, 0], timber: black },
    { at: [-6.1, 0.15, -1.45, 3.7], eaves: 5, ridge: 8.35, turn: true, hips: [0, -1] },
    { at: [-8.1, -6, -0.35, 2], eaves: 4.9, ridge: 6.4, turn: true, hips: [0, -1], timber: black },
    { at: [-15.35, -9.25, -2.65, 3.7], eaves: 5, ridge: 8.2, turn: true, hips: [0, -1] },
    { at: [-14.5, -8.1, 4, 8.2], eaves: 4.9, ridge: 8.2, turn: true, hips: [-1, 0], timber: black },
    { at: [-23.9, -20.4, -0.5, 5.55], eaves: 2.6, ridge: 3.7, turn: true, hips: [1.6, 1.6], over: 0.2 },
    { at: [-10.3, 7.2, 11.25, 20.4], eaves: 2.4, ridge: 3.9 },
  ],
  lids: [
    // The hip at the east end runs on over the ground floor, and the main slope over the north-west part.
    [0, brown, [-20.8, 2.9, -0.5], [-18.6, 4.65, -0.6], [-18.6, 4.65, 8.5], [-20.8, 2.9, 8.5]],
    [0, brown, [-0.8, 4.3, 8.35], [7.5, 4.3, 8.35], [7.5, 3.4, 9.6], [-0.8, 3.4, 9.6]],
    [2.4, 'felt:#5c5e60', [-8, 2.4, 8.2], [-4.6, 2.4, 8.2], [-4.6, 2.4, 11.2], [-8, 2.4, 11.2]],
  ],
  inner: [
    [[-15.2, -0.24], [-18.6, -0.24], 3.05, 4.9],
    [[-18.6, 8.18], [-8, 8.18], 3.05, 4.6],
    [[-8, 8.2], [-4.6, 8.2], 2.4, 4.6],
    [[-4.6, 8.2], [-4.6, 6.6], 2.4, 4.9],
  ],
  stacks: [
    [-0.7, 4.6, 11, 3],
    [-8.4, 4.2, 10.8, 3],
    [-15.9, 4, 10.6, 3, true],
    [4.6, 6.2, 10.4, 2],
  ],
  extra: (k) => {
    // Upper walls under the falling hip at the east end
    for (const [v, s] of [
      [-0.24, -1],
      [8.18, 1],
    ])
      k.at(-18.6, 0, v, s > 0 ? 0 : Math.PI, () =>
        plate(
          k,
          s > 0
            ? [
                [-1.85, 3.05],
                [0, 3.05],
                [0, 4.8],
              ]
            : [
                [0, 3.05],
                [1.85, 3.05],
                [0, 4.8],
              ],
          0,
          white
        )
      )
    jetty(k, -2.98, -1.45, 6.15, elterholm, 8.35, 4)
    jetty(k, -12.3, -2.65, 6.1, elterholm, 8.2, 3)
  },
}

const casement: House['usual'] = {
  step: 3.1,
  w: 1.9,
  lights: 4,
  rows: [
    [0.95, 1.2],
    [3.1, 1.05],
  ],
}

// 1911, M. H. Baillie Scott. The entrance court and lights are from
// https://commons.wikimedia.org/wiki/File:The_End_House,_Cambridge.jpg
// Smb1001, 31 October 2021 (CC BY-SA 4.0), reference only. Front
// openings are scaled from the two brick gables. The rear is estimated.
// EA Dec 2019 has a 6.7 m return on the stair roof at u=-2 and
// 7.7–8.0 m along the projecting ridge. Allow for the ridge tiles.
const endBrick = 'brick:#81483c:#c0b5a8:0.85'
const endTiles = 'plainClay:#473933'
const endTrim = '#514940'

// Fine, spreading climbers follow the brickwork between the lights.
function endVine(k: Kit, line: Vec2[], count: number) {
  for (let i = 1; i < line.length; ++i) {
    const [x, y] = line[i - 1],
      [u, v] = line[i]
    k.rod(x, y, 0.056, u, v, 0.056, 0.017, '#594c36', 5)
  }
  creeper(k, line, 0.42, count, ['#94ae77', '#a4b883', '#82a274'], 0.29, 0.061)
}

function endLights(k: Kit, x: number, sill: number, w: number, h: number, lights: number, rows: number) {
  const y = sill + h / 2
  const bar = 0.057
  const step = (w + bar) / lights
  // Deep timber outer frame, narrow lead cames within each light.
  k.box(x, y, 0.015, w + 0.14, h + 0.14, 0.103, '#302f29')
  for (let i = 0; i < lights; i++) {
    const u = x - w / 2 + step * i
    collegeGlazing(k, u + (step - bar) / 2, y, 0.074, step - bar, h, {
      style: 'leaded',
      seed: sill * 100 + i,
      cols: step > 0.5 ? 3 : 2,
      rows,
      skyRows: sill > 3 ? 1 : 0,
    })
  }
  for (let i = 0; i <= lights; i++) k.box(x - (w + bar) / 2 + i * step, y, 0.095, bar, h + 0.08, 0.075, endTrim)
  for (const v of [sill - 0.03, sill + h + 0.03]) k.box(x, v, 0.082, w + 0.14, 0.06, 0.086, endTrim)
  k.box(x, sill - 0.096, 0.055, w + 0.28, 0.07, 0.21, coat(endBrick).tint)
  k.box(x, sill + h + 0.095, 0.064, w + 0.29, 0.046, 0.218, 'metal:#544d48')
}

function endStair(k: Kit) {
  const { front, back, left, right } = stair
  const w = right - left
  const d = front - back
  const side = coat(endBrick)
  k.at(front, 0, -(left + right) / 2, Math.PI / 2, () => {
    panel(k, -w / 2, w / 2, -0.42, 4.85, 0, side)
    for (const s of [-1, 1])
      k.at((s * w) / 2, 0, -d / 2, (s * Math.PI) / 2, () => panel(k, -d / 2, d / 2, -0.42, 4.85, 0, side))
    endLights(k, -0.04, 2.78, 1.04, 1.91, 2, 8)
    k.box(-0.04, 3.73, 0.112, 1.15, 0.073, 0.065, endTrim)
    endLights(k, -1.04, 0.76, 0.32, 0.65, 1, 3)
  })
}

export const endHouse: House = {
  eaves: 4.5,
  wall: endBrick,
  cover: endTiles,
  frame: endTrim,
  trim: '#48413c',
  panes: [2, 4],
  sill: endBrick,
  door: '#4b382c',
  usual: casement,
  sides: {
    0: {
      high: 4.84,
      open: [],
      draw(k) {
        endLights(k, 0, 0.53, 2.09, 1.16, 4, 5)
        endLights(k, 0, 3.01, 1.53, 1.13, 3, 5)
        endVine(
          k,
          [
            [-2.23, -0.22],
            [-2.01, 2.16],
            [-1.04, 2.36],
            [0.44, 2.23],
            [1.98, 2.96],
          ],
          126
        )
        k.cyl(2.49, 1.96, 0.08, 0.05, 0.05, 4.99, 'enamel:#252628', 7)
        k.rod(2.49, 4.43, 0.08, 2.84, 4.57, 0.08, 0.05, 'enamel:#252628', 7)
      },
    },
    1: { high: 4.84, open: [] },
    2: { open: [['d', 0.754, 0, 1, 2.15]] },
    3: {
      high: 4.93,
      open: [
        ['d', 0.25, 0, 1, 2.05],
        ['w', 0.7, 0.95, 1.9, 1.2, 4],
        ['w', 0.3, 3.1, 1.4, 1.05, 3],
        ['w', 0.75, 3.1, 1.4, 1.05, 3],
      ],
    },
    4: {
      high: 4.93,
      open: [],
      draw(k) {
        // The surveyed wall runs a few centimetres out of square with the gable.
        panel(k, -2.92, 2.92, 4.82, 5.03, -0.085, coat(endBrick))
        endLights(k, -1.97, 1.01, 0.39, 1.02, 1, 5)
        endLights(k, 0, 4.17, 1.76, 1.21, 3, 5)
        endVine(
          k,
          [
            [-2.77, 0],
            [-2.66, 2.73],
            [-2.19, 3.47],
            [-1.53, 3.81],
            [-1.29, 4.34],
          ],
          116
        )
        endVine(
          k,
          [
            [-2.45, 3.03],
            [-0.55, 3.3],
            [1.08, 3.55],
            [2.12, 3.55],
            [2.56, 4.34],
          ],
          136
        )
        endVine(
          k,
          [
            [0.35, 1.6],
            [0.06, 2.77],
            [1.25, 3.33],
            [1.45, 4.09],
          ],
          91
        )
      },
    },
    5: {
      high: 2.855,
      open: [['d', 0.23, 0, 1, 2.1]],
      draw(k) {
        endLights(k, 0.73, 1.08, 0.33, 1.11, 1, 5)
        k.cyl(0.17, 1.14, 0.11, 0.049, 0.049, 2.34, 'enamel:#282629', 7)
        k.rod(0.17, 2.27, 0.11, 0.17, 2.44, 0.54, 0.049, 'enamel:#282629', 7)
      },
    },
    6: {
      top: [
        [0, 2.855],
        [0.31, 4.28],
        [1, 3.49],
      ],
      open: [['p', 0.5, 0, 1.6, 2.1, 2]],
    },
    7: { high: 3.49 },
    8: {
      top: [
        [0, 4.93],
        [0.7, 4.93],
        [1, 4.5],
      ],
    },
    10: { high: 4.4, open: [] },
    11: { high: 4.4, open: [] },
    12: { high: 4.4, open: [] },
    14: {
      top: [
        [0, 4.5],
        [0.28, 4.84],
        [1, 4.84],
      ],
    },
  },
  roofs: [
    {
      at: [-11.6, -4.4, -17.8, 0],
      eaves: 4.5,
      ridge: 7.9,
      turn: true,
      lights: [[['w', 0.5, 5.2, 1.4, 1, 3]], [['w', 0.5, 5.2, 1.4, 1, 3]]],
    },
    { at: [-8, 0.09, -5.1, 0], eaves: 4.84, ridge: 7.96, hips: [-1, 0], over: 0.23 },
    { at: [-8, 4.95, -17.75, -11.8], eaves: 4.93, ridge: 8.1, hips: [-1, 0], over: 0.24 },
    {
      at: [-7.91, stair.front, -stair.right, -stair.left],
      eaves: 4.85,
      ridge: 7.11,
      hips: [-1, 0],
      over: 0.19,
    },
  ],
  dormers: [{ roof: 1, side: -1, at: 5.73, w: 1.75, up: 0.85, h: 0.92, wall: 'zinc:#49535a' }],
  lids: [[0, endTiles, [-11.6, 5, -11.2], [-11.6, 5, -7.1], [-12.9, 4.3, -7.1], [-12.9, 4.3, -11.2]]],
  inner: [[[5.01, -17.73], [-0.99, -17.73], 2.94, 4.93]],
  // Survey tops include the pots. The stack behind the east gable
  // sits on the ridge about four metres back from its verge.
  stacks: [
    [-8.68, -12.96, 8.74, 3, true],
    [-3.76, -2.92, 9.04, 3, true],
    [1.1, -14.79, 8.68, 2, true],
  ],
  extra(k) {
    endStair(k)
    k.at(0.09, 0, -2.55, Math.PI / 2, () => endLights(k, 0, 5.91, 0.76, 0.72, 2, 3))
    // The two sheltered entrances. Project the tiled eaves beyond
    // the jambs and close the underside so the porch reads in shade.
    const soffit = '#3c342d'
    slope(
      k,
      [
        [-2.24, 2.39, -11.88],
        [-2.24, 2.39, -8.69],
        [-4.56, 4.56, -8.69],
        [-4.56, 4.56, -11.88],
      ],
      endTiles,
      soffit
    )
    slope(
      k,
      [
        [5.92, 2.51, -21],
        [5.52, 2.51, -17.55],
        [3.09, 4.28, -17.55],
        [3.46, 4.28, -21.25],
      ],
      endTiles,
      soffit
    )
    slope(
      k,
      [
        [-0.53, 3.46, -21.64],
        [-1.16, 3.46, -17.55],
        [3.09, 4.28, -17.55],
        [3.46, 4.28, -21.25],
      ],
      endTiles,
      soffit
    )
    beam(k, [5.92, 2.45, -21], [5.52, 2.45, -17.55], 0.105, 0.135, 'enamel:#302e2b')
    beam(k, [-2.24, 2.33, -11.88], [-2.24, 2.33, -8.69], 0.105, 0.135, 'enamel:#302e2b')
  },
}

export const marshall: House = {
  eaves: 6.5,
  wall: red,
  cover: tiles,
  panes: [2, 4],
  band: red,
  split: 3.3,
  sill: 'stone:#d5cbb9',
  door: '#31473d',
  usual: {
    step: 2.7,
    w: 1.1,
    lights: 1,
    rows: [
      [0.85, 1.75],
      [3.95, 1.65],
    ],
  },
  sides: {
    0: { high: 3.6 },
    1: {
      high: 3.6,
      open: [
        ['w', 0.25, 0.7, 1.4, 1.9, 2],
        ['p', 0.72, 0, 1.6, 2.5, 2],
      ],
    },
    2: { high: 3.6 },
    5: { high: 8, open: [] },
    6: { high: 8, open: [] },
    7: { high: 8, open: [] },
    9: { open: [['d', 0.5, 0, 1, 2.15]] },
    10: { high: 3.8 },
    11: { high: 3.8 },
    12: { high: 3.8 },
  },
  roofs: [
    {
      at: [-7.4, 0, -7.2, 2.4],
      eaves: 6.5,
      ridge: 10.1,
      turn: true,
      lights: [
        [
          ['w', 0.28, 7.1, 1, 1.3, 1],
          ['w', 0.72, 7.1, 1, 1.3, 1],
        ],
        [['w', 0.5, 7.2, 1.2, 1.3, 2]],
      ],
    },
    { at: [-11.5, -6, -3.6, 2.4], eaves: 3.8, ridge: 6.3, hips: [1.4, -1] },
  ],
  dormers: [
    { roof: 0, side: 1, at: 3, w: 1.4, h: 1.2, hat: [0.6, 0] },
    { roof: 0, side: 1, at: 6.6, w: 1.4, h: 1.2, hat: [0.6, 0] },
    { roof: 0, side: -1, at: 6.6, w: 1.4, h: 1.2, hat: [0.6, 0] },
  ],
  lids: [
    [3.6, 'zinc:#6d7276', 0, 1, 2, 3],
    [8, red, 5, 6, 7, 8],
  ],
  inner: [
    [
      [-7.4, 2.42],
      [0.1, 2.42],
      3.8,
      6.5,
      [
        ['w', 0.25, 3.95, 1.1, 1.65, 1],
        ['w', 0.75, 3.95, 1.1, 1.65, 1],
      ],
    ],
    [[-7.4, -3.6], [-7.4, 2.4], 3.8, 6.5],
    [
      [0.02, 0],
      [0.02, -5.1],
      3.6,
      6.5,
      [
        ['w', 0.27, 4, 1.1, 1.65, 1],
        ['w', 0.73, 4, 1.1, 1.65, 1],
      ],
    ],
  ],
  stacks: [
    [-2.75, -7.6, 12.2, 3],
    [-3.7, 1.6, 12, 4, true],
  ],
}

// Bene’t House. The eastern court photograph (DroitetLiberté, September
// 2019) is almost square to this range. Narrow leaded casements upstairs,
// broader painted bars below. The upper one next to the stack opens out.
const benetBrick = 'brick:#924e39:#b29275:0.76'
const benetIron = 'enamel:#282b30'
const benetPaint = '#e9e6dc'

function benetLights(k: Kit, x: number, n: number, ajar = false) {
  const step = 0.59
  k.box(x, 4.39, 0.058, step * n + 0.16, 1.37, 0.106, benetPaint)
  k.box(x, 3.7, 0.088, step * n + 0.29, 0.062, 0.216, '#cbc4b5')
  for (let i = 0; i < n; i++) {
    const u = x + (i - (n - 1) / 2) * step
    k.box(u, 4.39, 0.116, 0.505, 1.16, 0.023, '#343532')
    k.at(u + 0.26, 4.39, 0.122, ajar ? 0.66 : 0, () => {
      k.box(-0.26, 0, 0.016, 0.546, 1.22, 0.06, benetPaint)
      collegeGlazing(k, -0.26, 0, 0.05, 0.444, 1.066, {
        style: 'leaded',
        seed: u * 31,
        cols: 3,
        rows: 6,
        skyRows: 0,
      })
    })
  }
}

function benetPorch(k: Kit, w: number) {
  const x = 0.21 * w
  k.at(x, 0, 0, 0, () => {
    // A dark glazed leaf behind the broad white reveal and stepped consoles.
    const leaf = '#20292b'
    k.box(0, 1.34, 0.024, 2.16, 2.86, 0.076, benetPaint)
    k.box(0, 1.116, 0.075, 0.975, 2.16, 0.071, leaf)
    for (let i = -1; i <= 1; i++)
      for (let j = 0; j < 4; j++)
        k.box(i * 0.28, 1.022 + j * 0.307, 0.113, 0.244, 0.278, 0.015, 'glass:#424e50')
    k.box(0, 0.535, 0.12, 0.77, 0.465, 0.04, '#293433')
    k.box(-0.37, 0.93, 0.144, 0.074, 0.145, 0.05, 'metal:#ab8b5c')
    k.box(0, 0.003, 0.242, 1.19, 0.226, 0.53, 'stone:#a39480')
    for (const s of [-1, 1]) {
      k.box(s * 0.917, 1.688, 0.24, 0.235, 2.184, 0.44, benetPaint)
      k.box(s * 0.917, 0.285, 0.24, 0.245, 0.65, 0.455, coat(benetBrick).tint)
      k.box(s * 0.84, 1.69, 0.46, 0.114, 2.12, 0.079, '#f4f1e5')
      for (let j = 0; j < 3; j++)
        k.box(s * 0.862, 2.638 + 0.093 * j, 0.44, 0.157 + j * 0.072, 0.094, 0.22 + j * 0.12, benetIron)
    }
    k.box(0, 2.532, 0.215, 1.89, 0.456, 0.35, benetPaint)
    k.box(0, 2.399, 0.41, 1.78, 0.101, 0.085, '#dad6ca')
    k.box(0, 2.93, 0.556, 2.708, 0.101, 1.185, benetIron)
    k.box(0, 2.995, 0.552, 2.779, 0.037, 1.22, 'metal:#6c7374')
    k.cyl(0, 2.597, 0.646, 0.014, 0.019, 0.578, benetIron, 6)
    k.ball(0, 2.277, 0.646, 0.078, 0.08, 0.078, 'light:#fff0ce')
  })
  for (const u of [x - 1.27, x + 1.208, w / 2 - 0.137]) {
    k.cyl(u, 1.405, 0.092, 0.042, 0.042, 3.23, benetIron, 7)
    for (const y of [0.8, 2.53]) k.cyl(u, y, 0.092, 0.056, 0.056, 0.071, benetIron, 7)
  }
  for (const u of [x + 0.953, w / 2 - 0.137]) {
    k.cyl(u, 4.094, 0.097, 0.047, 0.047, 2.295, benetIron, 7)
    k.rod(u, 5.203, 0.097, u, 5.312, 0.459, 0.048, benetIron, 7)
  }
  benetLights(k, 0.145 * w, 1, true)
  benetLights(k, 0.353 * w, 2)
}

export function benetFinial(k: Kit, x: number, y: number, z: number) {
  const clay = '#a4593d'
  k.box(x, y + 0.051, z, 0.426, 0.102, 0.426, clay)
  k.cyl(x, y + 0.158, z, 0.09, 0.17, 0.112, clay, 10)
  k.ball(x, y + 0.356, z, 0.172, 0.188, 0.172, clay)
}

function benetParapet(k: Kit, w: number) {
  const coping = coat('brick:#704d3e').tint
  for (const y of [2.519, 3.385]) k.box(0, y, 0.01, w + 0.19, y > 3 ? 0.117 : 0.192, 0.317, coping)
}

export const benet: House = {
  eaves: 5.7,
  wall: benetBrick,
  upper: roughcast,
  split: 3.1,
  cover: 'plain:#9a5a3c',
  trim: '#dcd8cd',
  band: 'brick:#774637',
  sill: 'stone:#c5b9a3',
  panes: [2, 3],
  usual: {
    step: 3.3,
    w: 1.6,
    lights: 2,
    rows: [
      [0.95, 1.4],
      [3.75, 1.35],
    ],
  },
  sides: {
    6: { high: 3.5, open: [] },
    7: { high: 3.5, open: [['w', 0.5, 0.9, 2.6, 1.6, 4]] },
    8: { high: 3.5, open: [] },
    10: {
      open: [
        ['w', 0.2, 0.95, 1.7, 1.5, 3],
        ['w', 0.42, 0.95, 1.7, 1.5, 3],
        ['w', 0.843, 1.426, 0.366, 0.793, 1],
        ['w', 0.2, 3.75, 1.5, 1.35, 2],
        ['w', 0.42, 3.75, 1.5, 1.35, 2],
      ],
      draw: benetPorch,
    },
    11: {
      open: [['w', 0.63, 3.508, 0.995, 1.303, 2]],
    },
    12: {
      high: 3.4,
      wall: benetBrick,
      open: [['w', 0.465, 1.308, 1.496, 0.982, 3]],
      draw: (k, w) => {
        benetParapet(k, w)
        benetFinial(k, w / 2 - 0.15, 3.445, -0.049)
      },
    },
    13: { high: 3.4, wall: benetBrick, open: [], draw: benetParapet },
    14: { open: [['w', 0.5, 3.75, 0.8, 1.35, 1]] },
    16: {
      open: [
        ['w', 0.5, 0.95, 1.6, 1.4, 2],
        ['w', 0.5, 3.75, 1.7, 1.35, 3],
      ],
    },
  },
  roofs: [
    { at: [-12.35, 1.19, 0.19, 12.53], eaves: 5.7, ridge: 11.1, hips: [5.7, 5.9], over: 0.39 },
    { at: [0, 10.7, -6.1, 4.9], eaves: 5.7, ridge: 9.2, hips: [3.6, 4.6], over: 0.5 },
    { at: [0.962, 6.543, 0, 7.452], eaves: 5.7, ridge: 8.4, turn: true, hips: [-1, 3], over: 0.5 },
  ],
  dormers: [
    { roof: 0, side: 1, at: 4.4, w: 2.1, h: 1.2, wall: 'zinc:#5c6166' },
    { roof: 0, side: 1, at: 8.62, w: 1.748, h: 1.12, up: 0.814, wall: 'zinc:#5c6166' },
  ],
  lids: [
    [3.3, 'felt:#5c5e60', [1.1, 3.3, 7.3], [5, 3.3, 7.3], [5, 3.3, 10.5], [1.1, 3.3, 10.5]],
    [3.5, 'felt:#5c5e60', 6, 7, 8, 9],
  ],
  inner: [
    [[-12.35, 6.9], [-12.35, 11.5], 3.5, 5.7, [['w', 0.5, 3.95, 1.5, 1.3, 2]]],
    [[1.1, 10.5], [1.1, 7.3], 3.3, 5.7],
    [[1.1, 7.32], [5, 7.32], 3.3, 5.7, [['w', 0.55, 3.9, 1.6, 1.25, 2]]],
  ],
  stacks: [
    [-9.6, 3.6, 12.4, 3, true],
    [8.4, -1, 11, 2],
  ],
  extra(k) {
    // Casements on the return hip, in front of the stepped brick stack.
    k.at(0.597, 0, 8.902, Math.PI / 2, () => {
      k.box(0, 6.848, -1.195, 2.624, 1.564, 2.39, 'zinc:#545961')
      k.box(0, 7.675, -1.089, 2.719, 0.134, 2.386, '#b6a897')
      k.box(0, 7.76, -1.091, 2.737, 0.051, 2.412, 'metal:#5d625f')
      opening(k, 0, 6.292, ['w', 0, 0, 2.412, 1.193, 4], { ...benet, panes: [1, 1] })
    })
    const brick = coat(benetBrick).tint
    k.at(-0.29, 0, 5.911, 0, () => {
      k.box(0, 8.29, 0, 1.075, 4.93, 0.867, brick)
      k.box(0, 10.951, 0, 0.961, 0.586, 0.762, brick)
      for (const y of [9.889, 10.416, 10.481, 11.25]) k.box(0, y, 0, 1.223, 0.093, 1.023, brick)
      for (const u of [-0.221, 0.221]) k.cyl(u, 11.344, 0, 0.096, 0.098, 0.156, '#a46145', 8)
    })
  },
}

const villa: House['usual'] = {
  step: 3.4,
  w: 1.5,
  lights: 2,
  rows: [
    [0.85, 1.5],
    [3.6, 1.35],
  ],
}
/** House east of Elterholm, with a long south range and a wing towards the drive. */
export const eight: House = {
  eaves: 5.4,
  wall: red,
  cover: brown,
  sill: 'stone:#d5cbb9',
  usual: villa,
  sides: {
    1: { high: 3.6 },
    2: { high: 3.6, open: [['p', 0.5, 0, 3.6, 2.3, 4]] },
    3: { high: 3.6 },
    4: {
      high: 3.6,
      open: [
        ['p', 0.3, 0, 2.4, 2.3, 3],
        ['w', 0.75, 0.9, 1.4, 1.3, 2],
      ],
    },
    5: { high: 3.9 },
    6: { high: 3.9 },
    7: { high: 3 },
    11: {
      open: [
        ['w', 0.1, 0.85, 1.5, 1.5, 2],
        ['w', 0.27, 0.85, 1.5, 1.5, 2],
        ['d', 0.43, 0, 1, 2.1],
        ['w', 0.6, 0.85, 1.9, 1.5, 3],
        ['w', 0.8, 0.85, 1.9, 1.5, 3],
        ['w', 0.1, 3.6, 1.5, 1.35, 2],
        ['w', 0.27, 3.6, 1.5, 1.35, 2],
        ['w', 0.43, 3.6, 0.9, 1.35, 1],
        ['w', 0.6, 3.6, 1.5, 1.35, 2],
        ['w', 0.8, 3.6, 1.5, 1.35, 2],
      ],
    },
  },
  roofs: [
    { at: [-22.6, 0, -0.3, 6.6], eaves: 5.4, ridge: 8.4, lights: [[], [['w', 0.5, 6, 1, 1, 2]]] },
    { at: [-7.7, -2.45, -5.4, 2], eaves: 5.2, ridge: 7.8, turn: true, hips: [0, -1] },
    { at: [-7.7, -2.7, -11.1, -5.4], eaves: 3.9, ridge: 6.2, turn: true, hips: [0, 0] },
    { at: [-16.9, -12.3, -5.35, 2], eaves: 5.4, ridge: 7.3, turn: true, hips: [0, -1] },
  ],
  lids: [
    [3.6, 'felt:#5c5e60', 2, 3, 4, 5],
    [0, brown, [-12.3, 2.9, -5.5], [-7.6, 2.9, -5.5], [-7.6, 4.9, -0.3], [-12.3, 4.9, -0.3]],
  ],
  inner: [
    [[-12.3, -5.33], [-16.9, -5.33], 3, 5.4, [['w', 0.5, 3.7, 1.5, 1.3, 2]]],
    [[-2.45, 0], [-2.45, -5.4], 3.6, 5.2, [['w', 0.5, 3.75, 1.4, 1.2, 2]]],
    [[-12.3, -0.3], [-12.3, -5.3], 3, 5.4],
  ],
  stacks: [
    [-9, 3.2, 10.2, 3, true],
    [-19.6, 3.2, 10, 2, true],
  ],
}

/** No. 16, white under a low tiled roof with projecting dormers. */
export const sixteen: House = {
  eaves: 5.2,
  wall: white,
  cover: 'plain:#7c4b3a',
  trim: '#e2ded2',
  usual: {
    step: 3.6,
    w: 1.9,
    lights: 3,
    rows: [
      [0.85, 1.4],
      [3.55, 1.2],
    ],
  },
  sides: {
    3: { open: [] },
    8: { high: 3.7 },
    9: { high: 2.6, open: [['g', 0.5, 0, 2.6, 2.1]] },
    10: { high: 2.6 },
    11: { high: 2.6 },
    12: { high: 2.6 },
  },
  roofs: [
    { at: [-14.6, 0.1, -7, 5], eaves: 5.2, ridge: 9.7, hips: [3.6, 3.2], over: 0.55 },
    { at: [-3, 2.7, -7.5, 0], eaves: 5.2, ridge: 8.2, hips: [-1, 3], over: 0.4 },
    { at: [-10.2, 1.8, -17.9, 0], eaves: 5.2, ridge: 9.4, turn: true, hips: [2.6, -1], over: 0.55 },
    { at: [-20, -13, -6.8, -4.5], eaves: 3.8, ridge: 5.5, hips: [0, -1] },
    { at: [-25, -18.7, -13.4, -4.5], eaves: 2.6, ridge: 4.7, turn: true, hips: [1.8, 1.8] },
  ],
  dormers: [
    { roof: 2, side: 1, at: 5, w: 1.9, h: 1, hat: [0.7, 0.9] },
    { roof: 2, side: 1, at: 9, w: 1.9, h: 1, hat: [0.7, 0.9] },
    { roof: 2, side: -1, at: 6, w: 1.9, h: 1, hat: [0.7, 0.9] },
    { roof: 0, side: 1, at: 5.4, w: 1.9, h: 1, hat: [0.7, 0.9] },
    { roof: 0, side: 1, at: 11, w: 1.9, h: 1, hat: [0.7, 0.9] },
  ],
  inner: [[[-18.7, -4.48], [-14.6, -4.48], 2.6, 3.8]],
  stacks: [
    [-4, -4.6, 11.3, 4],
    [-12.4, -1, 10.6, 2, true],
  ],
}

/** Willow House, a late house in the manner of the 1930s with two round bays. */
export const willow: House = {
  eaves: 6.1,
  wall: red,
  upper: white,
  split: 3,
  cover: tiles,
  usual: {
    step: 3.5,
    w: 1.9,
    lights: 3,
    rows: [
      [0.85, 1.4],
      [3.8, 1.3],
    ],
  },
  sides: {
    ...roundBay([0, 1, 2, 3, 4, 8, 9, 10, 11, 12, 13], [0.85, 1.5], [3.8, 1.35]),
    14: {
      open: [
        ['w', 0.2, 0.85, 1.9, 1.4, 3],
        ['d', 0.52, 0, 1, 2.1],
        ['w', 0.8, 0.85, 1.9, 1.4, 3],
        ['w', 0.2, 3.8, 1.9, 1.3, 3],
        ['w', 0.52, 3.8, 1, 1.3, 1],
        ['w', 0.8, 3.8, 1.9, 1.3, 3],
      ],
    },
    15: { high: 2.6 },
    16: { high: 2.6, open: [['g', 0.5, 0, 4.4, 2.1]] },
    17: {
      high: 2.6,
      open: [
        ['w', 0.12, 0.85, 1.9, 1.3, 3],
        ['w', 0.4, 0.85, 1.9, 1.3, 3],
        ['p', 0.62, 0, 2.6, 2.2, 4],
        ['w', 0.86, 0.85, 1.9, 1.3, 3],
      ],
    },
    18: {
      top: [
        [0, 2.6],
        [0.27, 4.1],
        [1, 4.1],
      ],
    },
  },
  roofs: [
    { at: [-10.9, -0.2, -5.2, 7.4], eaves: 6.1, ridge: 8.9, turn: true, hips: [3, 3.6], over: 0.5 },
    { at: [-10.9, -3, -11.9, 0], eaves: 6.1, ridge: 8.7, turn: true, hips: [2.6, -1], over: 0.5 },
    { at: [-25.4, -10.8, 4.3, 10.1], eaves: 2.6, ridge: 4.2, hips: [1.8, -1] },
  ],
  caps: [
    [[-10.4, 7.6, -11.3], 6.1, 8, 9, 10, 11, 12, 13, 14],
    [[0.2, 7.6, -2.6], 6.1, 0, 1, 2, 3, 4, 5],
  ],
  lids: [[0, tiles, [-11, 2.48, 10.45], [0.6, 2.48, 10.45], [0.3, 4.2, 7.4], [-11, 4.2, 7.4]]],
  inner: [
    [[-10.85, 3.8], [-10.85, 7.4], 2.6, 6.1],
    [[0.2, 7.4], [0, 0], 4.1, 6.1, [['w', 0.5, 4.3, 1.9, 1.2, 3]]],
    [
      [-10.9, 7.4],
      [-0.2, 7.4],
      3,
      6.1,
      [
        ['w', 0.3, 4.4, 1.6, 1.1, 3],
        ['w', 0.7, 4.4, 1.6, 1.1, 3],
      ],
    ],
  ],
  stacks: [[-8.8, 1, 10.6, 3, true]],
}

/** Long house of the 1990s behind Larmor Drive. */
export const larmor: House = {
  eaves: 6.5,
  wall: 'brick:#9a6a54',
  cover: brown,
  sill: red,
  usual: {
    step: 3.7,
    w: 1.5,
    lights: 2,
    rows: [
      [0.85, 1.4],
      [4, 1.25],
    ],
  },
  sides: {
    0: { high: 5.7 },
    1: {
      open: [
        ['w', 0.1, 0.85, 1.9, 1.4, 3],
        ['w', 0.28, 0.85, 1.9, 1.4, 3],
        ['d', 0.44, 0, 1, 2.1],
        ['p', 0.62, 0, 2.6, 2.2, 4],
        ['w', 0.86, 0.85, 1.9, 1.4, 3],
        ['w', 0.1, 4, 1.5, 1.25, 2],
        ['w', 0.28, 4, 1.5, 1.25, 2],
        ['w', 0.44, 4, 0.8, 1.25, 1],
        ['w', 0.62, 4, 1.5, 1.25, 2],
        ['w', 0.86, 4, 1.5, 1.25, 2],
      ],
    },
    4: { high: 5.4 },
    5: { high: 5.4 },
    6: { high: 5.4 },
    7: {
      top: [
        [0, 5.7],
        [1, 3.4],
      ],
    },
    8: { high: 3.4 },
    9: {
      top: [
        [0, 3.4],
        [0.82, 5.75],
        [1, 5.75],
      ],
    },
  },
  roofs: [
    { at: [-0.6, 24.1, -9.9, -2.1], eaves: 6.5, ridge: 9.1 },
    { at: [-0.6, 7.3, -11.65, -6], eaves: 5.4, ridge: 8, turn: true, hips: [0, -1] },
  ],
  lids: [[0, brown, [-3.7, 3.2, -7.5], [-0.6, 5.8, -7.5], [-0.6, 5.8, 0.2], [-3.7, 3.2, 0.2]]],
  inner: [[[-0.6, -9.9], [-0.6, -2.1], 3.4, 6.5]],
  stacks: [[12, -6, 10.8, 2, true]],
}
/** Garden building beside Fuller Way under one slope. */
export const studio: House = {
  eaves: 3.8,
  wall: 'plank:#6d5b47',
  cover: 'zinc:#5f666b',
  frame: '#33363a',
  usual: { step: 3, w: 1.6, lights: 2, rows: [[0.8, 1.6]] },
  sides: {
    0: { high: 6.4 },
    1: { high: 6.5 },
    2: {
      top: [
        [0, 6.5],
        [1, 3.7],
      ],
      open: [
        ['p', 0.4, 0, 3.6, 2.2, 4],
        ['w', 0.8, 0.8, 1.4, 1.5, 2],
      ],
    },
    3: { high: 3.65 },
    4: {
      top: [
        [0, 3.6],
        [1, 3.05],
      ],
    },
    5: { high: 3 },
    6: {
      top: [
        [0, 2.9],
        [1, 3.4],
      ],
    },
    7: { high: 3.4 },
    8: {
      top: [
        [0, 3.4],
        [1, 5.95],
      ],
      open: [],
    },
    9: {
      top: [
        [0, 5.95],
        [1, 6.4],
      ],
      open: [['p', 0.5, 0, 2.6, 2.2, 3]],
    },
  },
  roofs: [],
  lids: [
    [
      0,
      'zinc:#5f666b',
      [-0.9, 6.75, 5.2],
      [-0.8, 6.72, 1.7],
      [1.1, 6.13, -4.2],
      [10, 3.38, -1.6],
      [11.6, 2.88, 0.9],
      [11, 3.07, 4],
      [8.9, 3.72, 5.2],
    ],
  ],
}
