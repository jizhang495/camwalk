import type { Feature, Vec2 } from '../../geo'
import { opening, panel, sheet, type Opening, type Point } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { chimney } from './earlStreetParts'
import { chalk, dark, gauged, lead, lowLight, sash, slate, step } from './dollsCloseParts'
import { back, buff, red, villaBrick } from './dollsVillas'
import { causeway, coach } from './dollsVillasPlan'
import { archRing, panelledDoor } from './jesusLaneHouses'
import { brick, gable, groove, onFront, wall } from './parkerParts'
import { slope } from './wesleyCourt'

// Causeway House, 2 Maids' Causeway: late Victorian, with three small gables, an oriel and
// a tall painted bay, after the photograph of 2026 from the Four Lamps:
// https://capturingcambridge.org/the-kite/short-street/short-street/
// Heights are read from it and from the 2022 height survey. The back and the east side are estimates.
const V = 6.6,
  R = 7.35
/** Gables from the east: valley, ridge, valley ... as metres from the corner and height. */
const saw: [number, number][] = [
  [0, 6.25],
  [1.28, R],
  [2.72, V],
  [4.05, R],
  [5.35, V],
  [6.4, R - 0.05],
  [causeway.w, 6.62],
]
const both = [-1, 1]
type Plan = { half: number; front: number; out: number }
/** The three faces of a canted bay around x, from the left. */
const facesOf = (x: number, { half, front, out }: Plan): [Vec2, Vec2][] => [
  [[x - half, 0], [x - front, out]],
  [[x - front, out], [x + front, out]],
  [[x + front, out], [x + half, 0]],
]
/** Painted panels and sashes of one storey of a bay. The solid parts reach from `low` to the sill and from the head to `top`. */
function storey(k: Kit, x: number, plan: Plan, low: number, sill: number, head: number, top: number) {
  facesOf(x, plan).forEach(([a, b], i) =>
    wall(k, a, b, (w) => {
      for (const [p, q] of [
        [low, sill],
        [head, top],
      ])
        if (q - p > 0.02) panel(k, 0, (p + q) / 2, 0, w, q - p, chalk, 0.96, 1)
      const o = opening(0, w - 0.12, sill, head, 0.05)
      sash(k, o, i + 1, i === 1 ? 2 : 1, 1)
      for (const s of both) k.box((s * (w - 0.07)) / 2, (sill + head) / 2, 0, 0.1, head - sill, 0.09, chalk)
      k.box(0, sill - 0.05, 0.04, w + 0.06, 0.09, 0.14, chalk)
      k.box(0, head + 0.05, 0.03, w + 0.04, 0.1, 0.1, chalk)
    })
  )
}
/** Lead roof of a bay, falling from the wall, over a moulded board. */
function lid(k: Kit, x: number, plan: Plan, y: number) {
  const o = 0.09,
    wide = { half: plan.half + o, front: plan.front + o * 0.6, out: plan.out + o }
  for (const [a, b] of facesOf(x, wide)) {
    wall(k, a, b, (w) => k.box(0, y - 0.05, -0.02, w + 0.02, 0.12, 0.08, chalk))
    slope(k, lead, [a[0], y + 0.02, a[1]], [b[0], y + 0.02, b[1]], [x, y + 0.24, 0])
  }
}

