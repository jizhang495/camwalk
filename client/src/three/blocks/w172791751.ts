import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  block,
  coat,
  dim,
  flat,
  on,
  panel,
  sheet,
  slope,
  type Look,
  type Point,
} from '../regional/defrevilleParts'
import { edgeMap, face, framed, onEdge, type Pane } from '../regional/gisborneParts'
import { hawkes as h } from '../regional/hawkesPlan'
import { planks } from '../regional/kimberleyCornerParts'
import { downpipe } from '../regional/tenisonMasonry'
import type { BuildingDetail } from './types'

// Hawkes House, 39 Gisborne Road, built in 1991 to the design of Dean Hawkes.
// A long white wing under one slope of tiles, high windows on its south side, a red
// band over the entrance and a low white wall with red boards to the right of it.
// 6 August 2012: https://www.cambridge2000.com/cambridge2000/html/2012/P80657505e.html
// 2 February 2019: https://www.geograph.org.uk/photo/6042086 (CC BY-SA 2.0), which also
// shows the small vent and the downpipe.
// Length, width and heights of the wings and of the grey box are measured in the
// Environment Agency survey of 11 December 2019. A camera fitted to both photographs
// puts the low wall level with the gable, while the survey has open ground for 3.6 m
// behind it. So the wall stands in front of a small yard here.
// Estimates: the yard, everything on the courtyard side east of the flat roof, the
// north and east walls and the south side of the low wing.
const white = coat('render:#eceae6'),
  grey = '#b3afa2',
  red = '#dd4a3a',
  capping = '#8d8472',
  foot = '#26282a'
const look: Look = { brick: white, red: white, stone: '#d9d6cd', frame: grey }
const { G, far, low, high, back, entry, cabinet, wallEnd, wallTop, step, flatTop, end } = h

/** Black gap between the render and the ground. */
const base = (k: Kit, w: number) => k.box(w / 2, -0.05, 0.008, w, 0.28, 0.03, foot)
/** Stone slabs along the top of a wall, with their joints. */
function coping(k: Kit, w: number, y: number, deep: number, from = 0) {
  const n = Math.max(1, Math.round((w - from) / 0.86)),
    each = (w - from) / n
  for (let i = 0; i < n; i++)
    k.box(
      from + (i + 0.5) * each,
      y + 0.032,
      0.03 - deep / 2,
      each - 0.014,
      0.065,
      deep + 0.09,
      i % 3 ? '#99958a' : '#918d82'
    )
}
/** White globe on a short arm. */
function lamp(k: Kit, x: number, y: number) {
  k.cyl(x, y - 0.02, 0.03, 0.06, 0.06, 0.06, '#e9e8e4', 10, Math.PI / 2)
  k.ball(x, y, 0.11, 0.085, 0.14, 0.085, '#f5f4ef')
}

