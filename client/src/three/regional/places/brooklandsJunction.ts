import { region } from '../../../geo/region'
import { terrain, type Kit } from '../../kit'
import { length } from '../../roadPlan'
import type { Place } from '../placePainters'
import { roadSection } from '../roadSection'
import { rail } from './plans/brooklandsJunction'

// Roy Hughes looking towards the A1134, 21 May 2022.
// https://www.geograph.org.uk/photo/7179848
// Two iron rails on capped posts. Estimate the spacing from the bend.
function meadowEdge(k: Kit) {
  const iron = 'metal:#353432'
  for (let i = 1; i < rail.length; i++) {
    const [x, z] = rail[i - 1],
      [X, Z] = rail[i]
    const count = Math.max(1, Math.round(length(rail[i - 1], rail[i]) / 2.55))
    for (let j = i === 1 ? 0 : 1; j <= count; j++) {
      const a = x + ((X - x) * j) / count,
        b = z + ((Z - z) * j) / count
      // Splayed shoe, worn collar and ball finial above the top bar.
      const worn = j % 3 ? 'metal:#56544e' : 'metal:#66605a'
      k.cyl(a, 0.04, b, 0.048, 0.065, 0.17, 'metal:#493f36', 8)
      k.cyl(a, 0.45, b, 0.04, 0.046, 0.66, iron, 8)
      k.cyl(a, 0.769, b, 0.051, 0.055, 0.033, worn, 8)
      k.cyl(a, 0.805, b, 0.063, 0.034, 0.04, iron, 8)
      k.cyl(a, 0.845, b, 0.052, 0.063, 0.04, worn, 8)
      k.cyl(a, 0.877, b, 0.016, 0.052, 0.025, worn, 8)
    }
    for (const h of [0.28, 0.71]) k.rod(x, h, z, X, h, Z, 0.019, iron, 6)
  }
}

// Use the same bends as the north kerb in residentialKerbs. Following
// the split carriageway axes instead would cross the path at the fork.
function margins(k: Kit) {
  const path = region.roads.find((f) => f.id === 'w87281292')!
  for (let i = 1; i <= 3; i++) {
    const { d, point } = roadSection(path, i)
    const end = i === 3 ? 5.25 : d
    // Short lengths follow the fall to the lights.
    for (let s = 0; s < end; s += 4) {
      const u = s / d,
        v = Math.min(s + 4, end) / d
      const strip = (left: number, right: number, level: number, finish: string) => {
        const a = point(u, left, level),
          b = point(u, right, level),
          c = point(v, right, level),
          e = point(v, left, level)
        k.tri(a, b, c, finish)
        k.tri(a, c, e, finish)
      }
      // A narrow band of grit under the rail, just above the path.
      strip(-1.39, -1.205, -0.011, 'aggregate:#857359')
      const paint = s === 4 ? 'marking:#bda463' : 'marking:#c6a855'
      for (const r of [1.19, 1.32]) strip(r - 0.022, r + 0.022, -0.002, paint)
    }
  }
}

export default {
  *paint(k) {
    terrain(k, () => meadowEdge(k))
    yield
    terrain(k, () => margins(k))
  },
} satisfies Place
