import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { footing, lights, onPlan, planOf } from '../regional/boathouseParts'
import {
  coat,
  flat,
  on,
  panel,
  roof,
  sheet,
  slope,
  stack,
  wall,
  type Light,
  type Look,
  type Point,
} from '../regional/defrevilleParts'
import { arch, downpipe } from '../regional/tenisonMasonry'
import { wallIvy } from '../regional/wallIvy'
import type { BuildingDetail } from './types'

// The front faces south-west across the Common. Three connected conservatories
// line the left side. The terrace stands over the river end of the kitchen.
// https://cambridgeconservatorycentre.co.uk/commercial/
const stone = 'portland:#e6dbc3',
  ivory = '#f4efe3',
  iron = 'enamel:#373941'
const brick = coat('gault:#ab9272'),
  slate = coat('slate:#565861')
const villa: Look = { brick, red: coat('gault:#c1aa88'), stone, frame: ivory }
const base = -0.29,
  eaves = 6.14,
  ridge = 9.07,
  left = 5.83,
  rear = 9.1,
  terrace = 3.25
const sash = (x: number, low: number, w = 1.06, h = 1.64): Light => ({
  x,
  low,
  w,
  top: low + h,
  head: 'stone',
  deep: 0.14,
})

function entrance(k: Kit, x: number, low: number) {
  const spring = low + 2.19
  const opening = { x, w: 1.18, sill: low, head: spring + 0.59, rise: 0.59 }
  arch(k, opening, 0.2, stone, 0.085)
  arch(k, opening, 0.044, ivory, 0.103)
  for (const s of [-1, 1]) {
    k.box(x + s * 0.69, low + 1.095, 0.035, 0.2, 2.19, 0.11, stone)
    k.box(x + s * 0.69, spring, 0.065, 0.26, 0.1, 0.16, ivory)
  }
  sheet(k, x - 0.59, x + 0.59, low, opening.head, -0.17, 'glass:#282e37')
  k.box(x, low + 1.095, -0.129, 1.18, 2.19, 0.08, '#223433')
  for (const s of [-1, 1]) {
    k.box(x + s * 0.26, low + 0.46, -0.085, 0.39, 0.64, 0.025, '#354746')
    k.box(x + s * 0.26, low + 1.47, -0.084, 0.39, 1.13, 0.023, 'glass:#3a4046')
  }
  k.box(x + 0.46, low + 0.9, -0.06, 0.066, 0.23, 0.065, 'metal:#c59b58')
  k.box(x, spring, -0.01, 1.18, 0.16, 0.17, ivory)
  k.sign(x, spring, 0.081, 1.15, 0.145, 'MIDSUMMER HOUSE', 'transparent', '#594d41', 0, {
    font: 'Georgia,serif',
    border: false,
    height: 0.75,
  })
  k.box(x, low - 0.012, 0, 1.57, 0.095, 0.39, 'stone:#aea594')
}

function front(k: Kit, right: Vec2, low: number) {
  const door = 11.28 - left
  const openings: Light[] = [
    { x: door, w: 1.18, low, top: low + 2.78, rise: 0.59, panes: 'open', deep: 0.17 },
    sash(door, 3.68, 1.19),
    sash(2.08, 3.61, 0.97),
    sash(3.24, 3.61, 0.97),
  ]
  // Shallow dressed stone bay and its castellated parapet.
  const l = right[0] - 2.52
  wall(k, [left, 0], right, eaves, villa, {
    base,
    lights: openings,
    more: () => {
      entrance(k, door, low)
      downpipe(k, right[0] - left - 0.2, eaves - 0.14, 0.12)
      wallIvy(
        k,
        548,
        [
          [0.05, 0.35],
          [0.94, 1.34],
          [1.16, 3.25],
          [3.72, 3.33],
          [4.5, 3.67],
          [1.35, 3.62],
          [1.25, 5.4],
          [0.3, 6.04],
        ],
        '#768137',
        { size: 0.56, each: 2 }
      )
    },
  })
  const a: Vec2 = [left + 1.15, 0],
    b: Vec2 = [left + 1.43, -0.195],
    c: Vec2 = [l - 0.24, -0.195],
    d: Vec2 = [l + 0.04, 0]
  const bay = { ...villa, brick: flat(stone) }
  const w = c[0] - b[0]
  const high = 2.95
  for (const [p, q] of [
    [a, b],
    [c, d],
  ])
    wall(k, p, q, high, bay, { base })
  wall(k, b, c, high, bay, {
    base,
    lights: [sash(w / 2, 0.73, 1.27, 1.74)],
    more: () => {
      for (const s of [-1, 1]) {
        k.box(w / 2 + s * 0.92, 1.6, -0.01, 0.29, 1.63, 0.042, 'glass:#3a4149')
        k.box(w / 2 + s * 0.92, 1.64, 0.023, 0.31, 0.065, 0.055, ivory)
      }
      k.box(w / 2, high, -0.09, w + 0.35, 0.17, 0.29, stone)
      for (let n = 0; n < 6; n++) k.box((w * n) / 5, high + 0.136, -0.04, 0.24, 0.19, 0.14, 'portland:#d9ceba')
      k.box(w / 2, 0.67, 0.01, w + 0.15, 0.12, 0.11, stone)
    },
  })
}

