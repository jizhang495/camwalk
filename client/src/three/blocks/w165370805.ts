import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import { terrain, type Kit } from '../kit'
import { at, lead, rect } from '../regional/bridgeLaneParts'
import { plate } from '../regional/magdaleneRiver'
import { axes } from '../regional/quaysidePlan'
import { leaf, paveWay, pierced } from '../regional/quaysideParts'
import { along } from '../regional/wallFrame'
import type { BuildingDetail } from './types'

// 33 Bridge Street, the low restaurant beside Magdalene Bridge: one storey of
// yellow gault brick with a wide board, small-paned windows below it and an
// awning over the doors on the river side.
// https://commons.wikimedia.org/wiki/File:Cambridge_Quayside_Magdalene_Bridge.jpg (22 June 2011)
// https://www.geograph.org.uk/photo/6958084 (5 October 2020, with a pale grey board)
// The board stays blank. The left end of the front stands behind a tree in the
// first picture, and the back has not been seen: both are estimates.
export const footGault = 'stock:#e3d5b2'
const coping = 'stone:#a49c8a',
  board = 'enamel:#d4d7d8',
  frame = '#eceae3',
  black = 'enamel:#22262a',
  flags = 'flags:#c4bdb0',
  top = 5.5

/** The court between 34 and 35, this house and the Warehouse, and its mouth on the street. */
const court: Vec2[][] = [
  [
    [-58.75, -634.7],
    [-64.65, -640],
    [-62.3, -642.6],
    [-56.4, -637.3],
  ],
  [
    [-58.4, -630.2],
    [-62.1, -631],
    [-58.7, -634.7],
    [-54.9, -633.7],
  ],
  [
    [-58.4, -630.2],
    [-64, -624.5],
    [-70.3, -622.1],
    [-62.1, -631],
  ],
  [
    [-64, -624.5],
    [-60.9, -621.6],
    [-75, -606.3],
    [-70.3, -622.1],
  ],
  [
    [-75, -606.3],
    [-81.8, -611.7],
    [-81.8, -614.1],
    [-76.1, -620.7],
  ],
  [
    [-75, -606.3],
    [-76.1, -620.7],
    [-77, -621.4],
    [-73.7, -625.2],
    [-70.3, -622.1],
  ],
]
function paveCourt(k: Kit) {
  if (k.scope === 'building') return
  terrain(k, () => {
    for (const ring of court) {
      const turn = ring.reduce((sum, [x, z], i) => {
        const [u, v] = ring[(i + 1) % ring.length]
        return sum + z * u - x * v
      }, 0)
      k.convexGround(turn > 0 ? ring : ring.slice().reverse(), -0.036, flags)
    }
  })
}

/** A wall of small panes between white bars, set back a hand's breadth. */
function paned(k: Kit, l: number, r: number, low: number, high: number, bays: number) {
  const each = (r - l) / bays
  k.box((l + r) / 2, (low + high) / 2, -0.22, r - l, high - low, 0.02, 'shopWindow:#6f6a60')
  for (let i = 0; i < bays; i++)
    leaf(k, l + (i + 0.5) * each, (low + high) / 2, -0.12, each - 0.02, high - low, 3, 4, frame, 0.055)
  k.box((l + r) / 2, low - 0.03, 0.01, r - l + 0.1, 0.08, 0.18, frame)
}

