import { rng } from '../../../art/pixel'
import type { Vec2 } from '../../../geo'
import { region } from '../../../geo/region'
import { rigid, terrain, type Kit } from '../../kit'
import { clump } from '../../plants'
import type { Place } from '../placePainters'
import { alongParts } from '../placeParts'
import plan from './plans/dittonPonds'

// Young planting and three weathered rails on the western bank, March 2022.
// The 2024 walk still describes young planting. Estimate the growth, timber
// sizes and the dry June verge by the fork in Sutton's 2025 view.
// https://www.geograph.org.uk/photo/7111934
// https://www.theedkins.co.uk/jo/walks/chisholm.htm
// https://www.geograph.org.uk/photo/8074346
const wood = 'wood:#796b52'
function* rails(k: Kit, line: Vec2[]) {
  yield* alongParts(k, line, 2.2, (w, i, last) => {
    // End posts sit inside the span so neither projects into a gate.
    const post = (x: number) => k.box(x, 0.49, 0.008, 0.096, 1.22, 0.096, 'wood:#675d48')
    post(-w / 2 + (i === 0 ? 0.048 : 0))
    if (last) post(w / 2 - 0.048)
    for (const y of [0.24, 0.58, 0.93]) k.box(0, y, -0.037, w, 0.09, 0.038, i % 3 ? wood : 'wood:#84765f')
  })
}

function* gate(k: Kit, line: Vec2[]) {
  yield* alongParts(k, line, 1, (w) => {
    for (const x of [-1, 1]) k.box(x * (w / 2 - 0.04), 0.56, 0, 0.08, 0.96, 0.072, wood)
    for (const y of [0.16, 0.55, 0.96]) k.box(0, y, 0.018, w, 0.074, 0.036, wood)
    k.box(0, 0.56, -0.017, Math.hypot(w - 0.1, 0.8), 0.066, 0.036, wood, 0, 0, Math.atan2(0.8, w - 0.1))
    for (const y of [0.16, 0.96]) k.box(0.08 - w / 2, y, -0.023, 0.16, 0.04, 0.024, 'metal:#606258')
  })
}

// Each tuft follows the ground at its root. Keep the shaded blades upright.
function tuft(
  k: Kit,
  x: number,
  z: number,
  h: number,
  w: number,
  tint: string,
  options: Parameters<typeof clump>[5]
) {
  rigid(k, k.ground(x, z), () => clump(k, [x, -0.06, z], h, w, tint, options))
}

function* bank(k: Kit, id: string) {
  const line = region.water.find((f) => f.id === id)!.points
  const rand = rng(Math.round(100 * line[0][0]))
  yield* alongParts(k, [...line, line[0]], 1.25, (w) => {
    if (rand() < 0.25) return
    const height = 0.2 + rand(0.47)
    for (const side of [-1, 1])
      tuft(k, side * rand(w / 2), rand(0.38) - 0.19, height, 0.48, side < 0 ? '#838d4e' : '#7d8042', {
        seed: rand(6.28),
        cards: 4,
        spikes: rand() < 0.12,
      })
  })
}

// Leave the full three metres of asphalt and the fork at w1324475014 clear.
const approach: Vec2[] = [
  [2644.5, -1686.9],
  [2615.6, -1629.2],
  [2609.1, -1615.5],
]

export default {
  *paint(k) {
    for (const [name, line] of plan.walls) {
      if (name.endsWith('-gate')) yield* gate(k, line)
      else yield* rails(k, line)
    }
    terrain(k, () => {
      for (const [x, z] of plan.trees) {
        k.cyl(x, 0.38, z, 0.07, 0.063, 0.86, '#acbca0', 7)
        k.box(x - 0.08, 0.43, z, 0.035, 1.02, 0.035, wood)
        tuft(k, x, z, 0.24, 0.54, '#808446', { seed: x, cards: 6 })
      }
    })
    yield
    yield* bank(k, 'w1013635747')
    yield* bank(k, 'w1013635748')
    const rand = rng(8074346)
    yield* alongParts(k, approach, 1, (w) => {
      for (const side of [-1, 1]) {
        // Individual fans overlap across the dry verge. Avoid rows of
        // isolated reed clumps as on the wet bank farther down the path.
        for (let i = 0; i < 7; i++) {
          const tone = rand() < 0.45 ? '#a18f57' : '#818948'
          tuft(k, rand(w) - w / 2, side * (2.22 + rand(2.1)), 0.37 + rand(0.37), 1.16, tone, {
            seed: rand(6.28),
            cards: 1,
            spikes: rand() < 0.38,
          })
        }
      }
    })
  },
} satisfies Place
