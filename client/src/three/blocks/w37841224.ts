import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat, dim, panel, shaded, sheet, type Coat } from '../regional/homeFinish'
import { onFront, opening, wall, type Bands, type Opening, type Site } from '../regional/gwydirParts'
import { chapelPoint, hallPoint, links } from '../regional/sturtonHallsPlan'
import { boxAlong, lid, pair, paned } from '../regional/sturtonParts'
import type { BuildingDetail } from './types'

// Hall of 1934 behind the chapel at 58 Sturton Street: a flat roof behind
// courses of brown tile, cream render between six piers of red-brown brick and
// broad white windows of small panes. A low link with a bright blue double door
// joins it to the chapel.
// Seen on: https://www.geograph.org.uk/photo/5359491 (19 April 2017), which
// shows the door and the two north bays of the west side.
// N Chadwick, https://www.geograph.org.uk/photo/6654631 (14 April 2019),
// shows the piers and pale render from the street. Allow for deep backlight
// on this elevation when estimating the warmth of the cream and brown.
// Date: https://capturingcambridge.org/sturton-town/sturton-street/primitive-methodist-chapel/
// The survey gives a level roof at 4.6 m. The other bays and sides repeat what
// the photograph shows as an estimate.
const brick = coat('brick:#966752:#97877c:0.72'),
  render = coat('render:#d2c8b5'),
  tile = '#76574b',
  white = '#f1f0ea',
  blue = '#1f74c4'
const high = 4.36,
  wide = 15.09,
  deep = 10.8,
  pitch = 2.89,
  pier = 0.65,
  plinth = 0.48

/** Course of upright tiles over a wall, three deep. */
function coping(k: Kit, p: Vec2, q: Vec2, y: number) {
  boxAlong(k, p, q, y, 0.15, 0.34, -0.08, dim(tile, 0.9), 0.05)
  boxAlong(k, p, q, y + 0.15, 0.14, 0.38, -0.08, tile, 0.09)
  boxAlong(k, p, q, y + 0.29, 0.15, 0.34, -0.08, dim(tile, 1.08), 0.07)
}
function brickPier(k: Kit, x: number, foot: number) {
  const [l, r, out, top] = [x - pier / 2, x + pier / 2, 0.11, 3.98]
  panel(k, l, r, foot, top, out, brick, 0, 0.94)
  for (const s of [-1, 1])
    k.at(s < 0 ? l : r, 0, s < 0 ? 0 : out, (s * Math.PI) / 2, () =>
      panel(k, 0, out, foot, top, 0, shaded(brick, 0.88))
    )
  k.box(x, top + 0.05, out / 2 + 0.01, pier + 0.05, 0.1, out + 0.05, dim(tile, 0.95))
}
/** Side of the hall between piers. Each bay has a window or a door, or stays blank. */
function bays(
  k: Kit,
  s: Site,
  p: Vec2,
  q: Vec2,
  n: number,
  fill: (i: number, x: number, w: number) => Opening | undefined
) {
  const step = (Math.hypot(q[0] - p[0], q[1] - p[1]) - pier) / n
  const ops = Array.from({ length: n }, (_, i) => fill(i, pier / 2 + (i + 0.5) * step, step - pier)).filter(
    (o) => !!o
  )
  const foot = s.foot(p, q)
  const bands: Bands = [
    [plinth, brick],
    [99, render],
  ]
  wall(k, s, p, q, { tops: high, bands, ops, base: foot }, () => {
    for (const o of ops)
      if (o.low > 0.8) {
        paned(k, o, o.w > 1.4 ? 3 : 2, white)
        k.box(o.x, o.top + 0.05, 0.01, o.w + 0.08, 0.1, 0.05, dim(tile, 0.92))
        k.box(o.x, o.low - 0.04, 0, o.w + 0.16, 0.08, 0.2, dim(tile, 0.85))
      } else {
        pair(k, o, blue, dim(blue, 0.85), [o.low + 1.15, o.top - 0.16])
        k.box(o.x, o.top + 0.05, 0.01, o.w + 0.16, 0.1, 0.05, dim(tile, 0.92))
      }
    for (let i = 0; i <= n; i++) brickPier(k, pier / 2 + i * step, foot)
  })
}

