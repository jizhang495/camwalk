import { rng } from '../../art/pixel'
import type { Vec2 } from '../../geo'
import { absolute, terrain, type Kit } from '../kit'
import { length } from '../streetPlan'
import { backPavement } from './pavementBacks'
import { beds, front, shrubs } from './kennedyPlan'
import { level } from './newnhamFawcett'
import { bush, climber, creeper, evergreen, laurel, plant } from './newnhamPlanting'
import { bank, brow, centre, crown, flights, foot, rise, seat } from './moundPlan'

// The Mound: grass banks, four flights of stone steps, paved ways to the
// memorial seat and sundial of 1914 in the middle, and the knot garden of low
// box hedges planted in 2009. No photograph of it was found, so the pattern of
// the hedges, the pedestal and the stone are estimates.
// https://newn.cam.ac.uk/about/gardens/history/
const turf = 'grass:#78a556',
  stone = 'stone:#c9bfa6',
  slab = 'flags:#b9b0a0',
  soil = 'aggregate:#7a6350',
  box = 'grass:#5d7a45',
  clip = 'grass:#6c8a50'

type Point = [number, number, number]
function face(k: Kit, points: Point[], tint: string) {
  // The lawns are laid from above, so corners run anticlockwise.
  const area = points.reduce((s, [x, , z], i) => {
    const [u, , v] = points[(i + 1) % points.length]
    return s + z * u - x * v
  }, 0)
  const ring = area > 0 ? points : points.slice().reverse()
  for (let i = 2; i < ring.length; i++)
    k.tri(
      ring[0],
      ring[i - 1],
      ring[i],
      tint,
      [ring[0], ring[i - 1], ring[i]].map(([x, , z]) => [x, -z]) as [number, number][]
    )
}
const flat = (k: Kit, ring: Vec2[], y: number, tint: string) =>
  face(
    k,
    ring.map(([x, z]) => [x, y, z]),
    tint
  )

function sundial(k: Kit) {
  const [x, z] = centre,
    { half, high } = seat
  k.at(x, crown, z, 0, () => {
    k.box(0, 0.05, 0, 2 * half + 0.5, 0.1, 2 * half + 0.5, slab)
    // Four seats back to back round a square block.
    k.box(0, (high - 0.1) / 2, 0, 2 * half - 0.24, high - 0.1, 2 * half - 0.24, stone)
    k.box(0, high - 0.06, 0, 2 * half, 0.12, 2 * half, 'stone:#d6ccb4')
    k.box(0, high + 0.18, 0, 1.05, 0.36, 1.05, stone)
    k.box(0, high + 0.4, 0, 1.2, 0.09, 1.2, 'stone:#d6ccb4')
    k.box(0, high + 0.5, 0, 0.6, 0.14, 0.6, stone)
    k.cyl(0, high + 0.66, 0, 0.17, 0.25, 0.2, stone, 10)
    k.cyl(0, high + 0.92, 0, 0.14, 0.19, 0.36, stone, 10)
    k.box(0, high + 1.14, 0, 0.5, 0.09, 0.5, stone)
    k.cyl(0, high + 1.2, 0, 0.17, 0.17, 0.02, 'metal:#7d8a72', 16)
    // Bronze gnomon, pointing north.
    const y = high + 1.21
    for (const s of [0.006, -0.006]) {
      const tri: Point[] = [
        [s, y, 0.11],
        [s, y, -0.11],
        [s, y + 0.15, -0.11],
      ]
      if (s < 0) tri.reverse()
      k.tri(tri[0], tri[1], tri[2], 'metal:#6d7a63')
    }
  })
}

