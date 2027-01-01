import { rng } from '../../../art/pixel'
import type { Vec2 } from '../../../geo'
import { absolute, type Kit } from '../../kit'
import { clump } from '../../plants'
import { fringe } from '../grantchesterFringe'
import type { Place } from '../placePainters'
import type { P3 } from '../placeParts'

// John Sutton, Geograph 8337682 (9 June 2026) and 7994895 (12 March 2025).
// The surface stays open under the three willows. Follow the east waterline of
// r1943297 from the footbridge north, with reeds only at the ends.
const bank: Vec2[] = [
  [-210.39, 533.03],
  [-202.39, 525.22],
  [-203.1, 521.93],
  [-202.29, 516.7],
  [-203.37, 513.93],
  [-201.06, 512.65],
  [-201.6, 511.48],
  [-204.58, 511.98],
  [-205.17, 510.48],
  [-206.74, 509.56],
  [-208.72, 505.64],
  [-210.81, 497.59],
  [-212.4, 495.25],
  [-213.74, 492.23],
  [-214.2, 490.29],
  [-213.06, 488.36],
  [-210.86, 487.41],
  [-205.55, 486.38],
]

// Floating leaves below the mill and near the bridge. Approximate patches
// projected onto the pond from the June view, clear of the punt stage.
const patches = [
  [-232.53, 520.94, 2.43, 0.98, -0.52, 51],
  [-232.92, 523.11, 2.64, 1.13, -0.3, 63],
  [-232.86, 525.45, 2.26, 0.93, -0.66, 42],
  [-223.46, 522.31, 2.31, 1.33, -0.39, 96],
  [-225.75, 526.37, 2.89, 1.02, 0.68, 48],
  [-217.38, 523.34, 1.69, 0.87, -0.97, 30],
  [-226.41, 520.21, 1.11, 0.78, -0.48, 26],
  [-228.77, 526.08, 1.55, 0.89, -0.14, 36],
  [-220.6, 524.6, 1.38, 0.8, 0.25, 30],
  [-230.42, 524.72, 0.72, 0.54, -0.21, 15],
]

function leaves(k: Kit) {
  const rand = rng(8337682)
  for (const [i, [x, z, a, b, yaw, count]] of patches.entries()) {
    k.at(x, 0, z, yaw, () => {
      for (let j = 0; j < count; j++) {
        const r = Math.sqrt((j + 0.5) / count)
        const t = j * 2.4 + i * 0.67
        const u = a * r * Math.cos(t),
          v = b * r * Math.sin(t)
        const radius = 0.086 + rand(0.026),
          start = rand(6.28)
        const tone = rand(),
          tint = tone < 0.35 ? '#83a54f' : tone < 0.75 ? '#789342' : '#a4b666'
        // A shallow dish with a V-shaped cleft. The millpond is at datum.
        const hub: P3 = [u, 0.005, v]
        const rim = (angle: number): P3 => [
          u + radius * Math.cos(angle),
          0.012 + rand(0.006),
          v + radius * Math.sin(angle),
        ]
        let previous = rim(start)
        for (let n = 1; n <= 8; n++) {
          const next = rim(start + n * 0.747)
          k.tri(hub, next, previous, tint, undefined, [0.81, 1, 1])
          previous = next
        }
      }
    })
  }
}

// Emergent bed between the footbridge and the near leaves. The bank is
// shallow here. Keep the exposed stems at the water's edge shorter.
function rushes(k: Kit) {
  const rand = rng(7994895)
  for (let j = 0; j < 64; j++) {
    const r = Math.sqrt((j + 0.5) / 64),
      a = j * 2.4
    const x = -221.18 + 2.54 * r * Math.cos(a),
      z = 528.42 + 2.07 * r * Math.sin(a)
    const h = 1.08 - r * 0.59 + rand(0.34)
    clump(k, [x, -0.087, z], h, 0.37 + rand(0.22), j % 3 ? '#699340' : '#95ad45', {
      cards: 9,
      seed: rand(6.28),
      spikes: rand() < 0.2,
    })
  }
}

export default {
  *paint(k) {
    yield* fringe(k, bank.slice(0, 3), true)
    yield* fringe(k, bank.slice(2, 15), false)
    yield* fringe(k, bank.slice(14), true)
    absolute(k, () => {
      leaves(k)
      rushes(k)
    })
  },
} satisfies Place