function attic(k: Kit, right: Vec2, back: Vec2) {
  const end = (a: Vec2, b: Vec2, openings: Light[]) => {
    const w = Math.hypot(b[0] - a[0], b[1] - a[1])
    wall(
      k,
      a,
      b,
      [
        [0, eaves],
        [w / 2, ridge],
        [w, eaves],
      ],
      villa,
      { base, lights: openings }
    )
  }
  end(right, back, [sash(2.64, 0.88), sash(5.92, 1.02, 0.9, 1.44), sash(2.64, 3.69), sash(6.07, 3.69)])
  end([left, rear], [left, 0], [sash(2.5, 4.08, 0.97, 1.21)])
  roof(k, {
    along: 'u',
    u: [left, back[0]],
    v: [0, rear],
    eaves,
    ridge,
    ends: ['gable', 'gable'],
    over: 0.21,
    verge: 0.13,
    cover: slate,
    board: iron,
  })
  const x = left + 2.65
  const gable: Vec2[] = [
    [0, 7.88],
    [0.89, 8.43],
    [1.78, 7.88],
  ]
  wall(k, [x - 0.89, 0.46], [x + 0.89, 0.46], gable, villa, {
    base: 6.25,
    lights: [sash(0.89, 6.5, 1.08, 1.14)],
  })
  for (const s of [-1, 1]) k.box(x + 0.854 * s, 7.06, -1.66, 0.072, 1.64, 2.4, 'slate:#898488')
  roof(k, {
    along: 'v',
    u: [x - 0.89, x + 0.89],
    v: [0.46, 3.8],
    eaves: 7.88,
    ridge: 8.43,
    ends: ['gable', 'plain'],
    verge: 0.15,
    over: 0.08,
    cover: slate,
    board: ivory,
  })
  stack(k, {
    u: [left - 0.09, left + 0.52],
    v: [1.3, 2.17],
    foot: 5.46,
    top: 9.43,
    brick,
    flare: 0.07,
    pots: 2,
    high: 0.43,
    tint: '#bd9367',
  })
}