function longWing(k: Kit) {
  const pitch = (high - low) / G
  const gable = (turned: boolean): Vec2[] =>
    turned
      ? [
          [0, high],
          [G, low],
        ]
      : [
          [0, low],
          [G, high],
        ]
  face(k, [0, 0], [G, 0], gable(false), look, [], {
    more: (w) => {
      base(k, w)
      downpipe(k, 0.1, low - 0.15, 0.02, '#c9cbc9', 0.06)
    },
  })
  // The side seen from the road, then the clerestory and the garden doors behind it.
  const garden = (x: number, w: number, posts: number[]): Pane => ({ x, w, low: 0.06, top: 2.3, posts })
  const upper = (x: number, w: number, n: number): Pane => ({
    x,
    w,
    low: 3.2,
    top: 3.95,
    posts: Array.from({ length: n - 1 }, (_, i) => (i + 1) / n),
  })
  face(
    k,
    [G, 0],
    [G, far],
    high,
    look,
    [
      { x: 1.55, w: 0.86, low: 1, top: 2.25, posts: [0.62] },
      { x: 1.6, w: 0.3, low: 3.2, top: 3.52, glass: '#8f9492' },
      upper(5.45, 3, 4),
      upper(9.6, 2.7, 3),
      garden(9.75, 2.6, [1 / 3, 2 / 3]),
      upper(16.4, 5.4, 6),
      garden(15.1, 2.8, [1 / 3, 2 / 3]),
      garden(18.1, 2.2, [0.5]),
    ],
    {
      more: (w) => {
        base(k, w)
        lamp(k, 0.8, 1.95)
        lamp(k, 2.42, 1.95)
        // Light strip of metal under the tiles.
        k.box(w / 2, high - 0.03, 0.03, w, 0.05, 0.06, '#d3d5d4')
      },
    }
  )
  face(k, [G, far], [0, far], gable(true), look, [{ x: 2.3, w: 1.5, low: 0.9, top: 2.2, posts: [0.5] }], {
    more: (w) => base(k, w),
  })
  face(
    k,
    [0, far],
    [0, 0],
    low,
    look,
    [
      { x: 5.2, w: 0.9, low: 1.55, top: 2.2, posts: [0.5] },
      { x: 12.4, w: 0.9, low: 1.55, top: 2.2, posts: [0.5] },
    ],
    { more: (w) => base(k, w) }
  )
  // One slope of small brown-grey tiles, a gutter below and a deep angled tile above.
  const [l, r] = [-0.28, G + 0.06],
    [s, t] = [-0.07, far + 0.07]
  const at = (u: number) => low + 0.13 + pitch * u
  const tiles = coat('plain:#6b6256')
  const top: Point[] = [
    [l, at(l), -s],
    [l, at(l), -t],
    [r, at(r), -t],
    [r, at(r), -s],
  ]
  slope(k, top, tiles)
  const turn = Math.atan(pitch),
    long = Math.hypot(r - l, at(r) - at(l))
  for (const v of [s, t])
    k.box((l + r) / 2, (at(l) + at(r)) / 2 - 0.055, -v, long, 0.1, 0.05, '#6f675b', 0, 0, turn)
  k.box(l + 0.01, at(l) - 0.06, -far / 2, 0.03, 0.11, t - s, dim('#6f675b', 0.8))
  sheetUnder(k, [l, 0], at(l) - 0.1, [s, t])
  k.box(l - 0.06, at(l) - 0.08, -far / 2, 0.11, 0.09, t - s, '#4b4c4b')
  const n = 44
  for (let i = 0; i < n; i++)
    k.box(
      G + 0.075,
      at(G) - 0.1,
      -(s + ((i + 0.5) * (t - s)) / n),
      0.1,
      0.3,
      (t - s) / n - 0.008,
      dim(capping, [1, 0.93, 1.05, 0.97, 0.9][(i * 3) % 5])
    )
}
/** Level underside between two lines along the wing. */
function sheetUnder(k: Kit, [l, r]: Vec2, y: number, [s, t]: Vec2) {
  k.tri([l, y, -s], [l, y, -t], [r, y, -t], '#c9c5ba')
  k.tri([l, y, -s], [r, y, -t], [r, y, -s], '#c9c5ba')
}

function entrance(k: Kit) {
  // The red band with a thin stone top, between the long wing and the yard wall.
  const w = entry - G
  on(k, [G, back], [end, back], (l) => {
    k.box(w / 2 + 0.25, 2.8, 0.02, w + 0.5, 0.74, 0.08, red)
    k.box(w / 2 + 0.25, 3.195, 0, w + 0.56, 0.055, 0.2, '#99958a')
    k.box(w / 2 + 0.25, 2.415, 0.02, w + 0.5, 0.05, 0.12, dim(capping, 0.8))
    // Panel with a square window, then the boarded door.
    sheet(k, 0, w, 0, 2.4, -0.06, dim(grey, 0.62))
    k.box(0.42, 1.2, -0.03, 0.82, 2.4, 0.06, grey)
    k.box(0.44, 1.72, 0.004, 0.62, 0.62, 0.012, dim(grey, 1.12))
    k.box(0.44, 1.72, 0.012, 0.54, 0.54, 0.012, 'glass:#6d7479')
    k.box(0.86, 1.2, 0, 0.07, 2.4, 0.1, dim(grey, 0.8))
    k.at(0.9, 0, -0.03, 0, () => planks(k, [0, w - 0.94], [0.03, 2.3], 0.03, grey, { pitch: 0.16, dark: 0.7 }))
    k.box(0.98, 1.05, 0.03, 0.04, 0.16, 0.05, 'metal:#a9aaa6')
    // Grey cabinet with a sloping lid in front of the panel.
    k.box(0.42, 0.62, 0.26, cabinet.w - 0.02, 1.2, cabinet.deep - 0.04, dim(grey, 0.97))
    k.box(0.42, 0.6, 0.495, 0.66, 1, 0.012, dim(grey, 1.05))
    k.box(0.42, 1.26, 0.27, 0.88, 0.05, 0.55, '#95968f', 0.13)
    // Yard side of the low wing.
    panel(k, w + 0.5, l, -0.16, flatTop, 0, white)
    panel(k, w, w + 0.5, -0.16, 2.44, 0, white)
    k.at(w + 1.9, 0, 0, 0, () => framed(k, { x: 0, w: 1.5, low: 0.06, top: 2.2, posts: [0.5] }, 0.01, grey))
  })
}

