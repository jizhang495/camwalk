import type { Vec2 } from '../../geo'
import { rigid, terrain, type Kit } from '../kit'
import { clump } from '../plants'
import { length } from '../streetPlan'
import type { Reach } from './brooksideBanks'
import { hedge, shrub, type P3 } from './placeParts'
import { railings } from './trumpingtonFronts'

// Hobson's Brook, between Brookside and Trumpington Road. The 2012
// conservation appraisal shows the water, sloping banks, railings and
// dense planting. Estimate the profiles of the mud and turf above the
// water, and groups of sedges. Keep the terrain surface under the stream.
// https://www.greatercambridgeplanning.org/media/oi2fbcnx/new-town-and-glisson-road-conservation-area-appraisal.pdf#page=48
const between = (a: Vec2, b: Vec2, t: number): Vec2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]

const turf = 'grass:#6f8b4b',
  earth = 'aggregate:#705b42'
const shallow = 'water:#495b45',
  deep = 'water:#314b44'
const finishes = [turf, earth, shallow, deep, shallow, earth, turf]

// Meet each water edge with a short earthen face. The grassy lip falls
// back to the lawn on the outside and down to the deck at each bridge.
function section([x, z, width, lip]: Reach[number]): P3[] {
  const w = width / 2,
    top = lip || -0.026
  return [
    [x - w - 0.58, -0.055, z],
    [x - w - 0.28, top, z],
    [x - w, -0.022, z],
    [x - w + 0.14, -0.022, z],
    [x + w - 0.14, -0.022, z],
    [x + w, -0.022, z],
    [x + w + 0.28, top, z],
    [x + w + 0.58, -0.055, z],
  ]
}

// Stagger the sedges between the two banks, leaving the water visible
// from the bridges and the cycleway.
export function* stream(k: Kit, runs: Reach[]) {
  let tuft = 0
  for (const run of runs) {
    const rings = run.map(section)
    for (let i = 1; i < run.length; i++) {
      const a = rings[i - 1],
        b = rings[i]
      terrain(k, () =>
        finishes.forEach((finish, j) => {
          k.tri(a[j], b[j], b[j + 1], finish)
          k.tri(a[j], b[j + 1], a[j + 1], finish)
        })
      )
      const [x, z, w, h] = run[i - 1],
        [X, Z, W, H] = run[i]
      const n = Math.round((Z - z) / 4.8)
      for (let j = 0; j < n; j++) {
        const t = (j + 0.5) / n,
          side = tuft++ % 2 ? 1 : -1
        const out = (w + t * (W - w)) / 2 + 0.17
        const u = x + t * (X - x) + side * out,
          v = z + t * (Z - z)
        const base = (h + t * (H - h)) * 0.44 - 0.04
        rigid(k, k.ground(u, v), () =>
          clump(k, [u, base, v], 0.47 + (tuft % 4) * 0.08, 0.58, tuft % 3 ? '#7a8946' : '#949450', {
            seed: u + v,
            cards: 9,
            spikes: tuft % 5 === 0,
          })
        )
      }
      yield
    }
  }
}

/** Iron railings along the road, with loose bushes or a dense screen behind them. */
export function* fringe(k: Kit, a: Vec2, b: Vec2, dense: boolean) {
  const n = Math.ceil(length(a, b) / 10),
    tints = ['#56763f', '#6b8a4a', '#45643b']
  for (let i = 0; i < n; i++) {
    const [p, q] = [between(a, b, i / n), between(a, b, (i + 1) / n)]
    railings(k, [p, q], { high: 1.15, gap: 0.32 })
    if (dense) {
      const back = ([x, z]: Vec2): Vec2 => [x - 0.95, z]
      hedge(k, [back(between(p, q, 0.04)), back(between(p, q, 0.95))], 1.25 + (i % 3) * 0.22, 1.1, tints[0])
    }
    const [x, z] = between(p, q, 0.35)
    // The two bushes opposite Nos. 5 and 6 are part of the mixed border in brooksideLawn.
    if (dense || z < 918 || z > 929)
      shrub(k, x - (dense ? 1.7 : 0.9), z, (dense ? 1.3 : 0.85) + ((i * 7) % 5) * 0.14, tints[(i + 1) % 3])
    yield
  }
}
