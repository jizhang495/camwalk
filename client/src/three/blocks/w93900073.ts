import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { plot, rect, shop, side, type Plot } from '../regional/fitzroyParts'
import { toward } from '../regional/fitzroySouthPlan'
import { deck, glazing, level, light, masonry, oriel, otherWalls, outside, reveal, wall, type Hole } from '../regional/fitzroySouthParts'
import { pitch, plate } from '../regional/magdaleneRiver'
import { waitrose } from './fitzSouthGrocers'
import { joud } from './fitzSouthDining'
import type { BuildingDetail } from './types'

// 6 to 14 Fitzroy Street, once Reston House, of about 2001 (permission
// C/00/0957). Pale stone panels and buff brick over a shop front behind round
// columns, three tall glazed oriels and a large glazed box at each end.
// https://www.geograph.org.uk/photo/8158614 (25 August 2020, corner of the Backway)
// https://www.geograph.org.uk/photo/2720853 (17 November 2011)
// https://www.geograph.org.uk/photo/3815342 (26 October 2013, from the west)
// https://www.geograph.org.uk/photo/1633472 (25 December 2009)
// https://www.geograph.org.uk/photo/1217772 (17 February 2009, blind panels to the Backway)
// Heights follow the 2019 survey. The extension approved in 2023 is not shown,
// because no picture proves that it was built. Shop boards are blank. The west
// yard and the south wall are estimates.
export const stone = 'portland:#dfcfb4',
  brick = 'gault:#cbb78f',
  joint = 'metal:#8b8a84',
  steel = 'metal:#8f979b',
  zinc = 'metal:#b4babb',
  aqua = 'glass:#8fb0ae',
  mullion = 'metal:#a4adaf'
export const high = 8.6,
  roofline = 8.95,
  head = 3.25,
  sill = 4.45,
  recess = -0.42

/** Large panels with dark joints, in courses from Y0 to Y1. */
export function panels(k: Kit, x0: number, x1: number, y0: number, y1: number, course = 0.9, upright = 2.4) {
  k.box((x0 + x1) / 2, (y0 + y1) / 2, 0.02, x1 - x0, y1 - y0, 0.05, stone)
  const rows = Math.max(1, Math.round((y1 - y0) / course)),
    cols = Math.max(1, Math.round((x1 - x0) / upright))
  for (let i = 1; i < rows; i++) k.box((x0 + x1) / 2, y0 + ((y1 - y0) * i) / rows, 0.044, x1 - x0, 0.022, 0.006, joint)
  for (let i = 1; i < cols; i++) k.box(x0 + ((x1 - x0) * i) / cols, (y0 + y1) / 2, 0.044, 0.018, y1 - y0, 0.0065, joint)
}
/** Metal band under a thin eaves plate along a wall. */
export function crown(k: Kit, x0: number, x1: number, reach = 0.42) {
  k.box((x0 + x1) / 2, high + 0.13, 0.05, x1 - x0, 0.36, 0.12, zinc)
  k.box((x0 + x1) / 2, roofline - 0.03, reach / 2 - 0.1, x1 - x0, 0.07, reach + 0.2, steel)
}
/** Glazed box round a corner, with its own roof plate. */
export function lantern(k: Kit, path: Vec2[], cols: [number, number]) {
  oriel(k, path, 0.5, [sill, 5.75, 8.05], cols, mullion, { glass: aqua, tray: zinc, trayHigh: 0.24, bar: 0.08 })
  const edge = [path[0], ...outside(path, 0.62), path[2]],
    lip = [path[0], ...outside(path, 0.95), path[2]]
  for (let i = 1; i < edge.length; i++) {
    side(k, edge[i - 1], edge[i], (w) => plate(k, rect(0, 8.1, w, 8.98), [], zinc))
    side(k, lip[i - 1], lip[i], (w) => plate(k, rect(0, 8.98, w, 9.08), [], steel))
  }
  const mid: Vec2 = [(path[0][0] + path[2][0]) / 2, (path[0][1] + path[2][1]) / 2]
  for (let i = 1; i < lip.length; i++) {
    level(k, [mid, lip[i - 1], lip[i]], 8.98, steel, -1)
    level(k, [mid, lip[i - 1], lip[i]], 9.08, steel, 1)
  }
}
/** Shop fronts between round columns, all behind the line of the wall above. */
export function colonnade(k: Kit, p: Plot, columns: number[], x0: number, x1: number, doors: Record<number, number>, clearFrom = Infinity) {
  const stops = [x0, ...columns.filter((x) => x > x0 && x < x1), x1]
  for (let i = 1; i < stops.length; i++) {
    const [l, r] = [stops[i - 1], stops[i]],
      door = doors[i]
    const clear = l >= clearFrom
    const stock = (['shelves', 'home', 'prints', 'home'] as const)[i % 4]
    shop(k, {
      l, r, trim: mullion, goods: clear ? 'clear' : door ? 'home' : stock,
      door: door ? [(l + r) / 2, door] : undefined, clearDoor: clear,
    }, p.grade, head, i, recess)
  }
  for (const x of columns) k.cyl(x, (p.base + head) / 2, -0.24, 0.21, 0.21, head - p.base, stone, 16)
  k.box((x0 + x1) / 2, head - 0.01, -0.22, x1 - x0, 0.04, 0.44, stone)
}
/** Glass wall of the ground floor under a corner box. */
export const corner = (k: Kit, p: Plot, a: Vec2, b: Vec2, cols: number, at: number, glass = 'glass:#5c757a') =>
  side(k, a, b, (w) => {
    k.box(w / 2, (p.base + p.grade(at)) / 2 + 0.1, -0.05, w, p.grade(at) + 0.2 - p.base, 0.1, zinc)
    glazing(k, w, [p.grade(at) + 0.2, 2.5, head], cols, mullion, { z: -0.04, glass })
  })

