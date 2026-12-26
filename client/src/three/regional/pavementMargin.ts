import type { Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { terrain, type Kit } from '../kit'
import { raisedFootway } from './footways'
import { footWidth, profiles, roadSection } from './roadSection'
import { strip } from './ruralParts'

/**
 * Fills the ground between the back of an ordinary raised pavement and a wall behind it, or slopes
 * the turf of a green up to it. `reach` gives metres from the start of the way, then from its line
 * to the wall. The first 43 cm fall from the pavement to the ground, as the feet of a walker do.
 */
export function pavementMargin(k: Kit, id: string, side: -1 | 1, reach: Vec2[], finish: string, low = -0.012) {
  const f = region.roads.find((road) => road.id === id)!,
    { stations } = profiles.get(f)!
  const wall = (s: number) => {
    const i = Math.max(
        1,
        reach.findIndex((p) => p[0] >= s)
      ),
      [a, b] = [reach[i - 1], reach[i]]
    return a[1] + ((b[1] - a[1]) * Math.max(0, s - a[0])) / (b[0] - a[0])
  }
  const [from, to] = [reach[0][0], reach[reach.length - 1][0]]
  terrain(k, () => {
    for (let i = 0; i < f.points.length - 1; i++) {
      if (stations[i] >= to || stations[i + 1] <= from) continue
      const section = roadSection(f, i),
        { point, d, half } = section,
        back = half + footWidth(f)
      const a = point(0, side * half, 0)
      const at = (p: number[]) => Math.hypot(p[0] - a[0], p[2] - a[2]) / d
      const rises: [number, number, number, number][] = []
      raisedFootway(f, i, side, section, undefined, (p, q, r, s) => rises.push([at(p), at(s), q[1], r[1]]))
      const height = (t: number, mid: number) => {
        const r = rises.find(([p, q]) => mid > p && mid < q)
        return r ? r[2] + ((r[3] - r[2]) * (t - r[0])) / (r[1] - r[0]) : low
      }
      const cuts = [
        stations[i],
        stations[i + 1],
        ...reach.map((p) => p[0]),
        ...rises.flatMap(([p, q]) => [p * d + stations[i], q * d + stations[i]]),
      ]
        .filter((s) => s >= Math.max(from, stations[i]) && s <= Math.min(to, stations[i + 1]))
        .sort((p, q) => p - q)
      cuts.slice(1).forEach((q, j) => {
        const p = cuts[j]
        if (q - p < 0.01) return
        const [t, u] = [p, q].map((s) => (s - stations[i]) / d),
          ends = [wall(p), wall(q)]
        const toe = ends.map((r) => Math.min(r, back + 0.43)) as Vec2
        const top: Vec2 = [height(t, (t + u) / 2) - 0.003, height(u, (t + u) / 2) - 0.003]
        const lay = (l: Vec2, r: Vec2, y: [Vec2, Vec2]) => {
          if (r[0] - l[0] + r[1] - l[1] > 0.02)
            strip(k, section, [side * l[0], side * l[1]], [side * r[0], side * r[1]], finish, y, t, u)
        }
        lay([back - 0.02, back - 0.02], toe, [top, [low, low]])
        lay(toe, ends as Vec2, [
          [low, low],
          [low, low],
        ])
      })
    }
  })
}
