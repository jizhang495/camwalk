import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import { deep, fence, hall, leaf, parapet, paved, paving, pier, piers, steps } from '../regional/economicsPlan'
import {
  beam,
  black,
  brick,
  concrete,
  coping,
  ledge,
  level,
  shade,
  slab,
  stack,
  topStorey,
  wall,
  windows,
} from '../regional/economicsFronts'
import { front, quad, type Point } from '../regional/sidgwickFronts'
import { yawOf } from '../streetPlan'
import type { BuildingDetail } from './types'

// Middle part of the Austin Robinson Building, on piers over the paved space between
// the two main doors. A three-storey glass bay hangs over each side of it. The court
// side follows the photograph of 14 April 2008 and the covered space those of
// 13 August 2024, listed in regional/economicsFronts.ts. The bay on the west side
// shows at the edge of the view of the north end and in the 2022 surface. Its
// divisions repeat the court side.

const flags = 'flags:#a8a499',
  kerb = 'plaster:#b3b0a6'

const detail: BuildingDetail = {
  id: 'w132558227',
  name: 'Austin Robinson Building, covered entrance',
  partOf: 'w132558143',
  view: [-596.4, 314, -613.1, 319.5, 5],
  mass(k, site) {
    const [sw, se, ne, nw] = site.points
    const lift = parapet - foundationLevel(site)
    const soffit = level.soffit
    // The beams show their undersides over the open ground, so the brick starts inside them.
    const bricks = soffit + 0.02
    // The upper storeys. The bays leave a strip of brick beside the south part.
    wall(k, site, se, ne, (w) => {
      slab(k, 0, bricks, 0, w, -bricks, 0.2, brick)
      coping(k, w)
      windows(k, [[0.3, 'wide']], level.third)
      windows(k, [[0.9, 'slim']], level.second, 1)
      windows(k, [[0.3, 'wide']], level.first, 2)
      stack(k, 2.35, w - 2.45)
      beam(k, 0, w, soffit, level.band)
    })
    wall(k, site, nw, sw, (w) => {
      slab(k, 0, bricks, 0, w, -bricks, 0.2, brick)
      coping(k, w)
      windows(k, [[w - 1.8, 'wide']], level.third)
      windows(k, [[w - 1.8, 'wide']], level.second, 1)
      windows(k, [[w - 1.8, 'wide']], level.first, 2)
      stack(k, 0.1, w - 2.45)
      beam(k, 0, w, soffit, level.band)
    })
    ledge(k, site, site.points)
    topStorey(k, site, [sw, se], [nw, ne], {})

    // Ceiling between deep concrete beams, seen from below.
    k.at(se[0], lift, se[1], yawOf(se, ne), () => {
      const w = Math.hypot(ne[0] - se[0], ne[1] - se[1])
      k.box(w / 2, soffit + 0.62, -deep / 2, w + 0.5, 0.1, deep - 0.2, shade)
      for (const u of [piers[0][0], 4.75, 7.4, piers[1][0]])
        k.box(u + pier / 2, soffit + 0.35, -deep / 2, 0.42, 0.6, deep - 0.3, concrete)
      for (const v of [3.3, 6.5]) k.box(w / 2, soffit + 0.42, -v, w + 0.4, 0.44, 0.3, concrete)
      // Strip lights between the beams.
      for (const u of [3.4, 6.2, 8.9]) k.box(u, soffit + 0.52, -2.4, 0.16, 0.08, 1.3, 'enamel:#e8e6da')
    })
    const ground = paving - foundationLevel(site)
    for (const [u, v] of piers) {
      const [x, z] = hall(u + pier / 2, v + pier / 2),
        base = ground - 0.15,
        top = lift + soffit + 0.02
      k.box(x, (base + top) / 2, z, pier, top - base, pier, concrete, 0, yawOf(se, ne))
    }

    // Steel fence along the west side. Its gate stands open.
    const railing = (from: Vec2, to: Vec2, y: number) =>
      front(k, from, to, (w) =>
        k.at(0, y, 0, 0, () => {
          const n = Math.round(w / 0.115)
          for (let i = 1; i < n; i++) k.box((i * w) / n, fence.high / 2, 0, 0.018, fence.high, 0.018, black)
          for (const x of [0, w]) k.box(x, fence.high / 2, 0, 0.07, fence.high + 0.1, 0.07, black)
          for (const h of [0.14, 0.95, fence.high - 0.25]) k.box(w / 2, h, 0, w, 0.045, 0.03, black)
        })
      )
    for (const [from, to] of fence.runs) railing(hall(to, fence.v), hall(from, fence.v), ground)
    railing(hall(leaf.u, leaf.from), hall(leaf.u, leaf.to), ground)

    // Level paving through from the court, which covers its edge on that side.
    const sheet = ([u, U]: Vec2, [v, V]: Vec2, y: (u: number, v: number) => number) => {
      const corners: Vec2[] = [
        [u, v],
        [U, v],
        [U, V],
        [u, V],
      ]
      const [p, q, r, t] = corners.map(([s, d]): Point => {
        const [x, z] = hall(s, d)
        return [x, y(s, d), z]
      })
      quad(k, p, q, r, t, flags, corners)
    }
    const land = (u: number, v: number) => terrainHeight(...hall(u, v)) - foundationLevel(site)
    sheet([paved.from, paved.to], [0, paved.west], () => ground)
    // Kerb below the fence and three low steps at its gate.
    k.at(se[0], ground, se[1], yawOf(se, ne), () => {
      for (const [from, to] of [
        [paved.from, steps.from],
        [steps.to, paved.to],
      ])
        k.box((from + to) / 2, -0.38, -paved.west, to - from, 0.8, 0.24, kerb)
      const { from, to, foot, risers } = steps,
        w = to - from,
        tread = (foot - paved.west) / (risers - 1)
      const rise = (ground - land((from + to) / 2, foot)) / risers
      k.box(from + w / 2, -0.35, -paved.west, w, 0.7, 0.1, kerb)
      for (let i = 1; i < risers; i++)
        k.box(from + w / 2, -i * rise - 0.3, -paved.west - (i - 0.5) * tread, w, 0.6, tread, kerb)
    })
    return true
  },
}
export default detail
