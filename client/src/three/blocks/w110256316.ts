import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  coat,
  flat,
  on,
  panel,
  roof,
  slope,
  wall,
  type Light,
  type Look,
  type Point,
} from '../regional/defrevilleParts'
import { lightBicycle } from '../regional/stEdmundsCycles'
import { downpipe, leaves } from '../regional/tenisonMasonry'
import { edging, glazing, mapGround, onFront, showroom } from '../regional/trafalgarParts'
import type { BuildingDetail } from './types'

// Townsends Light Blue Cycle Centre, 72 Chesterton Road. The front to
// Chesterton Road and the pale wall to the west follow a photograph of October
// 2026 (https://www.geograph.org.uk/photo/8438872). The splayed corner, the
// dormers and the workshop on Ferry Path follow photographs of June 2014
// (https://www.geograph.org.uk/photo/4020875) and May 2008
// (https://www.geograph.org.uk/photo/823295). Heights come from the
// Environment Agency survey of 2022. The rear gable and the walls to the car
// park behind it are an estimate.
const pale = coat('painted:#bfe2dc'),
  bright = coat('painted:#93dbe2'),
  black = '#2b2d2f'
const look = (brick = pale): Look => ({ brick, red: brick, stone: '#a5cfcb', frame: '#e9e8e0' })
const slates = coat('slate:#67625f')
const navy = '#141c33',
  letters = '#9fd3e6',
  blue = '#1d2f8c'
/** Corners of the plan along Chesterton Road. The splay runs to the corner with Ferry Path. */
const splay: [Vec2, Vec2] = [
  [-3.63, 5.37],
  [0, 0],
]
const east: [Vec2, Vec2] = [
  [1.75, 22.76],
  [-3.63, 5.37],
]
const west: [Vec2, Vec2] = [
  [8.51, 0],
  [8.94, 13.1],
]
const top = 3.3,
  deck = 2.9
/** The old house over the shop. */
const wide = 5.8,
  deep = 10.7,
  eaves = 4.75,
  ridge = 7.55
const pitch = (ridge - eaves) / (wide / 2)
const dormers = [2.1, 5.4, 8.8]
const half = 0.7,
  gablet = 5.35,
  apex = 6.22

