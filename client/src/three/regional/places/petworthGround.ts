import type { Vec2 } from '../../../geo'
import { terrain, type Kit } from '../../kit'
import type { Place } from '../placePainters'
import { column, noWaiting, paintYard, stand, stripe } from '../yardParts'
import { geldart, lamp, matthews, petworth, pole, stone, yard, young } from './plans/petworthGround'

// Marks on the road and what stands on the open ground. Bays of Petworth Street:
// https://www.geograph.org.uk/photo/8140155 (2 September 2025). Double yellow lines:
// https://www.geograph.org.uk/photo/6334489 (2 December 2019, end of Petworth Street),
// https://www.geograph.org.uk/photo/5995654 (12 May 2018, Young Street),
// https://www.geograph.org.uk/photo/5309756 (13 March 2017, Geldart Street) and
// https://www.geograph.org.uk/photo/5913742 (27 August 2018, St Matthew's Court).
// Estimated: where each line begins and ends, by about 2 m.
const kerb = 2.95

/** Dashed edge of a row of parking places, with a line across both ends. */
function bays(k: Kit, line: Vec2[], [from, to]: Vec2, r: number) {
  stripe(k, line, [from, to], r, { wide: 0.075, dash: 1, gap: 0.95 })
  for (const s of [from, to])
    for (let i = 0; i < 5; i++) stripe(k, line, [s - 0.04, s + 0.04], r + Math.sign(r) * (0.17 + i * 0.37), { wide: 0.37 })
}

export default {
  *paint(k) {
    bays(k, petworth, [12.2, 77.8], 0.935)
    bays(k, petworth, [21.8, 75.2], -0.935)
    for (const side of [1, -1]) noWaiting(k, petworth, side > 0 ? [5.2, 11.4] : [5.2, 19.6], side * kerb)
    yield
    noWaiting(k, young, [3, 109], -kerb)
    noWaiting(k, young, [3, 24.5], kerb)
    noWaiting(k, young, [87.5, 109], kerb)
    yield
    for (const [from, to] of [
      [5.4, 21],
      [26.4, 46.6],
    ])
      noWaiting(k, geldart, [from, to], kerb)
    noWaiting(k, geldart, [5.4, 64], -kerb)
    for (const side of [1, -1]) noWaiting(k, matthews, [8, 34], side * kerb)
    yield
    yield* paintYard(k, yard)
    stand(k, lamp, Math.PI, () => column(k, 6, 'metal:#8d9292'))
    terrain(k, () => k.cyl(pole[0], 3.6, pole[1], 0.085, 0.12, 7.6, 'matte:#6f5f4c', 9))
    terrain(k, () => {
      const [x, z] = stone
      k.cyl(x, 0.33, z, 0.115, 0.14, 0.9, 'stone:#a9a698', 10)
      k.cyl(x, 0.83, z, 0.06, 0.115, 0.1, 'stone:#a9a698', 10)
    })
  },
} satisfies Place
