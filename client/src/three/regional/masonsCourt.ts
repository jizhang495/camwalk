import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { coat } from './homeFinish'
import { both, crestOf, mews, range, ridges, roofLevel, roofs, type Hole, type P2, type Range } from './honeyMews'
import { lights, slope } from './laneStage'

// Homes and garages of brown gault brick behind Pound Hill: Mason's Court, Mason's Garden
// and No. 9 Pound Hill. Their roofs follow the Environment Agency 1 m survey. Only the end of
// Mason's Court has been seen, over a fence, on https://www.geograph.org.uk/photo/8138619
// (25 August 2025). All other doors and windows are estimates in the manner of that end.
export const brick = coat('gault:#a08c66').tint,
  slates = coat('slate:#5f6468').tint
const frame = '#3c3a38',
  white = '#e6e4dc',
  iron = '#2a2c2e',
  hip = 'slate:#8b8f92',
  glass = 'glass:#46525a',
  ledge = 'portland:#aaa28f'

const windows = (k: Kit, holes: Hole[], paint = white) => {
  for (const h of holes) {
    lights(k, h, Math.max(1, Math.round(h.w / 0.6)), paint, { glass, z: -0.07 })
    k.box(h.x, h.y - 0.04, 0.03, h.w + 0.1, 0.08, 0.2, ledge)
    k.box(h.x, h.y + h.h + 0.1, 0.006, h.w + 0.2, 0.2, 0.02, brick)
  }
}
const door = (k: Kit, x: number, floor: number, paint: string, w = 0.95) => {
  k.box(x, floor + 1.04, 0.01, w + 0.12, 2.16, 0.05, white)
  k.box(x, floor + 1.02, 0.04, w, 2.04, 0.04, paint)
  k.box(x, floor + 1.5, 0.062, w * 0.5, 0.6, 0.012, glass)
  k.box(x + w * 0.36, floor + 1, 0.075, 0.04, 0.12, 0.05, '#b9b4a6')
  k.box(x, floor - 0.06, 0.14, w + 0.3, 0.14, 0.34, ledge)
}
const flatTop = (r: Range, y: number): Range => ({ ...r, planes: [...r.planes, [0, 0, y]] })

/** Mason's Court: steep slates to a flat top with roof lights and solar panels. */
export function masonsCourt(k: Kit, site: Feature) {
  mews(k, site, 1, 9.7, (s) => {
    const p = site.points.map(s.local),
      eaves = 3.75,
      top = 6.7
    const main = flatTop(range([p[1], p[2], p[3], p[0]], [[eaves, 1.6], [eaves, 0.85], [eaves, 1.6], [eaves, 0.85]], 0.2), top),
      all = [main]
    const front: Hole[] = [1.6, 7.1, 10.2].map((x) => ({ x, y: 1.05, w: 1.2, h: 1.25 }))
    s.wall({ a: p[1], b: p[2], top: eaves, tint: brick, holes: front }, (_w, grade) => {
      windows(k, front)
      door(k, 4.4, grade(4.4) + 0.12, '#2c4f8c')
    })
    // The end to the garages, with a blue door between paler piers
    s.wall({ a: p[2], b: p[3], top: eaves, tint: brick }, (_w, grade) => {
      const g = grade(2.8)
      k.box(2.8, g + 1.05, 0.02, 1.7, 2.1, 0.05, '#2f5596')
      for (let i = 1; i < 6; i++) k.box(1.95 + i * 0.283, g + 1.05, 0.047, 0.012, 2.06, 0.006, '#24437a')
      for (const t of both) k.box(2.8 + t * 1.05, g + 1.15, 0.03, 0.36, 2.35, 0.1, coat('gault:#c4b48e').tint)
      k.box(2.8, g + 2.24, 0.02, 1.8, 0.24, 0.05, coat('gault:#c4b48e').tint)
      k.box(4.2, 2.9, 0.03, 0.24, 0.3, 0.06, '#e6e2dc')
      k.box(4.75, 2.85, 0.03, 0.5, 0.3, 0.03, '#a8584c')
    })
    const back: Hole[] = [2.2, 6.2, 10.2].map((x) => ({ x, y: 1.05, w: 1.2, h: 1.25 }))
    s.wall({ a: p[3], b: p[0], top: eaves, tint: brick, holes: back }, () => windows(k, back))
    s.wall({ a: p[0], b: p[1], top: eaves, tint: brick })
    roofs(k, all, slates, iron)
    const [a, b, c, d] = main.ring
    const run = (top - eaves) / 0.85,
      cut = (top - eaves) / 1.6,
      into: P2[] = [[a[0] + run + 0.2, a[1] - cut - 0.2], [b[0] - run - 0.2, b[1] - cut - 0.2], [c[0] - run - 0.2, c[1] + cut + 0.2], [d[0] + run + 0.2, d[1] + cut + 0.2]]
    ridges(k, all, [[[a[0] + 0.02, a[1] - 0.02], into[0]], [[b[0] - 0.02, b[1] - 0.02], into[1]], [[c[0] - 0.02, c[1] + 0.02], into[2]], [[d[0] + 0.02, d[1] + 0.02], into[3]], [into[0], into[1]], [into[1], into[2]], [into[2], into[3]], [into[3], into[0]]], hip)
    // Seen from above: panels on the flat part
    for (let i = 0; i < 3; i++) k.box(4.9 + i * 1.15, top + 0.09, -2.9, 1.05, 0.06, 1.7, 'glass:#26344e', 0.06)
    for (const x of [2.2, 9.9]) {
      const z = -2.6,
        t = x < 5 ? 1 : -1
      k.box(x, roofLevel(all, x, z) + 0.05, z, 0.95, 0.08, 0.72, frame, 0, 0, t * Math.atan(0.85))
      k.box(x - t * 0.02, roofLevel(all, x, z) + 0.1, z, 0.76, 0.02, 0.58, 'glass:#6d7d88', 0, 0, t * Math.atan(0.85))
    }
  })
}

