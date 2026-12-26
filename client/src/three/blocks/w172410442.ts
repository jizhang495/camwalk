import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { at, planes, rect } from '../regional/bridgeLaneParts'
import { plate } from '../regional/magdaleneRiver'
import { stack } from '../regional/magdaleneStreet'
import { black, fronts, gaultArch, gutter, slate, stoop, yellow } from '../regional/portugalDoors'
import { axes } from '../regional/quaysidePlan'
import { downpipe } from '../regional/quaysideParts'
import { along } from '../regional/wallFrame'
import type { BuildingDetail } from './types'

// 15 Portugal Place, behind the yard of No. 16: a gault brick house of three storeys
// between two lower ends. Its heights and the line of its ridge follow the 2022 lidar
// surface. No free photograph shows more than its roof and blank gable, for example
// https://www.geograph.org.uk/photo/6224647 (30 July 2019),
// so every door and window here is an estimate in the manner of its neighbours.
const eaves = 8.6,
  ridge = 11.7,
  [l, r] = [1.7, 8.6],
  low = 5.4

const model: BuildingDetail = {
  id: 'w172410442',
  name: '15 Portugal Place',
  view: [92.6, -604.6, 95.6, -611, 6],
  wall: yellow,
  roof: slate,
  eaves,
  mass(k: Kit, site) {
    const p = site.points
    if (p.length !== 4) return false
    const base = k.scope !== 'building' ? -0.6 : -0.12,
      F = axes(p[3], p[0]),
      deep = 6.8,
      front: Vec2[] = [2.75, 5.15, 7.55].map((x) => [x, 0])
    along(k, p[3], p[0], (w) => {
      fronts(
        k,
        base,
        low,
        [
          { l: 0, r: l, tint: yellow, head: gaultArch },
          { l: r, r: w, tint: yellow, head: gaultArch },
        ],
        [{ x: 9.65, sill: 1.3, w: 0.85, h: 1.5 }]
      )
      fronts(
        k,
        base,
        eaves,
        [{ l, r, tint: yellow, head: gaultArch }],
        [
          ...[front[0], front[2]].map(([x]) => ({ x, sill: 1.35, w: 1, h: 1.7 })),
          ...front.map(([x]) => ({ x, sill: 4.15, w: 1, h: 1.6 })),
          ...front.map(([x]) => ({ x, sill: 6.7, w: 0.95, h: 1.3 })),
        ],
        [{ x: front[1][0], floor: 0.36, spring: 2.55, paint: 'enamel:#24322c' }]
      )
      stoop(k, { x: front[1][0], w: 1.2, out: 0.5, floor: 0.36, rail: 'plain' }, 0, yellow)
      gutter(k, l, r, eaves + 0.02)
      downpipe(k, l + 0.15, 0, eaves - 0.1, black, 0.07)
      const m = deep / 2
      planes(
        k,
        [
          [at(l - 0.1, eaves, -0.16), at(r + 0.1, eaves, -0.16), at(r + 0.1, ridge, m), at(l - 0.1, ridge, m)],
          [at(l - 0.1, ridge, m), at(r + 0.1, ridge, m), at(r + 0.1, eaves, deep + 0.16), at(l - 0.1, eaves, deep + 0.16)],
          // Lean-to roofs of the two low ends rise against the gables.
          [at(-0.1, low, -0.12), at(l, low + 0.9, -0.12), at(l, low + 0.9, deep + 0.1), at(-0.1, low, deep + 0.1)],
          [at(r, low + 0.9, -0.12), at(w + 0.1, low, -0.12), at(w + 0.1, low, deep + 0.1), at(r, low + 0.9, deep + 0.1)],
        ],
        slate
      )
      stack(k, l + 0.4, -m - 0.2, 0.75, 1.7, 9.5, 13.1, 'stock:#c9bb9c', 4)
      stack(k, r - 0.4, -m + 0.2, 0.75, 1.7, 9.5, 13, 'stock:#c9bb9c', 4)
      for (const [a, b] of [
        [0, l],
        [r, w],
      ])
        k.tri(
          [a, low, 0],
          [b, low, 0],
          a ? [a, low + 0.9, 0] : [b, low + 0.9, 0],
          yellow
        )
    })
    // Blank gables, one over each low end.
    for (const [a, b] of [
      [F.map([l, 6.8]), F.map([l, 0])],
      [F.map([r, 0]), F.map([r, 6.8])],
    ])
      along(k, a, b, (w) =>
        plate(k, [[0, low - 0.4], [w, low - 0.4], [w, eaves], [w / 2, ridge - 0.03], [0, eaves]], [], yellow)
      )
    for (const [a, b] of [
      [p[0], p[1]],
      [p[2], p[3]],
    ])
      along(k, a, b, (w) => plate(k, rect(0, base, w, low), [], yellow))
    along(k, p[1], p[2], (w) => {
      const [q, s] = [w - r, w - l]
      fronts(
        k,
        base,
        eaves,
        [{ l: q, r: s, tint: yellow, head: gaultArch }],
        [q + 1.5, s - 1.5].flatMap((x) => [1.4, 4.15, 6.7].map((sill) => ({ x, sill, w: 0.95, h: 1.35 })))
      )
      for (const [a, b] of [
        [0, q],
        [s, w],
      ]) {
        plate(k, rect(a, base, b, low), [], yellow)
        k.tri([a, low, 0], [b, low, 0], a ? [a, low + 0.9, 0] : [b, low + 0.9, 0], yellow)
      }
    })
    return true
  },
}
export default model
