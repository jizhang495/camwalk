import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { plane, side, type Item } from './catharineParts'
import { cantedBay, floor, leaf, pane, shell, skin, verge, type BayLook } from './coleridgeVillasParts'
import type { Gambrel } from './coleridgeVillasPlan'
import { onEdge, opening, lights, stack, type Bands, type Site } from './gwydirParts'
import { coat, type Coat } from './homeFinish'
import { at, P } from './rossParts'

// 109 and 111 Coleridge Road, two narrow houses of one design with a gambrel gable to the road, a
// tall canted bay and no door in the front. The tiles reach down to the heads of the ground floor.
//   https://www.vanguard-online.co.uk/suburban-architecture-in-cambridge/ (February 2019, both fronts)
//   https://www.geograph.org.uk/photo/7927100 (21 November 2024, from the crossroads)
//   https://www.geograph.org.uk/photo/6855254 (2 June 2021)
// the last two by John Sutton, CC BY-SA 2.0. Heights scale to the mapped widths and agree with the
// survey of 2019, which also gives the depth of 13 m, four metres more than the outlines.
// Estimated: the doors at the sides, the backs, and all windows but those of the fronts and the
// dormer of 109.
export type Look = {
  wall: Coat
  /** Plain finish of the stepped bricks under the eaves. */
  corbel: string
  cover: Coat
  crest: string
  edge: string
  bay: Omit<BayLook, 'top' | 'floors'>
  stack: { x: number; v: number; long: number; brick: Coat; pots: number }
  dormer?: Vec2
  door: { side: 'left' | 'right'; paint: string }
}
const foot = 2.62,
  bend = 5.42,
  ridge = 7.08,
  over = 0.14

export function gambrel(k: Kit, s: Site, plan: Gambrel, look: Look) {
  const { from, to, deep, bay, side: room } = plan,
    half = (to - from) / 2,
    c = (from + to) / 2,
    turn = half * 0.75,
    steep = (bend - foot) / (half - turn + over),
    edge = foot + over * steep
  const bands: Bands = [[99, look.wall]]
  const line: Vec2[] = [
    [from - over, foot],
    [c - turn, bend],
    [c, ridge],
    [c + turn, bend],
    [to + over, foot],
  ]
  const tops: Vec2[] = [
    [0, edge],
    [half - turn, bend],
    [half, ridge],
    [half + turn, bend],
    [2 * half, edge],
  ]
  const trim = () => {
    verge(
      k,
      line.map(([x, y]): Vec2 => [x - from, y]),
      look.edge
    )
    // Five courses step out to carry the tiles.
    for (const [x, t] of [
      [0, -1],
      [2 * half, 1],
    ])
      for (let i = 0; i < 5; i++) {
        const w = 0.03 + i * 0.032
        k.box(x + (t * w) / 2, 2.13 + i * 0.1, -0.1, w, 0.1, 0.3, look.corbel)
      }
  }
  side(k, s, P([from, 0]), P([to, 0]), { tops, bands }, trim)
  side(
    k,
    s,
    P([to, deep]),
    P([from, deep]),
    {
      tops,
      bands,
      items: [
        pane(half, 1.8, 3.7, 4.9, { parts: 3, frame: look.bay.frame }),
        pane(half + 0.9, 2.4, 0.15, 2.2, { parts: 3, frame: look.bay.frame, sill: false }),
        pane(half - 1.6, 1, 1.1, 2.2, { parts: 2, frame: look.bay.frame }),
      ],
    },
    trim
  )
  const flank = (hand: 'left' | 'right'): Item[] => {
    const X = (v: number) => (hand === 'right' ? v : deep - v)
    // A low room at the side holds the door itself.
    const own = look.door.side === hand
    return [
      ...(own && !room ? [leaf(X(3.9), 0.95, 2.1, look.door.paint, { frame: look.bay.frame })] : []),
      pane(X(2.2), 0.7, 1.2, 2.15, { parts: 1, frame: look.bay.frame }),
      ...(own && room ? [] : [pane(X(7.4), 1.1, 1.1, 2.15, { frame: look.bay.frame })]),
      pane(X(10.6), 1.3, 1, 2.15, { frame: look.bay.frame }),
    ]
  }
  side(k, s, P([to, 0]), P([to, deep]), { tops: edge - 0.04, bands, items: flank('right') })
  side(k, s, P([from, deep]), P([from, 0]), { tops: edge - 0.04, bands, items: flank('left') })
  skin(k, s, look.cover, foot, line, -0.12, deep + 0.12)
  k.rod(c, ridge + 0.03, 0.14, c, ridge + 0.03, -deep - 0.14, 0.1, look.crest, 6)
  for (const [x, t] of [
    [from, -1],
    [to, 1],
  ])
    k.box(x + t * (over + 0.05), foot - 0.02, -deep / 2, 0.1, 0.1, deep, '#2b2c2d')
  const { x, v, long, brick, pots } = look.stack
  stack(k, { x: c + x, z: -v, long, wide: 0.6, low: 6.2, top: 8.1, pots, brick, across: true, tall: 0.24 })
  if (look.dormer) dormer(k, s, to, c + turn, look.dormer)
  cantedBay(k, s, bay, {
    ...look.bay,
    floors: [
      [0.75, 2.3],
      [3.85, 5],
    ],
    top: 5.2,
  })
  if (room) {
    // Low room against the side, under tiles that end below the eaves.
    const [f, b] = room.v,
      out = to + room.out
    shell(k, s, [to, out], [f, b], bands, {
      front: {
        tops: [
          [0, 2.55],
          [room.out, 2.1],
        ],
        items: [leaf(0.6, 0.8, 2, look.door.paint, { frame: look.bay.frame })],
      },
      right: { tops: 2.1, items: [pane(2, 0.9, 1.1, 1.9, { parts: 1, frame: look.bay.frame })] },
      back: {
        tops: [
          [0, 2.1],
          [room.out, 2.55],
        ],
      },
    })
    plane(
      k,
      s,
      look.cover,
      2.1,
      at([to, f - 0.08], 2.56),
      at([out + 0.16, f - 0.08], 2.04),
      at([out + 0.16, b + 0.08], 2.04),
      at([to, b + 0.08], 2.56)
    )
  }
}

