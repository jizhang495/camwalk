import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { foundationLevel } from '../foundations'
import { flat } from '../regional/jesusLaneEastParts'
import { lineOf } from '../regional/jesusLaneEastPlan'
import { houseSash, outline } from '../regional/jesusLaneHouses'
import { downpipe, face, gutter, hole, slates, wall, type Face, type Hole } from '../regional/radegundParts'
import { slope } from '../regional/wesleyCourt'
import type { Point } from './botolphMasonry'
import type { BuildingDetail } from './types'

// 4 Belmont Place, a small brick workshop in the yard behind Radegund Buildings,
// used as an architects' studio. No photograph was found. The range of two storeys
// at the south end, the low range beside it and the wing with a flat roof follow
// the Environment Agency surface of 2022, moved on to the mapped outline. Brick,
// slates, doors and windows are an estimate, so there is no sign.
// https://find-an-architect.architecture.com/pip-architecture/cambridge (address of the practice)
const brick = 'stock:#cbc3a6',
  dark = 'enamel:#39413f',
  frame = '#e6e1d3',
  coping = 'stone:#9ea09a'
const ring: Vec2[] = [
  [563, -400.5],
  [563.3, -403.4],
  [558.6, -405.3],
  [560.6, -413.4],
  [556.3, -414.3],
  [553.1, -402.4],
]
const tall = 5.8,
  high = { eave: 5.2, ridge: 6.8 },
  low = { eave: 2.6, ridge: 3.75 },
  flatRoof = 2.5

