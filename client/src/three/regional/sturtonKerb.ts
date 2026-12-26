import type { Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { terrain, type Kit } from '../kit'
import type { Kerbside } from './kerbside'
import { raisedFootway } from './footways'
import { footWidth, roadSection } from './roadSection'
import { strip } from './ruralParts'
import { backAt, kerbAt, type Edge } from './sturtonEdges'

// Kerbs, yellow lines and bay marks of Sturton Street, for its three places.
const yellow = 'marking:#cbb057',
  pale = 'marking:#d3d1c8',
  tarmac = 'asphalt:#bab5ac',
  pavement = 'asphalt:#aeaaa2',
  buff = 'tactile:#cdbf9f'

/**
 * The kerb line for `kerbside`, in short pieces where the kerb or the back of the pavement moves. A
 * slanting back edge reaches up to 80 mm further than it is measured, below the fronts.
 */
export const kerbOf = (edge: Edge, open: Vec2[], drives: Vec2[]): Kerbside => ({
  line: edge.slice(1).flatMap(([s, kerb, back], i) => {
    const [s0, kerb0, back0] = edge[i],
      wide = Math.max(Math.abs(back - back0), Math.abs(kerb - kerb0)),
      // A sudden change takes no more than one step every 5 cm.
      n = Math.max(1, Math.min(Math.ceil(wide / 0.08), Math.round((s - s0) / 0.05)))
    return Array.from({ length: n }, (_, j) => {
      // A hair apart, so that each end keeps its own width.
      const end = (v: number, inset: number): [number, number, number, number] => {
        const at = kerb0 + ((kerb - kerb0) * v) / n,
          outer = back0 + ((back - back0) * v + Math.abs(back - back0)) / n
        return [s0 + ((s - s0) * v) / n + inset, at, at, outer]
      }
      return [end(j, i + j ? 1e-5 : 0), end(j + 1, 0)]
    }).flat()
  }),
  open,
  drives,
})

/**
 * Double yellow lines, the broken edge of the parking bays and tarmac in place of the kerb at a side
 * street. A second layer of tarmac below the pavement keeps grass out of the joints between its pieces.
 */
export function kerbMarks(
  k: Kit,
  way: string,
  edges: Record<-1 | 1, Edge>,
  lines: [side: -1 | 1, from: number, to: number][],
  bays: [side: -1 | 1, from: number, to: number][],
  open: Record<-1 | 1, Kerbside>
) {
  const f = region.roads.find((road) => road.id === way)!
  /** A strip `inset` metres into the road, in whatever pieces its kerb has. */
  function beside(
    side: -1 | 1,
    from: number,
    to: number,
    inset: number,
    wide: number,
    finish: string,
    y = -0.003
  ) {
    const edge = edges[side]
    let start = 0
    for (let i = 0; i < f.points.length - 1; i++) {
      const section = roadSection(f, i),
        end = start + section.d,
        [a, b] = [Math.max(from, start), Math.min(to, end)]
      const cuts = [a, ...edge.map((p) => p[0]).filter((s) => s > a && s < b), b]
      if (b > a)
        cuts.slice(1).forEach((q, j) => {
          const p = cuts[j]
          const at = (out: number): Vec2 => [side * (kerbAt(edge, p) - out), side * (kerbAt(edge, q) - out)]
          strip(
            k,
            section,
            at(inset - wide / 2),
            at(inset + wide / 2),
            finish,
            y,
            (p - start) / section.d,
            (q - start) / section.d
          )
        })
      start = end
    }
  }
  /** The layer under the pavement of one side. */
  function bed(side: -1 | 1) {
    const edge = edges[side]
    let start = 0
    for (let i = 0; i < f.points.length - 1; i++) {
      const section = roadSection(f, i),
        end = start + section.d
      const cuts = [start, ...edge.map((p) => p[0]).filter((s) => s > start && s < end), end]
      cuts.slice(1).forEach((q, j) => {
        const p = cuts[j]
        const [near, far] = [p, q].map((s) => [kerbAt(edge, s) + 0.1, backAt(edge, s) - 0.02])
        strip(
          k,
          section,
          [side * near[0], side * far[0]],
          [side * near[1], side * far[1]],
          pavement,
          -0.034,
          (p - start) / section.d,
          (q - start) / section.d
        )
      })
      start = end
    }
  }
  terrain(k, () => {
    bed(-1)
    bed(1)
    for (const side of [-1, 1] as const)
      for (const [from, to] of open[side].open ?? []) beside(side, from, to, -0.065, 0.17, tarmac, -0.008)
    for (const [side, from, to] of lines)
      for (const inset of [0.2, 0.33]) beside(side, from, to, inset, 0.05, yellow)
    for (const [side, from, to] of bays)
      for (let s = from; s < to; s += 2) beside(side, s, s + 0.95, 2.02, 0.07, pale)
  })
}

/**
 * Paving on top of the pavement beside a side street, from one distance to another. `tarmac` covers what the
 * footway of the side street lays there. `blisters` is the buff paving behind the dropped kerb.
 */
export function patches(
  k: Kit,
  way: string,
  edges: Record<-1 | 1, Edge>,
  list: [side: -1 | 1, from: number, to: number, kind: 'tarmac' | 'blisters'][]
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
      for (const [side, from, to, kind] of list) {
        if (from < start || to > start + d) continue
        // The pavement falls to the side street. Its height is that of `kerbside`.
        const rises: [t: number, u: number, from: number, to: number][] = []
        const a = point(0, side * half, 0)
        const run = (q: number[]) => Math.hypot(q[0] - a[0], q[2] - a[2]) / d
        raisedFootway(f, i, side, section, undefined, (p, _q, _r, v) => {
          rises.push([run(p), run(v), (p[1] + 0.037) / 0.067, (v[1] + 0.037) / 0.067])
        })
        const tar = kind === 'tarmac'
        /** A point `v` of the way from the kerb to the back. */
        const at = (s: number, v: number) => {
          const t = (s - start) / d,
            near = kerbAt(edges[side], s),
            r = near + (tar ? 0.13 + (backAt(edges[side], s) - near - 0.13) * v : 0.15 + 0.8 * v),
            band = rises.find(([p, q]) => t >= p && t <= q),
            up = band ? band[2] + ((band[3] - band[2]) * (t - band[0])) / (band[1] - band[0]) : 0
          const lift =
            r <= crown
              ? 0.03 + (0.036 * Math.max(0, r - half)) / width
              : (0.066 * Math.max(0, toe - r)) / (toe - crown)
          return point(
            t,
            side * r,
            Math.max(tar ? 0.002 : 0.009, -0.024 + (lift + 0.028) * up + (tar ? 0 : 0.004))
          )
        }
        const n = Math.round((to - from) / 0.4),
          m = tar ? 5 : 2
        for (let j = 0; j < n; j++)
          for (let l = 0; l < m; l++) {
            const [p, q] = [j, j + 1].map((v) => from + ((to - from) * v) / n),
              [u, v] = side > 0 ? [l, l + 1] : [l + 1, l]
            const [w, x, y, z] = [at(p, u / m), at(p, v / m), at(q, v / m), at(q, u / m)]
            const uv: Vec2[] = [
              [j, u],
              [j, v],
              [j + 1, v],
              [j + 1, u],
            ]
            const [finish, one, two] = tar
              ? [pavement]
              : [buff, [uv[0], uv[1], uv[2]] as Vec2[], [uv[0], uv[2], uv[3]] as Vec2[]]
            k.tri(w, x, y, finish, one)
            k.tri(w, y, z, finish, two)
          }
      }
      start += d
    }
  })
}