/** Mason's Garden: a hipped house and a lower wing to Haymarket Road. */
export function masonsGarden(k: Kit, site: Feature) {
  mews(k, site, 2, 9.2, (s) => {
    const p = site.points.map(s.local),
      eaves = 3.35,
      low = 3.0
    const main = range([p[2], p[3], p[4], [p[1][0], -12.6]], [[eaves, 0.82], [eaves, 0.82], [eaves, 0.82], [eaves, 0.82]], 0.3),
      wing = range([p[0], [3, p[1][1] + 0.1], p[6], p[7]], [[low, 0.78], 'open', [low, 0.78], 'gable'], 0.28, 0.12),
      all = [main, wing]
    const [a, b, c, d, e, f, g, h] = p
    const row = (from: P2, to: P2, list: number[], w = 1.25): Hole[] => {
      const long = Math.hypot(to[0] - from[0], to[1] - from[1])
      return list.map((t) => ({ x: t * long, y: 0.95, w, h: 1.3 }))
    }
    const wall = (from: P2, to: P2, list: number[], extra?: (grade: (x: number) => number) => void) => {
      const holes = row(from, to, list)
      s.wall({ a: from, b: to, top: crestOf(all, from, to, low), tint: brick, holes }, (_w, grade) => {
        windows(k, holes)
        extra?.(grade)
      })
    }
    wall(a, b, [0.25, 0.7])
    wall(b, c, [0.2, 0.75], (grade) => door(k, 5.1, grade(5.1) + 0.1, '#2f3a34'))
    wall(c, d, [0.22, 0.78])
    wall(d, e, [0.2, 0.5, 0.8])
    wall(e, f, [0.5])
    wall(f, g, [])
    wall(g, h, [0.3, 0.7])
    // End to Haymarket Road
    wall(h, a, [0.5])
    roofs(k, all, slates, iron)
    const hips: [P2, P2][] = []
    const [q, r, t, u] = main.ring,
      half = (r[0] - q[0]) / 2,
      [near, far]: P2[] = [[(q[0] + r[0]) / 2, q[1] - half], [(t[0] + u[0]) / 2, t[1] + half]]
    for (const [from, to] of [[q, near], [r, near], [t, far], [u, far]]) hips.push([[from[0] + (to[0] - from[0]) * 0.005, from[1] + (to[1] - from[1]) * 0.005], to])
    ridges(k, all, [...hips, [near, far]], hip)
    const mid = (z0: number, z1: number) => (z0 + z1) / 2
    ridges(k, all, [[[h[0] + 0.06, mid(a[1], h[1])], [1.6, mid(b[1], g[1] + 0.2)]]], hip)
  })
}

