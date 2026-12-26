import { region } from '../../geo/region'
import { terrain, type Kit } from '../kit'
import { raisedFootway, roadSection } from './footways'
import { studies } from './streetStudies'

type Point = [number, number, number]
/**
 * Pavement from its mapped back edge to a wall that stands a little behind it, where the
 * map would leave a strip of grass. `side` is 1 for the right of the mapped direction, `span`
 * the range of map X, or of map Z on a street that runs north to south, and `deep` the width
 * of the strip, or its widths at the two ends of the range. A strip that people can stand on
 * slopes to the level of the ground at once, because feet are there.
 */
export function backPavement(
  k: Kit,
  way: string,
  index: number,
  side: -1 | 1,
  [from, to]: [number, number],
  deep: number | [atFrom: number, atTo: number]
) {
  if (k.scope !== 'district') return
  const road = region.roads.find((r) => r.id === way)
  if (!road?.points[index + 1]) return
  const finish = studies.get(way)?.tarmac ? 'asphalt:#aaa6a0' : 'pavement:#cbc5b9'
  const [p, q] = [road.points[index], road.points[index + 1]]
  const axis = Math.abs(q[0] - p[0]) > Math.abs(q[1] - p[1]) ? 0 : 2
  const [first, last] = typeof deep === 'number' ? [deep, deep] : deep
  // Distance behind the back edge and height above it. The strip begins just under the pavement.
  const levels = (deep: number): [number, number][] =>
    Math.max(first, last) > 0.6
      ? [
          [-0.03, -0.004],
          [Math.min(0.4, deep), -0.058],
          [deep, -0.058],
        ]
      : [
          [-0.03, -0.004],
          [deep, -0.004],
        ]
  terrain(k, () =>
    raisedFootway(road, index, side, roadSection(road, index), undefined, (a, b, c, d) => {
      // Corners b and c lie on the back edge, a and d on the kerb before them.
      const run = c[axis] - b[axis],
        clip = (v: number) => Math.min(1, Math.max(0, (v - b[axis]) / run))
      const [m, n] = [clip(from), clip(to)].sort((u, v) => u - v)
      if (n - m < 1e-3) return
      const at = (t: number, [out, y]: [number, number]): Point => {
        const mix = (i: number) => b[i] + t * (c[i] - b[i]),
          x = mix(0) - a[0] - t * (d[0] - a[0]),
          z = mix(2) - a[2] - t * (d[2] - a[2]),
          l = Math.hypot(x, z)
        return [mix(0) + (x / l) * out, Math.max(0.004, mix(1) + y), mix(2) + (z / l) * out]
      }
      const [near, far] = [m, n].map((t) => {
        const s = Math.min(1, Math.max(0, (b[axis] + t * run - from) / (to - from)))
        return levels(first + (last - first) * s)
      })
      for (let i = 1; i < near.length; i++) {
        const ring = [at(m, near[i - 1]), at(n, far[i - 1]), at(n, far[i]), at(m, near[i])]
        const [e, f] = [ring[1], ring[3]].map((v) => [v[0] - ring[0][0], v[2] - ring[0][2]])
        if (e[1] * f[0] - e[0] * f[1] < 0) ring.reverse()
        k.tri(ring[0], ring[1], ring[2], finish)
        k.tri(ring[0], ring[2], ring[3], finish)
      }
    })
  )
}