/** Border under the garden front of the Kennedy Building. Its doors keep a way through. */
export function kennedyBorder(k: Kit) {
  if (k.scope !== 'district') return
  backPavement(k, 'w3997769', 0, 1, [-809, -764.8], 2)
  terrain(k, () =>
    k.at(front.at[0], 0, front.at[1], front.turn, () => {
      beds.forEach(([[u0, v0], [u1, v1], mix], i) => {
        const ring: Vec2[] = [
          [u0, v0],
          [u1, v0],
          [u1, v1],
          [u0, v1],
        ]
        level(k, ring, 0.012, soil)
        plant(k, ring, mix, 31 + i, 0.88)
      })
      // Creepers between the windows of the east part, as in 2000.
      const panes = [21.7, 24.17, 26.64].flatMap((u): [number, number, number, number][] => [
        [u - 0.7, u + 0.7, 0.7, 3.2],
        [u - 0.7, u + 0.7, 4.6, 7],
      ])
      climber(k, 531, [20, 28.6], (u) => 3.7 + 0.9 * Math.sin(u * 0.9 - 1.5) + 0.12 * (u - 20), panes, creeper, {
        z: 0.12,
        density: 24,
        size: 0.52,
      })
      climber(k, 532, [2.6, 5.7], (u) => 2.7 + 0.5 * Math.sin(u * 2), [[1.2, 2.6, 0.7, 3.2], [3.67, 5.07, 0.7, 3.2]], creeper, { z: 0.12, density: 20, size: 0.5 }) // prettier-ignore
      const r = rng(77)
      shrubs.forEach(([u, v, w, h], i) => {
        const tints = i % 3 === 1 ? evergreen : laurel
        bush(k, r, u, v, w * 0.8, h, tints)
        // Lower growth round the foot, so that none stands as a ball.
        for (let j = 0; j < 4; j++) {
          const a = j * 1.57 + i
          bush(k, r, u + w * 0.3 * Math.cos(a), v + w * 0.3 * Math.sin(a), w * 0.5, h * (0.4 + r(0.2)), tints)
        }
      })
    })
  )
}

// Low clipped hedge between two points on the lawn.
function edging(k: Kit, a: Vec2, b: Vec2, h: number, tint: string) {
  const w = length(a, b)
  k.box(
    (a[0] + b[0]) / 2,
    crown + h / 2 - 0.02,
    (a[1] + b[1]) / 2,
    w + 0.22,
    h,
    0.24,
    tint,
    0,
    Math.atan2(a[1] - b[1], b[0] - a[0])
  )
}

function knot(k: Kit, ring: Vec2[], seed: number) {
  const r = rng(seed)
  const mid = ring.reduce<Vec2>(([x, z], [u, v]) => [x + u / ring.length, z + v / ring.length], [0, 0])
  flat(k, ring, crown + 0.015, soil)
  const n = ring.length
  for (let i = 0; i < n; i++) edging(k, ring[i], ring[(i + 1) % n], 0.32, box)
  // Two bands cross each other, one a little higher, round a clipped ball.
  const half = (i: number): Vec2 => [
    (ring[i % n][0] + ring[(i + 1) % n][0]) / 2,
    (ring[i % n][1] + ring[(i + 1) % n][1]) / 2,
  ]
  for (let i = 0; i < n; i++) edging(k, half(i), half(i + 1), 0.36, clip)
  const turnRing = Array.from(
    { length: 10 },
    (_, i): Vec2 => [mid[0] + 0.95 * Math.cos((i * Math.PI) / 5), mid[1] + 0.95 * Math.sin((i * Math.PI) / 5)]
  )
  for (let i = 0; i < 10; i++) edging(k, turnRing[i], turnRing[(i + 1) % 10], 0.4, box)
  k.ball(mid[0], crown + 0.4, mid[1], 0.42, 0.44, 0.42, box)
  k.ball(mid[0], crown + 0.42, mid[1], 0.38, 0.43, 0.43, clip)
  // Lavender and grey herbs between the hedges.
  for (let i = 0; i < n; i++)
    for (const t of [0.16, 0.36, 0.6]) {
      const c = ring[i],
        x = c[0] + (mid[0] - c[0]) * t + (r() - 0.5) * 0.16,
        z = c[1] + (mid[1] - c[1]) * t + (r() - 0.5) * 0.16
      herb(k, r, x, z, i % 2 ? '#8f9b86' : '#7f8f6c', i % 2 ? '#8478a8' : '#a9ad9c')
    }
}

// A low clump of upright stems with coloured tips.
function herb(k: Kit, r: ReturnType<typeof rng>, x: number, z: number, leaf: string, flower: string) {
  for (let i = 0; i < 16; i++) {
    const a = i * 2.39996 + r(0.5),
      q = 0.25 * Math.sqrt((i + 0.5) / 16),
      h = 0.24 + r(0.12),
      [c, s] = [Math.cos(a), Math.sin(a)]
    const at = (t: number, w: number): Point => [
      x + q * (0.4 + 0.8 * t) * c - s * w,
      crown + h * t,
      z + q * (0.4 + 0.8 * t) * s + c * w,
    ]
    k.tri(at(0, -0.035), at(0, 0.035), at(0.8, 0), leaf)
    k.tri(at(0.55, -0.026), at(0.55, 0.026), at(1, 0), flower)
    k.tri(at(0, 0.035), at(0, -0.035), at(0.8, 0), leaf)
    k.tri(at(0.55, 0.026), at(0.55, -0.026), at(1, 0), flower)
  }
}