/** Long dormer in the steep slope, with a flat top that runs out from the bend. */
function dormer(k: Kit, s: Site, wall: number, bent: number, [f, b]: Vec2) {
  const lead = '#3a3c3f',
    front = wall + 0.02,
    [low, top] = [3.35, 4.78]
  onEdge(k, P([front, f]), P([front, b]), (w) => {
    k.box(w / 2, 3.18, -0.02, w, 0.34, 0.05, lead)
    k.box(w / 2, top + 0.05, 0.03, w + 0.1, 0.12, 0.14, lead)
    for (const x of [0.06, w - 0.06]) k.box(x, (low + top) / 2, 0, 0.12, top - low, 0.06, lead)
    lights(k, opening(w / 2, w - 0.24, low, top, 0.05), { frame: '#e8e8e4', parts: 3 })
  })
  for (const v of [f, b]) {
    k.tri(at([bent, v], bend), at([front, v], top + 0.1), at([front, v], 3), lead)
    k.tri(at([bent, v], bend), at([front, v], 3), at([bent - 0.05, v], bend - 0.4), lead)
  }
  plane(
    k,
    s,
    coat('felt:#4d4f52'),
    top,
    at([front + 0.12, f - 0.08], top + 0.1),
    at([front + 0.12, b + 0.08], top + 0.1),
    at([bent - 0.1, b + 0.08], bend + 0.06),
    at([bent - 0.1, f - 0.08], bend + 0.06)
  )
}
/** Paved forecourt before a house, from its wall to the pavement. */
export const forecourt = (k: Kit, from: number, to: number, out: number, finish: string) =>
  floor(
    k,
    [
      [from, 0],
      [to, 0],
      [to, out],
      [from, out],
    ],
    0.008,
    finish
  )