export function causewayHouse(k: Kit, site: Feature) {
  const { w, deep, bay, door: D } = causeway,
    n = -deep,
    tint = 'stock:#b3b0a3'
  onFront(k, site, causeway.edge, (_, base, grade) => {
    const g = grade(D, 0.3),
      foot = g + 0.16
    const cellar = { ...opening(6.6, 0.55, grade(6.6, 0.2) + 0.06, grade(6.6, 0.2) + 0.55, 0.1), kind: 'cellar' } as Opening
    const entry = { ...opening(D, 0.92, foot, foot + 2.12, 0.14), kind: 'door' } as Opening
    const small = { ...opening(3.35, 0.36, 1.75, 2.8, 0.08), kind: 'small' } as Opening
    brick(
      k,
      [0, 0],
      [w, 0],
      base,
      6.2,
      tint,
      [opening(6.55, 0.78, 4.15, 5.98, 0.11), opening(6.55, 0.82, 1.25, 3.12, 0.11), entry, small, cellar],
      (o) => {
        const { kind } = o as Opening & { kind?: string }
        if (kind === 'cellar') return lowLight(k, o, 2)
        if (kind === 'small') {
          panel(k, o.x, 2.275, 0.02 - o.depth, o.w, 1.05, 'glass:#46525d')
          for (const s of both) k.box(o.x + s * 0.16, 2.275, 0.01, 0.09, 1.13, 0.09, chalk)
          for (const y of [1.76, 2.5, 2.79]) k.box(o.x, y, 0.01, 0.36, 0.07, 0.08, chalk)
          return
        }
        if (kind !== 'door') return sash(k, o, Math.round(o.sill))
        // White surround with a round, closed head and a keystone.
        const { x, w, sill, head, depth } = o,
          r = w / 2
        for (const s of both) {
          k.box(x + s * (r + 0.13), (sill - 0.1 + head) / 2, 0.03, 0.27, head - sill + 0.1, 0.1, chalk)
          k.box(x + s * (r + 0.13), head + 0.03, 0.045, 0.31, 0.08, 0.14, chalk)
          k.box(x + s * (r - 0.03), (sill + head) / 2, -depth / 2, 0.07, head - sill, depth, chalk)
        }
        archRing(k, x, head + 0.07, r, r, 0.27, 0.075, chalk)
        for (let i = 0; i < 12; i++) {
          const [t, u] = [i, i + 1].map((j) => (j * Math.PI) / 12),
            at = (e: number, q: number, z: number): Point => [x + q * Math.cos(e), head + 0.07 + q * Math.sin(e), z]
          k.tri([x, head + 0.07, 0.035], at(t, r, 0.035), at(u, r, 0.035), '#e4e1d6')
          sheet(k, at(t, r + 0.27, 0), at(t, r + 0.27, 0.075), at(u, r + 0.27, 0.075), at(u, r + 0.27, 0), chalk)
          sheet(k, at(t, r, 0.075), at(t, r, 0.035), at(u, r, 0.035), at(u, r, 0.075), chalk, 0.85)
        }
        k.box(x, head + 0.07 + r + 0.13, 0.07, 0.17, 0.34, 0.1, chalk)
        k.box(x, head + 0.03, 0.02, w, 0.08, 0.12, chalk)
        const leaf = '#6fa792'
        panelledDoor(k, x, sill + 0.02, w - 0.12, head - sill - 0.04, -depth, 'enamel:' + leaf, [
          [0.05, 0.42],
          [0.5, 0.95],
        ], groove(leaf))
        k.box(x, sill - 0.06, 0.12, w + 0.5, 0.14, 0.44, step)
      }
    )
    // Gables of the front and of the back, and the two outer walls.
    gable(k, [0, 0], [w, 0], 6.2, saw.map(([x, y]) => [x, y - 0.03]), tint)
    gable(k, [w, n], [0, n], 5.9, [...saw].reverse().map(([x, y]) => [w - x, y - 0.03]), tint)
    brick(k, [0, n], [0, 0], base, saw[0][1] - 0.03, tint, [opening(2.4, 0.9, 4.1, 5.7, 0.1), opening(4.9, 0.9, 1.2, 2.9, 0.1)], (o) => {
      sash(k, o, 2)
      gauged(k, o)
    })
    brick(k, [w, 0], [w, n], base, saw[6][1] - 0.03, tint)
    back(k, [0, w], n, base, 5.9, tint, [
      opening(1.8, 0.95, 4, 5.6, 0.1),
      opening(5.4, 0.95, 4, 5.6, 0.1),
      opening(1.8, 1.05, 1.1, 2.8, 0.1),
      { ...opening(5.2, 0.95, grade(2, n - 0.4) + 0.12, 2.4, 0.1), door: '#4d5a50' },
    ])
    // Slates from front to back, with pale copings on the slopes of the front.
    for (let i = 1; i < saw.length; i++) {
      const [[a, h], [b, H]] = [saw[i - 1], saw[i]],
        up = H > h,
        o = i === 1 ? -0.1 : 0,
        q = i === 6 ? 0.04 : 0
      const [l, y, r, Y] = [a + o, h + o * ((H - h) / (b - a)), b + q, H]
      slope(
        k,
        slate,
        up ? [l, y, -0.12] : [r, Y, -0.12],
        up ? [l, y, n - 0.06] : [r, Y, n - 0.06],
        up ? [r, Y, n - 0.06] : [l, y, n - 0.06],
        up ? [r, Y, -0.12] : [l, y, -0.12]
      )
      k.box((a + b) / 2, (h + H) / 2 + 0.025, -0.1, Math.hypot(b - a, H - h) + 0.03, 0.06, 0.28, 'stone:#bcb5a6', 0, 0, Math.atan2(H - h, b - a))
    }
    for (const i of [2, 4]) k.box(saw[i][0], V + 0.02, n / 2 - 0.1, 0.22, 0.04, deep, lead)
    k.box(-0.13, 6.12, n / 2, 0.1, 0.1, deep, dark)
    // Stacks stand in the two valleys. Two tall pots are cream, the others red.
    chimney(k, 2.72, 2.5, [0.72, 0.6], 6, 7.55, [buff, buff], tint, 0.85)
    chimney(k, 5.35, 3.1, [0.62, 1.4], 6, 7.4, [red, red, red], tint, 0.5)
    // Tall bay on the left, two storeys above a painted plinth.
    const b = bay.x
    storey(k, b, bay, base, 1.02, 2.92, 3.68)
    storey(k, b, bay, 3.68, 3.78, 5.62, 5.74)
    lid(k, b, bay, 5.78)
    // Oriel over the door, on a corbel that draws in to the wall.
    const x = 3.72,
      oriel = { half: 0.95, front: 0.56, out: 0.6 }
    storey(k, x, oriel, 3.62, 3.86, 5.56, 5.68)
    lid(k, x, oriel, 5.72)
    const ring = ({ half, front, out }: Plan, y: number): Point[] => [
      [x - half, y, 0],
      [x - front, y, out],
      [x + front, y, out],
      [x + half, y, 0],
    ]
    const rings = [
      ring(oriel, 3.62),
      ring({ half: 0.93, front: 0.54, out: 0.57 }, 3.3),
      ring({ half: 0.74, front: 0.42, out: 0.42 }, 3.08),
      ring({ half: 0.4, front: 0.22, out: 0.2 }, 2.96),
      ring({ half: 0.3, front: 0.17, out: 0.12 }, 2.76),
    ]
    for (let i = 1; i < rings.length; i++)
      for (let j = 0; j < 3; j++) {
        const [p, q] = [rings[i - 1], rings[i]]
        sheet(k, q[j], q[j + 1], p[j + 1], p[j], chalk, 0.8 - i * 0.05, 0.92 - i * 0.05)
      }
    const last = rings[4]
    sheet(k, last[3], last[2], last[1], last[0], chalk, 0.6)
    for (const [u, low, high] of [
      [2.3, 0.6, 3],
      [6.0, 3.4, 5.9],
    ])
      k.box(u, (low + high) / 2, 0.07, 0.1, high - low, 0.1, dark)
  })
  return true
}

