import { rng } from '../../art/pixel'
import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat, dim, type Point } from '../regional/homeFinish'
import {
  archRing,
  board,
  door,
  eavesBoard,
  lights,
  onEdge,
  onFront,
  opening,
  pipe,
  pitch,
  ridge,
  sash,
  sill,
  slope,
  stack,
  wall,
  type Bands,
  type Opening,
  type Site,
} from '../regional/gwydirParts'
import { bush, laurel, yewClump } from '../regional/newnhamPlanting'
import { blossom, boards, boundary, brickWall, gaugedBricks, irons } from '../regional/sturtonCorners'
import { before, fronts, hanley } from '../regional/sturtonCornersPlan'
import type { BuildingDetail } from './types'

// Hanley House, 179 Sturton Street, a brick villa in a walled garden at the
// corner of Geldart Street. Stone bays with a pierced parapet stand on both
// sides of an arched door, and a chimney breast climbs each gable.
// Seen on: https://www.geograph.org.uk/photo/1009302 (20 September 2008, when it
// stood empty behind boards) and https://www.geograph.org.uk/photo/7826926
// (16 July 2023, the garden wall and the north gable). Opening sizes are scaled
// from the first. The height follows the 2019 survey. The sashes in the bays,
// the colour of the door today and the back are estimates.
const sooty = coat('gault:#988c78'),
  red = coat('brick:#9d6552'),
  stone = coat('render:#dfdacd'),
  pale = coat('render:#d9d5c8'),
  slates = coat('slate:#5f6562')
const cream = '#e4dfd2',
  white = '#efeee9',
  iron = '#1f2123'
const eaves = 6.4,
  top = 8.4,
  deep = 5.17,
  mid = deep / 2
/** Wing behind the house: eaves, ridge and its line. */
const low = 5.3,
  crown = 7.2,
  line = 3.8
const brick: Bands = [[99, sooty]]
const render: Bands = [[99, pale]]
const heads = ['#93867a', '#857869', '#9c9082', '#7d7163']

/** Canted bay of stone on a brick foot. X is its middle on the front. */
function bay(k: Kit, s: Site, x: number) {
  const plan: Vec2[] = [
    [x - 1.32, 0],
    [x - 0.72, 0.8],
    [x + 0.72, 0.8],
    [x + 1.32, 0],
  ]
  for (let i = 1; i < 4; i++) {
    const [p, q] = [plan[i - 1], plan[i]]
    const w = Math.hypot(q[0] - p[0], q[1] - p[1])
    const o = opening(w / 2, i === 2 ? 1.02 : 0.62, 1.08, 2.98, 0.13)
    wall(
      k,
      s,
      p,
      q,
      {
        tops: 3.45,
        bands: [
          [0.98, sooty],
          [99, stone],
        ],
        ops: [o],
        phase: i * 1.3,
      },
      () => {
        sash(k, o, { frame: white, lights: i === 2 ? 2 : 1 })
        // The heads have small cut corners.
        for (const d of [-1, 1]) k.box(o.x + d * (o.w / 2 - 0.05), o.top - 0.03, -0.06, 0.1, 0.06, 0.12, cream)
        k.box(w / 2, 1.02, 0.04, w + 0.05, 0.1, 0.16, cream)
        k.box(w / 2, 3.36, 0.045, w + 0.05, 0.05, 0.1, dim(cream, 0.94))
        k.box(w / 2, 3.44, 0.06, w + 0.07, 0.1, 0.17, cream)
        // Pierced parapet.
        k.box(w / 2, 3.68, -0.07, w, 0.4, 0.16, cream)
        k.box(w / 2, 3.9, -0.05, w + 0.06, 0.07, 0.26, cream)
        const n = i === 2 ? 5 : 3
        for (let j = 0; j < n; j++) {
          const at = w / 2 + (j - (n - 1) / 2) * 0.215
          k.cyl(at, 3.68, 0.012, 0.078, 0.078, 0.02, '#cdc7b8', 12, Math.PI / 2)
          k.cyl(at, 3.68, 0.016, 0.058, 0.058, 0.02, '#3d3b38', 12, Math.PI / 2)
        }
      }
    )
  }
  const [a, b, c, d] = plan.map(([u, v]): Point => [u, 3.5, v])
  k.tri(a, b, c, '#8b8e90')
  k.tri(a, c, d, '#8b8e90')
}

