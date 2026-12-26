import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat, dim, flat, on, panel, rooflight, slope, type Point } from '../regional/defrevilleParts'
import { beam, glazing, grounds, lining, onSite, planks } from '../regional/kimberleyCornerParts'
import { hartPosts, hartStands, hartWalls } from '../regional/kimberleyCorners'
import { cut, reveal, ring, type Hole } from '../regional/tenisonMasonry'
import type { BuildingDetail } from './types'

// 92 Kimberley Road by the architect John Hart, 1989 to 1995: a long low roof over buff
// brick, with timber rafters showing above glazed walls round a small court.
// Street side in 2000: http://www.cambridge2000.com/cambridge2000/html/0009/P9142534.html
// Street side and court: https://www.rightmove.co.uk/properties/173518481 (agent's
// photographs, online on 25 December 2026).
// Roof heights follow the height survey of 2019. The east and north walls are estimates
// from planning report 18/1805/FUL, which names high windows and one low one there.
//
// `q` is the distance west of the east wall and `p` runs north along the ridge.
const at = (q: number, p: number): Vec2 => [-q, p]
const over = (q: number, p: number, y: number): Point => [-q, y, -p]
const crown = 3,
  ridge = 4.8
/** Height of the roof above a place. It falls to both sides of the ridge. */
const roofAt = (q: number) => ridge - (q < crown ? (crown - q) * 0.36 : (q - crown) * 0.31)

const brick = coat('gault:#c9ac79'),
  tiles = coat('concrete:#6a6058'),
  engineering = '#3f434c'
const timber = '#b0713a',
  pale = '#c39a68',
  black = '#25272b',
  red = '#a8322b',
  blue = '#2a3a78',
  glass = 'glass:#35424a'
/** Walls run down into the ground, which falls towards the street. */
const foot = -0.3
/** Corners of the south face: west and east. */
const west = hartWalls.west,
  east = at(0, 0)
const long = Math.hypot(6.92, 3.61)
/** Distance from the east wall at a point along the south face, from its west corner. */
const along = (s: number) => 6.92 * (1 - s / long)

type Opening = Hole & { rails?: number[]; posts?: number[] }
/** Brick wall under the roof, with black windows set in it. */
function masonry(k: Kit, outline: Vec2[], windows: Opening[] = [], z = 0) {
  cut(
    k,
    outline,
    windows.map((w) => ring(w)),
    brick.tint,
    z,
    brick.gain
  )
  for (const w of windows) {
    reveal(k, ring(w), z, z - 0.13, brick.tint, engineering, brick.gain)
    glazing(k, ring(w), z - 0.1, { frame: black, glass, rails: w.rails, posts: w.posts })
    k.box(w.x, w.sill - 0.03, z + 0.02, w.w + 0.12, 0.06, 0.16, engineering)
  }
}

function southFace(k: Kit) {
  on(k, west, east, () => {
    const under = (s: number) => roofAt(along(s)) - 0.16
    // Gable end up to the ridge, with one small window.
    const edge = 4.38,
      top = long * (1 - crown / 6.92)
    masonry(
      k,
      [
        [edge, foot],
        [long, foot],
        [long, under(long)],
        [Math.max(edge, top), under(top)],
        [edge, under(edge)],
      ],
      [{ x: 7.02, w: 0.78, sill: 1.72, head: 2.66 }]
    )
    // Its west return beside the tall window.
    k.at(edge, 0, 0, -Math.PI / 2, () => panel(k, -0.4, 0, foot, under(edge), 0, brick))
    k.at(0, 0, -0.36, 0, () => {
      const [a, b] = [3.3, edge]
      panel(k, a, b, foot, 1.17, 0, brick)
      k.box((a + b) / 2, 1.18, 0.06, b - a, 0.07, 0.24, engineering)
      glazing(
        k,
        [
          [a, 1.2],
          [b, 1.2],
          [b, under(b) - 0.12],
          [a, under(a) - 0.12],
        ],
        -0.02,
        { frame: black, glass, rails: [1.84, 2.7], bar: 0.085 }
      )
    })
    // Brick panel with a strip of glass under the rafters.
    const [c, d] = [1.86, 3.3]
    masonry(k, [
      [c, foot],
      [d, foot],
      [d, 3.05],
      [c, 3.05],
    ])
    k.at(d, 0, 0, Math.PI / 2, () => panel(k, 0, 0.4, foot, 3.05, 0, brick))
    k.at(c, 0, 0, -Math.PI / 2, () => panel(k, -0.5, 0, foot, 3.05, 0, brick))
    k.box((c + d) / 2, 3.07, -0.1, d - c + 0.03, 0.05, 0.26, engineering)
    glazing(
      k,
      [
        [c, 3.1],
        [d, 3.1],
        [d, under(d) - 0.14],
        [c, under(c) - 0.14],
      ],
      -0.12,
      { frame: black, glass, bar: 0.075 }
    )
    // Narrow glass from floor to roof between the panel and the brick box.
    glazing(
      k,
      [
        [1.42, 0.1],
        [c, 0.1],
        [c, under(c) - 0.14],
        [1.42, under(1.42) - 0.14],
      ],
      -0.42,
      { frame: black, glass, rails: [1.2, 2.5], bar: 0.07 }
    )
    // Timber posts between the panes and the ends of the beams.
    for (const s of [1.86, 3.32]) k.box(s, (3.05 + under(s)) / 2, -0.1, 0.13, under(s) - 3.05, 0.16, timber)
    for (const s of [1.2, 2.4, 3.9, 4.6]) k.box(s, under(s) - 0.1, 0.16, 0.16, 0.2, 0.72, timber)
  })
}