/** The coach house behind Nos 14 and 16, on the service lane. One storey, by the height survey. Its doors are estimates. */
export function coachHouse(k: Kit, site: Feature) {
  const n = -coach.deep,
    F = 2.78,
    B = 3.05,
    ridge = 3.95,
    at = -3.7
  onFront(k, site, coach.edge, (w, base, grade) => {
    const doors: [x: number, wide: number, tint: string][] = [
      [2.2, 2.5, '#4f5f58'],
      [6.3, 2.5, '#6a5a47'],
      [9.2, 0.95, '#3f4d59'],
      [12.3, 2.5, '#5b4f42'],
    ]
    const holes = doors.map(([x, wide]) => {
      const y = grade(x, 0.1) + 0.02
      return opening(x, wide, y, y + 2.2, 0.12)
    })
    brick(
      k,
      [0, 0],
      [w, 0],
      base,
      F,
      villaBrick,
      holes,
      (o) => {
        const [, wide, tint] = doors[holes.findIndex((h) => Math.abs(h.x - w / 2 - o.x) < 0.01)],
          leaves = wide > 1.5 ? 2 : 1,
          h = o.head - o.sill
        for (let j = 0; j < leaves; j++) {
          const lw = wide / leaves - 0.03,
            u = o.x + (j + 0.5 - leaves / 2) * (wide / leaves)
          k.box(u, o.sill + h / 2, -0.08, lw, h - 0.03, 0.05, 'matte:' + tint)
          const boards = Math.round(lw / 0.16)
          for (let i = 1; i < boards; i++) panel(k, u + (i / boards - 0.5) * lw, o.sill + h / 2, -0.053, 0.012, h - 0.06, '#24231f')
          for (const y of [0.3, h - 0.3]) k.box(u, o.sill + y, -0.045, lw - 0.1, 0.05, 0.02, dark)
        }
        k.box(o.x, o.head + 0.1, 0.004, wide + 0.3, 0.2, 0.03, 'matte:#5c564d')
      },
      villaBrick
    )
    brick(k, [w, n], [0, n], base, B, villaBrick, [opening(3, 1, 1.1, 2.3, 0.1), opening(w / 2, 1, 1.1, 2.3, 0.1), opening(w - 3, 1, 1.1, 2.3, 0.1)], (o) =>
      sash(k, o, 1)
    )
    const top: [number, number][] = [
      [0, F - 0.04],
      [-at, ridge - 0.04],
      [coach.deep, B - 0.04],
    ]
    gable(k, [w, 0], [w, n], base, top, villaBrick)
    gable(k, [0, n], [0, 0], base, [...top].reverse().map(([d, y]): [number, number] => [coach.deep - d, y]), villaBrick)
    const o = 0.15
    slope(k, slate, [-o, F - 0.05, 0.16], [w + o, F - 0.05, 0.16], [w + o, ridge, at], [-o, ridge, at])
    slope(k, slate, [w + o, B - 0.04, n - 0.16], [-o, B - 0.04, n - 0.16], [-o, ridge, at], [w + o, ridge, at])
    k.box(w / 2, ridge + 0.02, at, w + 2 * o, 0.09, 0.2, 'slate:#77767a')
    k.box(w / 2, F - 0.06, 0.2, w + 0.2, 0.1, 0.11, dark)
    k.box(w / 2, B - 0.05, n - 0.2, w + 0.2, 0.1, 0.11, dark)
  })
  return true
}