function front(k: Kit, s: Site) {
  const W = s.width
  const step = s.grade(5.2, 0.3) + 0.14
  const entry = { ...opening(5.2, 0.96, step, 2.86, 0.22), round: true }
  const uppers = [
    opening(1.85, 1.16, 4.36, 6.02),
    opening(5.2, 0.86, 4.36, 6.02),
    opening(8.55, 1.16, 4.36, 6.02),
  ]
  const behind = [1.9, 8.5].map((x) => opening(x, 2.2, 0.9, 3.3, 0.02))
  wall(k, s, [0, 0], [W, 0], { tops: eaves, bands: brick, ops: [entry, ...uppers, ...behind] }, () => {
    for (const o of uppers) {
      sash(k, o, { frame: white, lights: o.w > 1 ? 2 : 1 })
      sill(k, o, cream, 0.09, 0.1, 0.09)
      gaugedBricks(k, o.x, o.top, o.w + 0.2, 0, 0.23, heads)
    }
    archRing(k, entry, cream, 0.26, 0.26, 0.05)
    k.box(5.2, 3.02, 0.05, 0.17, 0.36, 0.1, cream)
    door(k, entry, { paint: '#a5445a', frame: white, over: 0.55, step: '#a7a196' })
    k.box(5.2, step - 0.12, 0.3, 1.3, 0.16, 0.5, '#a7a196')
    k.box(5.2, step + 1.12, -0.165, 0.2, 0.05, 0.02, '#2a2523')
  })
  bay(k, s, 1.9)
  bay(k, s, 8.5)
  pipe(k, 0.16, s.foot([0, 0], [0.4, 0]) + 0.12, eaves - 0.45, 0.08, iron)
  k.box(0.16, 3.4, 0.08, 0.15, 0.09, 0.13, iron)
  k.box(0.16, eaves - 0.42, 0.11, 0.17, 0.2, 0.17, iron)
  k.rod(0.16, eaves - 0.35, 0.11, 0.16, eaves - 0.16, 0.24, 0.045, iron, 7)
}

/** Gable with the breast of its chimney, wider at each storey below. */
function gable(k: Kit, s: Site, p: Vec2, q: Vec2) {
  wall(
    k,
    s,
    p,
    q,
    {
      tops: [
        [0, eaves],
        [mid, top],
        [deep, eaves],
      ],
      bands: brick,
      phase: 3,
    },
    () => {
      const foot = s.foot(p, q)
      const bands: [number, number, number][] = [
        [foot, 3.2, 1.75],
        [3.2, 5.7, 1.35],
        [5.7, 7.72, 0.92],
      ]
      for (const [a, b, w] of bands) k.box(mid, (a + b) / 2, 0.05, w, b - a, 0.12, sooty.tint)
      // Sloping shoulders between the widths.
      for (const [y, from, to] of [
        [3.2, 1.35, 1.75],
        [5.7, 0.92, 1.35],
      ])
        for (const d of [-1, 1]) {
          const [a, b, c]: Point[] = [
            [mid + (d * from) / 2, y, 0.11],
            [mid + (d * to) / 2, y, 0.11],
            [mid + (d * from) / 2, y + 0.42, 0.11],
          ]
          if (d > 0) k.tri(a, b, c, '#857a6c')
          else k.tri(b, a, c, '#857a6c')
          const back = [b, c].map(([x, h]): Point => [x, h, 0])
          k.tri(b, back[0], c, '#a0968a')
          k.tri(c, back[0], b, '#a0968a')
          k.tri(back[0], back[1], c, '#a0968a')
          k.tri(back[1], back[0], c, '#a0968a')
        }
      if (p[0] < 1) {
        pipe(k, deep - 0.5, foot + 0.1, 7.5, 0.09, iron, 0.055)
        for (const y of [0.9, 2.7, 4.5, 6.2]) k.box(deep - 0.5, y, 0.07, 0.17, 0.08, 0.14, iron)
      }
    }
  )
}

