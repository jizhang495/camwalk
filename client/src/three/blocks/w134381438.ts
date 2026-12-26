import type { Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import { coat, dim, sheet, type Point } from '../regional/homeFinish'
import {
  door,
  eavesBoard,
  onEdge,
  onFront,
  opening,
  pipe,
  ridge,
  sash,
  sill,
  slope,
  stack,
  verge,
  wall,
  type Bands,
  type Site,
} from '../regional/gwydirParts'
import { lid } from '../regional/sturtonParts'
import { hedge } from '../regional/placeParts'
import {
  block,
  boarded,
  forecourt,
  gable,
  panes,
  pointedArch,
  rooflight,
  slates,
} from '../regional/norfolkCorners'
import { school } from '../regional/norfolkCornersPlan'
import type { BuildingDetail } from './types'

// The Old School: St Matthew's Infants' School, whose schoolroom opened in December
// 1871, with the teacher's house at its east end. Four homes now.
// Seen in photographs of 11 September 2020 on
// https://capturingcambridge.org/petersfield/norfolk-street/st-matthews-infants-school/ and on the
// page of 89 Norfolk Street: the long slate roof with its roof lights, the boys' porch, the
// pointed window in the west gable and the front of the house. The council's appraisal of
// 2011 calls it a building of local interest. Walls, roofs and the rooms on the south side
// follow the 2019 height survey. Windows below the north eaves, which a hedge hides, and
// everything on the south side are estimates.
const brick = coat('gault:#a28f6d'),
  sooty = coat('gault:#85755a'),
  red = '#a4523f',
  cream = '#e6d9ac',
  dark = '#322d2b'
const bands: Bands = [
    [0.5, sooty],
    [99, brick],
  ],
  house: Bands = [
    [0.4, sooty],
    [1.5, brick],
    [1.66, coat('brick:#86604f')],
    [99, brick],
  ],
  old: Bands = [[99, sooty]],
  newer: Bands = [[99, coat('gault:#ab9a77')]]
const roofs = slates,
  worn = coat('slate:#5c5e60')
/** Schoolroom: north eaves, ridge, south wall. */
const eaves = 4.05,
  top = 7.75,
  mid = -3.75,
  south = -8.6,
  low = 5.6
const steep = (top - eaves) / -mid,
  easy = (top - low) / (mid - south)
const W = 19.6,
  E = -2.04

function schoolroom(k: Kit, s: Site) {
  const ops = [3.3, 7.6, 11.9].map((x) => opening(x, 1.5, 1.2, 2.75, 0.12))
  wall(k, s, [0, 0], [W, 0], { tops: eaves, bands, ops }, () => {
    for (const o of ops) {
      panes(k, o, 4, 4, '#e2dccd')
      block(k, o, red, 0.24, 0.1, 0.014)
      sill(k, o, '#b9ad94')
    }
    pipe(k, 0.3, 0.1, eaves - 0.15, 0.07, '#232527')
    pipe(k, W - 0.2, 0.1, eaves - 0.15, 0.07, '#232527')
  })
  // West gable with one great pointed window under a small stack.
  const depth = -south
  const line: Vec2[] = [
    [0, eaves],
    [-mid, top],
    [depth, low],
  ]
  const o = opening(4.25, 2.7, 3.5, 6.3, 0.34)
  wall(k, s, [W, 0], [19.7, south], { tops: line, bands, ops: [o] }, () => {
    const arch = pointedArch(k, o, 4.25, brick, red, 9)
    const [z, frame] = [-o.deep, '#2b2f33']
    // Glass behind a grid of small panes. The corners of it lie behind the brickwork.
    sheet(k, o.x - 1.33, o.x + 1.33, o.low + 0.02, o.top - 0.01, z + 0.005, 'glass:#4b5a66')
    const cols = 6
    for (let i = 1; i < cols; i++) {
      const x = o.x - o.w / 2 + (i * o.w) / cols,
        high = arch(x)
      const bar = i % 2 ? 0.035 : 0.06
      k.box(x, (o.low + high) / 2, z + 0.04, bar, high - o.low, 0.06, frame)
    }
    for (let y = o.low + 0.46; y < o.top - 0.2; y += 0.46) {
      let half = o.w / 2
      while (half > 0.1 && arch(o.x + half) < y) half -= 0.03
      k.box(o.x, y, z + 0.036, 2 * half, 0.035, 0.05, frame)
    }
    k.box(o.x, o.low - 0.06, -0.12, o.w + 0.2, 0.12, 0.46, '#b9ad94')
    // Red bricks along both slopes of the gable.
    verge(k, line, -0.1, '#8f5846', 0.12, 0.34)
    stack(k, {
      x: -mid,
      z: -0.36,
      wide: 0.56,
      long: 0.84,
      low: top - 0.75,
      top: 8.95,
      pots: 1,
      brick: coat('brick:#8d5a47'),
      clay: '#b4553d',
      across: true,
    })
  })
  // East gable over the roof of the house.
  wall(k, s, [E, south], [E, 0], {
    tops: [
      [0, low],
      [mid - south, top],
      [depth, eaves],
    ],
    bands: old,
  })
  const high = [2.2, 6.2, 10.2, 14.2].map((x) => opening(x, 1.3, 4, 5.1))
  wall(k, s, [19.7, south], [E, south], { base: 0, tops: low, bands: newer, ops: high }, () => {
    for (const w of high) {
      panes(k, w, 3, 2, '#3a3d40')
      sill(k, w, '#b9ad94')
    }
  })
  // Roof with a newer west half.
  const o1 = 0.24,
    n = (z: number) => eaves - z * steep,
    b = (z: number) => low + (z - south) * easy
  const part = (l: number, r: number, paint: typeof roofs) => {
    slope(
      k,
      s,
      [
        [l, n(o1), o1],
        [r, n(o1), o1],
        [r, top, mid],
        [l, top, mid],
      ],
      paint,
      eaves
    )
    slope(
      k,
      s,
      [
        [l, b(south - o1), south - o1],
        [r, b(south - o1), south - o1],
        [r, top, mid],
        [l, top, mid],
      ],
      paint,
      low
    )
  }
  part(E - 0.02, 6.1, worn)
  part(6.1, W - 0.02, roofs)
  ridge(k, [E, top, mid], [W - 0.6, top, mid], '#46484b', 0.09)
  const trim = { trim: '#26282a', gutter: '#1f2123' }
  eavesBoard(k, [0, 0], [W, 0], eaves, { ...trim, out: o1, drop: o1 * steep })
  eavesBoard(k, [19.7, south], [E, south], low, { ...trim, out: o1, drop: o1 * easy })
  const light = (x: number, z: number, w: number, h: number) => rooflight(k, x, n(z), z, w, h, steep)
  light(16.6, -1.85, 1.5, 1.25)
  light(13.1, -1.75, 0.95, 1.2)
  light(9.9, -1.65, 1.05, 1.1)
  light(14.2, -3.15, 0.75, 0.5)
}
function porch(k: Kit, s: Site) {
  const [l, r, out] = [15.1, 17.7, 2.3]
  const [e, t, c] = [2.05, 3.62, (l + r) / 2]
  const y = s.grade(c, out + 0.5) + 0.06
  const o = { ...opening(1.3, 1.02, y, 2.3, 0.2), round: false }
  wall(k, s, [l, out], [r, out], { tops: gable(r - l, e, t), bands, ops: [o] }, (w) => {
    pointedArch(k, o, 1.72, brick, red, 6)
    boarded(k, o, '#3b3a3c', 1, 2)
    k.box(o.x + 0.32, y + 1, -0.13, 0.05, 0.14, 0.05, '#b9b7b0')
    k.box(o.x, y - 0.07, 0.08, 1.3, 0.14, 0.4, '#a59b88')
    k.box(w / 2, 2.77, 0.014, 0.98, 0.28, 0.028, '#b0947a')
    k.sign(w / 2, 2.77, 0.03, 0.94, 0.25, 'BOYS', '#b0947a', '#4d382b', 0, {
      font: 'Arial,sans-serif',
      weight: 700,
      height: 0.74,
      border: false,
      tracking: 0.08,
      raised: true,
    })
    verge(
      k,
      gable(w, e, t).map(([x, v]): Vec2 => [x + (x - w / 2) * 0.13, v - (x === w / 2 ? 0 : 0.2)]),
      0.19,
      dark,
      0.17,
      0.05
    )
  })
  wall(k, s, [r, out], [r, 0], { tops: e, bands })
  wall(k, s, [l, 0], [l, out], { tops: e, bands })
  const fall = (t - e) / (c - l),
    x = 0.2
  for (const d of [-1, 1])
    slope(
      k,
      s,
      [
        [c + d * (c - l + x), e - x * fall, out + 0.22],
        [c, t + 0.02, out + 0.22],
        [c, t + 0.02, 0],
        [c + d * (c - l + x), e - x * fall, 0],
      ],
      roofs,
      e
    )
  ridge(k, [c, t + 0.02, out + 0.24], [c, t + 0.02, 0], '#46484b', 0.07)
}
/** Boarded store against the west gable, with a shutter at its north end. */
function store(k: Kit, s: Site) {
  const [l, r, f, b] = [W, 22.1, -0.9, -8.4]
  const [high, foot] = [3.3, 2.35]
  const paint: Bands = [[99, coat('board:#3a3431')]]
  const o = opening(1.22, 2.1, s.grade(20.8, 0) + 0.05, 2.2, 0.06)
  wall(
    k,
    s,
    [l, f],
    [r, f],
    {
      tops: [
        [0, high],
        [r - l, foot],
      ],
      bands: paint,
      ops: [o],
    },
    () => {
      k.box(o.x, (o.low + o.top) / 2, -0.04, o.w, o.top - o.low, 0.03, '#2c2b2b')
      for (let y = o.low + 0.1; y < o.top; y += 0.11) k.box(o.x, y, -0.02, o.w - 0.04, 0.05, 0.03, '#454241')
      k.box(o.x, o.top + 0.07, 0.03, o.w + 0.2, 0.1, 0.06, '#4a4543')
    }
  )
  wall(k, s, [r, f], [r, b], { tops: foot, bands: paint }, (w) => {
    for (let x = 0.15; x < w; x += 0.3) sheet(k, x, x + 0.012, 0.1, foot - 0.12, 0.003, '#241f1d')
  })
  wall(k, s, [r, b], [19.72, b], {
    tops: [
      [0, foot],
      [r - l - 0.12, high],
    ],
    bands: paint,
  })
  slope(
    k,
    s,
    [
      [r + 0.18, foot - 0.07, f + 0.15],
      [r + 0.18, foot - 0.07, b - 0.1],
      [l, high + 0.03, b - 0.1],
      [l, high + 0.03, f + 0.15],
    ],
    coat('felt:#3b3c3e'),
    foot
  )
  k.box(
    (l + r) / 2 + 0.05,
    (high + foot) / 2 - 0.05,
    f + 0.15,
    2.8,
    0.16,
    0.04,
    '#2a2624',
    0,
    0,
    -Math.atan2(high - foot, r - l)
  )
}
/** Later rooms along the south side, under level roofs. */
function rooms(k: Kit, s: Site) {
  const [a, b, c] = [3.45, 3.0, -12.6]
  const doors = [2.2, 5.6, 9.2, 12.4].map((x, i) =>
    opening(x, i % 2 ? 1.2 : 2.3, i % 2 ? 1 : s.grade(17.7 - x, c - 0.4) + 0.05, 2.35, 0.1)
  )
  wall(k, s, [17.7, south], [17.7, c], { tops: a, bands: newer })
  wall(k, s, [17.7, c], [3.2, c], { tops: a, bands: newer, ops: doors }, (w) => {
    for (const o of doors) panes(k, o, o.w > 2 ? 3 : 2, o.w > 2 ? 1 : 2, '#4a4e52', 'glass:#5a686e')
    k.box(w / 2, a + 0.02, 0.02, w + 0.1, 0.16, 0.12, '#3c3e40')
  })
  wall(k, s, [3.2, c], [3.2, -10.8], { tops: a, bands: newer })
  wall(k, s, [3.2, -10.8], [3.2, south], { base: 2.6, tops: a, bands: newer })
  lid(
    k,
    [
      [17.7, south],
      [17.7, c],
      [3.2, c],
      [3.2, south],
    ],
    a + 0.05
  )
  const side = opening(2.6, 1.4, 1, 2.1)
  wall(k, s, [3.2, -10.8], [-2.02, -10.8], { tops: b, bands: newer, ops: [side] }, () =>
    panes(k, side, 2, 1, '#e2dccd')
  )
  wall(k, s, [-2.02, -10.8], [E, south], { tops: b, bands: newer })
  lid(
    k,
    [
      [3.2, -10.8],
      [-2.02, -10.8],
      [E, south],
      [3.2, south],
    ],
    b + 0.02
  )
  // Trellis round the terrace on the flat roof.
  onEdge(k, [17.62, south - 0.1], [17.62, c + 0.08], (w) => {
    for (let x = 0.06; x < w; x += 0.3) k.box(x, a + 0.6, -0.02, 0.03, 1.1, 0.02, '#8b6b4c')
    for (let y = 0.15; y < 1.2; y += 0.25) k.box(w / 2, a + y, 0, w, 0.03, 0.02, '#8b6b4c')
  })
}
/** The teacher's house, its gable on the pavement. */
function teacher(k: Kit, s: Site) {
  const [l, f, b] = [-5.75, 4.95, -4.4]
  const [e, t, c] = [5.2, 7.95, l / 2]
  const w = -l
  const ops = [1.42, 4.28].flatMap((x) => [
    opening(x, 0.86, 1.02, 2.6, 0.1, cream),
    opening(x, 0.86, 3.5, 4.96, 0.1, cream),
  ])
  wall(k, s, [l, f], [0, 4.93], { tops: gable(w, e, t), bands: house, ops }, () => {
    for (const o of ops) {
      sash(k, o, { frame: '#efeee9', lights: 2, blind: o.low > 3 ? 0.62 : 0, glass: 'glass:#5a4a40' })
      block(k, o, cream, 0.28, 0.16, 0.024)
      // Small cross cut into each lintel.
      k.box(o.x, o.top + 0.14, 0.026, 0.12, 0.018, 0.006, dim(cream, 0.72))
      k.box(o.x, o.top + 0.14, 0.0265, 0.018, 0.12, 0.006, dim(cream, 0.72))
      sill(k, o, cream, 0.06, 0.09, 0.1)
    }
    const rake = (t - e) / (w / 2)
    verge(
      k,
      [
        [-0.22, e - 0.22 * rake + 0.05],
        [w / 2, t + 0.05],
        [w + 0.22, e - 0.22 * rake + 0.05],
      ],
      0.2,
      '#dedbd2',
      0.2,
      0.05
    )
    for (const [x, y] of [
      [0.5, e + 0.3],
      [w - 0.5, e + 0.3],
      [w / 2 - 1.1, t - 1.25],
      [w / 2 + 1.1, t - 1.25],
    ])
      k.box(x, y, 0.1, 0.1, 0.12, 0.2, '#dedbd2')
    k.cyl(w / 2 + 0.05, t - 0.75, 0.01, 0.07, 0.07, 0.02, '#1f1f20', 10, Math.PI / 2)
  })
  const flank = opening(6.2, 0.8, 1.1, 2.4)
  wall(k, s, [l, b], [l, f], { tops: e, bands: old, ops: [flank] }, () => {
    sash(k, flank, { frame: '#efeee9' })
    sill(k, flank, cream)
  })
  const side = [opening(1.5, 0.8, 3.5, 4.8)]
  const entry = opening(3.5, 0.95, s.grade(0.4, 1.4) + 0.08, 2.35, 0.14)
  wall(k, s, [0, 4.93], [0, 0], { tops: e, bands: old, ops: [...side, entry] }, () => {
    sash(k, side[0], { frame: '#efeee9' })
    sill(k, side[0], cream)
    door(k, entry, { paint: '#3d4a45', over: 0.35 })
    block(k, entry, cream, 0.26, 0.12, 0.024)
  })
  wall(k, s, [0, 0], [0, -1.6], { base: 3.6, tops: e, bands: old })
  wall(k, s, [0, b], [l, b], { tops: e, bands: old, ops: [] })
  const rake = (t - e) / (w / 2),
    o = 0.22,
    lip = e - o * rake,
    end = b + w / 2
  const front: Point = [c, t + 0.02, f + 0.2],
    J: Point = [c, t + 0.02, end]
  slope(k, s, [[l - o, lip, f + 0.2], front, J, [l - o, lip, b - o]], worn, e)
  slope(k, s, [[o, lip, f + 0.2], [o, lip, b - o], J, front], worn, e)
  slope(k, s, [[l - o, lip, b - o], J, [o, lip, b - o]], worn, e)
  ridge(k, front, J, '#46484b', 0.09)
  const trim = { trim: '#26282a', gutter: '#1f2123', out: o, drop: o * rake }
  eavesBoard(k, [l, b], [l, f], e, trim)
  eavesBoard(k, [0, f], [0, -1.1], e, trim)
  eavesBoard(k, [-2.04, b], [l, b], e, { ...trim, ends: [0, 0.2] })
  stack(k, {
    x: c - 0.55,
    z: 1.7,
    wide: 0.6,
    long: 0.92,
    low: t - 1,
    top: 9,
    pots: 1,
    brick: sooty,
    clay: '#8d8f90',
    tall: 0.2,
  })
}

const model: BuildingDetail = {
  id: 'w134381438',
  name: 'The Old School',
  aliases: ["St Matthew's Infants' School"],
  view: [1417.4, -59.2, 1419.4, -53, 3.2],
  mass(k, building) {
    onFront(k, building, 5, (s) => {
      schoolroom(k, s)
      porch(k, s)
      store(k, s)
      rooms(k, s)
      teacher(k, s)
      if (k.scope === 'building') return
      forecourt(k, [
        [-6.12, 4.9],
        [-6.12, 5.96],
        [0.01, 5.93],
        [0, 4.9],
      ])
      forecourt(k, [
        [0, 5.12],
        [0.01, 5.93],
        [22.7, 5.93],
        [22.7, 5.12],
      ])
      // Black gate to the passage beside 89.
      const [g, h] = school.gate
      onEdge(k, g, h, (w) => {
        const y = s.grade(-6.1, 4.7)
        k.box(w / 2, y + 1, 0, w, 2, 0.05, '#1d1d1f')
        for (let i = 1; i < 5; i++)
          sheet(k, (i * w) / 5 - 0.005, (i * w) / 5 + 0.005, y + 0.04, y + 1.94, 0.028, '#36363a')
        k.box(w - 0.14, y + 1.05, 0.04, 0.03, 0.12, 0.03, '#8d8f90')
      })
      for (const line of school.hedges) hedge(k, line, school.hedge.high, school.hedge.deep, '#86a35c')
      terrain(k, () =>
        k.convexGround(
          [
            [15.75, 2.3],
            [15.75, 5.2],
            [17.05, 5.2],
            [17.05, 2.3],
          ],
          0.024,
          'flags:#b5ab99'
        )
      )
      terrain(k, () => {
        // Climber on the wall beside the porch and shrubs behind the hedge.
        for (const [x, z, r, h] of [
          [18.6, 0.5, 0.85, 2.5],
          [13.9, 0.45, 0.7, 2.1],
          [6, 3.7, 0.9, 1.5],
          [9.8, 3.9, 1.1, 1.9],
          [2, 4, 0.7, 1.3],
        ] as const)
          for (let i = 0; i < 5; i++) {
            const a = i * 2.4
            k.ball(
              x + r * 0.45 * Math.cos(a),
              h * (0.42 + 0.1 * (i % 3)),
              z + r * 0.28 * Math.sin(a),
              r * 0.6,
              h * 0.42,
              r * 0.5,
              ['foliage:#5e7a42', 'foliage:#6c8649', 'foliage:#4f6a39'][i % 3]
            )
          }
      })
    })
    return true
  },
}
export default model