function lowWall(k: Kit) {
  const deep = 0.3,
    l = wallEnd - entry
  const recess = { x: 1.98, w: 1.76, top: 2.26 }
  on(k, [entry, 0], [wallEnd, 0], () => {
    // Render round the opening. The first half metre is lower.
    panel(k, 0, step, -0.16, wallTop - 0.5, 0, white)
    const [a, b] = [recess.x - recess.w / 2, recess.x + recess.w / 2]
    panel(k, step, a, -0.16, wallTop, 0, white)
    panel(k, a, b, recess.top, wallTop, 0, white)
    panel(k, b, l, -0.16, wallTop, 0, white)
    k.at(step, 0, 0, -Math.PI / 2, () => panel(k, -deep, 0, wallTop - 0.5, wallTop, 0, white))
    k.box(a / 2, -0.05, 0.008, a, 0.28, 0.03, foot)
    k.box((b + l) / 2, -0.05, 0.008, l - b, 0.28, 0.03, foot)
    // Red boards, with one narrow light in a grey frame.
    const z = -0.42
    const pane = { x: a + 0.8, w: 0.34, low: 0.35 }
    for (const [c, d] of [
      [a, pane.x - pane.w / 2],
      [pane.x + pane.w / 2, b],
    ])
      planks(k, [c, d], [-0.05, recess.top], z, red, { pitch: 0.19, joint: 0.008, dark: 0.86 })
    sheet(k, pane.x - pane.w / 2, pane.x + pane.w / 2, -0.05, pane.low, z, red)
    framed(k, { ...pane, top: recess.top - 0.06, glass: 'glass:#8b9294' }, z + 0.01, grey)
    k.box(pane.x, recess.top - 0.03, z + 0.03, pane.w, 0.06, 0.05, grey)
    k.box(recess.x, (recess.top - 0.05) / 2, z - 0.03, recess.w + 0.1, recess.top + 0.1, 0.05, dim(red, 0.5))
    for (const [x, s] of [
      [a, 1],
      [b, -1],
    ])
      k.at(x, 0, 0, (s * Math.PI) / 2, () =>
        panel(k, s > 0 ? 0 : -0.42, s > 0 ? 0.42 : 0, -0.16, recess.top, 0, {
          ...white,
          gain: white.gain * 0.85,
        })
      )
    k.box(recess.x, recess.top + 0.02, -0.21, recess.w, 0.05, 0.42, '#bfbdb6')
    // Small dark number plate. It cannot be read in either photograph.
    k.box(0.34, 1.98, 0.012, 0.14, 0.14, 0.02, '#2c3036')
    coping(k, step, wallTop - 0.5, deep)
    coping(k, l, wallTop, deep, step - 0.03)
  })
  // The back of the wall, and the two side walls of the yard.
  on(k, [wallEnd, deep], [entry, deep], (w) => {
    const [a, b] = [w - recess.x - recess.w / 2, w - recess.x + recess.w / 2]
    panel(k, 0, a, -0.16, wallTop, 0, white)
    panel(k, a, b, recess.top + 0.05, wallTop, 0, white)
    panel(k, b, w - step, -0.16, wallTop, 0, white)
    panel(k, w - step, w, -0.16, wallTop - 0.5, 0, white)
  })
  on(k, [wallEnd, 0], [wallEnd, back], (w) => {
    panel(k, 0, w, -0.16, wallTop, 0, white)
    base(k, w)
    coping(k, w, wallTop, 0.24)
  })
  on(k, [wallEnd - 0.22, back], [wallEnd - 0.22, deep], (w) => panel(k, 0, w, -0.16, wallTop, 0, white))
  on(k, [entry, back], [entry, 0], (w) => {
    panel(k, 0, w, -0.16, wallTop - 0.5, 0, white)
    coping(k, w, wallTop - 0.5, 0.2)
  })
  on(k, [entry + 0.2, deep], [entry + 0.2, back], (w) => panel(k, 0, w, -0.16, wallTop - 0.5, 0, white))
}