function rear(k: Kit, s: Site) {
  const [sw, , , ne, notch, nw] = s.ring
  // Back wall of the house beside and over the wing.
  const stairs = opening(1.4, 0.9, 3.4, 5),
    kitchen = opening(1.4, 1.1, 1, 2.2)
  wall(k, s, ne, notch, { tops: eaves, bands: brick, ops: [stairs, kitchen] }, () => {
    for (const o of [stairs, kitchen]) {
      sash(k, o, { frame: white })
      sill(k, o, cream)
    }
  })
  wall(k, s, notch, [0, -deep], { base: 4.6, tops: eaves, bands: brick })
  // Red brick over render towards the south.
  const small = opening(1.25, 0.72, 3.55, 4.72),
    larder = opening(1.2, 0.9, 1.15, 1.95)
  const S: Bands = [
    [2.35, coat('render:#c9c4b6')],
    [99, red],
  ]
  wall(k, s, sw, [-0.06, -deep], { tops: low, bands: S, ops: [small, larder] }, () => {
    lights(k, small, { frame: white, parts: 2, bars: 3 })
    k.box(small.x, small.top + 0.1, 0.01, 1.05, 0.2, 0.03, '#e2ded4')
    sill(k, small, white)
    lights(k, larder, { frame: white, parts: 2 })
    pipe(k, 0.42, 0.05, low - 0.15, 0.07, iron)
    k.box(0.42, 2.25, 0.1, 0.2, 0.2, 0.17, iron)
  })
  const W = nw[0] - sw[0]
  const rooms = [opening(2, 1, 3.5, 4.8), opening(5.6, 1, 3.5, 4.8), opening(2.2, 1.8, 0.1, 2.15)]
  wall(
    k,
    s,
    nw,
    sw,
    {
      tops: [
        [0, low],
        [W - line - 0.11, crown],
        [W, low],
      ],
      bands: render,
      ops: rooms,
    },
    () => {
      for (const o of rooms.slice(0, 2)) {
        sash(k, o, { frame: white })
        sill(k, o, cream)
      }
      lights(k, rooms[2], { frame: white, parts: 2 })
    }
  )
  const side = opening(2.6, 0.9, 0.05, 2.1),
    bath = opening(1.4, 0.8, 3.7, 4.7)
  wall(k, s, notch, nw, { tops: low, bands: render, ops: [side, bath] }, () => {
    door(k, side, { paint: '#4b5a55', frame: white, kind: 'glazed' })
    sash(k, bath, { frame: white })
    sill(k, bath, cream)
  })
  // The roof of the wing runs into the back slope of the house.
  const meets = -deep + (crown - eaves) / ((top - eaves) / mid)
  for (const [x, d] of [
    [-0.24, 1],
    [7.76, -1],
  ]) {
    const rise = (crown - low) / Math.abs(line - (d > 0 ? -0.08 : 7.63))
    const lip = low - 0.15 * rise
    const at = (h: number) => line - (d * (crown - h)) / rise
    slope(
      k,
      s,
      [
        [x, lip, -9.36],
        [line, crown, -9.36],
        [line, crown, -deep],
        [x, lip, -deep],
      ],
      slates,
      low
    )
    slope(
      k,
      s,
      [
        [at(eaves), eaves, -deep - 0.01],
        [line, crown, -deep - 0.01],
        [line, crown, meets - 0.02],
      ],
      slates,
      low
    )
  }
  ridge(k, [line, crown, -9.36], [line, crown, meets], '#77736c', 0.08)
  const trim = { trim: '#26282a', gutter: iron, out: 0.16, drop: 0.08 }
  eavesBoard(k, sw, [-0.06, -deep], low, trim)
  eavesBoard(k, notch, nw, low, trim)
}

function roof(k: Kit, s: Site) {
  const W = s.width
  const o = { eaves, run: mid, rise: top - eaves, out: 0.22, paint: slates, trim: '#1d1f21', gutter: iron }
  pitch(k, s, [0, 0], [W, 0], { ...o, ends: [0.05, 0.05] })
  pitch(k, s, [W, -deep], [0, -deep], { ...o, ends: [0.05, 0.05], trim: undefined })
  eavesBoard(k, [W, -deep], [7.8, -deep], eaves, { trim: '#1d1f21', gutter: iron, out: 0.22, drop: 0.17 })
  ridge(k, [0.3, top, -mid], [W - 0.3, top, -mid], '#6e6d66', 0.1)
  for (let i = 0; i < 28; i++) k.box(0.6 + i * 0.35, top + 0.11, -mid, 0.05, 0.05, 0.2, '#65645e')
  const shaft = { z: -mid, wide: 0.56, long: 0.92, low: 7.4, top: 9.9, brick: sooty, clay: '#b0644a' }
  stack(k, { ...shaft, x: 0.17, pots: 0 })
  stack(k, { ...shaft, x: W - 0.17, pots: 2, tall: 0.3 })
}