const face = (v: number) => deep - v
function house(k: Kit) {
  const middle = wide / 2
  const gable: Vec2[] = [
    [0, eaves],
    [middle, ridge],
    [wide, eaves],
  ]
  wall(k, [0, 0], [wide, 0], gable, look(), {
    base: deck - 0.1,
    lights: [{ x: 2.6, w: 1, low: 3.85, top: 5.1, panes: 'open', head: 'none', deep: 0.16 }],
    more: () => {
      k.box(2.6, 4.48, -0.17, 1, 1.26, 0.02, pale.tint)
      // The crest of the shop hangs in the blind window.
      k.box(2.72, 4.5, 0.12, 0.62, 1.02, 0.05, navy)
      k.box(2.72, 4.5, 0.148, 0.52, 0.92, 0.006, letters)
      k.box(2.72, 4.5, 0.152, 0.49, 0.89, 0.006, navy)
      shield(k, 2.72, 4.52, 0.158)
      k.cyl(middle, 5.72, 0.06, 0.13, 0.13, 0.1, '#eef0ec', 10, Math.PI / 2)
    },
  })
  const tops: Vec2[] = [[0, eaves]]
  for (const v of dormers.slice().reverse()) {
    const x = face(v)
    tops.push(
      [x - half, eaves],
      [x - half + 0.004, gablet],
      [x, apex],
      [x + half - 0.004, gablet],
      [x + half, eaves]
    )
  }
  tops.push([deep, eaves])
  wall(k, [0, deep], [0, 0], tops, look(), {
    base: deck - 0.1,
    lights: dormers.map(
      (v): Light => ({ x: face(v), w: 0.86, low: 3.95, top: 5.02, panes: 'open', head: 'none', deep: 0.1 })
    ),
    more: (w) => {
      for (const v of dormers) {
        const x = face(v)
        glazing(k, x - 0.43, x + 0.43, 3.95, 5.02, -0.08, { rails: [4.72], bar: 0.07 })
      }
      k.cyl(w - 0.62, 4.3, 0.06, 0.13, 0.13, 0.1, '#eef0ec', 10, Math.PI / 2)
    },
  })
  wall(k, [wide, 0], [wide, deep], eaves, look(coat('painted:#cfe3de')), { base: deck - 0.1 })
  wall(k, [wide, deep], [0, deep], gable, look(), {
    base: deck - 0.1,
    lights: [{ x: middle, w: 1, low: 3.9, top: 5.1, panes: [2, 1], head: 'none' }],
  })
  // The slope to the west is whole. The other one is cut at the dormers.
  const over = 0.24
  const at = (u: number) => eaves + pitch * Math.min(u, wide - u)
  const P = (u: number, v: number): Point => [u, at(u), -v]
  const ends: Vec2 = [-0.1, deep + 0.1]
  slope(k, [P(wide + 0.12, ends[0]), P(wide + 0.12, ends[1]), P(middle, ends[1]), P(middle, ends[0])], slates)
  const cut = (gablet - eaves) / pitch
  let from = ends[0]
  for (const v of dormers) {
    const [l, r] = [v - half - 0.03, v + half + 0.03]
    slope(k, [P(-over, from), P(-over, l), P(middle, l), P(middle, from)], slates)
    slope(k, [P(cut, l), P(cut, r), P(middle, r), P(middle, l)], slates)
    from = r
    // Slate-hung cheeks and the little roof of the dormer.
    for (const s of [-1, 1]) {
      const c = v + s * half
      k.tri([0, eaves, -c], [cut, gablet, -c], [0, gablet, -c], '#4a4848')
      k.tri([0, eaves, -c], [0, gablet, -c], [cut, gablet, -c], '#4a4848')
      const back = (apex - eaves) / pitch
      const drop = (apex - gablet) / half
      const low = gablet - 0.12 * drop
      slope(
        k,
        [
          [-0.13, low, -(c + s * 0.12)],
          [cut - 0.1, low, -(c + s * 0.12)],
          [back, apex, -v],
          [-0.13, apex, -v],
        ],
        slates
      )
      edging(k, [-0.13, low - 0.02, -(c + s * 0.12)], [-0.13, apex - 0.02, -v], black, 0.035)
    }
  }
  slope(k, [P(-over, from), P(-over, ends[1]), P(middle, ends[1]), P(middle, from)], slates)
  for (const v of ends)
    for (const u of [-over, wide + 0.12])
      edging(k, [u, at(u) - 0.03, -v], [middle, ridge - 0.03, -v], black, 0.04)
  // Pale and dark slates among the grey ones, very plain to see in 2014.
  for (let i = 0; i < 260; i++) {
    const v = ends[0] + 0.25 + ((i * 0.61803) % 1) * (deep - 0.3),
      east = i % 5 < 3
    const course = Math.floor(((i * 0.75488) % 1) * 15) + 0.5
    const run = 0.12 + (course / 15) * (middle - 0.2)
    if (east && run < cut + 0.75 && dormers.some((d) => Math.abs(v - d) < half + 0.35)) continue
    const u = east ? run : wide - run
    k.box(
      u,
      at(u) + 0.008,
      -v,
      0.25,
      0.014,
      0.3,
      i % 4 ? '#8d8885' : '#4c4846',
      0,
      0,
      (east ? 1 : -1) * Math.atan(pitch)
    )
  }
  // A tile ridge in short lengths.
  const n = 24
  for (let i = 0; i < n; i++)
    k.box(
      middle,
      ridge + 0.02,
      -(ends[0] + ((i + 0.5) * (ends[1] - ends[0])) / n),
      0.2,
      0.09,
      (ends[1] - ends[0]) / n - 0.012,
      i % 3 ? '#6f6a66' : '#7d7671'
    )
}
/** Shield under a small coronet, too worn in the photographs to read. */
function shield(k: Kit, x: number, y: number, z: number) {
  const line: Vec2[] = [
    [-0.16, 0.16],
    [-0.16, -0.06],
    [0, -0.24],
    [0.16, -0.06],
    [0.16, 0.16],
  ]
  for (let i = 2; i < line.length; i++)
    k.tri(
      [x + line[0][0], y + line[0][1], z],
      [x + line[i - 1][0], y + line[i - 1][1], z],
      [x + line[i][0], y + line[i][1], z],
      letters
    )
  k.box(x, y + 0.02, z + 0.002, 0.045, 0.3, 0.004, navy)
  k.box(x, y + 0.03, z + 0.002, 0.28, 0.045, 0.004, navy)
  for (const s of [-1, 0, 1]) k.box(x + s * 0.1, y + 0.23, z, 0.05, 0.09, 0.004, letters)
}
/** Cyclist at the end of the fascia. */
function rider(k: Kit, x: number, y: number, z: number, s = 1) {
  const line = (a: Vec2, b: Vec2, r = 0.011) =>
    k.rod(x + a[0] * s, y + a[1] * s, z, x + b[0] * s, y + b[1] * s, z, r, letters, 4)
  for (const u of [-0.19, 0.19])
    for (let i = 0; i < 10; i++) {
      const at = (j: number): Vec2 => [
        u + 0.115 * Math.cos((j * Math.PI) / 5),
        -0.12 + 0.115 * Math.sin((j * Math.PI) / 5),
      ]
      line(at(i), at(i + 1), 0.008)
    }
  line([-0.19, -0.12], [-0.08, 0.05])
  line([-0.08, 0.05], [0.14, 0.04])
  line([0.19, -0.12], [0.13, 0.08])
  line([-0.08, 0.05], [0, -0.12])
  line([-0.08, 0.08], [0.07, 0.22], 0.024)
  line([0.05, 0.2], [0.14, 0.08], 0.014)
  line([-0.06, 0.07], [0.04, -0.02], 0.018)
  line([0.04, -0.02], [0, -0.14], 0.014)
  k.ball(x + 0.11 * s, y + 0.27 * s, z, 0.04, 0.04, 0.012, letters)
}

