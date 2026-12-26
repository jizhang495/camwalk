import { ShapeUtils, Vector2 } from 'three'
import type { Feature, Vec2 } from '../../geo'
import { opening, type Opening } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { plainLight, slates } from './earlStreetParts'
import { brick, onFront } from './parkerParts'
import { slope } from './wesleyCourt'

// Garages and stores behind the garden walls of New Square and Willow Walk, and
// a store beside the wall of Jesus College. They are one storey high in the 2022
// height survey, where the map leaves them as houses. No photograph shows them,
// so walls, doors and windows are plain and estimated.
type Store = {
  /** Mapped wall with the doors, and what stands in it from its left end. */
  edge: number
  high: number
  ridge?: number
  tint: string
  doors: [at: number, wide: number, high: number, paint: string][]
  windows?: [at: number, wide: number][]
}
export const stores: Record<string, Store> = {
  w137027728: {
    edge: 2,
    high: 2.75,
    ridge: 4.25,
    tint: 'stock:#c4b697',
    doors: [
      [2.2, 2.4, 2.15, '#3f4f49'],
      [5.4, 2.4, 2.15, '#3f4f49'],
      [8.4, 0.95, 2.05, '#3f4f49'],
    ],
    windows: [[10.3, 1.1]],
  },
  w1059594631: {
    edge: 0,
    high: 2.75,
    tint: 'stock:#c4b697',
    doors: [
      [1.8, 2.3, 2.1, '#d9d7cf'],
      [4.6, 2.3, 2.1, '#d9d7cf'],
      [7.4, 2.3, 2.1, '#d9d7cf'],
    ],
  },
  w1059594632: {
    edge: 0,
    high: 2.75,
    tint: 'stock:#c9bda6',
    doors: [[2.4, 0.95, 2.05, '#4a5a52']],
    windows: [[5.6, 1.4]],
  },
  w137027727: { edge: 0, high: 2.55, tint: 'stock:#c4b697', doors: [[3.9, 2.3, 2.1, '#5d5143']] },
  w161063771: {
    edge: 1,
    high: 2.8,
    tint: 'stock:#cdbf9f',
    doors: [[2.6, 1.9, 2.15, '#33463e']],
    windows: [
      [5.8, 1.5],
      [8.7, 1.5],
    ],
  },
  // Grey up-and-over door in Portland Place: https://www.geograph.org.uk/photo/8098541 (July 2025)
  w1192465479: { edge: 2, high: 2.4, tint: 'stock:#bfb393', doors: [[2.6, 4.4, 2.05, '#74736d']] },
  // Bin store and substation of the homes of 2023 in Elm Street, in their pale brick. Estimates.
  w1189978373: { edge: 3, high: 2.35, tint: 'stock:#efe3c6', doors: [[2, 2.2, 2.05, '#2b2f33']] },
  w1035235590: {
    edge: 3,
    high: 2.3,
    tint: 'stock:#efe3c6',
    doors: [
      [1.8, 1.8, 2.05, '#2b2f33'],
      [3.9, 0.9, 2.05, '#2b2f33'],
    ],
  },
}

export function lowStore(k: Kit, site: Feature) {
  const { edge, high, ridge, tint, doors, windows = [] } = stores[site.id]
  onFront(k, site, edge, (w, base, grade) => {
    const p = site.points,
      n = p.length,
      [ax, az] = p[edge],
      [bx, bz] = p[(edge + 1) % n],
      [c, s] = [(bx - ax) / w, (bz - az) / w]
    const at = ([x, z]: Vec2): Vec2 => [(x - ax) * c + (z - az) * s, -(x - ax) * s + (z - az) * c]
    const ring = p.map(at)
    const foot = grade(w / 2, 0.4) + 0.03
    const holes: Opening[] = [
      ...doors.map(([x, wide, h]) => opening(x, wide, foot, foot + h, 0.12)),
      ...windows.map(([x, wide]) => opening(x, wide, 1.15, 2.2, 0.1)),
    ]
    ring.forEach((a, i) => {
      const b = ring[(i + 1) % n]
      brick(k, a, b, base, high, tint, i === edge ? holes : [], (o) => {
        const d = holes.findIndex((h) => h.sill === o.sill && Math.abs(h.x - o.x - w / 2) < 0.01)
        if (d < 0 || d >= doors.length) return plainLight(k, o)
        const paint = 'matte:' + doors[d][3],
          h = o.head - o.sill
        k.box(o.x, o.sill + h / 2, -0.1, o.w, h, 0.05, paint)
        const boards = Math.round(o.w / 0.16)
        for (let j = 1; j < boards; j++)
          k.box(o.x + (j / boards - 0.5) * o.w, o.sill + h / 2, -0.074, 0.014, h - 0.04, 0.01, '#2b2c29')
        if (o.w > 1.6) k.box(o.x, o.sill + h / 2, -0.07, 0.03, h, 0.016, '#1f201e')
        k.box(o.x, o.head + 0.08, 0.012, o.w + 0.3, 0.16, 0.03, 'stone:#b7b0a0')
      })
    })
    if (ridge) {
      // Slates with a gable at both ends, along the wall with the doors.
      const [xs, zs] = [ring.map((q) => q[0]), ring.map((q) => q[1])],
        [l, r, far, near] = [Math.min(...xs), Math.max(...xs), Math.min(...zs), Math.max(...zs)],
        m = (far + near) / 2,
        o = 0.2,
        drop = ((ridge - high) * o) / (near - m)
      slope(
        k,
        slates,
        [l - 0.12, high - drop, near + o],
        [r + 0.12, high - drop, near + o],
        [r + 0.12, ridge, m],
        [l - 0.12, ridge, m]
      )
      slope(
        k,
        slates,
        [r + 0.12, high - drop, far - o],
        [l - 0.12, high - drop, far - o],
        [l - 0.12, ridge, m],
        [r + 0.12, ridge, m]
      )
      k.tri([r, high, near], [r, high, far], [r, ridge - 0.03, m], tint)
      k.tri([l, high, far], [l, high, near], [l, ridge - 0.03, m], tint)
      k.rod(l - 0.12, ridge + 0.01, m, r + 0.12, ridge + 0.01, m, 0.07, 'slate:#77767a', 6)
      for (const [z, d] of [
        [near + o + 0.02, 0.1],
        [far - o - 0.02, 0.1],
      ])
        k.box((l + r) / 2, high - drop - 0.03, z, r - l + 0.24, 0.1, d, '#2c2b29')
      return
    }
    // Felt roof, a little lower than its metal edge.
    for (let i = 0; i < n; i++) {
      const a = ring[i],
        b = ring[(i + 1) % n],
        long = Math.hypot(b[0] - a[0], b[1] - a[1])
      k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, Math.atan2(a[1] - b[1], b[0] - a[0]), () =>
        k.box(0, high + 0.02, 0.02, long + 0.08, 0.16, 0.1, '#55544f')
      )
    }
    const flat = ring.map(([x, z]) => new Vector2(x, z))
    for (const face of ShapeUtils.triangulateShape(flat, [])) {
      const [a, b, d] = face.map((i): [number, number, number] => [ring[i][0], high + 0.04, ring[i][1]])
      const up = (b[2] - a[2]) * (d[0] - a[0]) - (b[0] - a[0]) * (d[2] - a[2]) > 0
      k.tri(a, up ? b : d, up ? d : b, 'matte:#6e6e6a')
    }
  })
  return true
}