/** Blind panels of brick set back in a side wall, in two rows. */
const blind = (l: number, w: number): Hole[] =>
  [
    [0.5, 3.35],
    [4.35, 7.7],
  ].map(([b, t], i) => ({
    l,
    r: l + w,
    b,
    t: i ? t : t - 0.25,
    paint: (k: Kit, h: Hole) => {
      reveal(k, h, 0.16, brick, stone)
      masonry(k, rect(h.l, h.b, h.r, h.t), [], brick, -0.15)
    },
  }))

const model: BuildingDetail = {
  id: 'w93900073',
  name: '6–14 Fitzroy Street',
  aliases: ['Reston House'],
  view: [872.5, -308.5, 866, -295, 5.2],
  wall: brick,
  eaves: roofline,
  roofRise: 0,
  mass(k, site) {
    if (site.points.length !== 11) return false
    plot(k, site, 6, (p) => {
      const { w, ring: r, base, grade } = p
      const low = 4.6,
        inner: [Vec2, Vec2] = [
          [36.1, 13.2],
          [42.8, 27.5],
        ]
      const top = () => high
      // The upper floors stand on the front, the low yard on the west side.
      pitch(k, [r[0], r[1], r[2], inner[0], inner[1], r[6], r[7], r[8], r[9], r[10]].map(([s, d]) => [s, roofline - 0.12, -d]), deck)
      pitch(k, [r[2], r[3], r[4], r[5], inner[1], inner[0]].map(([s, d]) => [s, low, -d]), deck)

      // Front: the box at the Backway corner, stone, brick and three oriels.
      const boxed = 4.3,
        flank = 3.1,
        turn = toward(r[0], r[10], flank)
      side(k, r[0], r[1], () => {
        masonry(k, rect(boxed, head, w, high), [], brick)
        plate(k, rect(0, head, boxed, 8.1), [], stone)
        panels(k, 0, w, head, 4.32, 1.1, 3.6)
        panels(k, boxed, 8.3, 4.36, high, 0.86, 4)
        k.box(8.45, (4.36 + high) / 2, 0.09, 0.1, high - 4.36, 0.1, zinc)
        panels(k, w - 3.2, w, 4.36, high, 0.86, 4)
        k.box(w / 2, 4.34, 0.04, w, 0.05, 0.05, joint)
        crown(k, boxed, w)
      })
      const columns = [4.45, 8, 11.6, 15.2, 18.8, 22.4, 26, 29.6, 33.2]
      colonnade(k, p, columns, 4.3, w, { 1: 2, 3: 1.8, 6: 1.9, 8: 1.8 }, 15.2)
      joud(k, p)
      waitrose(k, p)
      for (const s of [13.4, 20.6, 27.8])
        oriel(k, [[s - 1.35, 0], [s + 1.35, 0]], 0.62, [4.5, 5.75, 7.3, 8.5], [2], mullion, { glass: aqua, tray: zinc, trayHigh: 0.26 })
      corner(k, p, r[0], [4.3, 0], 3, 2)
      corner(k, p, turn, r[0], 2, 0)
      lantern(k, [turn, r[0], [boxed, 0]], [2, 2])

      // Stone end wall to the Backway, with its pipe.
      const rest = Math.hypot(r[10][0] - turn[0], r[10][1] - turn[1])
      side(k, r[10], r[0], (q) => {
        plate(k, rect(0, base, rest, head), [], stone)
        plate(k, rect(0, head, q, high), [], stone)
        panels(k, 0, rest, grade(0) + 0.35, high, 0.92, 3.4)
        k.box(rest / 2, (base + grade(0) + 0.35) / 2, 0.03, rest, grade(0) + 0.35 - base, 0.07, 'stone:#aaa396')
        panels(k, rest, q, head, 4.32, 1.1, 3.4)
        k.cyl(0.1, (base + high) / 2, 0.12, 0.055, 0.055, high - base, zinc, 8)
        crown(k, 0, rest)
      })

      // Two long brick walls with blind panels, and the stair window between them.
      const wide = [...blind(1.4, 1.7), ...blind(4.1, 3.4), ...blind(8.4, 1), ...blind(10.3, 2.5), ...blind(13.7, 0.8), ...blind(15.3, 1.9)]
      wall(k, r[7], r[8], base, top, brick, wide)
      wall(k, r[8], r[9], base, top, brick, [
        { l: 0.4, r: 1.3, b: 4.4, t: 7.2, paint: light({ paint: mullion, rows: 3, jamb: brick, sill: stone, glass: aqua }) },
        { l: 0.35, r: 1.35, b: grade(0) + 0.02, t: grade(0) + 2.15, paint: light({ paint: zinc, deep: 0.12, jamb: brick, glass: 'enamel:#a4abab' }) },
      ])
      wall(k, r[9], r[10], base, top, brick, wide.map((h) => ({ ...h, l: 18.7 - h.r, r: 18.7 - h.l })))
      for (const i of [7, 8, 9])
        side(k, r[i], r[i + 1], (q) => {
          crown(k, 0, q)
          k.box(q / 2, 4, 0.02, q, 0.16, 0.06, stone)
          if (q > 5) for (const x of [3.6, 13.2]) k.box(x, 3.75, 0.09, 0.3, 0.34, 0.16, 'enamel:#e4e6e4')
        })

      // Yard side and back: service doors, a few windows and the low range.
      const shutter = light({ paint: 'grate:#8c9192', deep: 0.14, jamb: brick, glass: 'enamel:#8e9495' })
      const small = light({ cols: 2, paint: mullion, jamb: brick, sill: stone })
      wall(k, r[6], r[7], base, top, brick, [
        ...[4.5, 9.6].map((x) => ({ l: x - 1.6, r: x + 1.6, b: base + 0.25, t: 3.6, paint: shutter })),
        { l: 14.2, r: 15.3, b: base + 0.25, t: 2.5, paint: shutter },
        ...[3, 8, 13, 18, 23].map((x) => ({ l: x - 0.9, r: x + 0.9, b: 5.4, t: 6.7, paint: small })),
      ])
      side(k, r[6], r[7], (q) => crown(k, 0, q, 0.25))
      wall(k, r[5], r[6], base, top, brick)
      wall(k, r[1], r[2], base, top, brick)
      wall(k, r[2], inner[0], low - 0.1, top, brick)
      wall(k, inner[0], inner[1], low - 0.1, top, brick, [2, 6, 10, 14].map((x) => ({ l: x - 0.8, r: x + 0.8, b: 5.7, t: 6.9, paint: small })))
      otherWalls(k, p, [0, 1, 5, 6, 7, 8, 9, 10], () => low + 0.05, brick, zinc, {
        3: [3, 9].map((x) => ({ l: x - 1.4, r: x + 1.4, b: base + 0.25, t: 3.2, paint: shutter })),
      })

      // Plant behind louvred screens.
      for (const [s, d, a, b, h] of [
        [9, 14, 3.4, 3, 2.1],
        [12.5, 17.5, 3, 4, 1.3],
        [30.5, 17, 5, 2.6, 1.9],
        [24, 13, 2.2, 1.8, 1.2],
      ]) {
        k.box(s, roofline - 0.12 + h / 2, -d, a, h, b, 'grate:#9aa1a4')
        k.box(s, roofline - 0.1 + h, -d, a + 0.12, 0.08, b + 0.12, steel)
      }
    })
    return true
  },
}
export default model
