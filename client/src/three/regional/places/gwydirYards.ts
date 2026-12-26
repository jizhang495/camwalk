import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { coat } from '../homeFinish'
import { paintItem } from '../homeGarden'
import { homePlans, toLocal } from '../homePlan'
import { parkedCar } from '../parking'
import type { Place } from '../placePainters'
import { gardenWall, pave, shrub } from '../placeParts'
import { board, brambles, cars, fences, flax, tarmac, wall, walls } from './plans/gwydirYards'

// Yard of the Gwydir Enterprise Centre and the wall of Mill Road Cemetery behind
// it. The tarmac runs from wall to wall and the notice board stands at the gates
// on https://www.geograph.org.uk/photo/6353800 and
// https://www.geograph.org.uk/photo/6353796 (both 26 December 2019). The wall is on
// https://www.geograph.org.uk/photo/6746860.
// Estimated: the edges of the tarmac away from the lane, the cars, the height of
// the wall within about 0.3 m, and the rows of small print on the board.
const post = 'enamel:#2a2f33',
  panel = '#e9eae6',
  blue = 'enamel:#2f62a8'

/** In the boards of the other yards of the row, in the frame of No. 19. */
function backFences(k: Kit) {
  const plan = homePlans.get('w52114039')![0]
  const { x, z, dx, dz } = plan.frame
  for (const [n, line] of fences.entries())
    for (const [i, b] of line.slice(1).entries()) {
      const [p, q] = [line[i], b].map((at) => toLocal(plan.frame, at))
      const middle: Vec2 = [(line[i][0] + b[0]) / 2, (line[i][1] + b[1]) / 2]
      rigid(k, k.ground(...middle), () =>
        k.at(x, 0, z, Math.atan2(-dz, dx), () =>
          paintItem(k, plan, { kind: 'fence', a: p, b: q, thick: 0.08, height: 1.6 }, n * 3 + i)
        )
      )
    }
}

/** Two posts with a white panel: a heading, a plan of the yard and rows too small to read. */
function notice(k: Kit) {
  const {
    at: [x, z],
    turn,
    wide,
    high,
  } = board
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, turn, () => {
      const top = 2.25,
        low = top - high
      for (const s of [-1, 1]) k.box(s * (wide / 2 - 0.05), top / 2 - 0.1, -0.05, 0.07, top + 0.2, 0.07, post)
      k.box(0, (top + low) / 2, 0, wide, high, 0.03, panel)
      k.sign(0, top - 0.15, 0.02, wide - 0.12, 0.16, 'Gwydir Enterprise Centre', '#e9eae6', '#23467c', 0, {
        border: false,
        height: 0.7,
        weight: 700,
        font: 'Arial,sans-serif',
        pixelsPerMetre: 260,
      })
      const patch = (u: number, y: number, w: number, h: number, tint: string) =>
        k.box(u, y, 0.017, w, h, 0.006, tint)
      patch(0, top - 0.27, wide - 0.12, 0.02, blue)
      // The long range, the small building and the offices as on the map.
      patch(-0.42, top - 0.62, 0.17, 0.5, blue)
      patch(-0.26, top - 0.82, 0.16, 0.12, blue)
      patch(-0.1, top - 0.6, 0.17, 0.09, blue)
      patch(-0.14, top - 0.42, 0.09, 0.2, blue)
      for (let i = 0; i < 9; i++) {
        patch(0.17, top - 0.38 - i * 0.085, 0.05, 0.05, blue)
        patch(0.42, top - 0.38 - i * 0.085, 0.38 - ((i * 5) % 4) * 0.045, 0.026, '#4c5258')
      }
      for (let i = 0; i < 4; i++) patch(-0.03, low + 0.4 - i * 0.085, 1.22 - i * 0.14, 0.024, '#4c5258')
    })
  )
}

/** Clump of stiff leaves that bend over at the tips. */
function leaves(k: Kit, x: number, z: number, size: number) {
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, x + z, () => {
      const n = 26
      for (let i = 0; i < n; i++) {
        const turn = i * 2.4,
          lean = 0.12 + ((i * 7) % 10) * 0.055,
          long = size * (0.75 + ((i * 3) % 5) * 0.07)
        k.at(0, 0, 0, turn, () => {
          const tint = 'foliage:' + ['#5f7a3c', '#71863f', '#4f6a38'][i % 3]
          const [r, y] = [0.05 + lean * long * 0.55, long * 0.68],
            [r2, y2] = [r + lean * long * 0.9, long * (0.98 - lean * 0.75)]
          const w = 0.028
          for (const s of [-1, 1] as const) {
            const strip = (
              a: [number, number, number],
              b: [number, number, number],
              c: [number, number, number]
            ) => (s > 0 ? k.tri(a, b, c, tint) : k.tri(a, c, b, tint))
            strip([0.04, 0, -w], [0.04, 0, w], [r, y, w])
            strip([0.04, 0, -w], [r, y, w], [r, y, -w])
            strip([r, y, -w], [r, y, w], [r2, y2, 0])
          }
        })
      }
    })
  )
}

const place: Place = {
  *paint(k) {
    // Level with the tarmac that the centre itself draws, under the mapped lane.
    for (const ring of tarmac) pave(k, ring as Vec2[], -0.03, 'asphalt:#c6c1b7')
    yield
    for (const line of walls)
      gardenWall(k, line, wall.high - 0.06, coat('gault:#a89b76').tint, coat('gault:#8f8367').tint, wall.deep)
    backFences(k)
    yield
    for (const { at, towards, paint, scale } of cars)
      parkedCar(k, {
        centre: at,
        yaw: Math.atan2(towards[0], towards[1]),
        scale,
        height: paint % 2 ? 1.05 : 0.982,
        paint,
      })
    notice(k)
    for (const item of flax) leaves(k, ...item)
    for (const [i, [x, z, size]] of brambles.entries())
      shrub(k, x, z, size, ['#58703d', '#66803f', '#4d6638'][i % 3])
  },
}
export default place
