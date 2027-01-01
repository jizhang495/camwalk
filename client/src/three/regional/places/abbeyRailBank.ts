import { rng } from '../../../art/pixel'
import { absolute, type Kit } from '../../kit'
import { clump } from '../../plants'
import type { Place } from '../placePainters'
import { railOverhead } from '../railOverhead'
import { thicket } from '../ruralParts'
import { offset, parallel } from '../yardPlan'
import { masts, track, verge } from './plans/abbeyRailBank'

// John Sutton's view towards the station shows tufts of grass among
// long trails of ivy on the rail fence. Leave gaps by the mast feet.
function tussocks(k: Kit, u: number) {
  const rand = rng(6283908 + u)
  for (let i = 0; i < 37; i++) {
    const [x, z] = offset(track, u + rand(20), 3.6 + rand(1.47))
    clump(k, [x, k.ground(x, z) - 0.045, z], 0.24 + rand(0.47), 0.81, i % 3 ? '#918949' : '#b49e58', {
      seed: i,
      cards: 5,
    })
  }
}

export default {
  *paint(k) {
    absolute(k, () => railOverhead(k, masts))
    yield
    thicket(k, verge, 1.52, 1.14, { size: 0.66 })
    yield
    for (const [a, b, height] of [
      [148, 168, 0.82],
      [181, 211, 1.31],
      [224, 243, 1.04],
      [247, 263, 1.6],
      [272, 296, 1.35],
      [304, 317, 1.29],
      [328, 343, 0.78],
    ]) {
      thicket(k, parallel(track, a, b, 2.84), 1.16, height, { sprays: 3.5, size: 0.72, rough: 0.25 })
      yield
    }
    for (let u = 130; u < 350; u += 20) {
      absolute(k, () => tussocks(k, u))
      yield
    }
  },
} satisfies Place