/** Brick box beside the door, with glass on top of it up to the roof. */
function entrance(k: Kit) {
  const box = { ...hartWalls.box, top: 2.43 }
  const faces: [Vec2, Vec2][] = [
    [at(box.q, box.north), at(box.q, box.south)],
    [at(box.q, box.south), at(4.7, box.south)],
  ]
  for (const [a, b] of faces)
    on(k, a, b, (l) => {
      panel(k, 0, l, foot, box.top, 0, brick)
      k.box(l / 2, box.top + 0.03, -0.1, l + 0.04, 0.07, 0.26, engineering)
    })
  slope(
    k,
    [
      over(box.q, box.south, box.top),
      over(4.7, box.south, box.top),
      over(4.7, box.north, box.top),
      over(box.q, box.north, box.top),
    ],
    flat(engineering)
  )
  on(k, at(box.q - 0.14, box.south + 0.12), at(4.75, box.south + 0.12), (l) =>
    glazing(
      k,
      [
        [0, box.top + 0.06],
        [l, box.top + 0.06],
        [l, roofAt(4.75) - 0.28],
        [0, roofAt(box.q) - 0.28],
      ],
      0,
      { frame: black, glass }
    )
  )
  // Door wall, from the court to the box.
  const q = hartWalls.door
  on(k, at(q, 7.6), at(q, box.south + 0.12), (l) => {
    const top = roofAt(q) - 0.26,
      brickEnd = 1.34
    panel(k, 0, brickEnd, foot, 2.92, 0, brick)
    k.at(brickEnd, 0, 0, Math.PI / 2, () => panel(k, 0, 0.2, foot, 2.92, 0, brick))
    // Clerestory along the whole wall.
    glazing(
      k,
      [
        [0, 2.92],
        [l, 2.92],
        [l, top],
        [0, top],
      ],
      -0.05,
      { frame: black, glass, posts: [1.38, 2.62, 3.4], bar: 0.08 }
    )
    // Side light and transom round the door of red boards.
    const [a, b] = [1.42, 2.96]
    glazing(
      k,
      [
        [a, 0.05],
        [b + 0.42, 0.05],
        [b + 0.42, 2.93],
        [a, 2.93],
      ],
      -0.08,
      { frame: black, glass, rails: [2.47], posts: [1.93, b], bar: 0.07 }
    )
    planks(k, [1.98, b - 0.05], [0.06, 2.42], -0.03, red, { up: false, pitch: 0.24, joint: 0.016, dark: 0.6 })
    k.box(b - 0.14, 1.08, 0, 0.035, 0.3, 0.05, '#c7c9c8')
    k.box(2.44, 0.02, 0.24, 1.2, 0.1, 0.6, '#8f8a80')
  })
  on(k, at(4.5, 7.6), at(q, 7.6), (l) => {
    panel(k, 0, l, foot, 2.92, 0, brick)
    glazing(
      k,
      [
        [0, 2.92],
        [l, 2.92],
        [l, roofAt(q) - 0.26],
        [0, roofAt(4.5) - 0.26],
      ],
      -0.05,
      { frame: black, glass }
    )
  })
}

