import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { downpipe, plane, side, type Item } from '../regional/catharineParts'
import { door, eavesBoard, lights, onFront, sill, stack, type Site } from '../regional/gwydirParts'
import { coat, dim, type Point } from '../regional/homeFinish'
import { cap, flatRoof, item, one, P, up } from '../regional/newStreetWorksParts'
import { garage, vicarageAt, vicarageId } from '../regional/newStreetWorksPlan'
import { garageDoor, pave } from '../regional/placeParts'
import { crestTiles } from '../regional/schoolCourtParts'
import type { BuildingDetail } from './types'

// St Matthew's Vicarage, 24 Geldart Street: a late twentieth century house of yellow brick with
// a hipped roof, brown casements close under the eaves and a flat-roofed garage at its east end.
// https://www.geograph.org.uk/photo/5309756 (John Sutton, 13 March 2017, from the east)
// https://www.geograph.org.uk/photo/734408 (Keith Edkins, 23 March 2008, the same side)
// The main block and the low wing in the west follow the height survey of 2019. The garage lies
// outside the outline on the map. The garden side, the west wing and the ground floor to the
// street are estimates.
const brick = coat('gault:#cbab72'),
  slate = coat('slate:#6b6259'),
  brown = '#3b2f28',
  eaves = 5.2,
  ridge = 7.95
const window =
  (parts: number, transom?: number): Item['paint'] =>
  (k, o) => {
    lights(k, o, { frame: brown, parts, transom, glass: 'glass:#6f7d86' })
    sill(k, o, '#b8a47c', 0.05, 0.07, 0.06)
  }
const pair = (x: number, w = 1.25, low = 3.65, top = 5.02) => item(x, w, low, top, window(w > 0.8 ? 2 : 1))

