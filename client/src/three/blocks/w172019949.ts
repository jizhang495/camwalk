import type { Vec2 } from '../../geo'
import { panes, pipe, plot, rect, rooflight, side, sides } from '../regional/fitzroyParts'
import { cover, facing, light, Roof, type Hole } from '../regional/fitzroySouthParts'
import type { Point } from '../regional/magdaleneRiver'
import { at, front, main, masonry, otherWalls, returns, wall, wing } from '../regional/paradiseParts'
import type { BuildingDetail } from './types'

// Carl Hunter House, at the corner of Paradise Street and Adam and Eve Street:
// two storeys in buff brick under dark tiles, with a balcony, a white dormer
// gable and a green shutter towards Paradise Street.
// Seen beyond 80 to 86 Paradise Street in a street photograph in the Grafton
// Centre planning report of 2023, which is not free to copy and serves only as
// evidence. That shows the side towards Paradise Street from far away. The front
// on Adam and Eve Street and the rear are estimates. Heights follow the 2019
// survey.
const brick = 'gault:#cfb088',
  tile = 'slate:#6b665f',
  white = 'enamel:#ecebe5',
  brown = 'enamel:#4c4139',
  green = 'enamel:#405a4c',
  boards = 'enamel:#3d3632',
  glass = 'glass:#586770',
  rail = 'metal:#4c5a50'
const pane = (cols: number, rows = 1) => light({ cols, rows, paint: brown, jamb: brick, sill: 'stone:#b1a896', glass, deep: 0.1, stile: 0.07, bar: 0.06 })
/** Roller shutter with its box and rails. */
const shutter = (x: number, y: number, w: number, h: number): Hole =>
  at(x, y - 0.3, w, h + 0.3, (k, o) => {
    returns(k, rect(o.l, o.b, o.r, o.t), 0.18, brick)
    k.box(x, (o.b + o.t) / 2, -0.16, w, o.t - o.b, 0.03, green)
    for (let v = y + 0.12; v < y + h - 0.2; v += 0.16) k.box(x, v, -0.142, w - 0.12, 0.02, 0.014, 'enamel:#33493d')
    k.box(x, o.t - 0.13, -0.08, w, 0.26, 0.16, green)
    for (const s of sides) k.box(x + s * (w / 2 - 0.03), (o.b + o.t) / 2, -0.12, 0.07, o.t - o.b, 0.08, 'metal:#59605c')
  })