function court(k: Kit) {
  // The living room opens to a timber deck between two brick piers.
  const { q, from, to } = hartWalls.room,
    top = roofAt(q) - 0.26
  on(k, at(q, to), at(q, from), (l) => {
    const [a, b] = [1.35, 4.25],
      head = 2.12
    for (const [x0, x1] of [
      [0, a],
      [b, l],
    ])
      panel(k, x0, x1, foot, 2.78, 0, brick)
    planks(k, [a, b], [head, 2.78], -0.04, '#34363a', { up: false, pitch: 0.16, dark: 0.7 })
    for (const [x0, x1, z] of [
      [a, a + 0.78, -0.04],
      [a + 0.78, b - 0.78, -0.12],
      [b - 0.78, b, -0.04],
    ])
      glazing(
        k,
        [
          [x0, 0.36],
          [x1, 0.36],
          [x1, head],
          [x0, head],
        ],
        z,
        { frame: black, glass, bar: 0.075 }
      )
    glazing(
      k,
      [
        [0, 2.78],
        [l, 2.78],
        [l, top],
        [0, top],
      ],
      -0.05,
      { frame: black, glass, posts: [1.02, 1.95, 3.35, 4.3], bar: 0.075 }
    )
    k.box((a + b) / 2, 0.17, -0.06, b - a, 0.38, 0.24, '#34363a')
    // Deck with a stone step, and the timber beam in front of the glass.
    k.box(l / 2, 0.29, 0.95, l - 0.3, 0.06, 1.8, '#8a5038')
    for (let i = 1; i < 12; i++) k.box(l / 2, 0.323, 0.05 + i * 0.15, l - 0.3, 0.004, 0.012, '#4c2b20')
    k.box(l / 2, 0.14, 1.8, l - 0.3, 0.24, 0.05, '#6d3f2d')
    k.box(l / 2, 0.1, 2.12, 1.3, 0.2, 0.42, '#b9ad95')
    k.box(l / 2, 2.9, 1.15, l + 0.2, 0.13, 0.08, timber)
    for (const x of [1.35, 4.2]) {
      k.box(x, 3.3, 1.15, 0.09, 0.86, 0.09, timber)
      k.box(x, 2.9, 0.6, 0.07, 0.12, 1.1, timber)
    }
  })
  // South side of the north range, from its garage door to the living room.
  const p = to,
    end = hartWalls.garage
  on(k, at(end, p), at(q, p), (l) => {
    const under = (x: number) => roofAt(end - x) - 0.18
    const doorEnd = 2.95,
      door = 2.02
    panel(k, 0, 0.3, foot, under(0), 0, brick)
    planks(k, [0.3, doorEnd], [0.02, door], -0.12, '#9c3a30', {
      up: false,
      pitch: 0.2,
      joint: 0.016,
      dark: 0.62,
    })
    k.box((0.3 + doorEnd) / 2, door + 0.09, -0.05, doorEnd - 0.3, 0.18, 0.12, timber)
    for (let i = 0; i < 6; i++) k.ball(0.55 + i * 0.44, door + 0.09, 0.02, 0.028, 0.028, 0.02, '#7d8286')
    // A triangle of glass over the door, where the roof has climbed clear of it.
    const from = end - (crown + (ridge - 0.18 - door - 0.2) / 0.31)
    glazing(
      k,
      [
        [from, door + 0.18],
        [doorEnd, door + 0.18],
        [doorEnd, under(doorEnd) - 0.04],
      ],
      -0.1,
      { frame: black, glass, posts: [1.75, 2.35], bar: 0.05 }
    )
    const windows: Opening = { x: 4.76, w: 1.4, sill: 0.92, head: 3.06, rails: [1.78] }
    masonry(
      k,
      [
        [doorEnd, foot],
        [l, foot],
        [l, under(l)],
        [doorEnd, under(doorEnd)],
      ],
      [windows]
    )
    // Dark round plaque on the brick.
    k.at(3.5, 2.42, 0.02, 0, () => {
      k.ball(0, 0, 0, 0.17, 0.17, 0.025, '#3c3a37')
      k.ball(0, 0, 0.012, 0.12, 0.12, 0.022, '#6d6a63')
    })
  })
}