const lettering = {
  font: '"Cooper Black", Souvenir, "Bookman Old Style", Georgia, serif',
  weight: 800,
  border: false,
  pixelsPerMetre: 260,
}
/** Dark board with a pale frame all along the head of the shop. */
function fascia(k: Kit, l: number, r: number, base = 2.45, high = 0.8) {
  k.box((l + r) / 2, base + high / 2, 0.06, r - l, high, 0.12, navy)
  for (const y of [base + 0.025, base + high - 0.025])
    k.box((l + r) / 2, y, 0.128, r - l, 0.05, 0.02, '#8f979c')
  for (const x of [l + 0.025, r - 0.025]) k.box(x, base + high / 2, 0.127, 0.05, high, 0.02, '#8f979c')
  k.box((l + r) / 2, base + high + 0.03, 0.07, r - l + 0.02, 0.06, 0.18, black)
}
function shopWindow(k: Kit, l: number, r: number, posts: number[], frame: string, bikes: number[]) {
  const [low, head] = [0.32, 2.42]
  showroom(k, l, r, low, head, 1.9, '#4c4f50', 0.08)
  glazing(k, l, r, low, head, -0.07, { posts, frame, bar: 0.06, glass: 'plateGlass:#a1b7be' })
  bikes.forEach((x, i) =>
    k.at(x, low + 0.02, -0.55 - (i % 2) * 0.5, i % 2 ? Math.PI : 0.1, () =>
      lightBicycle(k, Math.round(x * 7) + i)
    )
  )
  // Rails of jerseys and spare wheels on the back wall.
  for (let x = l + 0.35; x < r - 0.3; x += 0.42) {
    const cloth = ['#7c4644', '#b3b26a', '#4a6180', '#bfc0ba', '#5f7564'][Math.floor(x * 5) % 5]
    k.box(x, 1.72, -1.82, 0.25, 0.5, 0.05, cloth)
    for (const s of [-1, 1]) k.box(x + s * 0.15, 1.86, -1.82, 0.1, 0.22, 0.05, cloth, 0, 0, s * 0.45)
  }
  k.box((l + r) / 2, 2.02, -1.82, r - l - 0.3, 0.025, 0.025, 'metal:#b9bcbc')
}
const shopLight = (l: number, r: number, low = 0.32, head = 2.42): Light => ({
  x: (l + r) / 2,
  w: r - l,
  low,
  top: head,
  panes: 'open',
  head: 'none',
  deep: 0.08,
})
const plinth = (k: Kit, l: number, r: number) => k.box((l + r) / 2, 0.02, 0.012, r - l, 0.34, 0.04, black)

