import type { Feature, Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import { terrain, type Kit } from '../kit'
import { walkHeight } from '../walkHeight'
import { brick, dark, flat, quad } from './ramanujanParts'
import {
  at,
  bayAt,
  cabinetGap,
  cabinets,
  cut,
  fence,
  porches,
  south,
  north,
  stair,
  wide,
} from './ramanujanPlan'
import { triangles } from './stEdmundsChapelStone'
import { length, yawOf } from '../streetPlan'

// Paving round Ramanujan House, its yard fence and the street cabinets before its windows.
const slabs = 'flags:#bdb6a8',
  kerb = 'portland:#b9b3a6'
/** Kerb of Round Church Street from the Union to Park Street, 2.95 m beside the mapped line. */
const line: Vec2[] = [
  [115.66, -535.79],
  [122.55, -541.22],
  [142.03, -554.61],
  [145.71, -556.19],
  [149.2, -556.43],
  [155.6, -555.14],
]
/** A hand's breadth under the pavement which the map gives to Park Street. */
const back: Vec2[] = [
  [159.48, -546.9],
  [161.57, -542.93],
]

export function paintGround(k: Kit, site: Feature) {
  if (k.scope !== 'building')
    terrain(k, () => {
      const pave = (ring: Vec2[], y: number, tint: string) => {
        for (const [a, b, c] of triangles(ring)) k.convexGround([a, c, b], y, tint)
      }
      pave([line[0], line[1], line[2], at(1.75, wide), at(33, wide)], 0.02, slabs)
      pave([...line.slice(2), ...back, at(0, -fence.out), at(0, cut.across), at(cut.into, wide)], 0.02, slabs)
      for (const { bay, deep } of porches) {
        const [a, b] = bayAt(bay)
        pave([at(a, wide), at(b, wide), at(b, wide - deep), at(a, wide - deep)], 0.024, slabs)
      }
      pave(
        [at(0, south.to), at(0, north.from), at(stair.into, north.from), at(stair.into, south.to)],
        0.024,
        slabs
      )
    })
  const datum = foundationLevel(site),
    ground = ([x, z]: Vec2) => (k.scope === 'building' ? 0 : walkHeight(x, z) - datum)
  paintFence(k, ground)
  for (const { into, w, d, h } of cabinets) {
    const p = at(into + w / 2, wide + cabinetGap),
      y = ground(p),
      tint = '#a4abac'
    k.at(p[0], y, p[1], yawOf(at(0, wide), at(1, wide)), () => {
      k.box(0, 0.03, d / 2, w + 0.04, 0.16, d + 0.04, '#74797a')
      k.box(0, h / 2 + 0.03, d / 2, w, h - 0.1, d, tint)
      k.box(0, h - 0.01, d / 2, w + 0.05, 0.05, d + 0.05, '#8f9697')
      const n = w > 1 ? 2 : 1
      for (let i = 0; i < n; i++) {
        const l = -w / 2 + (w / n) * i
        for (const [a, b, c, e] of [
          [l + 0.03, l + w / n - 0.03, 0.17, 0.182],
          [l + 0.03, l + w / n - 0.03, h - 0.1, h - 0.088],
          [l + 0.03, l + 0.042, 0.17, h - 0.09],
          [l + w / n - 0.042, l + w / n - 0.03, 0.17, h - 0.09],
        ])
          flat(k, a, b, c, e, d + 0.006, '#535b58')
        k.box(l + w / n - 0.1, h * 0.55, d + 0.012, 0.03, 0.12, 0.03, dark)
      }
    })
  }
}

function paintFence(k: Kit, ground: (p: Vec2) => number) {
  const timber = ['#8a6a4b', '#94724f', '#7f6247', '#8f6d4a'],
    { front, back: end, out, h, base, d, gate } = fence
  /** One straight piece in wall space, seen from outside. */
  const piece = (a: Vec2, b: Vec2, [l, r]: Vec2, shut: Vec2 | undefined, more?: () => void) => {
    const w = length(a, b),
      y = ground([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2])
    k.at(a[0], y, a[1], yawOf(a, b), () => {
      const wall = (l: number, r: number) => {
        if (r - l < 0.05) return
        // Low wall of the same brick with a course on edge.
        for (const [z, s] of [
          [d / 2, 1],
          [-d / 2, -1],
        ])
          flat(k, s > 0 ? l : r, s > 0 ? r : l, -0.45, base, z, brick)
        for (const x of [l, r])
          quad(k, [x, -0.45, d / 2], [x, -0.45, -d / 2], [x, base, -d / 2], [x, base, d / 2], brick, [
            [0, -0.45],
            [d, -0.45],
            [d, base],
            [0, base],
          ])
        k.box((l + r) / 2, base + 0.03, 0, r - l, 0.07, d + 0.02, 'brick:#c6a48f')
      }
      if (shut) {
        wall(l, shut[0])
        wall(shut[1], w + r)
      } else wall(l, w + r)
      const start = l && -0.042,
        n = Math.round((w - start) / 0.145),
        one = (w - start) / n
      for (let i = 0; i < n; i++) {
        const x = start + one * (i + 0.5),
          low = shut && x > shut[0] && x < shut[1] ? 0.07 : base + 0.09
        k.box(x, (low + h) / 2, 0.03, one - 0.012, h - low, 0.024, timber[(i * 7) % 4])
      }
      for (const y of [base + 0.3, h - 0.25]) k.box(w / 2, y, -0.02, w, 0.09, 0.05, '#75593f')
      k.box(w / 2, h + 0.02, 0.02, w, 0.04, 0.12, '#75593f')
      if (shut) for (const x of shut) k.box(x, h / 2, 0, 0.1, h + 0.1, 0.1, '#6c5239')
      more?.()
    })
  }
  const [a, b] = [at(front, -out), at(front, 0)]
  // At the corner the street side runs past the end of the other.
  piece(a, b, [-d / 2, 0], [out - gate[1], out - gate[0]])
  const n = 3,
    far = at(end, -out)
  const between = (t: number): Vec2 => [far[0] + (a[0] - far[0]) * t, far[1] + (a[1] - far[1]) * t]
  for (let i = 0; i < n; i++)
    piece(
      between(i / n),
      between((i + 1) / n),
      [0, i < n - 1 ? 0 : -d / 2],
      undefined,
      // The number and the plate as on the photograph of 20 September 2023.
      i < n - 1
        ? undefined
        : () => {
            const w = length(far, a) / n
            k.sign(w - 0.72, 1.43, 0.055, 0.95, 0.65, '20', 'transparent', '#1d1f20', 0, {
              font: 'Arial,sans-serif',
              height: 0.95,
              border: false,
            })
            k.sign(w - 0.72, 0.83, 0.06, 1.15, 0.22, 'PARK STREET', '#1d1f20', '#e9e6dc', 0, {
              font: 'Arial,sans-serif',
              height: 0.6,
              border: false,
            })
          }
    )
}