function outerWalls(k: Kit) {
  const { north: n, far: w } = hartWalls
  on(k, at(w, n + 0.3), at(w + 0.15, 12.75), (l) => panel(k, 0, l, foot, roofAt(w) - 0.14, 0, brick))
  on(k, at(0, n), at(w, n + 0.3), (l) => {
    const t = (q: number) => (q / w) * l
    const under = (q: number) => roofAt(q) - 0.16
    masonry(
      k,
      [
        [0, foot],
        [l, foot],
        [l, under(w)],
        [t(crown), under(crown)],
        [0, under(0)],
      ],
      [
        { x: 1.9, w: 1.5, sill: 2.5, head: 3.3, posts: [1.9] },
        { x: 5.2, w: 1.5, sill: 2.2, head: 3, posts: [5.2] },
        { x: 8.4, w: 0.9, sill: 1.1, head: 2.1 },
      ]
    )
  })
  on(k, at(0, 0), at(0, n), (l) => {
    const top = roofAt(0) - 0.16
    masonry(
      k,
      [
        [0, foot],
        [l, foot],
        [l, top],
        [0, top],
      ],
      [
        { x: 3.2, w: 1.7, sill: 2.5, head: 3.15, posts: [3.2] },
        { x: 7, w: 1.7, sill: 2.5, head: 3.15, posts: [7] },
        { x: 10.6, w: 1.7, sill: 2.5, head: 3.15, posts: [10.6] },
        { x: 14.6, w: 1.2, sill: 0.95, head: 2.2, posts: [14.6] },
      ]
    )
  })
}

function roofs(k: Kit) {
  // The south edge runs parallel to the slanting face, half a metre in front of it.
  const south = (q: number) => q * 0.5217 - 0.6
  const eastEdge = -0.42,
    eave = 6.16,
    arm = 11.98,
    n = 18.45
  const plane = (points: Vec2[], drop = 0) => points.map(([q, p]) => over(q, p, roofAt(q) - drop))
  const eastSlope: Vec2[] = [
    [eastEdge, south(eastEdge)],
    [crown, south(crown)],
    [crown, n - 0.1],
    [eastEdge, n - 0.25],
  ]
  const main: Vec2[] = [
    [crown, south(crown)],
    [eave, south(eave)],
    [eave, 12.3],
    [crown, 12.3],
  ]
  const range: Vec2[] = [
    [crown, 12.3],
    [arm, 12.3],
    [arm, n + 0.2],
    [crown, n - 0.1],
  ]
  for (const part of [eastSlope, main, range]) {
    slope(k, plane(part), tiles)
    lining(k, plane(part, 0.13), '#a98a62')
  }
  k.box(-crown, ridge + 0.03, -(south(crown) + n) / 2, 0.24, 0.07, n - south(crown), dim('#6a6058', 0.8))
  // Verges and eaves: a deep timber board below a grey metal trim.
  const edges: [Vec2, Vec2][] = [
    [
      [eastEdge, south(eastEdge)],
      [crown, south(crown)],
    ],
    [
      [crown, south(crown)],
      [eave, south(eave)],
    ],
    [
      [eave, 12.3],
      [arm, 12.3],
    ],
    [
      [crown, n - 0.1],
      [arm, n + 0.2],
    ],
    [
      [eastEdge, n - 0.25],
      [crown, n - 0.1],
    ],
  ]
  const lift = ([q, p]: Vec2, by: number) => over(q, p, roofAt(q) + by)
  for (const [a, b] of edges) {
    beam(k, lift(a, -0.15), lift(b, -0.15), 0.21, 0.055, timber)
    beam(k, lift(a, -0.01), lift(b, -0.01), 0.075, 0.1, '#5a636f')
  }
  for (const [q, from, to] of [
    [eastEdge, south(eastEdge), n - 0.25],
    [eave, south(eave), 12.3],
    [arm, 12.3, n + 0.2],
  ]) {
    beam(k, over(q, from, roofAt(q) - 0.05), over(q, to, roofAt(q) - 0.05), 0.12, 0.13, '#33405f')
    beam(k, over(q, from, roofAt(q) - 0.16), over(q, to, roofAt(q) - 0.16), 0.13, 0.05, timber)
  }
  // Rafters, which run over the glass and out to the eaves.
  for (let p = 3.6; p < 12.2; p += 0.62)
    if (p > south(eave) + 0.4)
      beam(
        k,
        over(crown + 0.6, p, roofAt(crown + 0.6) - 0.2),
        over(eave - 0.05, p, roofAt(eave) - 0.2),
        0.15,
        0.055,
        timber
      )
  for (let q = 4.9; q < 11.7; q += 0.95)
    beam(k, over(q, 12.34, roofAt(q) - 0.2), over(q, 12.95, roofAt(q) - 0.2), 0.13, 0.09, timber)
  // Two long beams under them, on timber posts and a bent blue strut.
  beam(k, over(5.95, 2.9, roofAt(5.95) - 0.36), over(5.95, 12.5, roofAt(5.95) - 0.36), 0.18, 0.09, timber)
  beam(k, over(4.7, 7.7, roofAt(4.7) - 0.34), over(4.7, 12.6, roofAt(4.7) - 0.34), 0.16, 0.08, timber)
  for (const p of hartStands.posts.p)
    k.box(-5.95, (roofAt(5.95) - 0.44) / 2, -p, 0.13, roofAt(5.95) - 0.44, 0.13, timber)
  const [sq, sp] = hartStands.strut
  k.rod(-sq, 0, -sp, -sq, 2.3, -sp, 0.052, blue, 10)
  k.rod(-sq, 2.3, -sp, -5.98, roofAt(5.95) - 0.45, -9.15, 0.05, blue, 10)
  const pitch = Math.atan(0.31)
  for (const p of [8.9, 11.2]) rooflight(k, -4.35, roofAt(4.35), p, -Math.PI / 2, pitch, 0.78, 1.15)
  rooflight(k, -7.6, roofAt(7.6), 15.4, -Math.PI / 2, pitch, 0.78, 1.15)
}

