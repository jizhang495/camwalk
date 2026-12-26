import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  at,
  black,
  front,
  lining,
  planes,
  rect,
  sides,
  tiledDormer,
  tileOld,
  type Light,
} from '../regional/bridgeLaneParts'
import { jut, vicarageId } from '../regional/bridgeLanePlan'
import { plate, type Point } from '../regional/magdaleneRiver'
import { bracket } from '../regional/magdaleneStreet'
import { downpipe, leaf } from '../regional/quaysideParts'
import { along } from '../regional/wallFrame'
import type { BuildingDetail } from './types'

// The Old Vicarage of St Clement's, Grade II, list entry 1331884: a timber frame
// of the sixteenth century under ochre plaster, its upper floor standing out
// over Thompson's Lane and the churchyard, with a brick back wall and five
// chimney shafts set diagonally.
// https://commons.wikimedia.org/wiki/File:The_Old_Vicarage,_Thompson%27s_Lane,_Cambridge.jpg (27 October 2021)
// https://www.geograph.org.uk/photo/3879855 (9 March 2014, from the churchyard)
// https://www.geograph.org.uk/photo/744003 (22 March 2008, from the north, then white)
// Eaves and ridge follow the 2022 lidar surface. The east end, and where the
// openings of the churchyard side stand behind the trees, are estimates.
const ochre = 'matte:#dcb476',
  shade = 'matte:#d3b266',
  grey = '#b9bbb6',
  brick = 'stock:#cba392',
  eaves = 6.2,
  ridge = 10.3,
  jetty = 2.72

/** A small-paned casement in a flat grey frame. */
function pane(
  k: Kit,
  x: number,
  sill: number,
  w: number,
  h: number,
  leaves: number,
  cols: number,
  rows: number
) {
  const y = sill + h / 2,
    each = w / leaves
  for (const s of sides) {
    k.box(x + s * (w / 2 + 0.05), y, 0.02, 0.1, h + 0.2, 0.08, grey)
    k.box(x, y + s * (h / 2 + 0.05), 0.02, w, 0.1, 0.08, grey)
  }
  k.box(x, sill - 0.12, 0.05, w + 0.26, 0.05, 0.14, grey)
  for (let i = 0; i < leaves; i++)
    leaf(k, x + (i - (leaves - 1) / 2) * each, y, 0.012, each - 0.02, h, cols, rows)
}