function shop(k: Kit) {
  // Toward Chesterton Road.
  wall(k, [0, 0], [8.51, 0], top, look(), {
    base: -0.3,
    lights: [shopLight(1.03, 3.55), shopLight(4.29, 5.06, 0.03), shopLight(5.5, 7.8)],
    more: (w) => {
      shopWindow(k, 1.03, 3.55, [2.3], '#232c6b', [1.75, 2.7])
      shopWindow(k, 5.5, 7.8, [6.6], blue, [6.1, 7.1])
      showroom(k, 4.29, 5.06, 0.03, 2.42, 1.9, '#3a3c3d', 0.08)
      for (const x of [4.31, 5.04]) k.box(x, 1.22, -0.02, 0.07, 2.4, 0.12, '#232c6b')
      // The shop door stands open against the side of the passage.
      k.at(4.36, 0, -0.45, -Math.PI / 2 + 0.12, () => {
        k.box(0, 1.1, 0, 0.8, 2.1, 0.04, '#232c6b')
        k.box(0, 1.35, 0, 0.58, 1.3, 0.05, 'glass:#354153')
      })
      k.box(3.92, 1.55, 0.09, 0.4, 0.3, 0.18, black)
      for (const [a, b] of [
        [0, 4.29],
        [5.06, w],
      ])
        plinth(k, a, b)
      fascia(k, 0, w)
      for (const [y, line] of [
        [2.97, 'Serving Cyclists'],
        [2.72, 'since 1895'],
      ] as const)
        k.sign(1.15, y, 0.124, 1.3, 0.24, line, navy, letters, 0, { ...lettering, height: 0.72 })
      shield(k, 0.28, 2.86, 0.126)
      k.sign(4.62, 2.85, 0.124, 5.4, 0.5, 'Townsends Light Blue Cycle Centre', navy, letters, 0, {
        ...lettering,
        height: 0.66,
      })
      rider(k, 7.95, 2.84, 0.13, 1.05)
    },
  })
  // The splayed corner has two wide windows.
  wall(k, ...splay, top, look(), {
    base: -0.3,
    lights: [shopLight(0.71, 3.15), shopLight(3.35, 5.73)],
    more: (w) => {
      shopWindow(k, 0.71, 3.15, [1.95], '#d5d9d8', [1.35, 2.5])
      shopWindow(k, 3.35, 5.73, [4.5], '#d5d9d8', [3.95, 5.1])
      plinth(k, 0, w)
      fascia(k, 0, w)
      shield(k, 0.42, 2.86, 0.126)
      k.sign(3.4, 2.85, 0.124, 5, 0.56, 'Light Blue Cycle Centre', navy, letters, 0, {
        ...lettering,
        height: 0.8,
      })
    },
  })
  // Workshop and side door on Ferry Path.
  const workshop: Light[] = [
    [0.33, 2.76],
    [3.3, 5.85],
  ].map(([a, b]) => shopLight(a, b, 1.3, 2.85))
  wall(
    k,
    ...east,
    [
      [0, 3],
      [9.3, 3],
      [9.304, top],
      [18.204, top],
    ],
    look(),
    {
      base: -0.3,
      lights: [...workshop, shopLight(9.95, 11.05, 0.04, 2.3), shopLight(12.4, 17.4)],
      more: (w) => {
        for (const l of [0.33, 3.3]) {
          const r = l === 0.33 ? 2.76 : 5.85
          const each = (r - l) / 3
          glazing(k, l, r, 1.3, 2.85, -0.07, { posts: [l + each, l + 2 * each], rails: [2.2], bar: 0.07 })
          k.box((l + r) / 2, 1.24, 0.05, r - l + 0.2, 0.11, 0.2, '#d9ebe6')
          // Top lights tilt out in the middle.
          for (const i of [1, 2])
            k.at(l + (i - 0.5) * each, 2.79, 0, 0, () => {
              k.box(0, -0.25, 0.17, each - 0.1, 0.56, 0.035, '#f0f0ea', -0.62)
              k.box(0, -0.245, 0.185, each - 0.24, 0.42, 0.03, 'glass:#5a6a73', -0.62)
            })
        }
        downpipe(k, 2.98, 2.9, 0.05, '#7fb1ab')
        plinth(k, 0, w)
        k.at(10.5, 0, 0, 0, () => {
          k.box(0, 1.17, -0.06, 1.1, 2.26, 0.05, blue)
          leaves(k, 0, 0.05, 1.02, 2.2, -0.02, 2, blue, [
            [0.12, 0.9, false],
            [1.05, 2.02, true],
          ])
        })
        k.box(11.7, 1.55, 0.02, 0.24, 0.34, 0.03, '#e9e6dc')
        shopWindow(k, 12.4, 17.4, [13.65, 14.9, 16.15], '#d5d9d8', [13, 14.3, 15.6, 16.8])
        fascia(k, 5.98, w, 2.45, 0.8)
        k.box(6.35, 2.85, 0.13, 0.05, 0.42, 0.012, letters, 0, 0, 0.6)
        k.sign(8.3, 2.85, 0.124, 3.1, 0.5, 'Service & Repairs', navy, letters, 0, { ...lettering, height: 0.7 })
        k.sign(14.4, 2.85, 0.124, 2.4, 0.5, 'Townsends', navy, letters, 0, { ...lettering, height: 0.74 })
        rider(k, w - 0.6, 2.84, 0.13, 1.05)
      },
    }
  )
  // The brighter wall toward the car park of the flats next door.
  wall(k, ...west, top, look(bright), {
    base: -0.3,
    lights: [1.4, 3.4, 5.4, 7.4].map(
      (x): Light => ({ x, w: 0.96, low: 1.55, top: 2.35, panes: 'open', head: 'none' })
    ),
    more: (w) => {
      for (const x of [1.4, 3.4, 5.4, 7.4]) {
        glazing(k, x - 0.48, x + 0.48, 1.55, 2.35, -0.08, {
          posts: [x - 0.24, x, x + 0.24],
          rails: [1.82, 2.08],
          bar: 0.03,
          frame: '#dcd9cc',
        })
        k.box(x, 1.5, 0.04, 1.1, 0.09, 0.14, bright.tint)
      }
      k.box(w / 2, top + 0.02, 0.02, w, 0.07, 0.14, black)
      k.box(10.6, 1.12, -0.02, 0.95, 2.16, 0.06, '#5fb3bd')
    },
  })
}

