import type { Vec2 } from '../../geo'
import { offset, type Point } from '../regional/magdaleneRiver'
import { axes } from '../regional/quaysidePlan'
import { downpipe } from '../regional/quaysideParts'
import {
  box,
  doors,
  eachWall,
  iron,
  scanOf,
  slopes,
  walling,
  white,
  type Light,
} from '../regional/tramYardParts'
import type { BuildingDetail } from './types'

// Anastasia House, East Road: a hall of ten student flats. Two distant views show
// its material and outline: pale cream brick over a banded street level, a cornice
// and a grey attic that stands back.
// https://www.geograph.org.uk/photo/7783932 (John Sutton, 28 May 2024)
// https://www.geograph.org.uk/photo/4353180 (Bill Boaden, 2 February 2015)
// Heights follow the survey of 2019. No close photograph was found: the bays,
// the windows, the door on Dover Street and the rear are estimates.
const brick = 'gault:#dccfa9',
  band = 'portland:#e2d8bf',
  attic = 'metal:#8b9196',
  floors = [0.95, 4.05, 6.85, 9.65],
  street = 3.35

const window = (x: number, sill: number, h = 1.65): Light => ({
  x,
  sill,
  w: 1.05,
  h,
  leaves: 2,
  rails: [0.7],
  paint: white,
  ledge: '#ded6c2',
  deep: 0.14,
})

const model: BuildingDetail = {
  id: 'w171285875',
  name: 'Anastasia House',
  view: [1061.6, -21.2, 1048.6, -25.6, 6.6],
  wall: scanOf(brick),
  roof: 'slate:#8b9095',
  eaves: 12.2,
  mass(k, site) {
    const p = site.points
    if (p.length !== 8) return false
    const f = axes(p[0], p[1]),
      // The arm on Dover Street stands about a metre lower.
      top = (i: number) => (i === 4 || i === 5 ? 11.9 : 12.8)
    eachWall(k, site, p, (w, i, base, ground) => {
      const g = Math.max(0, ground(w / 2)),
        high = top(i)
      const n = i === 7 ? 0 : w < 4 ? 1 : Math.round(w / 2.75),
        xs = Array.from({ length: n }, (_, j) => ((j + 0.5) * w) / n)
      const door: Light | undefined =
        i === 3
          ? {
              x: xs[2],
              sill: ground(xs[2]) + 0.05,
              w: 1.7,
              h: 2.4,
              deep: 0.3,
              fill: (kit, o) =>
                doors(kit, o, { leaves: 2, paint: 'metal:#3b4146', glass: 0.12, cols: 1, rows: 1, pull: true }),
            }
          : undefined
      const lights = xs.flatMap((x, j) =>
        floors
          .filter((_, y) => !(door && j === 2 && y === 0))
          .map((y, l) => window(x, l || (door && j === 2) ? y : g + y, y < 2 ? 1.75 : 1.6))
      )
      // Street level in pale stone with sunk joints, then brick, then the cornice.
      const low = lights.filter((o) => o.sill < street),
        upper = lights.filter((o) => o.sill > street)
      walling(k, box(0, base, w, street), band, door ? [...low, door] : low)
      walling(k, box(0, street, w, high), brick, upper)
      if (i < 4) {
        const wide = [...low, ...(door ? [door] : [])].sort((a, b) => a.x - b.x)
        for (const y of [0.55, 1, 1.45, 1.9, 2.35, 2.8]) {
          // Joints stop at the openings.
          let from = 0
          for (const o of [...wide, undefined]) {
            const to = o && y > o.sill - 0.1 && y < o.sill + o.h + 0.05 ? o.x - o.w / 2 : o ? undefined : w
            if (to === undefined) continue
            if (to - from > 0.05)
              k.box((from + to) / 2, g + y, 0.006, to - from, 0.035, 0.014, 'portland:#b3a98f')
            if (o) from = o.x + o.w / 2
          }
        }
      }
      k.box(w / 2, street + 0.06, 0.05, w + 0.1, 0.2, 0.14, band)
      k.box(w / 2, high - 0.75, 0.09, w + 0.18, 0.1, 0.2, band)
      k.box(w / 2, high - 0.62, 0.15, w + 0.3, 0.16, 0.32, band)
      k.box(w / 2, high + 0.04, -0.1, w + 0.08, 0.1, 0.36, band)
      if (door) {
        k.box(door.x, 2.95, 0.4, 2.3, 0.12, 0.9, 'metal:#3b4146')
        k.box(door.x, door.sill - 0.05, 0.1, 1.9, 0.12, 0.5, 'stone:#b9b2a5')
      }
      if (i !== 7)
        for (const x of n > 4 ? [(2 * w) / n, ((n - 1) * w) / n] : []) downpipe(k, x, g, high - 0.8, iron, 0.09)
    })
    // The attic stands 1.3 m behind the parapet under a shallow roof.
    const main: Vec2[] = [
      [0, 0],
      [22.2, 0],
      [22.18, 3.14],
      [27.79, 3.14],
      [27.8, 11.5],
      [0, 11.52],
    ]
    const flat = 12.35
    slopes(k, f, [main.map(([s, d]): Point => [s, d, flat])], 'matte:#85898b')
    const wing: Point[] = (
      [
        [18.6, 11.5],
        [27.8, 11.5],
        [27.81, 19.52],
        [18.62, 19.45],
      ] as Vec2[]
    ).map(([s, d]): Point => [s, d, 11.5])
    slopes(k, f, [wing], 'matte:#85898b')
    k.at(p[0][0], 0, p[0][1], Math.atan2(p[0][1] - p[1][1], p[1][0] - p[0][0]), () => {
      // Party wall over the lower arm.
      k.at(0, 0, -11.5, Math.PI, () => walling(k, box(-27.8, 11.4, -18.62, 12.85), brick))
      k.box(23.2, 12.88, -11.42, 9.3, 0.08, 0.34, band)
    })
    const inner: Vec2[] = [
      [0.02, 1.35],
      [21.2, 1.35],
      [23.6, 4.4],
      [26.4, 4.4],
      [26.4, 10.2],
      [0.02, 10.2],
    ].map((q) => f.map(q as Vec2))
    eachWall(k, { ...site, points: inner }, inner, (w, i) => {
      const n = i === 1 || i === 5 ? 0 : Math.round(w / 2.75)
      const lights = Array.from(
        { length: n },
        (_, j): Light => ({
          x: ((j + 0.5) * w) / n,
          sill: 12.62,
          w: 1.05,
          h: 0.95,
          leaves: 2,
          paint: 'metal:#565c60',
          deep: 0.06,
        })
      )
      walling(k, box(0, flat - 0.05, w, 13.75), attic, lights)
      for (let j = 0; j <= Math.round(w / 0.55); j++)
        k.box((j * w) / Math.round(w / 0.55), 13.68, 0.015, 0.03, 0.14, 0.03, 'metal:#767c81')
    })
    const o = offset(inner, (i) => (i === 5 ? 0 : 0.3))
      .map(f.local)
      .map(([s, d]): Point => [s, d, 13.76])
    const a: Point = [0.02, 6, 14.6],
      b: Point = [20.4, 6, 14.6],
      c: Point = [23.6, 7.3, 14.6]
    slopes(
      k,
      f,
      [
        [o[0], o[1], b, a],
        [o[1], o[2], c, b],
        [o[2], o[3], c],
        [o[3], o[4], c],
        [o[4], o[5], a, b, c],
      ],
      'metal:#969ca0'
    )
    return true
  },
}
export default model
