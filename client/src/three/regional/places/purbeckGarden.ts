import { rng } from '../../../art/pixel'
import { rigid, type Kit } from '../../kit'
import { clump, leafCard } from '../../plants'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { thicket } from '../ruralParts'
import { frameAt } from '../solidSpans'
import { noWaiting, rails } from '../yardParts'
import plan, { hedge, street, yaw } from './plans/purbeckGarden'

// Geograph 7171690 (see plan). The broad slabs and lip are already laid
// by the street. Keep both yellow lines on the north side of the asphalt.
function frontage(k: Kit) {
  const { west, east } = hedge
  noWaiting(k, [street(west, 0), street(east, 0)], [0, east - west], -2.95)
  pave(
    k,
    [street(west, -4.5), street(east, -4.5), street(east, -5.65), street(west, -5.65)],
    -0.018,
    'soil:#726247'
  )

  // Two white dividers show through the open hedge. Estimate the extent
  // of the hardstanding up to the south edge of the mapped service drive.
  const drive = frameAt([1086.3, 1857.8], Math.atan2(12.9, 40.2))
  pave(
    k,
    [street(37.3, -6.1), street(44.8, -6.1), drive(3.1, 1.8), drive(0, 1.8), street(37.3, -16.14)],
    -0.021,
    'asphalt:#b7b2a9'
  )
  for (const u of [39.8, 42.3])
    pave(
      k,
      [street(u, -6.18), street(u + 0.08, -6.18), street(u + 0.08, -11), street(u, -11)],
      -0.012,
      'marking:#e2dfd6'
    )
}

const leaves = ['#e4e68d', '#bfdb77', '#dcda72', '#bdd48b', '#a7c66c']

// Clip the outer shoots, allowing for the rounded tip of the thicket
// at each end. Face the denser sprays towards the public pavement.
function tallHedge(k: Kit, height: number, depth: number) {
  const { west, step, offset } = hedge
  thicket(k, [street(west + 0.27, offset), street(step - 0.27, offset)], depth, height - 0.14, {
    core: ['#90a149', '#9da955', '#879749'],
    tints: leaves,
    rough: 0.036,
    sprays: 29,
    size: 0.39,
  })
  const random = rng(7171691)
  for (let u = west + 0.2; u < step; u += 0.2 + random(0.68)) {
    const [x, z] = street(u, offset + 0.42 + random(0.08))
    rigid(k, k.ground(x, z), () =>
      clump(k, [x, -0.05, z], 0.14 + random(0.15), 0.27, '#a2a858', { seed: u, cards: 4 })
    )
  }
}

// The low cut is open enough to see the bays between the stems. Attach
// short sprays all along each fork, concentrating new growth at the top.
function* lowerHedge(k: Kit, height: number) {
  const { step, east, offset } = hedge
  const random = rng(7171690)
  const wood = 'bark:#736247'
  const count = Math.round((east - step) / 0.17)
  for (let i = 0; i < count; i++) {
    const u = step + ((i + 0.12 + random(0.76)) / count) * (east - step)
    const [x, z] = street(u, offset + random(0.26) - 0.13)
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, yaw, () => {
        const fork = 0.08 + random(0.34)
        const lean = random(0.18) - 0.09
        k.rod(0, -0.09, 0, lean, fork, 0, 0.015, wood, 5)
        for (const side of [-1, 0, 1]) {
          const tip = height + Math.max(0, 0.48 - (u - step)) - 0.12 - random(0.14)
          const dx = side * (0.09 + random(0.19)) - lean
          const dz = random(0.34) - 0.17
          k.rod(lean, fork, 0, lean + dx, tip, dz, 0.009, wood, 4)
          for (let j = 0; j < 13; j++) {
            const t = Math.sqrt((j + random()) / 13)
            const turn = j * 2.4 + random(1.2)
            const c = Math.cos(turn),
              s = Math.sin(turn)
            const spread = 0.09 + random(0.13)
            const rise = 0.14 + random(0.17) - 0.09 * t
            leafCard(
              k,
              (across, up) => [
                lean + dx * t + c * spread * up - s * 0.056 * across,
                fork + (tip - fork) * t + rise * up,
                dz * t + s * spread * up + c * 0.056 * across,
              ],
              leaves[Math.floor(random(leaves.length))],
              [0.62, 1.08]
            )
          }
        }
        clump(k, [0, -0.05, 0.22], 0.18 + random(0.19), 0.3, '#9fa954', { seed: i, cards: 6 })
      })
    )
    if (i % 5 === 4) yield
  }
}

export default {
  *paint(k) {
    frontage(k)
    yield
    for (const [name, line, depth, height] of plan.walls) {
      if (name === 'rail') rails(k, line, height, 'render:#e2e2db', 'castConcrete:#c3c4be', 1.26)
      else if (name === 'tall') tallHedge(k, height, depth)
      else yield* lowerHedge(k, height)
      yield
    }
  },
} satisfies Place
