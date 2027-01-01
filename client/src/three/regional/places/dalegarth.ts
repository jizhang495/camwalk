import { terrainHeight } from '@camwalk/shared'
import type { Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { at, stem, yard, yaw } from './plans/dalegarth'

// The street plate and the one on the return are at the exposed end of
// w191235193. On the long face it sits between the first two windows.
function corner(k: Kit) {
  k.at(854.8, 5.98, -1627.1, yaw, () => {
    const face = '#f0eadd',
      ink = '#37363a',
      style = { weight: 600, tracking: 0.04 }
    k.box(4.59, 2.035, 0.026, 1.09, 0.185, 0.062, face)
    k.sign(4.59, 2.035, 0.059, 1.054, 0.17, 'DALEGARTH', face, ink, 0, style)
    k.box(-0.03, 2.174, -0.795, 0.062, 0.185, 1.09, face)
    k.sign(-0.064, 2.174, -0.795, 1.054, 0.17, 'DALEGARTH', face, ink, -Math.PI / 2, style)

    // Thin rainwater pipes come down either side of the first bay group.
    for (const x of [0.915, 19.298]) {
      k.cyl(x, 3.879, 0.081, 0.039, 0.039, 7.96, 'enamel:#543732', 6)
      for (const y of [0.49, 3.11, 5.78, 7.54]) k.box(x, y, 0.06, 0.102, 0.036, 0.131, 'enamel:#4b3732')
    }
  })
}

// Only the short panels between pairs of openings are white. The tile
// hanging runs uninterrupted across the spandrels and up to the fascia.
function panels(k: Kit, wide: number, from: number, gap: number, low: number, high: number) {
  for (const x of [from, wide - from]) {
    for (const y of [low, high]) {
      k.box(x, y, 0.041, gap, 1.455, 0.038, 'enamel:#eeeae4')
      for (const side of [-1, 1]) k.box(x + gap * side * 0.275, y, 0.063, 0.021, 1.452, 0.014, 'enamel:#c0bcb5')
      k.box(x, y - 0.737, 0.046, gap, 0.035, 0.104, 'enamel:#dedbd6')
    }
  }
  k.box(wide / 2, 13.978, 0.061, wide, 0.308, 0.113, 'matte:#302f30')
  k.box(wide / 2, 14.129, 0.072, wide, 0.076, 0.125, 'enamel:#4a4b4d')
}

// Street sapling in the smaller, staked frame shown in the listing.
// The narrow trunk stays behind the kerb and the first leaves above head height.
function youngTree(k: Kit) {
  const [x, z] = stem
  k.at(x, terrainHeight(x, z), z, yaw, () => {
    const wood = 'weatheredOak:#93744e',
      bark = 'weatheredOak:#665440'
    for (const u of [-0.31, 0.31]) k.cyl(u, 0.658, 0, 0.039, 0.043, 1.439, wood, 6)
    k.box(0, 1.293, 0.04, 0.72, 0.073, 0.044, wood)
    k.rod(0, -0.03, 0, 0.033, 2.604, 0.01, 0.038, bark, 6)
    for (const [u, w, h] of [
      [-0.3, 0.64, 1.16],
      [0.283, 0.584, 1.31],
      [0.089, 0.726, 1.73],
    ]) {
      k.rod(0.021, 1.746, 0.01, u, 2.74, 0.02, 0.016, bark, 5)
      leafyShrub(k, [u, 2.14, 0.02], w, h, foliage(u < 0 ? '#718347' : '#607b39'), {
        seed: u * 23,
        cards: 43,
        size: 0.201,
      })
    }
  })
}

export default {
  *paint(k) {
    corner(k)
    k.at(854.8, 0, -1627.1, yaw, () => panels(k, 19.975, 6.62, 0.74, 10.153, 12.832))
    k.at(842.2, 0, -1642.6, Math.atan2(14.6, -11.8), () => panels(k, 18.773, 6.22, 0.692, 10.338, 12.894))
    youngTree(k)
    yield
    yield* paintYard(k, yard)
    // The property photograph shows a narrow carpet of low leaves between
    // the woody hedge and the asphalt walk. Leave the footway clear.
    const leaves = ['#67763c', '#506a34', '#798643', '#628047'].map((tint) => foliage(tint))
    for (let i = 0; i < 54; i++) {
      const d = -1.48 + i * 0.774,
        [x, z] = at(d, 5.346 - d * 0.007 + 0.06 * Math.sin(i * 1.49))
      leafyShrub(
        k,
        [x, terrainHeight(x, z) - 0.035, z],
        0.74 + 0.15 * Math.cos(i * 4.1),
        0.213 + 0.076 * Math.sin(1.91 * i),
        leaves[i % 4],
        { seed: i * 9 + 5, cards: 12, sides: 5, size: 0.18 }
      )
      if (i % 12 === 11) yield
    }
  },
} satisfies Place