/** Workshop under a pale metal roof, and flat roofs over the rest. */
function behind(k: Kit) {
  const metal = flat('metal:#c9cccb')
  const P = (u: number, v: number): Point => [u, deck - 0.02, -v]
  const back = east[0]
  for (const [a, b] of [
    [
      [-3.63, 5.37],
      [0, 0],
    ],
    [
      [0, 0],
      [8.51, 0],
    ],
    [
      [8.51, 0],
      [8.94, 13.1],
    ],
    [
      [8.94, 13.1],
      [10.19, 20.25],
    ],
  ] as [Vec2, Vec2][])
    slope(k, [P(...back), P(...a), P(...b)], flat('#77797a'))
  // The insides of the parapets, seen from the upper windows.
  for (const [a, b] of [
    splay,
    [
      [0, 0],
      [8.51, 0],
    ],
    west,
  ] as [Vec2, Vec2][])
    on(k, b, a, (w) => {
      panel(k, 0, w, deck - 0.05, top, 0.14, coat('render:#b9bcb8'))
      k.box(w / 2, top + 0.02, 0.05, w, 0.06, 0.26, black)
    })
  wall(k, west[1], [10.19, 20.25], 2.95, look(bright), {
    base: -0.3,
    more: (w) => k.box(w / 2, 2.98, 0, w + 0.05, 0.07, 0.16, black),
  })
  on(k, ...east, () => {
    const [long, back, crown] = [9.3, 7.2, 3.2]
    const high = 4.4
    const range = {
      u: [0, long] as Vec2,
      v: [0, back] as Vec2,
      along: 'u' as const,
      at: crown,
      eaves: [3, deck] as Vec2,
      ridge: high,
      ends: ['gable', 'gable'] as ['gable', 'gable'],
      over: [0.02, 0.02] as Vec2,
      gutter: false as const,
      verge: 0.05,
      cover: metal,
      board: '#8f9494',
    }
    roof(k, range)
    // The gutter stops at the board of the shop.
    k.box(2.97, 2.95, 0.07, 5.9, 0.11, 0.12, '#6f7475')
    // Seams of the metal sheets.
    for (let x = 0.6; x < long; x += 0.9) {
      k.rod(x, 3.01, 0.02, x, high + 0.015, -crown, 0.02, '#aeb2b1', 4)
      k.rod(x, high + 0.015, -crown, x, deck + 0.02, -back, 0.02, '#aeb2b1', 4)
    }
    // The end toward the pub is bare stock brick, the other one is painted.
    const stock: Look = { ...look(coat('gault:#ab9c78')), stone: '#b5ab95', frame: '#dedbd0' }
    const ends: Vec2[] = [
      [0, deck],
      [8.8 - back, deck],
      [8.8 - crown, high],
      [8.8, 3],
    ]
    wall(k, [0, 8.8], [0, 0], ends, stock, {
      base: -0.3,
      lights: [
        { x: 2.1, w: 0.95, low: 0.04, top: 2.1, panes: 'open', deep: 0.1 },
        { x: 5.4, w: 1.2, low: 1.2, top: 2.2, panes: [2, 1] },
      ],
      more: () => leaves(k, 2.1, 0.04, 0.93, 2.04, -0.08, 1, '#3d5f66', [[0.2, 1.85, false]]),
    })
    on(k, [long, 0], [long, back], (w) => {
      k.tri([0, 3, 0], [w, deck, 0], [crown, high, 0], pale.tint)
      k.box(crown - 0.6, 3.7, 0.03, 0.1, 0.24, 0.03, '#d8b53c')
    })
  })
  // Vents and a plant box on the flat roof.
  k.box(6.9, 3.3, -14.2, 1.3, 0.75, 0.9, 'metal:#a5a9aa')
  k.cyl(4.6, 3.2, -13.4, 0.14, 0.14, 0.6, 'metal:#a5a9aa', 8)
  k.box(7.3, 3, -4.6, 0.9, 0.2, 2.2, '#dcdcd6')
  k.box(7.3, 3.12, -4.6, 0.74, 0.05, 2.04, 'glass:#8297a1')
}

