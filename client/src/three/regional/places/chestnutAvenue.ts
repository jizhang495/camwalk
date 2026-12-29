import { rigid, type Kit } from '../../kit'
import { foliage, leafCard, leafyShrub } from '../../plants'
import type { Place } from '../placePainters'
import { thicket } from '../ruralParts'
import plan, { at, scrub } from './plans/chestnutAvenue'

// Light hawthorn against the dark foot of the avenue. The cream clusters
// are an estimate from Hugh Venables' May view, Geograph 7395660.
const bushes: [number, number, number, number, string][] = [
  [34.7, 4.77, 2.55, 2.36, '#64763d'],
  [36.4, 4.82, 3.5, 3.72, '#829857'],
  [38.6, 4.48, 2.6, 2.84, '#6c8144'],
]

function blossom(k: Kit, x: number, z: number, width: number, height: number) {
  const { tints, light = 1 } = foliage('#fff7d9')
  for (let i = 0; i < 38; i++) {
    const a = x + i * 2.4
    const c = Math.cos(a),
      s = Math.sin(a)
    const t = 0.16 + (0.79 * i) / 38
    const r = (width * 0.45 - 0.12) * Math.sqrt(1 - t * t)
    const y = (height - 0.21) * t * 0.89
    leafCard(
      k,
      (u, v) => [
        x + c * (r + v * 0.22) - s * u * 0.15,
        y + v * 0.19 + u * 0.045,
        z + s * (r + v * 0.22) + c * u * 0.15,
      ],
      tints[i % tints.length],
      [0.82 * light, 1.34 * light]
    )
  }
}

// Round out the shoulders of the nearest crowns without adding stems
// or changing the survey heights. The low sprays clear both walks.
function* crowns(k: Kit) {
  const [west, north, east, south] = plan.bounds
  for (const [x, z, height, width] of plan.trees) {
    if (x < west || z < north || x > east || z > south) continue
    const { tints } = foliage(height > 15 ? '#597736' : '#4e6b37')
    const count = height > 15 ? 152 : 68
    rigid(k, k.ground(x, z), () => {
      for (let i = 0; i < count; i++) {
        const a = z + i * 2.4
        const c = Math.cos(a),
          s = Math.sin(a)
        const t = i / count
        const reach = width * (0.46 + 0.058 * Math.sin(i * 4.39)) * Math.sqrt(1 - t ** 4)
        const y = 4.25 + (height - 6.2) * t
        const rise = 0.91 + 0.64 * Math.cos(i * 1.72)
        // Keep the shared leaf print at branch scale on the broadest crowns.
        const half = Math.min(0.72, width * 0.058)
        const length = Math.min(1.82, reach * 0.5)
        leafCard(
          k,
          (u, v) => [
            x + c * (reach + length * (v - 0.87)) - s * half * u,
            y + rise * v + 0.56 * u,
            z + s * (reach + length * (v - 0.87)) + c * half * u,
          ],
          tints[i % tints.length],
          [0.52, 0.94 + 0.34 * t]
        )
      }
    })
    yield
  }
}

export default {
  *paint(k) {
    yield* crowns(k)
    for (const [, line, depth, height] of scrub) {
      thicket(k, line, depth, height, {
        core: ['#476029', '#435d2b', '#516a31'],
        rough: 0.105,
        sprays: 2.9,
        size: 0.59,
      })
      yield
    }
    for (const [s, right, width, height, colour] of bushes) {
      const [x, z] = at(s, right)
      rigid(k, k.ground(x, z), () => {
        leafyShrub(k, [x, -0.05, z], width, height, foliage(colour), {
          cards: 156,
          seed: s,
          size: 0.56,
          sides: 7,
        })
        blossom(k, x, z, width, height)
      })
      yield
    }
  },
} satisfies Place