export function moundGarden(k: Kit) {
  if (k.scope !== 'district') return
  absolute(k, () => {
    const base = crown - rise
    // Banks run a little below the lawn at their foot.
    for (let i = 0; i < 8; i++) {
      const j = (i + 1) % 8,
        [a, b, c, d] = [foot[i], foot[j], brow[j], brow[i]]
      face(
        k,
        [
          [a[0] + (a[0] - d[0]) * 0.06, base - 0.05, a[1] + (a[1] - d[1]) * 0.06],
          [b[0] + (b[0] - c[0]) * 0.06, base - 0.05, b[1] + (b[1] - c[1]) * 0.06],
          [c[0], crown, c[1]],
          [d[0], crown, d[1]],
        ],
        turf
      )
    }
    flat(k, brow, crown, turf)
    // Six steps lie in the slope of each bank between low stone kerbs.
    const [cx, cz] = centre,
      wide = 1.7
    for (const { side, at } of flights) {
      const a = foot[side],
        b = foot[(side + 1) % 8],
        l = length(a, b),
        [ux, uz] = [(b[0] - a[0]) / l, (b[1] - a[1]) / l],
        yaw = Math.atan2(-uz, ux)
      // Local Z points out of the bank.
      k.at(at[0], base, at[1], yaw, () => {
        const n = 6,
          going = bank / n
        for (let i = 0; i < n; i++) {
          const y = ((i + 1) * rise) / n
          k.box(0, y / 2 + 0.005, -(i + 0.5) * going, wide, y, going, stone)
          k.box(0, y + 0.012, -(i + 0.5) * going + 0.02, wide - 0.02, 0.03, going + 0.03, 'stone:#d2c8b1')
        }
        const slope = Math.atan2(rise, bank)
        for (const s of [-1, 1])
          k.box(
            s * (wide / 2 + 0.12),
            rise / 2 + 0.06,
            -bank / 2,
            0.24,
            0.2,
            Math.hypot(rise, bank) + 0.16,
            stone,
            slope
          )
      })
      // Paved way from the head of the steps to the seat.
      const [ix, iz] = [uz, -ux],
        head: Vec2 = [at[0] + ix * bank, at[1] + iz * bank]
      const across = Math.abs(ux) > 0.7,
        near = seat.half + 0.2,
        end: Vec2 = across
          ? [cx + (head[0] - cx) * 0.2, cz + Math.sign(head[1] - cz) * near]
          : [cx + Math.sign(head[0] - cx) * near, cz + (head[1] - cz) * 0.2]
      const h = 0.72
      flat(
        k,
        across
          ? [
              [head[0] - h, head[1]],
              [head[0] + h, head[1]],
              [end[0] + h, end[1]],
              [end[0] - h, end[1]],
            ]
          : [
              [head[0], head[1] - h],
              [head[0], head[1] + h],
              [end[0], end[1] + h],
              [end[0], end[1] - h],
            ],
        crown + 0.012,
        slab
      )
    }
    const q = 2.3
    flat(
      k,
      [
        [cx - q, cz - q],
        [cx + q, cz - q],
        [cx + q, cz + q],
        [cx - q, cz + q],
      ],
      crown + 0.018,
      slab
    )
    sundial(k)
    // One knot in each quarter, cut off at the corners of the lawn.
    for (const [i, s, t] of [
      [0, -1, 1],
      [1, 1, 1],
      [2, 1, -1],
      [3, -1, -1],
    ]) {
      const p = (u: number, v: number): Vec2 => [cx + s * u, cz + t * v]
      // The bed starts at its inner corner, from where every other one is in view.
      knot(
        k,
        [p(2.75, 2.75), p(2.75, 1.35), p(6.2, 1.35), p(6.2, 3.1), p(3.3, 6.2), p(1.35, 6.2), p(1.35, 2.75)],
        70 + i
      )
    }
  })
}
