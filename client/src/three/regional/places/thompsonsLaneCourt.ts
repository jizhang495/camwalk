import type { Kit } from '../../kit'
import { stand } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { alongParts } from '../placeParts'
import { cycleStand } from '../stEdmundsCycles'
import { hoops, low, trees, wall, yaw } from './plans/thompsonsLaneCourt'

// Low wall, staked olive trees and cycle hoops before 5 Thompson's Lane. The
// photograph stands in plans/thompsonsLaneCourt.ts.
const brick = 'stock:#d9c9a6',
  stake = 'matte:#7b6248'

function* paint(k: Kit) {
  for (const [line, high] of [
    [wall, 0.66],
    [low, 0.4],
  ] as const)
    yield* alongParts(k, line, 1.9, (size) => {
      k.box(0, high / 2 - 0.1, 0, size + 0.005, high + 0.2, 0.22, brick)
      k.box(0, high + 0.03, 0, size + 0.005, 0.07, 0.235, 'stock:#c3ae86')
    })
  for (const p of trees)
    stand(k, p, yaw, () => {
      for (const a of [0.4, 2.5, 4.6]) {
        const [c, s] = [Math.cos(a), Math.sin(a)]
        k.rod(c * 0.42, -0.1, s * 0.42, c * 0.09, 1.25, s * 0.09, 0.03, stake, 6)
      }
      k.cyl(0, 1.16, 0, 0.1, 0.1, 0.05, 'matte:#2b2b28', 8)
    })
  for (const [i, { at, yaw: turn }] of hoops.entries()) stand(k, at, turn, () => cycleStand(k, i + 4, 1))
}
export default { paint } satisfies Place