function house(k: Kit, s: Site) {
  const [E, W, F, B, notch, step] = [0, 12.5, 0.95, 9.98, 3.04, 7.36]
  const band = (w: number) => k.box(w / 2, 2.72, 0.02, w, 0.09, 0.05, dim('#cbab72', 0.8))
  // Street front, from the east.
  side(
    k,
    s,
    P([E, F]),
    P([W, F]),
    {
      tops: eaves,
      bands: one(brick),
      items: [
        pair(1.1, 0.55),
        pair(2.6, 0.55),
        pair(5.4),
        pair(8),
        pair(10.8),
        item(5.2, 1.05, undefined, 2.3, (c, o) => door(c, { ...o, low: o.low + 0.014 }, { paint: '#4a352a', frame: brown, kind: 'glazed' }), { deep: 0.3 }),
        item(1.8, 0.95, 1.15, 2.4, window(2)),
        item(8, 1.6, 0.95, 2.4, window(3)),
        item(10.9, 1.2, 0.95, 2.4, window(2)),
      ],
    },
    (w) => {
      band(w)
      k.box(5.2, 2.5, 0.38, 1.9, 0.12, 0.8, brown)
      downpipe(k, w - 0.2, s.grade(W, -F + 0.3), eaves - 0.15, 0.08, brown)
    }
  )
  side(
    k,
    s,
    P([W, F]),
    P([W, B]),
    { tops: eaves, bands: one(brick), items: [pair(1.6), pair(6.9), item(1.3, 1.1, 0.95, 2.35, window(2))] },
    band
  )
  side(k, s, P([W, B]), P([notch, B]), {
    tops: eaves,
    bands: one(brick),
    items: [
      pair(1.6),
      pair(4.7, 1.7),
      pair(7.9),
      item(2, 1.8, 0.05, 2.25, window(2)),
      item(6.4, 2.2, 0.85, 2.3, window(3)),
    ],
  }, band)
  side(k, s, P([notch, B]), P([notch, step]), {
    tops: eaves,
    bands: one(brick),
    items: [
      item(1.3, 0.9, undefined, 2.15, (c, o) =>
        door(c, { ...o, low: o.low + 0.014 }, { paint: '#4a352a', frame: brown, kind: 'glazed' })
      ),
    ],
  })
  side(k, s, P([notch, step]), P([E, step]), {
    tops: eaves,
    bands: one(brick),
    items: [item(1.5, 1.2, 3.65, 4.9, window(2)), item(1.5, 1.2, 1, 2.3, window(2))],
  })
  side(
    k,
    s,
    P([E, step]),
    P([E, F]),
    { tops: eaves, bands: one(brick), items: [pair(3.6, 1.35, 3.5, 5)] },
    (w) => downpipe(k, 1.6, 2.8, eaves - 0.15, 0.07, '#e6e2d6', 0.04)
  )
  // Two hipped roofs in one: the high one over the west part, a lower one over the east end.
  const half = (B - F) / 2,
    rise = (ridge - eaves) / half,
    small = (step - F) / 2,
    y = (d: number) => eaves + rise * d,
    o = 0.32,
    corner = (u: number, v: number): Point => up([u, v], y(-o))
  const a1 = up([E + small, F + small], y(small)),
    a2 = up([notch + small, F + small], y(small)),
    b1 = up([notch + half, F + half], ridge),
    b2 = up([W - half, F + half], ridge),
    split = up([notch + small, F - o], y(-o)),
    valley = corner(notch - o, step + o)
  plane(k, s, slate, eaves, corner(E - o, F - o), split, a2, a1)
  plane(k, s, slate, eaves, split, corner(W + o, F - o), b2, b1, a2)
  plane(k, s, slate, eaves, corner(W + o, F - o), corner(W + o, B + o), b2)
  plane(k, s, slate, eaves, corner(notch - o, B + o), corner(W + o, B + o), b2, b1)
  plane(k, s, slate, eaves, valley, corner(notch - o, B + o), b1, a2)
  plane(k, s, slate, eaves, corner(E - o, step + o), valley, a2, a1)
  plane(k, s, slate, eaves, corner(E - o, F - o), corner(E - o, step + o), a1)
  crestTiles(k, a1, a2)
  crestTiles(k, b1, b2)
  for (const [p, r] of [
    [corner(E - o, F - o), a1],
    [corner(E - o, step + o), a1],
    [corner(W + o, F - o), b2],
    [corner(W + o, B + o), b2],
    [corner(notch - o, B + o), b1],
    [a2, b1],
  ])
    k.rod(p[0], p[1] + 0.03, p[2], r[0], r[1] + 0.03, r[2], 0.085, '#6e5a4e', 6)
  const board = { trim: '#3a332d', gutter: '#2b2725', out: o, drop: o * rise, ends: [o, o] as Vec2 }
  eavesBoard(k, P([E, F]), P([W, F]), eaves, board)
  eavesBoard(k, P([W, F]), P([W, B]), eaves, board)
  eavesBoard(k, P([W, B]), P([notch, B]), eaves, board)
  eavesBoard(k, P([notch, B]), P([notch, step]), eaves, { ...board, ends: [o, -o] })
  eavesBoard(k, P([notch, step]), P([E, step]), eaves, { ...board, ends: [-o, o] })
  eavesBoard(k, P([E, step]), P([E, F]), eaves, board)
  stack(k, { x: 5.6, z: -6.5, wide: 0.6, long: 0.6, low: 5.5, top: 8.45, pots: 1, brick, clay: '#b04a32', tall: 1.15 })
}
/** One-storey wing in the west, and the garage in the east. */
function wings(k: Kit, s: Site) {
  const [l, r, f, b, foot, top] = [12.5, 17.1, 2.95, 5.95, 2.55, 3.65],
    m = (f + b) / 2,
    gable: Vec2[] = [
      [0, foot],
      [m - f, top],
      [b - f, foot],
    ]
  side(k, s, P([l, f]), P([r, f]), { tops: foot, bands: one(brick), items: [item(2.3, 1.7, 0.95, 2.25, window(3))] })
  side(k, s, P([r, f]), P([r, b]), { tops: gable, bands: one(brick) })
  side(k, s, P([r, b]), P([l, b]), { tops: foot, bands: one(brick), items: [item(2.3, 2, 0.05, 2.2, window(3))] })
  for (const [v, q] of [
    [f, -1],
    [b, 1],
  ])
    plane(k, s, slate, foot, up([l, v + q * 0.25], foot - 0.18), up([r + 0.15, v + q * 0.25], foot - 0.18), up([r + 0.15, m], top), up([l, m], top))
  crestTiles(k, up([l, m], top), up([r + 0.15, m], top))
  const g = garage,
    [L, R] = g.u,
    [F, B] = g.v
  side(k, s, P([L, F]), P([R - 0.25, F]), { tops: g.high, bands: one(brick) }, () =>
    garageDoor(k, 2.25, s.grade(L + 2, -F + 0.3), 2.5, '#5a4335', brown)
  )
  side(k, s, P([R - 0.25, B]), P([L, B]), { tops: g.high, bands: one(brick), items: [item(2.2, 0.9, undefined, 2.1, (c, o) => door(c, { ...o, low: o.low + 0.014 }, { paint: '#5a4335', frame: brown, kind: 'boards' }))] })
  side(k, s, P([L, B]), P([L, F]), { tops: g.high, bands: one(brick) }, (w) => {
    k.box(w * 0.45, g.high - 0.35, 0.05, 0.12, 0.14, 0.1, '#e4e0d2')
  })
  flatRoof(k, [[L, F], [0, F], [0, B], [L, B]], g.high - 0.02, '#6b6a68')
  for (const [p, q] of [
    [[L, F], [0, F]],
    [[0, B], [L, B]],
    [[L, B], [L, F]],
  ] as [Vec2, Vec2][])
    cap(k, p, q, g.high - 0.14, '#4a4440', { high: 0.2, deep: 0.28, out: 0.07 })
}

export default {
  id: vicarageId,
  name: 'St Matthew’s Vicarage',
  view: [1448.6, -198.4, 1440.4, -192.6, 3.6],
  mass: (k, b) => {
    onFront(k, b, 6, (s) => {
      house(k, s)
      wings(k, s)
    })
    if (k.scope === 'district') {
      const at = vicarageAt
      pave(k, [at(-4.4, 2.7), at(-4.4, -1.3), at(-0.2, -1.3), at(-0.2, 2.7)], -0.03, 'asphalt:#8f8b86')
      pave(k, [at(-0.2, 0.95), at(-0.2, -1.3), at(17.4, -1.3), at(17.4, 2.95), at(12.5, 2.95), at(12.5, 0.95)], -0.032, 'pavement:#b0a99c')
    }
    return true
  },
} satisfies BuildingDetail