const model: BuildingDetail = {
  id: 'w110256316',
  name: 'Townsends Light Blue Cycle Centre',
  view: [722.5, -1198.5, 711.4, -1188.6, 3.4],
  wall: pale.tint,
  roof: slates.tint,
  eaves,
  mass(k) {
    onFront(k, 'cycles', () => {
      house(k)
      shop(k)
      behind(k)
    })
    if (k.scope === 'building') return true
    // Tarmac from the walls to both pavements, and over the tip between the two roads.
    const tarmac = 'asphalt:#a3a19d'
    mapGround(
      k,
      [
        [714.6, -1168.6],
        [719.2, -1168.6],
        [719.2, -1188],
        [714.4, -1187.4],
      ],
      tarmac
    )
    mapGround(
      k,
      [
        [714.4, -1187.4],
        [719.3, -1188],
        [719.3, -1197.5],
        [717.3, -1200.5],
        [714, -1201.2],
        [711.5, -1200.5],
        [709.3, -1191.4],
      ],
      tarmac
    )
    mapGround(
      k,
      [
        [709.3, -1191.4],
        [711.5, -1200.3],
        [699.5, -1195.8],
        [696.6, -1194.6],
        [701.2, -1188.8],
      ],
      tarmac
    )
    return true
  },
}
export default model