const model: BuildingDetail = {
  id: 'w172019949',
  name: 'Carl Hunter House',
  view: [1056.5, -150.5, 1066.4, -158.7, 3],
  wall: brick,
  roof: tile,
  eaves: 6.2,
  roofRise: 2.7,
  mass(k, site) {
    if (site.points.length !== 8) return false
    plot(k, site, 4, (p) => {
      const { ring: r, base, grade, w } = p
      const eave = { h: 6.3, slope: 0.62, out: 0.45 },
        // Ridge away from Adam and Eve Street, over the wing beside Paradise Street.
        south = new Roof([{ a: [-1.5, 0], b: [7, 0], out: 0.35 }, { a: [7, 0], b: [7, 11.2], ...eave }, { a: [7, 11.2], b: [-1.5, 11.6], out: 0.3 }, { a: [-1.5, 11.6], b: [-1.5, 0], ...eave }], tile),
        middle = main({ s: [6.8, 11.8], d: [0, 8.6], e: 4.7, ridge: 7.3, at: 5, rear: 4.6, tint: tile, ends: [0, 0], out: 0.35 }),
        north = wing([11.6, 16.6], [0, 10.4], 6.1, 7.35, tile, 0.2),
        yard: Vec2[] = [[6.9, 8.4], [12, 8.4], [12, 10.2], [6.9, 11]],
        roofs = [south, middle, north],
        top = cover(roofs, [{ ring: yard, h: 3.4 }])
      for (const q of roofs) q.paint(k, boards, 'matte:#6f6257', 0.18)
      facing(k, yard.map(([s, d]): Point => [s, 3.38, -d]), 'matte:#8a8b88', 1)
      const high = (q: Vec2) => {
        const h = top([Math.max(-1.4, Math.min(16.5, q[0])), Math.max(0.05, Math.min(11, q[1]))])
        return Number.isFinite(h) ? h : 3.4
      }
      // Adam and Eve Street: a gable at each side of a lower range with shutters.
      const y = grade(3)
      front(k, p, 0, 6.9, high, brick, [at(1.6, y + 0.95, 1.5, 1.25, pane(2)), at(5.1, y + 0.95, 1.5, 1.25, pane(2)), at(1.6, 3.7, 1.4, 1.2, pane(2)), at(5.1, 3.7, 1.4, 1.2, pane(2)), at(2.75, 6.3, 0.9, 1.1, pane(1))])
      front(k, p, 6.9, 11.7, high, brick, [shutter(9.3, grade(9.3), 3, 2.5), at(8.2, 3.3, 1.1, 0.95, pane(2)), at(10.4, 3.3, 1.1, 0.95, pane(2))])
      front(k, p, 11.7, w, high, brick, [
        at(12.75, base, 1, y + 2.1 - base, (k, h) => {
          returns(k, rect(h.l, h.b, h.r, h.t), 0.12, brick)
          k.box(12.75, (h.b + h.t) / 2, -0.1, 0.94, h.t - h.b, 0.05, green)
        }),
        at(14.6, grade(14.6) + 0.95, 1.5, 1.25, pane(2)), at(12.75, 3.8, 0.9, 1.15, pane(1)), at(14.6, 3.8, 1.4, 1.15, pane(2)),
      ])
      // Side towards Paradise Street. Every stretch runs from the west to the east.
      const [, , , , back, corner, notch, near] = r,
        yp = p.grade(0)
      const run = Math.hypot(notch[0] - corner[0], notch[1] - corner[1])
      wall(k, corner, notch, base, high, brick, [
        shutter(2.7, yp, 2.5, 2.35),
        at(0.75, base, 0.95, yp + 2.1 - base, (k, h) => {
          returns(k, rect(h.l, h.b, h.r, h.t), 0.12, brick)
          k.box(0.75, (h.b + h.t) / 2, -0.1, 0.9, h.t - h.b, 0.05, 'enamel:#46403b')
        }),
        at(1.4, 3.35, 1.2, 1.7, pane(2)), at(3.5, 3.6, 0.9, 1.25, pane(1)),
      ])
      side(k, corner, notch, () => {
        k.box(2.2, yp + 2.72, 0.05, run - 0.5, 0.3, 0.08, white)
        // White dormer gable over the eaves.
        k.at(1.7, 0, 0.12, 0, () => {
          masonry(k, [[-1.15, 5.7], [1.15, 5.7], [0, 6.95]], [], white, 0.08)
          panes(k, 0, 6.05, 0.1, 0.7, 0.55, 2, 1, brown, { glass })
          for (const s of sides) k.box(s * 0.62, 6.36, 0.12, 1.75, 0.16, 0.14, boards, 0, 0, s * -0.83)
        })
      })
      wall(k, near, r[0], base, high, brick, [at(1, 3.7, 0.7, 1.2, pane(1)), at(1, yp + 0.95, 0.7, 1.2, pane(1))])
      wall(k, notch, near, base, high, brick)
      // Balcony above the west part of the ground floor.
      const edge = Math.hypot(corner[0] - back[0], corner[1] - back[1])
      wall(k, back, corner, base, high, brick, [at(edge / 2, 3.3, 0.9, 1.9, pane(1))])
      wall(k, r[3], back, base, high, brick, [at(1.5, 3.3, 1.8, 1.95, pane(2)), at(1.5, yp + 0.95, 1.3, 1.2, pane(2))])
      side(k, r[3], back, (q) => {
        k.box(q / 2, 3.12, 0.42, q, 0.16, 0.84, 'stone:#a9a193')
        k.box(q / 2, 4.15, 0.8, q, 0.05, 0.05, rail)
        for (let i = 0; i <= 14; i++) k.box(0.03 + ((q - 0.06) * i) / 14, 3.66, 0.8, 0.025, 0.95, 0.025, rail)
        for (const s of [0.03, q - 0.03]) k.box(s, 4.15, 0.4, 0.05, 0.05, 0.8, rail)
        for (const s of [0.2, q - 0.2]) k.rod(s, 2.3, 0.02, s, 3.04, 0.7, 0.045, rail, 6)
      })
      otherWalls(k, p, [0, 3, 4, 5, 6, 7], high, brick, undefined, { 2: [at(2.5, base, 1, 2.05 - base, pane(1)), at(5.5, 0.95, 1.4, 1.1, pane(2)), at(13, 3.6, 1.4, 1.2, pane(2)), at(13, 0.95, 1.4, 1.2, pane(2)), at(2.8, 3.7, 1.2, 1.1, pane(2))] })
      // Inner walls over the low yard.
      wall(k, [6.98, 0], [6.98, 11.1], 3.2, 6.28, brick)
      wall(k, [11.62, 10.3], [11.62, 0], 3.2, 6.08, brick)
      wall(k, [11.8, 8.58], [6.9, 8.58], 3.2, 4.6, brick)
      for (const x of [6.95, 11.65]) pipe(k, x, base, 4.7, 0.08, boards)
      const slope = (7.3 - 4.7) / 5
      for (const x of [8.2, 10.4]) rooflight(k, x, 2.8, 4.7 + slope * 2.8, 0.8, 1.1, Math.atan(slope))
    })
    return true
  },
}
export default model
