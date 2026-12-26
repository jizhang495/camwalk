import type { Vec2 } from '../../geo'
import { yawOf } from '../streetPlan'
import { plate, ribbon } from './bodleyMasonry'
import { bedEdge, bedShrubs, bedWall, parkRail, parkShrubs, streetRail } from './epworthCourtPlan'
import { pave, shrub } from './placeParts'
import { terrain, type Kit } from '../kit'

const iron = 'enamel:#1f4a40'
/** Green railings with a rounded head, on a low brick kerb. */
function railing(k: Kit, line: Vec2[], kerb: number, high: number, brick: string) {
  line.slice(1).forEach((b, i) => {
    const a = line[i],
      long = Math.hypot(b[0] - a[0], b[1] - a[1]),
      n = Math.max(1, Math.round(long / 2.2)),
      yaw = yawOf(a, b)
    for (let j = 0; j < n; j++) {
      const f = (j + 0.5) / n,
        w = long / n
      k.at(a[0] + f * (b[0] - a[0]), 0, a[1] + f * (b[1] - a[1]), yaw, () => {
        k.box(0, kerb / 2 - 0.1, 0, w, kerb + 0.2, 0.24, brick)
        k.box(0, kerb + 0.02, 0, w, 0.06, 0.29, 'brick:#c08069')
        for (const y of [kerb + 0.14, high - 0.14]) k.box(0, y, 0, w, 0.04, 0.02, iron)
        k.box(-w / 2, (kerb + high) / 2, 0, 0.05, high - kerb, 0.05, iron)
        const bars = Math.round(w / 0.115)
        for (let s = 1; s < bars; s++)
          k.box((s / bars - 0.5) * w, (kerb + high) / 2, 0, 0.014, high - kerb, 0.014, iron)
      })
    }
  })
}

/** Beds, shrubs and railings. The kinds of shrub are estimates, except for the wisteria on the rails of 2013. */
export function courtGround(k: Kit) {
  terrain(k, () => {
    railing(k, parkRail, 0.2, 1.2, 'brick:#cf917a')
    railing(k, streetRail, 0.5, 1.35, 'brick:#cb8a72')
    const [a, b] = bedWall,
      w = Math.hypot(b[0] - a[0], b[1] - a[1])
    // The brick end wall falls towards the street under a red coping.
    k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yawOf(a, b), () => {
      const h = w / 2
      for (const z of [-0.12, 0.12])
        plate(
          k,
          [
            [-h, -0.15],
            [h, -0.15],
            [h, 1.6],
            [-h, 0.55],
          ],
          [],
          z,
          'stock:#fbe9cc'
        )
      for (const x of [-h, h]) k.box(x, x < 0 ? 0.2 : 0.72, 0, 0.02, x < 0 ? 0.7 : 1.75, 0.24, 'stock:#fbe9cc')
      ribbon(
        k,
        [
          [-h - 0.03, 0.55],
          [h + 0.03, 1.62],
        ],
        0.08,
        -0.16,
        0.16,
        'brick:#c08069'
      )
    })
  })
  pave(k, [streetRail[3], streetRail[4], bedWall[0], ...bedEdge], -0.03, 'aggregate:#5d4d3f')
  bedShrubs.forEach(([[x, z], size], i) => shrub(k, x, z, size, ['#55703f', '#6b7a4a', '#4c663c'][i % 3]))
  parkShrubs.forEach(([[x, z], size], i) => shrub(k, x, z, size, ['#5d7f45', '#728a4e'][i % 2]))
  for (const [x, z, size, tint] of [
    [588.4, -344.4, 1.15, '#8d83ad'],
    [589.6, -344.4, 1.3, '#7d8f55'],
    [590.9, -344.3, 1.2, '#968bb5'],
    [592.1, -344.4, 0.95, '#7b8c56'],
  ] as const)
    shrub(k, x, z, size, tint)
}