const model: BuildingDetail = {
  id: vicarageId,
  name: 'The Old Vicarage, St Clement’s',
  view: [14.3, -598.3, 18.6, -602.4, 4],
  wall: ochre,
  roof: tileOld,
  eaves,
  mass(k: Kit, site) {
    const p = site.points
    if (p.length !== 4) return false
    const base = k.scope === 'building' ? -0.12 : -0.7
    const up = ([x, z]: Vec2, h: number): Point => [x, h, z]
    const mid = (a: Vec2, b: Vec2): Vec2 => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
    const west = mid(p[2], p[3]),
      east = mid(p[0], p[1])

    // Gable to the lane. The upper floor hangs over the lower one.
    along(k, p[2], p[3], (w) => {
      const apex: Vec2 = [w / 2, ridge - 0.1]
      plate(k, [[0, jetty], [w, jetty], [w, eaves], apex, [0, eaves]], [], ochre)
      pane(k, w / 2 - 0.55, 6.35, 0.82, 1.0, 2, 1, 3)
      k.at(0, 0, -jut, 0, () => {
        plate(k, rect(0, base, w - jut, jetty), [rect(5.55, -0.02, 6.65, 2.36)], shade)
        lining(k, rect(5.55, -0.02, 6.65, 2.36), 0, -0.2, grey)
        // Reeded doorcase of the early nineteenth century.
        const x = 6.1
        k.box(x, 1.15, -0.14, 1.1, 2.4, 0.05, '#aab4b4')
        for (const s of sides) {
          k.box(x + s * 0.58, 1.15, 0.03, 0.2, 2.36, 0.1, grey)
          for (const t of [-0.05, 0, 0.05]) k.box(x + s * 0.58 + t, 1.2, 0.085, 0.022, 2, 0.014, '#cfd1cb')
          for (const [y, h] of [
            [0.45, 0.6],
            [1.42, 0.94],
          ])
            k.box(x + s * 0.23, y, -0.105, 0.34, h, 0.02, '#98a3a4')
        }
        k.box(x, 2.44, 0.04, 1.44, 0.2, 0.12, grey)
        k.box(x, 2.57, 0.09, 1.56, 0.07, 0.24, grey)
        k.ball(x - 0.4, 1.02, -0.09, 0.035, 0.035, 0.035, 'metal:#b3935a')
        k.box(x, -0.07, 0.14, 1.4, 0.12, 0.44, 'stone:#bdb4a2')
      })
      // Moulded bressumer, and the soffit behind it.
      k.box(w / 2, jetty + 0.02, 0.04, w + 0.08, 0.26, 0.16, grey)
      k.box(w / 2, jetty + 0.17, 0.07, w + 0.12, 0.06, 0.2, '#c9cbc5')
      const q: Point[] = [at(0, jetty, 0), at(w, jetty, 0), at(w, jetty, jut), at(0, jetty, jut)]
      k.tri(q[0], q[2], q[1], '#8d8878')
      k.tri(q[0], q[3], q[2], '#8d8878')
      // Bargeboards of tile and lime under the verge.
      for (const s of sides) {
        const run = Math.hypot(w / 2, ridge - eaves)
        k.box(
          w / 2 + (s * w) / 4,
          (ridge + eaves) / 2 - 0.02,
          0.06,
          run,
          0.12,
          0.14,
          '#a59a86',
          0,
          0,
          -s * Math.atan2(ridge - eaves, w / 2)
        )
      }
      k.box(w - 0.02, 4.4, 0.02, 0.14, 3.3, 0.08, grey)
    })

    // Churchyard side.
    along(k, p[3], p[0], (w) => {
      const sash = (x: number, sill: number, width: number, h: number, lights: 2 | 3): Light => ({
        x,
        sill,
        w: width,
        h,
        lights,
        plain: true,
        ledge: grey,
      })
      const upper = [
        sash(2.2, 3.7, 0.92, 1.6, 3),
        sash(5.2, 3.7, 0.88, 1.55, 3),
        sash(13.4, 3.95, 0.9, 1.15, 3),
      ]
      const door = rect(9.85, 3.05, 10.85, 5.2)
      front(k, w, jetty, eaves, ochre, upper, ochre, [door])
      lining(k, door, 0, -0.12, grey)
      for (const o of upper)
        for (const s of sides) {
          k.box(o.x + s * (o.w / 2 + 0.05), o.sill + o.h / 2, 0.02, 0.1, o.h + 0.18, 0.08, grey)
          k.box(o.x, o.sill + o.h / 2 + s * (o.h / 2 + 0.05), 0.02, o.w, 0.1, 0.08, grey)
        }
      // French window and its small iron balcony.
      for (const s of sides) {
        leaf(k, 10.35 + s * 0.24, 4.12, -0.05, 0.47, 2.1, 1, 4)
        k.box(10.35 + s * 0.55, 4.12, 0.02, 0.1, 2.3, 0.08, grey)
      }
      k.box(10.35, 5.25, 0.02, 1.2, 0.1, 0.08, grey)
      k.box(10.35, 2.98, 0.34, 1.7, 0.06, 0.72, black)
      for (const y of [3.12, 3.92]) {
        k.box(10.35, y, 0.68, 1.7, 0.03, 0.03, black)
        for (const s of sides) k.box(10.35 + s * 0.84, y, 0.34, 0.03, 0.03, 0.7, black)
      }
      for (let i = 0; i <= 14; i++) k.box(9.51 + i * 0.12, 3.52, 0.68, 0.016, 0.8, 0.016, black)
      for (const s of sides)
        for (let i = 1; i < 6; i++) k.box(10.35 + s * 0.84, 3.52, i * 0.115, 0.016, 0.8, 0.016, black)

      k.at(0, 0, -jut, 0, () => {
        const low: Light[] = [4.9, 8.6, 12.6].map((x) => sash(x, 0.95, 0.95, 1.4, 3))
        const holes = [rect(1.55, 0.02, 2.45, 2.2)]
        lining(k, holes[0], 0, -0.2, grey)
        k.at(jut, 0, 0, 0, () =>
          front(
            k,
            w - jut,
            base,
            jetty,
            shade,
            low.map((o) => ({ ...o, x: o.x - jut })),
            shade,
            holes.map((h) => h.map(([a, b]): Vec2 => [a - jut, b]))
          )
        )
        k.box(2, 1.1, -0.12, 0.9, 2.2, 0.05, '#aab4b4')
        for (const s of sides) k.box(2 + s * 0.5, 1.12, 0.02, 0.12, 2.24, 0.1, grey)
        k.box(2, 2.28, 0.03, 1.12, 0.12, 0.12, grey)
      })
      k.box(w / 2, jetty + 0.02, 0.04, w + 0.08, 0.26, 0.16, grey)
      k.box(w / 2, jetty + 0.17, 0.07, w + 0.12, 0.06, 0.2, '#c9cbc5')
      const q: Point[] = [at(0, jetty, 0), at(w, jetty, 0), at(w, jetty, jut), at(0, jetty, jut)]
      k.tri(q[0], q[2], q[1], '#8d8878')
      k.tri(q[0], q[3], q[2], '#8d8878')
      // Four shaped brackets under the jetty.
      for (const x of [0.5, 3.4, 7, 11.4]) bracket(k, x, jetty - 0.1, -jut, -0.02, 0.62, 0.14, '#2a2522')
      downpipe(k, 1, jetty + 0.25, eaves - 0.15, '#8f938e', 0.1)
      k.at(0, 0, -jut, 0, () => downpipe(k, 1, 0.1, jetty, '#8f938e', 0.1))
      k.box(w / 2, eaves - 0.1, 0.2, w + 0.1, 0.1, 0.14, '#5d5f5a')
      for (const x of [4.6, 10.4])
        tiledDormer(k, x, 7.05, -0.72, 1.25, 1.02, 1.9, { rise: 0.5, hip: 0.1, paint: '#d8d6cc' })
    })

    // East end, plastered above brick.
    along(k, p[0], p[1], (w) => {
      plate(
        k,
        [
          [0, 2.4],
          [w, 2.4],
          [w, eaves],
          [w / 2, ridge - 0.1],
          [0, eaves],
        ],
        [],
        ochre
      )
      plate(k, rect(0, base, w, 2.4), [], brick)
      k.box(w / 2, 2.42, 0.04, w, 0.1, 0.1, grey)
      pane(k, w / 2, 3.7, 1.3, 1.25, 2, 2, 3)
      pane(k, w / 2, 7, 0.9, 0.9, 2, 1, 3)
    })

    // Brick back wall with the chimney, and a plastered field near the lane.
    along(k, p[1], p[2], (w) => {
      plate(k, rect(0, base, w, eaves), [], brick)
      plate(k, rect(w - 3.6, 2.5, w, eaves), [], ochre, 0.012)
      pane(k, w - 1.9, 3.6, 0.95, 1.15, 1, 3, 4)
      plate(k, rect(w - 3.4, base, w, 0.75), [], '#dcd6c6', 0.015)
      for (const x of [1.6, 4.1]) pane(k, x, 3.7, 0.95, 1.2, 1, 3, 4)
      for (const x of [1.6, 4.1]) pane(k, x, 1.05, 0.95, 1.2, 1, 3, 4)
      // Broad breast against the wall, stepped in below the shafts.
      const c = 7.2
      k.box(c, (base + 6.7) / 2, 0.12, 3.5, 6.7 - base, 0.5, brick)
      k.box(c, 7.9, -0.3, 3.3, 2.6, 1, brick)
      k.box(c, 9.3, -0.3, 3.5, 0.24, 1.2, 'stock:#b98f7e')
      k.box(c, 9.5, -0.3, 3.3, 0.2, 1.05, brick)
      for (let i = 0; i < 5; i++) {
        const x = c + (i - 2) * 0.66
        k.box(x, 10.9, -0.3, 0.46, 2.7, 0.46, brick, 0, Math.PI / 4)
        k.box(x, 9.72, -0.3, 0.56, 0.24, 0.56, 'stock:#b98f7e', 0, Math.PI / 4)
        k.box(x, 12.12, -0.3, 0.56, 0.12, 0.56, 'stock:#b98f7e', 0, Math.PI / 4)
        k.box(x, 12.27, -0.3, 0.64, 0.14, 0.64, 'stock:#b98f7e', 0, Math.PI / 4)
        k.cyl(x, 12.5, -0.3, 0.11, 0.13, 0.34, '#a5654c', 8)
      }
      k.box(w / 2, eaves - 0.08, 0.16, w, 0.1, 0.14, '#5d5f5a')
    })

    // Old tiles in two slopes, a little past every wall.
    const out = (a: Vec2, b: Vec2, by: number): Vec2 => {
      const l = Math.hypot(b[0] - a[0], b[1] - a[1])
      return [a[0] + ((a[0] - b[0]) * by) / l, a[1] + ((a[1] - b[1]) * by) / l]
    }
    const drop = eaves - 0.18
    const w0 = out(west, east, 0.12),
      e0 = out(east, west, 0.12)
    const [s0, s1, n0, n1] = [
      out(out(p[3], p[2], 0.3), p[0], 0.12),
      out(out(p[0], p[1], 0.3), p[3], 0.12),
      out(out(p[2], p[3], 0.3), p[1], 0.12),
      out(out(p[1], p[0], 0.3), p[2], 0.12),
    ]
    planes(
      k,
      [
        [up(s0, drop), up(s1, drop), up(e0, ridge), up(w0, ridge)],
        [up(n1, drop), up(n0, drop), up(w0, ridge), up(e0, ridge)],
      ],
      tileOld
    )
    along(k, w0, e0, (w) => k.box(w / 2, ridge + 0.02, 0, w, 0.1, 0.24, 'slate:#8f6f58'))
    return true
  },
}
export default model