export default {
  id: 'w165370805',
  name: '33 Bridge Street',
  view: [-55.4, -641.2, -64.4, -633.2, 3],
  wall: footGault,
  roof: lead,
  roofRise: 0,
  eaves: top,
  mass(k, site) {
    const p = site.points
    if (p.length !== 4) return false
    const alone = k.scope === 'building',
      base = alone ? -0.12 : -0.9,
      F = axes(p[1], p[2])
    const foot = (s: number) => (alone ? 0 : terrainHeight(...F.map([s, -0.15])) - foundationLevel(site) + 0.02)
    paveCourt(k)
    // Towards the street: a door at the left, then two wide windows.
    along(k, p[1], p[2], (w) => {
      paveWay(k, 0, w, 0, flags, 5)
      const f = foot(1.4),
        head = f + 2.42
      const holes = [
        { l: 0.75, r: 1.75 },
        { l: 2.05, r: 3.05 },
        { l: 3.3, r: 5.0 },
        { l: 5.1, r: 6.8 },
      ]
      pierced(
        k,
        rect(0, base, w, top),
        holes.map(({ l, r }, i) => {
          const sill = f + (i ? 0.55 : 0.02)
          return { x: (l + r) / 2, sill, w: r - l, h: head - sill }
        }),
        footGault,
        0.24
      )
      const door = holes[0],
        x = (door.l + door.r) / 2
      k.box(x, f + 1.2, -0.2, 1, 2.4, 0.04, frame)
      leaf(k, x, f + 1.2, -0.16, 0.94, 2.36, 2, 4, frame, 0.09)
      k.box(x, f + 0.32, -0.12, 0.76, 0.5, 0.03, frame)
      k.box(x + 0.36, f + 1.1, -0.08, 0.03, 0.26, 0.05, 'metal:#a9a8a0')
      k.box(x, f - 0.02, 0.02, 1.1, 0.1, 0.4, 'stone:#bfb6a6')
      for (const { l, r } of holes.slice(1)) paned(k, l, r, f + 0.55, head, r - l > 1.2 ? 2 : 1)
      // Board under a sloping lead cover, with four small lamps over it.
      const [a, b] = [0.55, 7],
        m = (a + b) / 2
      k.box(m, head + 0.46, 0.08, b - a, 0.86, 0.16, board)
      k.box(m, head + 0.46, 0.165, b - a - 0.2, 0.6, 0.012, '#e6e8e8')
      k.box(m, head + 0.02, 0.1, b - a + 0.06, 0.07, 0.22, frame)
      k.box(m, head + 0.98, 0.13, b - a + 0.12, 0.05, 0.34, 'metal:#7f8a92', 0.35)
      for (const u of [1.3, 3, 4.7, 6.3]) {
        k.rod(u, head + 1.15, 0, u, head + 1.2, 0.3, 0.014, black, 5)
        k.box(u, head + 1.17, 0.32, 0.16, 0.07, 0.1, black)
      }
      // A framed menu by the corner.
      k.box(w - 0.55, f + 1.45, 0.03, 0.44, 0.62, 0.05, frame)
      k.box(w - 0.55, f + 1.45, 0.06, 0.34, 0.5, 0.01, '#d6d2c4')
    })
    // Towards the river: folding doors under a black awning, then plain windows.
    along(k, p[2], p[3], (w) => {
      const f = alone ? 0 : terrainHeight(...axes(p[2], p[3]).map([2.8, -0.3])) - foundationLevel(site) + 0.1,
        holes = [
          { x: 2.7, sill: f, w: 3.2, h: 2.5 },
          { x: 6.6, sill: f + 0.9, w: 1.9, h: 1.5 },
          { x: 9.7, sill: f + 0.9, w: 1.9, h: 1.5 },
        ]
      pierced(k, rect(0, base, w, top), holes, footGault, 0.24)
      k.box(2.7, f + 1.25, -0.24, 3.2, 2.5, 0.02, 'shopWindow:#6f6a60')
      for (let i = 0; i < 4; i++) leaf(k, 1.5 + i * 0.8, f + 1.25, -0.14, 0.78, 2.48, 1, 4, frame, 0.07)
      for (const o of holes.slice(1)) paned(k, o.x - o.w / 2, o.x + o.w / 2, o.sill, o.sill + o.h, 2)
      const [y, out, drop] = [f + 3.3, 1.7, 0.62]
      const cloth = [at(0.7, y - drop, -out), at(4.8, y - drop, -out), at(4.8, y, -0.1), at(0.7, y, -0.1)]
      for (const [i, j, l] of [
        [0, 1, 2],
        [0, 2, 3],
        [0, 2, 1],
        [0, 3, 2],
      ])
        k.tri(cloth[i], cloth[j], cloth[l], 'matte:#26282b')
      k.box(2.75, y + 0.06, 0.09, 4.2, 0.18, 0.18, black)
      k.box(2.75, y - drop - 0.05, out, 4.1, 0.1, 0.06, black)
      for (const x of [0.9, 4.6]) k.rod(x, y - 0.3, 0.03, x, y - drop, out - 0.04, 0.02, black, 5)
    })
    along(k, p[3], p[0], (w) => plate(k, rect(0, base, w, top), [], footGault))
    along(k, p[0], p[1], (w) => plate(k, rect(0, base, w, top), [], footGault))
    // Flat roof behind the coping, with two low rooflights.
    along(k, p[1], p[2], (w) => {
      const q = p.map(F.local),
        roof = [q[1], q[2], q[3], q[0]].map(([s, d]) => at(s, top - 0.2, d))
      k.tri(roof[0], roof[1], roof[2], lead)
      k.tri(roof[0], roof[2], roof[3], lead)
      for (const d of [4.2, 8]) {
        k.box(w / 2, top - 0.1, -d, 1.5, 0.26, 1.1, 'metal:#8c9498')
        k.box(w / 2, top + 0.045, -d, 1.34, 0.03, 0.94, 'glass:#5a6670')
      }
    })
    p.forEach((a: Vec2, i: number) =>
      along(k, a, p[(i + 1) % 4], (w) => k.box(w / 2, top + 0.03, -0.13, w + 0.08, 0.1, 0.34, coping))
    )
    // The wall stands above the flat, so give its inside a face too.
    p.forEach((a: Vec2, i: number) =>
      along(k, a, p[(i + 1) % 4], (w) => k.box(w / 2, top - 0.12, -0.14, w - 0.3, 0.2, 0.26, footGault))
    )
    return true
  },
} satisfies BuildingDetail
