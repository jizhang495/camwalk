import { offset, type Point } from '../regional/magdaleneRiver'
import { axes } from '../regional/quaysidePlan'
import { downpipe } from '../regional/quaysideParts'
import {
  block,
  box,
  crest,
  doors,
  eachWall,
  gutter,
  iron,
  scanOf,
  slate,
  slopes,
  walling,
  white,
  type Light,
} from '../regional/tramYardParts'
import type { BuildingDetail } from './types'

// Eastings, 191 East Road, student rooms and an office of the university. The
// height survey of 2019 gives eaves of 12 m, a ridge of 16 m along the road and a
// lower wing at the back. No photograph was found. Four storeys follow from the
// eaves, while the map counts three. The yellow brick, the white windows, their
// bays and the doors are estimates, drawn plainly and without lettering.
const brick = 'gault:#c8b68c',
  eaves = 12.05,
  ridge = 15.9,
  floors = [1, 4, 6.95, 9.85]

const window = (x: number, sill: number, w = 1.15): Light => ({
  x,
  sill,
  w,
  h: 1.45,
  leaves: w > 0.9 ? 2 : 1,
  rails: [0.68],
  paint: white,
  head: 'gault:#d6c79f',
  high: 0.22,
  ledge: '#ded8c8',
})

const model: BuildingDetail = {
  id: 'w171285881',
  name: 'Eastings',
  aliases: ['191 East Road'],
  view: [1050.6, -2.6, 1037.2, -6.8, 6.4],
  wall: scanOf(brick),
  roof: scanOf(slate),
  eaves,
  mass(k, site) {
    const p = site.points
    if (p.length !== 8) return false
    const f = axes(p[1], p[2])
    eachWall(k, site, p, (w, i, base, ground) => {
      const g = Math.max(-0.3, ground(w / 2))
      const rows = (xs: number[], from = 0, wide = 1.15) =>
        xs.flatMap((x) => floors.slice(from).map((y, j) => window(x, j || from ? y : g + y, wide)))
      const entry = (x: number): Light => ({
        x,
        sill: ground(x) + 0.05,
        w: 1.5,
        h: 2.4,
        deep: 0.25,
        head: 'gault:#d6c79f',
        fill: (kit, o) => doors(kit, o, { leaves: 2, paint: 'enamel:#2f3d4b', glass: 0.3, cols: 1, rows: 2 }),
      })
      if (i === 1) {
        // Seven bays, the middle one with the stair and the door.
        const xs = Array.from({ length: 7 }, (_, j) => 1.55 + j * 2.8)
        const plain = xs.filter((_, j) => j !== 3)
        walling(k, box(0, base, w, eaves), brick, [
          ...rows(plain),
          entry(xs[3]),
          ...floors.slice(1).map((y) => window(xs[3], y - 0.6, 0.8)),
        ])
        k.box(xs[3], ground(xs[3]) + 2.85, 0.45, 2.1, 0.12, 1, 'metal:#5b6468')
        for (const s of [-0.95, 0.95])
          k.rod(xs[3] + s, ground(xs[3]) + 3.5, 0.03, xs[3] + s, ground(xs[3]) + 2.9, 0.85, 0.014, iron, 5)
        for (const x of [2.95, 17]) downpipe(k, x, g, eaves - 0.2, iron, 0.09)
        for (const [l, r] of [
          [0, xs[3] - 0.76],
          [xs[3] + 0.76, w],
        ])
          block(k, (l + r) / 2, (base + g + 0.5) / 2, 0.012, r - l, g + 0.5 - base, 0.03, 'clay:#7a5a4b')
      } else if (i === 3)
        walling(
          k,
          box(0, base, w, eaves),
          brick,
          w > 12 ? [window(13.6, floors[1], 0.8), window(13.6, floors[2], 0.8)] : []
        )
      else if (i === 4) walling(k, box(0, base, w, eaves), brick, rows([1.8, 4.6, 7.4, 10.1]))
      else if (i === 5) walling(k, box(0, base, w, eaves), brick, rows([2.7]))
      else if (i === 6) {
        walling(k, box(0, base, w, eaves), brick, [
          ...rows([2, 6.4]),
          ...floors.slice(1).map((y) => window(4.2, y - 0.6, 0.8)),
          entry(4.2),
        ])
      } else if (i === 7) walling(k, box(0, base, w, eaves), brick, rows([3.2, 8.4, 13.6, 18.4], 0, 0.8))
      else walling(k, box(0, base, w, eaves), brick)
      if (w > 3) {
        for (const y of [floors[1] - 0.72, floors[3] - 0.65])
          block(k, w / 2, y, 0.015, w + 0.03, 0.15, 0.05, 'gault:#ab9a74')
        gutter(k, w, eaves - 0.16, 0.3, iron, 0.1)
      }
    })
    const o = offset(p, (i) => (i === 3 ? 0.05 : 0.36)).map(f.local),
      low = eaves - 0.13
    const at = (i: number): Point => [...o[i], low]
    const a: Point = [7.2, 8.3, ridge],
      b: Point = [13.1, 8.3, ridge],
      c: Point = [4.2, 12.2, 14.1],
      d: Point = [4.2, 18.3, 14.1]
    const near: Point = [o[7][0], 16.5, low]
    slopes(
      k,
      f,
      [
        [at(1), at(2), b, a],
        [at(2), at(4), b],
        [at(4), at(5), c, a, b],
        [near, at(1), a, c],
        [at(7), near, c, d],
        [at(5), at(6), d, c],
        [at(6), at(7), d],
      ],
      slate
    )
    for (const [m, n] of [
      [a, b],
      [at(1), a],
      [at(2), b],
      [at(4), b],
      [c, d],
      [at(6), d],
      [at(7), d],
    ] as const)
      crest(k, f, m, n)
    return true
  },
}
export default model