// The three glazed roof hips look towards the bridge. Fit the eaves to the
// slight skew of the long outer wall, allowing just 14 cm for the cants.
function diningRoom(k: Kit, side: Vec2, depth: number) {
  const h = 2.64,
    high = 3.68
  const window = (a: Vec2, b: Vec2, n: number) => {
    on(k, a, b, (w) => {
      panel(k, 0, w, base, 0.67, 0, brick)
      lights(k, w / 2, 0.67, h, w, [n, 1], ivory, { z: -0.018, edge: 0.07, bar: 0.063, glass: 'glass:#596975' })
      k.box(w / 2, h - 0.03, 0, w, 0.17, 0.19, '#dad7c9')
      k.box(w / 2, 0.648, 0.02, w, 0.089, 0.12, stone)
    })
  }
  window([0, 0], [left, 0], 7)
  const edge = (v: number): Vec2 => [(side[0] * v) / side[1], v]
  const cover = flat('glass:#879eaf')
  for (let i = 0; i < 3; i++) {
    const f = (i * depth) / 3,
      t = ((i + 1) * depth) / 3,
      mid = (f + t) / 2
    const a = edge(f),
      b = edge(t)
    const p: Vec2 = [a[0] - 0.14, f + 0.66],
      q: Vec2 = [b[0] - 0.14, t - 0.66]
    window(b, q, 1)
    window(q, p, 3)
    window(p, a, 1)
    const l: Point = [a[0], h, -f],
      r: Point = [b[0], h, -t]
    const crown: Point = [1.59, high, -mid],
      end: Point = [left, high, -mid]
    const hip: Point[] = [l, [p[0], h, -p[1]], [q[0], h, -q[1]], r]
    for (let j = 1; j < hip.length; j++) slope(k, [hip[j - 1], hip[j], crown], cover)
    for (const [e, v] of [
      [l, f],
      [r, t],
    ] as const) {
      slope(k, [e, [left, h, -v], end, crown], cover)
      k.rod(...e, ...crown, 0.05, ivory, 5)
      for (let j = 1; j <= 4; j++) k.rod(1.59 + j, h, -v, 1.59 + j, high, -mid, 0.032, ivory, 5)
    }
    k.rod(...crown, ...end, 0.056, ivory, 6)
    if (i === 2) {
      const y = h + ((high - h) * (rear - f)) / (mid - f)
      wall(
        k,
        [left, rear],
        [left, t],
        [
          [0, y],
          [mid - rear, high],
          [t - rear, h],
        ],
        villa,
        { base }
      )
      wall(k, b, [left, t], terrace, villa, { base: h })
    }
  }
}

function kitchen(k: Kit, points: Vec2[], back: Vec2, side: Vec2) {
  const low: Light = { x: 1.84, w: 1.42, low: 1.56, top: 2.49, panes: [2, 1], head: 'brick' }
  const front: Vec2 = [left, rear]
  const deck: Vec2[] = [side, [left, side[1]], front, back, points[1], points[2], points[3]]
  wall(k, back, points[1], terrace, villa, { base, lights: [low, { ...low, x: 5.47 }] })
  wall(k, points[1], points[2], terrace, villa, { base, lights: [{ ...low, x: 2.04 }] })
  wall(k, points[2], points[3], terrace, villa, {
    base,
    lights: [
      { ...low, x: 1.59 },
      { ...low, x: 4.31 },
      { ...low, x: 6.83 },
    ],
  })
  wall(k, points[3], side, terrace, villa, { base, lights: [low] })
  wall(k, back, front, eaves, villa, {
    base: terrace - 0.04,
    lights: [sash(1.56, 3.67), sash(3.26, 3.67), sash(5.43, 3.28, 1.39, 2.28)],
  })
  const surface = flat('#87847c')
  const top = (p: Vec2): Point => [p[0], terrace, -p[1]]
  slope(k, deck.slice(1, 6).map(top), surface)
  slope(k, [top(side), top(deck[1]), top(points[2]), top(points[3])], surface)
  for (let i = 3; i < deck.length; i++)
    on(k, deck[i], deck[(i + 1) % deck.length], (w) => {
      k.box(w / 2, terrace - 0.042, -0.012, w, 0.145, 0.149, 'metal:#777870')
      sheet(k, 0, w, terrace, terrace + 0.94, -0.06, 'plateGlass:#acc3c7')
      k.box(w / 2, terrace + 0.94, -0.06, w, 0.048, 0.053, 'metal:#929595')
      const n = Math.ceil(w / 1.4)
      for (let j = 0; j < n; j++) k.box((j * w) / n, terrace + 0.49, -0.06, 0.044, 0.92, 0.044, 'metal:#939694')
    })
}

export default {
  id: 'w179837548',
  name: 'Midsummer House',
  view: [732.562, -891.014, 740.9, -897.35, 3.85],
  eaves,
  roofRise: ridge - eaves,
  wall: brick.tint,
  roof: slate.tint,
  mass(k, site) {
    const points = planOf(site, 4)
    const [right, river, , side] = points
    const depth = 11.85
    const back: Vec2 = [right[0] + ((river[0] - right[0]) * rear) / river[1], rear]
    onPlan(k, site, 4, 0, (grade) => {
      front(k, right, footing(grade, 11.28, 1.18))
      attic(k, right, back)
      diningRoom(k, side, depth)
      kitchen(k, points, back, [(side[0] * depth) / side[1], depth])
    })
    return true
  },
} satisfies BuildingDetail
