import type { Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import { flags, kerbside, pave } from '../regional/castleEndGround'
import { frontWalls } from '../regional/castleStreetPlan'
import { terraceHouse } from '../regional/castleStreetPair'
import { onFront } from '../regional/gwydirParts'
import { length, yawOf } from '../streetPlan'
import type { BuildingDetail } from './types'

// No. 37, the lower house of the pair. castleStreetPair.ts names the photographs
// and draws both. The walls along the pavement, their piers and the railings in
// the panels follow photograph 6884111 of 30 June 2021. Their height is an estimate.
function yard(k: Kit) {
  const brick = 'stock:#b7a37c',
    iron = 'enamel:#20231f'
  const [a, b] = [frontWalls[0][0], frontWalls[2][1]]
  pave(k, [a, [-273.5, -859.3], [-276.4, -863.1], [-279.3, -866.8], b], -0.03, 'setts:#b08a76')
  kerbside(k, [a, b], ['w1426200051'], flags, 7)
  terrain(k, () => {
    for (const [p, q] of frontWalls) {
      const w = length(p, q),
        at = (t: number): Vec2 => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]
      const m = at(0.5)
      k.at(m[0], 0, m[1], yawOf(p, q), () => {
        k.box(0, 0.35, 0, w, 1.1, 0.24, brick)
        k.box(0, 0.93, 0, w, 0.07, 0.32, '#8d8577')
        for (const s of [-1, 1]) {
          k.box((s * (w - 0.36)) / 2, 0.55, 0, 0.36, 1.8, 0.36, brick)
          k.box((s * (w - 0.36)) / 2, 1.49, 0, 0.46, 0.09, 0.46, '#8d8577')
        }
        const n = Math.max(2, Math.round((w - 0.8) / 0.12))
        for (let i = 0; i <= n; i++) k.box((i / n - 0.5) * (w - 0.8), 1.17, 0, 0.018, 0.42, 0.018, iron)
        k.box(0, 1.37, 0, w - 0.7, 0.035, 0.03, iron)
      })
    }
    // Red treads in the two gaps.
    for (const i of [0, 1]) {
      const [p, q] = [frontWalls[i][1], frontWalls[i + 1][0]]
      k.at((p[0] + q[0]) / 2, 0, (p[1] + q[1]) / 2, yawOf(p, q), () =>
        k.box(0, 0.02, -0.12, length(p, q), 0.1, 0.5, '#8f4a38')
      )
    }
  })
}

export default {
  id: 'w192232960',
  name: '37 Castle Street',
  view: [-261.6, -868.4, -274.9, -861.2, 5],
  mass: (k, b) => {
    onFront(k, b, 1, (s) => terraceHouse(k, s, true))
    if (k.scope === 'district') yard(k)
    return true
  },
} satisfies BuildingDetail