/** Low flat-roofed rooms, drawn as one ring of walls. */
function low(
  k: Kit,
  s: Site,
  [u, U]: Vec2,
  [d, D]: Vec2,
  y: number,
  skip: number[],
  paint: Coat,
  ops: Opening[][] = []
) {
  const ring: Vec2[] = [
    [u, -d],
    [U, -d],
    [U, -D],
    [u, -D],
  ]
  ring.forEach((p, i) => {
    if (skip.includes(i)) return
    const q = ring[(i + 1) % 4]
    wall(k, s, p, q, { tops: y - 0.24, bands: [[99, paint]], ops: ops[i] ?? [] }, () => {
      for (const o of ops[i] ?? []) if (o.low > 0.6) paned(k, o, 2, white)
    })
    boxAlong(k, p, q, y - 0.24, 0.26, 0.3, -0.07, tile, 0.06)
  })
  lid(k, ring, y - 0.03, coat('felt:#6a6b69'))
}

const model: BuildingDetail = {
  id: 'w37841224',
  name: 'Hall of Cambridge Islamic College',
  partOf: 'w134241457',
  view: [...chapelPoint(9.1, 5), ...hallPoint(1.4, 0.4), 2.2],
  mass(k, building) {
    onFront(k, building, 3, (s) => {
      const glazed = (_: number, x: number, w: number) => opening(x, Math.min(1.9, w - 0.3), 1.2, 2.97, 0.1)
      const [a, b, c, d]: Vec2[] = [
        [0, 0],
        [wide, 0],
        [wide, -deep],
        [0, -deep],
      ]
      bays(k, s, a, b, 5, glazed)
      bays(k, s, b, c, 3, (i, x, w) =>
        i === 2
          ? { ...glazed(i, x, w), w: 1.4, low: s.grade(wide + 0.3, -9) + 0.04, top: 2.1 }
          : glazed(i, x, w)
      )
      bays(k, s, c, d, 5, glazed)
      bays(k, s, d, a, 3, () => undefined)
      for (const [p, q] of [
        [a, b],
        [b, c],
        [c, d],
        [d, a],
      ])
        coping(k, p, q, high)
      lid(k, [a, b, c, d], high + 0.27, coat('felt:#77787a'))
      for (const [x, z] of [
        [3.4, -5.4],
        [7.5, -5.4],
        [11.7, -5.4],
      ]) {
        k.box(x, high + 0.42, z, 1.2, 0.3, 1.2, '#c9cac4')
        k.box(x, high + 0.6, z, 1.06, 0.06, 1.06, 'glass:#8b9a9e')
      }

      // Link with the blue doors, the passage behind it and the rooms at the back of the chapel.
      const { front, link, rooms } = links
      const [p, q]: Vec2[] = [
        [front.u[0] - 0.4, -front.d[0]],
        [0, -front.d[0]],
      ]
      const g = s.grade(-0.9, -front.d[0] + 0.4) + 0.05
      const doors = opening(1.42, 1.36, g, g + 2.06, 0.1)
      wall(k, s, p, q, { tops: 3.12, bands: [[99, render]], ops: [doors] }, () => {
        k.box(doors.x, g - 0.02, 0.1, 1.5, 0.12, 0.34, '#8f8877')
        pair(k, doors, blue, dim(blue, 0.88), [g + 1.18, g + 1.86])
        for (const t of [-1, 1]) k.box(doors.x + t * 0.67, g + 1.03, -0.05, 0.05, 2.06, 0.1, dim(blue, 0.9))
        k.box(doors.x, doors.top - 0.02, -0.05, 1.36, 0.05, 0.1, dim(blue, 0.9))
        sheet(k, doors.x - 0.42, doors.x - 0.2, g + 1.3, g + 1.58, -0.028, '#e9e7df')
        k.cyl(doors.x, 2.88, 0.06, 0.05, 0.05, 0.08, '#4a4038', 8, Math.PI / 2)
      })
      boxAlong(k, p, q, 3.12, 0.28, 0.32, -0.08, tile, 0.04)
      lid(
        k,
        [
          [front.u[0] - 0.4, -front.d[0]],
          [0, -front.d[0]],
          [0, -front.d[1]],
          [front.u[0] - 0.4, -front.d[1]],
        ],
        3.36,
        coat('felt:#6a6b69')
      )
      low(k, s, link.u, link.d, 3.4, [1], render, [[], [], [opening(2.1, 1.1, 1.2, 2.3, 0.09)]])
      low(k, s, rooms.u, rooms.d, 2.8, [1], brick, [
        [],
        [],
        [opening(1.5, 1.1, 1.2, 2.2, 0.09), opening(3.9, 1.1, 1.2, 2.2, 0.09)],
      ])
    })
    return true
  },
}
export default model