const model: BuildingDetail = {
  id: 'w653197956',
  name: '4 Belmont Place',
  view: [567.4, -409.6, 559.6, -409.4, 2.6],
  mass(k, site) {
    const level = foundationLevel(site)
    const on = (a: Vec2, b: Vec2, paint: (f: Face) => void) => face(k, site, lineOf(a, b), level, paint)
    const [p0, p1, p2, p3, p4, p5] = ring
    const windows = (list: Hole[], columns = 2) => {
      for (const o of list) houseSash(k, o, { columns, rows: 1, trim: frame, sill: coping })
    }

    // West wall on the boundary. The roofs of both ranges are drawn from here.
    on(p4, p5, (f) => {
      const { w } = f,
        join = w - tall,
        wide = 4.42,
        mid = wide / 2
      wall(k, 0, join, f.base, low.eave, brick, [], true)
      wall(k, join, w, f.base, high.eave, brick, [], true)
      const P = (x: number, y: number, e: number): Point => [x, y, -e]
      for (const [l, r, { eave, ridge }] of [
        [-0.08, join, low],
        [join - 0.06, w + 0.08, high],
      ] as const) {
        const fall = ((ridge - eave) / mid) * 0.2
        slope(k, slates, P(l, eave - fall, -0.2), P(r, eave - fall, -0.2), P(r, ridge, mid), P(l, ridge, mid))
        slope(
          k,
          slates,
          P(r, eave - fall, wide + 0.2),
          P(l, eave - fall, wide + 0.2),
          P(l, ridge, mid),
          P(r, ridge, mid)
        )
        k.box((l + r) / 2, ridge + 0.02, -mid, r - l, 0.09, 0.2, '#74787b')
      }
      gutter(k, 0, join, low.eave)
      gutter(k, join, w, high.eave)
      // Gable of the taller range over the low one.
      k.at(join, 0, -mid, -Math.PI / 2, () =>
        outline(
          k,
          wide,
          low.eave,
          [
            [0, high.eave],
            [mid, high.ridge],
            [wide, high.eave],
          ],
          brick
        )
      )
    })
    // North gable of the low range.
    on(p3, p4, (f) => {
      k.at(f.w / 2, 0, 0, 0, () =>
        outline(
          k,
          f.w,
          f.base,
          [
            [0, low.eave],
            [f.w / 2, low.ridge],
            [f.w, low.eave],
          ],
          brick
        )
      )
    })
    // Yard front: a door in the taller range, double doors and two windows in the low one.
    on(p2, p3, (f) => {
      const { w } = f,
        join = w - 12.35 + tall
      const g = Math.max(f.base + 0.1, f.ground(1, 0.2))
      const door = hole(0.8, 0.92, g + 0.04, g + 2.12, 0.12),
        pair = hole(join + 1.75, 2.1, g + 0.04, 2.3, 0.12),
        panes = [hole(join + 3.75, 1.05, 1, 2.2, 0.1), hole(join + 5.4, 1.05, 1, 2.2, 0.1)]
      wall(k, 0, w, f.base, low.eave, brick, [door, pair, ...panes], true)
      wall(k, 0, join, low.eave, high.eave, brick)
      windows(panes)
      leaf(k, door, 1)
      leaf(k, pair, 2)
      gutter(k, join, w, low.eave)
      gutter(k, 0, join, high.eave)
      downpipe(k, join + 0.12, g - 0.05, low.eave - 0.25)
    })
    // The same wall goes on over the flat roof of the wing.
    const inner: Vec2 = [ring[5][0] + 4.42 * 0.982, ring[5][1] + 4.42 * 0.1885]
    on(inner, p2, (f) => {
      const upper = [hole(1.2, 0.95, 3.2, 4.6, 0.1), hole(3, 0.95, 3.2, 4.6, 0.1)]
      wall(k, 0, f.w, flatRoof - 0.1, high.eave, brick, upper)
      windows(upper)
      gutter(k, 0, f.w, high.eave)
    })
    on(p5, p0, (f) => {
      const wide = 4.42,
        pane = hole(wide / 2, 1, 3.2, 4.6, 0.1)
      wall(k, 0, wide, f.base, high.eave, brick, [pane], true, frame)
      flat(
        k,
        [
          [0, high.eave],
          [wide, high.eave],
          [wide / 2, high.ridge],
        ],
        0,
        brick
      )
      windows([pane])
      wall(k, wide, f.w, f.base, flatRoof, brick, [], true)
      k.box((wide + f.w) / 2, flatRoof + 0.02, -0.1, f.w - wide, 0.08, 0.32, coping)
    })
    on(p0, p1, (f) => {
      const g = Math.max(f.base + 0.1, f.ground(f.w / 2, 0.2)),
        door = hole(0.85, 0.92, g + 0.04, g + 2.05, 0.12),
        pane = hole(2.05, 0.8, 1.05, 2.1, 0.1)
      wall(k, 0, f.w, f.base, flatRoof, brick, [door, pane], true)
      leaf(k, door, 1)
      windows([pane], 1)
      k.box(f.w / 2, flatRoof + 0.02, -0.1, f.w + 0.1, 0.08, 0.32, coping)
    })
    on(p1, p2, (f) => {
      const pane = hole(2.4, 1.6, 1.05, 2.1, 0.1)
      wall(k, 0, f.w, f.base, flatRoof, brick, [pane], true)
      windows([pane], 3)
      k.box(f.w / 2, flatRoof + 0.02, -0.1, f.w, 0.08, 0.32, coping)
    })
    // Flat roof of the wing.
    const y = level + flatRoof - 0.06 - level
    for (const [a, b, c] of [
      [inner, p0, p1],
      [inner, p1, p2],
    ])
      k.tri([a[0], y, a[1]], [b[0], y, b[1]], [c[0], y, c[1]], 'plaster:#8b8d8c')
    return true
  },
}

/** Boarded door, or a pair of them, in a plain frame. */
function leaf(k: Kit, { x, w, sill, head, depth }: Hole, leaves: number) {
  const y = (sill + head) / 2,
    h = head - sill
  k.box(x, y, 0.02 - depth, w - 0.1, h - 0.06, 0.05, dark)
  for (const s of [-1, 1]) k.box(x + s * (w / 2 - 0.035), y, 0.05 - depth, 0.07, h, 0.1, frame)
  k.box(x, head - 0.035, 0.05 - depth, w - 0.1, 0.07, 0.1, frame)
  k.box(x, sill - 0.02, 0.03 - depth / 2, w, 0.05, 0.12 + depth, coping)
  const n = Math.round((w - 0.1) / 0.14)
  for (let i = 1; i < n; i++)
    k.box(
      x + (i / n - 0.5) * (w - 0.14),
      y,
      0.047 - depth,
      leaves === 2 && i * 2 === n ? 0.02 : 0.009,
      h - 0.12,
      0.006,
      '#252b2a'
    )
}

export default model
