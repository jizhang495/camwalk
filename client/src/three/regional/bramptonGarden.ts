import { rigid, type Kit } from '../kit'
import { foliage, leafyShrub } from '../plants'
import { paleHigh, type Pale, type Shrub } from './bramptonPlanting'
import { dim } from './homeFinish'
import { along } from './placeParts'

/** Loose shrubs. Those behind the houses are seen from the lanes and have fewer leaves. */
export function* shrubs(k: Kit, list: Shrub[], cards: number) {
  for (const [i, [x, z, size, tint]] of list.entries()) {
    rigid(k, k.ground(x, z), () =>
      leafyShrub(
        k,
        [x, -0.03, z],
        1.2 * size,
        0.98 * size,
        foliage(tint),
        { seed: (x * 7 + z * 3) % 6, size: 0.3 + 0.12 * size, cards: Math.round(cards * Math.min(1.6, 0.4 + size * 0.45)) }
      )
    )
    if (i % 6 === 5) yield
  }
}
/** Pointed wooden pales on two rails, with a post every 1.8 m. */
export function* pickets(k: Kit, list: Pale[]) {
  for (const { line, tint } of list) {
    const tones = [1, 0.9, 1.07, 0.95].map((by) => 'matte:' + dim(tint, by))
    along(k, line, 1.8, (size, bay, last) => {
      const n = Math.max(2, Math.round(size / 0.135))
      for (const y of [0.24, paleHigh - 0.24]) k.box(0, y, -0.022, size, 0.07, 0.03, tones[1])
      for (let i = 0; i < n; i++) {
        const x = ((i + 0.5) / n - 0.5) * size,
          tone = tones[(i * 3 + bay) % 4]
        k.box(x, (paleHigh - 0.04) / 2 + 0.02, 0.004, 0.075, paleHigh - 0.08, 0.018, tone)
        k.box(x, paleHigh - 0.02, 0.004, 0.053, 0.053, 0.017, tone, 0, 0, Math.PI / 4)
      }
      for (const x of last ? [-size / 2, size / 2] : [-size / 2])
        k.box(x, paleHigh / 2 - 0.03, -0.06, 0.08, paleHigh - 0.02, 0.08, tones[1])
    })
    yield
  }
}