function flatWing(k: Kit) {
  const { flatBack: rear } = h
  const garden: Pane[] = [{ x: 2, w: 2.6, low: 0.06, top: 2.25, posts: [1 / 3, 2 / 3] }]
  face(k, [end, back], [end, rear], flatTop, look, [], {
    more: (w) => {
      base(k, w)
      coping(k, w, flatTop, 0.24)
    },
  })
  face(k, [end, rear], [G, rear], flatTop, look, garden, {
    more: (w) => {
      base(k, w)
      coping(k, w, flatTop, 0.24)
    },
  })
  on(k, [entry + 0.5, back], [end, back], (w) => coping(k, w, flatTop, 0.24))
  slope(
    k,
    [
      [G, flatTop - 0.12, -back],
      [end, flatTop - 0.12, -back],
      [end, flatTop - 0.12, -rear],
      [G, flatTop - 0.12, -rear],
    ],
    flat('#83827d')
  )
  // Insides of the raised edges.
  on(k, [end - 0.22, rear], [end - 0.22, back], (w) => panel(k, 0, w, flatTop - 0.13, flatTop, 0, white))
  on(k, [G, rear - 0.22], [end, rear - 0.22], (w) => panel(k, 0, w, flatTop - 0.13, flatTop, 0, white))
}

/** Box of pale grey boards that stands out of the high wall over the flat roof. */
function greyBox(k: Kit) {
  const { u, v, top } = h.box
  const boards = dim(grey, 1.06)
  const sides: [Vec2, Vec2][] = [
    [
      [G, v[0]],
      [u, v[0]],
    ],
    [
      [u, v[0]],
      [u, v[1]],
    ],
    [
      [u, v[1]],
      [G, v[1]],
    ],
  ]
  sides.forEach(([a, b], i) =>
    on(k, a, b, (w) => {
      planks(k, [0, w], [-0.16, top], 0, boards, { pitch: 0.2, joint: 0.012, dark: 0.74 })
      if (i === 0) framed(k, { x: 1.42, w: 0.86, low: 3.42, top: 3.98, posts: [0.5] }, 0.012, grey)
      if (i === 1) framed(k, { x: w / 2, w: w - 0.3, low: 3.42, top: 3.98, posts: [0.5] }, 0.012, grey)
    })
  )
  const over = 0.16
  block(k, [G, u + over], [v[0] - over, v[1] + over], [top, top + 0.12], coat('board:#cdcac0'), flat('#8b8983'))
  k.tri([G, top, -v[0] + over], [u + over, top, -v[1] - over], [u + over, top, -v[0] + over], '#a5a297')
  k.tri([G, top, -v[0] + over], [G, top, -v[1] - over], [u + over, top, -v[1] - over], '#a5a297')
}

const at = edgeMap(
  [
    [2159.5, 1504],
    [2156.5, 1512.6],
  ],
  0
)
export default {
  id: 'w172791751',
  name: 'Hawkes House',
  aliases: ['39 Gisborne Road'],
  view: [2146, 1506.2, ...at(4.6, 0.2), 2.3],
  mass(k, b) {
    onEdge(k, b, 4, () => {
      longWing(k)
      entrance(k)
      lowWall(k)
      flatWing(k)
      greyBox(k)
    })
    return true
  },
} satisfies BuildingDetail