/** Flat garages between Mason's Court and the mission. */
export function garages(k: Kit, site: Feature) {
  mews(k, site, 8, 10, (s) => {
    const p = site.points.map(s.local),
      n = p.length,
      top = 3.05
    p.forEach((a, i) => {
      const b = p[(i + 1) % n]
      s.wall({ a, b, top, tint: brick }, (w, grade) => {
        k.box(w / 2, top - 0.08, 0.03, w, 0.2, 0.06, '#d7d3c8')
        if (i !== 8) return
        // Five white doors to the yard
        for (let j = 0; j < 5; j++) {
          const x = 1.45 + j * 2.71,
            g = grade(x)
          k.box(x, g + 1.05, 0.015, 2.42, 2.14, 0.04, '#cfcdc4')
          k.box(x, g + 1.03, 0.04, 2.3, 2.06, 0.04, j % 2 ? '#e3e2da' : '#dcdad0')
          for (let m = 1; m < 7; m++) k.box(x, g + m * 0.29, 0.063, 2.26, 0.02, 0.008, '#c2c0b6')
          k.box(x, g + 0.9, 0.07, 0.12, 0.05, 0.03, '#4a4c4e')
        }
      })
    })
    // Felt roof in three convex pieces
    const felt = 'asphalt:#6a6c6d',
      lid = (ring: P2[]) => slope(k, ring.map(([x, z]) => [x, top - 0.02, z]), felt)
    lid([p[8], p[9], p[0], p[1], [p[4][0], p[1][1]]])
    lid([p[4], [p[4][0], 0], p[8], p[5]])
    lid([p[5], p[8], p[7], p[6]])
    lid([p[1], p[2], p[3], p[4]])
    lid([p[1], p[4], [p[4][0], p[1][1]]])
  })
}

/** No. 9 Pound Hill: one long slate slope over two arms, from low eaves in the west to a tall end. */
export function numberNine(k: Kit, site: Feature) {
  mews(k, site, 10, 9.2, (s) => {
    const p = site.points.map(s.local),
      rise = 0.52,
      base = 2.35,
      peak = 14.7
    const slopes: Range['planes'] = [[rise, 0, base], [-0.55, 0, base + (rise + 0.55) * peak]]
    const arm = (ring: P2[], sides: Range['sides']): Range => ({ ...range(ring, sides, 0.25, 0.1), planes: slopes })
    const all = [
      arm([p[10], p[11], p[0], [p[9][0], p[9][1]]], ['gable', [9, 0.5], 'open', [base, 0.5]]),
      arm([[p[8][0], -3.6], [p[1][0], -3.6], [p[2][0], -6.6], [p[7][0] - 0.95, -6.6]], ['open', 'gable', 'open', [6, 0.5]]),
      arm([p[6], p[3], p[4], p[5]], ['open', [9, 0.5], 'gable', [6, 0.5]]),
    ]
    const wide = (y: number, h: number, list: number[], w = 1.3): Hole[] => list.map((x) => ({ x, y, w, h }))
    const face = (i: number, holes: Hole[] = [], paint?: (grade: (x: number) => number) => void) => {
      const [a, b] = [p[i], p[(i + 1) % p.length]]
      s.wall({ a, b, top: crestOf(all, a, b, base + 0.4), tint: brick, holes }, (_w, grade) => {
        windows(k, holes, frame)
        paint?.(grade)
      })
    }
    face(10, [...wide(0.75, 1.35, [4.2, 6.4, 11.2, 13.3]), ...wide(3.55, 1.25, [8.8, 11.2, 13.3]), ...wide(6.25, 1.2, [12.9])], (grade) => door(k, 8.8, grade(8.8) + 0.1, '#33403c', 1))
    face(11, [...wide(0.7, 1.35, [2.2]), ...wide(3.5, 1.3, [2.2]), ...wide(6.3, 1.2, [2.2])])
    face(0)
    face(1)
    face(2)
    face(3, [...wide(0.7, 1.35, [1.8, 4.3]), ...wide(3.5, 1.3, [1.8, 4.3]), ...wide(6.2, 1.1, [3])])
    face(4, [...wide(0.75, 1.35, [1.6, 5]), ...wide(3.5, 1.3, [1.8])])
    face(5, wide(0.75, 1.35, [2, 4.6]))
    face(6)
    face(7)
    face(8, wide(0.75, 1.35, [2.2, 5.4]))
    face(9)
    roofs(k, all, slates, iron)
    ridges(k, all, [[[peak, 0.05], [peak, p[3][1] - 0.4]], [[peak, p[3][1] - 0.5], [peak, p[4][1] - 0.5]]], hip)
  })
}
