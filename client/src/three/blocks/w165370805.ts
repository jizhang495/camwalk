import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import { terrain, type Kit } from '../kit'
import { at, lead, rect } from '../regional/bridgeLaneParts'
import { galleriaDeck } from '../regional/galleriaDeck'
import { galleriaRoom, galleriaSign } from '../regional/galleriaRoom'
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
// The restaurant gallery shows the white sign, centred doorway and both
// river balconies. Side openings and their depth remain approximate.
// https://galleriacambridge.co.uk/gallery/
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
  for (let i = 0; i < bays; i++)
    leaf(k, l + (i + 0.5) * each, (low + high) / 2, -0.12, each, high - low, 3, 4, frame, 0.055, true)
  k.box((l + r) / 2, low - 0.03, 0.01, r - l + 0.1, 0.08, 0.18, frame)
}

export default {
  id: 'w165370805',
  name: '33 Bridge Street',
  aliases: ['Galleria Restaurant'],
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
    const f = foot(3.6)
    // The entrance separates the smaller and larger bay windows.
    along(k, p[1], p[2], (w) => {
      paveWay(k, 0, w, 0, flags, 5)
      const head = f + 2.42
      const holes = [
        { l: 3.054, r: 4.088 },
        { l: 0.884, r: 2.98 },
        { l: 4.164, r: 7.028 },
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
      leaf(k, x, f + 1.21, -0.158, door.r - door.l, 2.382, 2, 4, frame, 0.087, true)
      k.box(x, f + 0.32, -0.12, 0.76, 0.5, 0.03, frame)
      k.box(x + 0.36, f + 1.1, -0.08, 0.03, 0.26, 0.05, 'metal:#a9a8a0')
      k.box(x, f - 0.02, 0.02, 1.1, 0.1, 0.4, 'stone:#bfb6a6')
      for (const { l, r } of holes.slice(1)) paned(k, l, r, f + 0.55, head, r - l > 1.2 ? 2 : 1)
      // Board under a sloping lead cover, with four small lamps over it.
      const [a, b] = [0.724, 7.136],
        m = (a + b) / 2
      k.box(m, head + 0.46, 0.08, b - a, 0.86, 0.16, board)
      k.box(m, head + 0.46, 0.165, b - a - 0.2, 0.6, 0.012, '#e6e8e8')
      galleriaSign(k, m, head + 0.466, b)
      k.at(0, f, 0, 0, () => galleriaRoom(k, w))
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
    // Towards the river: French doors beneath two folded awnings.
    along(k, p[2], p[3], (w) => {
      const holes = [
        { x: 5.587, sill: f + 0.021, w: 2.148, h: 2.461 },
        { x: 2.641, sill: f + 0.017, w: 1.267, h: 2.453 },
        { x: 8.84, sill: f + 0.017, w: 1.259, h: 2.453 },
      ]
      pierced(k, rect(0, base, w, top), holes, footGault, 0.24)
      for (const o of holes) {
        const n = o.w > 2 ? 4 : 2
        for (let i = 0; i < n; i++)
          leaf(
            k,
            o.x + ((i - (n - 1) / 2) * o.w) / n,
            o.sill + o.h / 2,
            -0.137,
            o.w / n,
            o.h,
            1,
            4,
            frame,
            0.051,
            true
          )
      }
      k.at(0, f, 0, 0, () => galleriaDeck(k, footGault))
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
