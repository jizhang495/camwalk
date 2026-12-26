import type { Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { terrain, type Kit } from '../kit'
import { raisedFootway } from './footways'
import { footWidth, roadSection } from './roadSection'
import { backAt, kerbAt, type Edge } from './sturtonEdges'

// Paving and lines that follow a kerb which is not parallel to the mapped line, for the
// streets between Norfolk Street and St Matthew's Church.
type Edges = Record<-1 | 1, Edge>

/** Points beside a kerb, `out` metres behind it. Less than zero lies on the road. */
export const besideKerb = (
  on: (s: number, r: number) => { at: Vec2 },
  edges: Edges,
  side: -1 | 1,
  [from, to]: Vec2,
  out: number
): Vec2[] => {
  const stops = [from, ...edges[side].map((p) => p[0]).filter((s) => s > from + 0.3 && s < to - 0.3), to]
  return stops.map((s) => on(s, side * (kerbAt(edges[side], s) + out)).at)
}

/**
 * Slabs on top of a pavement, from one distance to another and between two shares of its width.
 * Their height is that of `kerbside`, 4 mm above its tarmac.
 */
export function slabs(
  k: Kit,
  way: string,
  edges: Edges,
  list: [side: -1 | 1, from: number, to: number, finish: string, near?: number, far?: number][]
) {
  const f = region.roads.find((road) => road.id === way)!,
    width = footWidth(f)
  terrain(k, () => {
    let start = 0
    for (let i = 0; i < f.points.length - 1; i++) {
      const section = roadSection(f, i),
        { point, d, half } = section
      const crown = half + width,
        toe = crown + 0.43
      for (const [side, from, to, finish, near = 0, far = 1] of list) {
        const [a, b] = [Math.max(from, start), Math.min(to, start + d)]
        if (b - a < 0.05) continue
        // The pavement falls to each side street.
        const rises: [t: number, u: number, from: number, to: number][] = []
        const origin = point(0, side * half, 0)
        const run = (q: number[]) => Math.hypot(q[0] - origin[0], q[2] - origin[2]) / d
        raisedFootway(f, i, side, section, undefined, (p, _q, _r, v) => {
          rises.push([run(p), run(v), (p[1] + 0.037) / 0.067, (v[1] + 0.037) / 0.067])
        })
        const at = (s: number, v: number) => {
          const t = (s - start) / d,
            kerb = kerbAt(edges[side], s),
            r = kerb + 0.135 + (backAt(edges[side], s) - kerb - 0.135) * (near + (far - near) * v)
          const band = rises.find(([p, q]) => t >= p - 1e-6 && t <= q + 1e-6),
            up = band ? band[2] + ((band[3] - band[2]) * (t - band[0])) / (band[1] - band[0]) : 0
          const lift =
            r <= crown
              ? 0.03 + (0.036 * Math.max(0, r - half)) / width
              : (0.066 * Math.max(0, toe - r)) / (toe - crown)
          return { p: point(t, side * r, Math.max(-0.02, -0.024 + (lift + 0.028) * up)), r }
        }
        const stops = [
          a,
          ...edges[side].map((p) => p[0]).filter((s) => s > a + 0.2 && s < b - 0.2),
          ...rises.flatMap(([t, u]) => [t, u].map((v) => start + v * d)).filter((s) => s > a && s < b),
          b,
        ].sort((p, q) => p - q)
        const all = stops.flatMap((s, j) => {
          if (!j) return [s]
          const n = Math.max(1, Math.ceil((s - stops[j - 1]) / 1.6))
          return Array.from({ length: n }, (_, m) => stops[j - 1] + ((s - stops[j - 1]) * (m + 1)) / n)
        })
        const across = 3
        all.slice(1).forEach((q, j) => {
          const p = all[j]
          if (q - p < 0.01) return
          for (let m = 0; m < across; m++) {
            const [u, v] = side > 0 ? [m, m + 1] : [m + 1, m]
            const [w, x, y, z] = [at(p, u / across), at(p, v / across), at(q, v / across), at(q, u / across)]
            const uv: Vec2[] = [
              [p, w.r],
              [p, x.r],
              [q, y.r],
              [q, z.r],
            ]
            k.tri(w.p, x.p, y.p, finish, [uv[0], uv[1], uv[2]])
            k.tri(w.p, y.p, z.p, finish, [uv[0], uv[2], uv[3]])
          }
        })
      }
      start += d
    }
  })
}
