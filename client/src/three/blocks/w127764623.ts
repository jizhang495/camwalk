import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { courtGreen } from '../regional/bellsCourt'
import { flags, kerbside } from '../regional/castleEndGround'
import {
  brownTile,
  casement,
  dormer,
  entrance,
  gault,
  gutter,
  oldGault,
  sashes,
  white,
} from '../regional/castleStreetHouses'
import { plane, side } from '../regional/catharineParts'
import { onFront, onEdge, stack, type Site } from '../regional/gwydirParts'
import { coat, type Coat, type Point } from '../regional/homeFinish'
import type { BuildingDetail } from './types'

// 1 to 3 Bell's Court and the house at their end on Castle Street. Timber frame
// of the 18th century, Grade II, https://historicengland.org.uk/listing/the-list/list-entry/1111891
// Gault below, render above, one tiled mansard over all of it.
// Seen: the end on Castle Street in https://www.geograph.org.uk/photo/6884111
// (30 June 2021), the corner in https://www.geograph.org.uk/photo/7214616 (May 2022),
// the south gable in https://www.geograph.org.uk/photo/7068365 (June 2021) and the
// row from the green, with the west house in blue, in
// https://commons.wikimedia.org/wiki/File:Bells_Court_from_Whymans_Lane,_Cambridge.jpg
// (31 October 2021). The listing and the map disagree about no. 39, so no number
// is shown. Measured: roof heights in the 1 m survey of 11 December 2019.
// Estimates: dormers and doors behind the willow, and all of the back.
const cream = coat('render:#e6dfcb'),
  lilac = coat('render:#e9e7ea'),
  blue = coat('render:#8fbbdd'),
  drab = coat('render:#d9d0b8')
/** Where one colour ends and the next begins, along the green. */
const homes: { from: number; to: number; coat: Coat; door: number; low?: number; up: number }[] = [
  { from: 0, to: 4.2, coat: drab, door: 1.6, up: 3.35 },
  { from: 4.2, to: 8.2, coat: lilac, door: 7.2, low: 5.4, up: 5.7 },
  { from: 8.2, to: 12.1, coat: cream, door: 10.9, low: 9.3, up: 9.2 },
  { from: 12.1, to: 17.49, coat: blue, door: 13, low: 14.9, up: 14.9 },
]