function garden(k: Kit, s: Site) {
  const old = brickWall('gault:#a19272', '#5c6067', { round: true, cap: 0.13 })
  for (const piece of hanley.tall) boundary(k, s, piece, old)
  for (const piece of hanley.low)
    boundary(k, s, piece, brickWall('gault:#988b74', '#958f83', { cap: 0.13, over: 0.05 }))
  boundary(k, s, hanley.door, boards('#1d1e20'))
  boundary(k, s, hanley.gate, irons(0.06, '#17181a', 0.1))
  // Piers: at the end of the tall wall, beside its door and beside the gate.
  const pier = (x: number, z: number, w: number, h: number) => {
    const y = s.grade(x, z)
    k.box(x, y + h / 2 - 0.1, z, w, h + 0.2, w, sooty.tint)
    k.box(x, y + h + 0.05, z, w + 0.1, 0.1, w + 0.1, '#77756f')
  }
  pier(17.2, 4.3, 0.38, 2.02)
  for (const [x, z] of [
    [10.72, 4.08],
    [9.5, 4.04],
  ])
    k.box(x, s.grade(x, z) + 0.62, z, 0.09, 1.24, 0.09, '#17181a')
  // Street plate on the wall in Geldart Street.
  const [a, b] = [hanley.tall[0].from, hanley.tall[0].to]
  onEdge(k, b, a, (w) =>
    k.at(w / 2, s.grade(24.9, 2.4), 0, 0, () =>
      board(
        k,
        0,
        1.36,
        0.128,
        0.88,
        0.15,
        (c, wide, high) => {
          c.fillStyle = '#c9ccc9'
          c.fillRect(0, 0, wide, high)
          c.strokeStyle = '#2a2c2d'
          c.lineWidth = high * 0.05
          c.strokeRect(high * 0.06, high * 0.06, wide - high * 0.12, high * 0.88)
          c.fillStyle = '#1e2021'
          c.font = `600 ${high * 0.62}px "Gill Sans","Gill Sans MT",Candara,sans-serif`
          c.fillText('GELDART STREET', wide / 2, high * 0.54, wide * 0.92)
        },
        { scale: 520 }
      )
    )
  )
  // White rambler over the wall as in July 2023.
  const leaves = ['#8ea86a', '#9db577', '#7c965c', '#a9bd80'],
    rose = ['#f1efe6', '#f7f5ee', '#e6e2d3']
  for (const [x, z, w, seed] of [
    [23.6, 3.6, 1.7, 4],
    [21.6, 3.9, 2.4, 9],
    [19.2, 3.8, 2.2, 13],
  ])
    k.at(x, s.grade(x, z + 1), z, 0, () => blossom(k, [0, 1.95, 0], [w, 1.1, 0.7], leaves, rose, seed, 0.75))
}
/** Yew beside the house and shrubs behind the garden wall. */
function planting(k: Kit) {
  const at = (x: number, z: number) => before(fronts.hanley, [x, z])
  const yew = at(12.9, 1.6)
  yewClump(k, [[yew[0], yew[1], 6.4, 1.65]])
  const r = rng(179)
  for (const [x, z, w, h] of [
    [16.2, 2.6, 2.4, 2.9],
    [19.2, 2.7, 2.6, 2.7],
    [22, 2.9, 2.2, 2.5],
  ]) {
    const [a, b] = at(x, z)
    bush(k, r, a, b, w, h, laurel)
  }
}

const model: BuildingDetail = {
  id: 'w134377740',
  name: 'Hanley House',
  aliases: ['179 Sturton Street'],
  view: [1523.2, -180.2, 1515, -183.4, 3.6],
  mass(k, building) {
    onFront(k, building, 1, (s) => {
      front(k, s)
      gable(k, s, [-0.06, -deep], [0, 0])
      gable(k, s, [s.width, 0], [s.width - 0.01, -deep])
      rear(k, s)
      roof(k, s)
      if (k.scope === 'district') garden(k, s)
    })
    if (k.scope === 'district') planting(k)
    return true
  },
}
export default model