const model: BuildingDetail = {
  id: 'w1165393321',
  name: '92 Kimberley Road',
  view: [857, -862, 864.8, -866.5, 2.4],
  wall: 'stock:#d3b680',
  roof: 'slate:#6a6058',
  eaves: 3.6,
  mass(k) {
    onSite(k, 'hart', () => {
      southFace(k)
      entrance(k)
      court(k)
      outerWalls(k)
      roofs(k)
      if (k.scope === 'building') return
      for (const [u, v] of hartPosts) {
        k.cyl(u, 0.42, -v, 0.062, 0.062, 1, '#26346f', 12)
        k.cyl(u, 0.8, -v, 0.066, 0.066, 0.05, '#161d3c', 12)
      }
    })
    grounds(k, 'hart', {
      brick: coat('gault:#c5a876'),
      coping: '#454a53',
      slats: '#b06a30',
      paving: [
        {
          ring: [
            [-12, 7.9],
            [-7.4, 5.5],
            [-5.4, 4.2],
            [-4.4, 4.2],
            [-4.4, 7.7],
            [-6.35, 7.7],
            [-6.35, 12.65],
            [-12, 12.65],
          ],
          finish: 'setts:#b09a80',
        },
        {
          ring: [
            [0.1, -0.1],
            [0.05, -0.75],
            [-5.9, 2.35],
            [-6.4, 3.2],
          ],
          finish: 'aggregate:#cdb78c',
          y: -0.02,
        },
        {
          ring: [
            [-6.6, 3.7],
            [-6.9, 4.3],
            [-10.2, 6.05],
            [-10.1, 6.3],
            [-7.4, 5.5],
            [-5.4, 4.2],
          ],
          finish: 'setts:#a99780',
        },
      ],
      shrubs: [
        { at: [-10.9, 7.9], wide: 2, high: 3.1, tint: '#4f6b35' },
        { at: [-7, 11.7], wide: 0.9, high: 1.1, tint: '#5f7d45' },
        { at: [-7.2, 7.9], wide: 0.9, high: 0.8, tint: '#6d8654' },
        { at: [-11.2, 10.9], wide: 1.2, high: 1.6, tint: '#4c6b3a' },
        { at: [-7.5, 12.3], wide: 0.7, high: 0.9, tint: '#7d9455' },
      ],
    })
    return true
  },
}
export default model