function row(k: Kit, s: Site) {
  const y = s.grade(9, 0.5),
    end = s.width,
    jetty = y + 2.58,
    eaves = y + 5.05,
    [knee, ridge] = [y + 7.5, y + 8.7],
    [p0, p1, p2, p3, p4, p5, p6] = s.ring
  for (const h of homes)
    side(k, s, [h.from, 0], [h.to, 0], {
      tops: eaves,
      bands: [
        [jetty, h.from ? gault : oldGault],
        [99, h.coat],
      ],
      items: [
        entrance(h.door - h.from, 0.86, y + 2.02, '#eeece6', { kind: h.from ? 'panels' : 'glazed' }),
        ...(h.low ? [sashes(h.low - h.from, 1.25, y + 0.95, y + 2.3, { lights: 3, rows: 2 })] : []),
        { ...casement(h.up - h.from, 1.2, y + 3.65, y + 4.9, 2, 2) },
      ],
    })
  // The render stands a little proud over a board.
  k.box(end / 2, jetty + 0.02, 0.02, end, 0.06, 0.05, '#d8d2c2')

  // End on Castle Street, with a wide doorcase round door and window.
  const inner = Math.hypot(p6[0] - p5[0], p6[1] - p5[1])
  const [mx, mz] = [(p5[0] + p6[0]) / 2, (p5[1] + p6[1]) / 2]
  const street = s.grade(mx - 0.4, mz + 0.25)
  side(k, s, p5, p6, {
    tops: eaves,
    bands: [
      [jetty, oldGault],
      [99, drab],
    ],
    rise: 0.16,
    items: [
      entrance(1.9, 0.86, street + 2.3, '#f0eee8'),
      sashes(3.0, 0.98, street + 0.98, street + 2.36, { lights: 2, rows: 1, head: 'none', sill: white }),
      casement(1.2, 0.82, y + 3.7, y + 4.85),
      casement(2.95, 1.1, y + 3.7, y + 4.9),
    ],
  })
  onEdge(k, p5, p6, () => {
    for (const x of [1.32, 3.64]) {
      k.box(x, street + 1.2, 0.05, 0.17, 2.6, 0.12, white)
      k.box(x, street + 2.55, 0.09, 0.22, 0.26, 0.22, white)
    }
    k.box(2.42, street + 1.25, 0.035, 0.14, 2.5, 0.08, white)
    k.box(2.48, street + 2.56, 0.05, 2.3, 0.2, 0.12, white)
    k.box(2.48, street + 2.72, 0.12, 2.75, 0.09, 0.32, white)
    k.box(inner / 2, street + 0.12, 0.025, inner, 0.5, 0.06, '#34322f')
    k.box(1.9, street + 0.05, 0.22, 1.1, 0.16, 0.4, '#8f4a38')
    k.box(3.3, street + 3.05, 0.09, 0.2, 0.14, 0.14, '#e8e8e4')
    k.box(2.05, y + 4.5, 0.03, 0.05, 0.3, 0.04, '#2c2a28')
  })
  // White gable to the south.
  const wide = Math.hypot(p5[0] - p4[0], p5[1] - p4[1])
  side(k, s, p4, p5, {
    tops: [
      [0, eaves + 0.4],
      [2.2, ridge + 0.2],
      [3.75, knee],
      [wide, eaves],
    ],
    bands: [
      [jetty, oldGault],
      [99, drab],
    ],
  })
  side(k, s, p3, p4, { tops: eaves + 0.4, bands: [[99, oldGault]] })
  // Back of the row and its lower west end.
  side(k, s, p2, p3, {
    tops: eaves,
    bands: [[99, oldGault]],
    items: [2, 5.6, 9].map((x) => casement(x, 0.9, y + 3.4, y + 4.5)),
  })
  side(k, s, p1, p2, { tops: [[0, y + 3.5], [2.45, y + 4.95]], bands: [[99, oldGault]] }) // prettier-ignore
  side(k, s, p0, p1, { tops: y + 3.5, bands: [[99, oldGault]] })
  side(k, s, [end, 0], p0, {
    tops: [
      [0, eaves],
      [4.45, eaves],
      [Math.abs(p0[1]), y + 3.5],
    ],
    bands: [
      [jetty, gault],
      [99, blue],
    ],
  })

  // Roof. Lower slopes stand steeply up to a knee, the upper ones lie flatter.
  const inn = 0.85,
    [ux, uz] = [(p6[0] - p5[0]) / inner, (p6[1] - p5[1]) / inner],
    off = (p: Vec2, d: number): Vec2 => [p[0] - uz * -d, p[1] - ux * d]
  const cut = (d: number): Vec2 => {
    // On the line of the street front moved in by d, where the row's own line crosses it.
    const [x, z] = off(p5, d),
      t = (-d - z) / uz
    return [x + ux * t, -d]
  }
  const up = ([x, z]: Vec2, h: number): Point => [x, h, z]
  const foot = eaves - 0.14,
    out = -0.2,
    bend = cut(inn),
    south = off(p5, inn),
    top0: Vec2 = [(p4[0] + p5[0]) / 2 + 0.1, (p4[1] + p5[1]) / 2 - 0.03],
    top1: Vec2 = [1.75, -2.5],
    west: Vec2 = [14.45, -inn],
    peak: Vec2 = [12.9, -2.5],
    back: Vec2 = [2.55, -4.6],
    kneeBack = -3.75
  const lay = (at: number, ...p: Point[]) => plane(k, s, brownTile, at, ...p)
  lay(foot, up(off(p5, out), foot), up(cut(out), foot), up(bend, knee), up(south, knee))
  lay(knee, up(south, knee), up(bend, knee), up(top1, ridge))
  lay(knee, up(south, knee), up(top1, ridge), up(top0, ridge + 0.2))
  lay(foot, up(cut(out), foot), [end + 0.18, foot, 0.2], up(west, knee), up(bend, knee))
  lay(knee, up(bend, knee), up(west, knee), up(peak, ridge), up(top1, ridge))
  lay(
    foot,
    [end + 0.18, foot, 0.2],
    [end + 0.22, foot, -4.62],
    [14.45, knee, kneeBack],
    up(peak, ridge),
    up(west, knee)
  )
  lay(foot, [end + 0.22, foot, -4.62], up(back, foot), [2.55, knee, kneeBack], [14.45, knee, kneeBack])
  lay(knee, [14.45, knee, kneeBack], [2.55, knee, kneeBack], up(top1, ridge), up(peak, ridge))
  lay(foot, up(p3, eaves + 0.35), up(p4, eaves + 0.35), up(top0, ridge + 0.2))
  lay(foot, up(p3, eaves + 0.35), up(top0, ridge + 0.2), up(top1, ridge))
  lay(foot, up(back, foot), up(p3, eaves + 0.35), up(top1, ridge), [2.55, knee, kneeBack])
  lay(y + 3.5, [end + 0.15, y + 3.4, -7.2], [p1[0] - 0.1, y + 3.4, -7.1], [p2[0] - 0.1, y + 4.95, -4.4], [end + 0.15, y + 4.95, -4.4]) // prettier-ignore
  // Hip and ridge tiles, gutters and pipes.
  const tiles = '#5b463c'
  for (const [a, b] of [
    [up(cut(out), foot), up(bend, knee)],
    [up(bend, knee), up(top1, ridge)],
    [up(top0, ridge + 0.2), up(top1, ridge)],
    [up(top1, ridge), up(peak, ridge)],
    [up(peak, ridge), up(west, knee)],
    [up(west, knee), [end + 0.18, foot, 0.2]],
  ] as [Point, Point][])
    k.rod(a[0], a[1] + 0.03, a[2], b[0], b[1] + 0.03, b[2], 0.075, tiles, 6)
  k.box(end / 2, foot, 0.24, end + 0.3, 0.1, 0.1, gutter)
  onEdge(k, p5, p6, (w) => k.box(w / 2, foot, 0.24, w + 0.2, 0.1, 0.1, gutter))
  for (const x of [0.45, 12.1, end - 0.1]) k.cyl(x, y + 2.4, 0.06, 0.04, 0.04, 4.9, gutter, 7)

  for (const x of [3.35, 6.6, 10.2]) dormer(k, x, { y: y + 5.95, w: 1.05, h: 1.1, set: 0.25, deep: 1.1 })
  for (const x of [4.2, 8.2, 12.1])
    stack(k, { x, z: -2.6, wide: 0.6, long: 0.95, low: y + 7.6, top: y + 10, pots: 3, brick: oldGault })
}

export default {
  id: 'w127764623',
  name: '1 to 3 Bell’s Court',
  aliases: ['Bells Court'],
  view: [-268.6, -878, -278.6, -869.5, 3.4],
  mass: (k, b) => {
    if (b.points.length !== 8) return false
    onFront(k, b, 6, (s) => row(k, s))
    if (k.scope === 'district') {
      courtGreen(k)
      kerbside(k, [b.points[5], b.points[6], [-283.6, -878.4]], ['w1426200051', 'w431083497'], flags, 7)
    }
    return true
  },
} satisfies BuildingDetail
