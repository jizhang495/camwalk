import { rng } from '../../art/pixel'
import type { Kit } from '../kit'
import { foliage, leafCard } from '../plants'
import type { regionalDeck } from './bridgeDecks'
import { vinyl } from './millLettering'
import { buswayYaw, cheekDepth, cheeks, hillsRoadSoffit } from './places/plans/hillsRoadBridge'

// Southwest face over the guided busway. N Chadwick, 16 February 2019.
// https://www.geograph.org.uk/photo/6538019
// The pale height beam faces the busway squarely. The upper parapet
// behind it follows the skew of the measured Hills Road deck.
type Point = [number, number, number]
type Deck = NonNullable<ReturnType<typeof regionalDeck>>
const blue = 'brick:#5571a4:#897f72:0.65'
const red = 'brick:#d5b1a3:#b7a38d:0.82'
const coping = 'castConcrete:#91846d'
const soot = 'castConcrete:#625e59'
const black = 'enamel:#201f24'

function quad(k: Kit, a: Point, b: Point, c: Point, d: Point, finish: string) {
  k.tri(a, b, c, finish)
  k.tri(a, c, d, finish)
}

// One continuous concrete surface. Vary the rain runnels at the exposed
// edge and fade them across the slab. Keep the underlying grain in metres.
function washed(k: Kit, a: Point, b: Point, c: Point, d: Point, finish: string, seed: number, step: number) {
  const rand = rng(seed)
  const run = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2])
  const deep = Math.hypot(c[0] - a[0], c[1] - a[1], c[2] - a[2])
  const count = Math.ceil(run / step)
  const next = (t: number) => {
    const at = (p: Point, q: Point): Point => [
      p[0] + (q[0] - p[0]) * t,
      p[1] + (q[1] - p[1]) * t,
      p[2] + (q[2] - p[2]) * t,
    ]
    const wear = 0.75 + 0.106 * Math.sin(t * run * 3.7 + seed) + rand(0.19)
    return {
      p: at(a, b),
      q: at(c, d),
      u: t * run,
      low: wear * (0.72 + rand(0.29)),
      high: wear * (0.32 + rand(0.68)),
    }
  }
  let l = next(0)
  for (let i = 1; i <= count; i++) {
    const r = next(i === count ? 1 : (i - rand(0.6)) / count)
    k.tri(
      l.p,
      r.p,
      r.q,
      finish,
      [
        [l.u, 0],
        [r.u, 0],
        [r.u, deep],
      ],
      [l.low, r.low, r.high]
    )
    k.tri(
      l.p,
      r.q,
      l.q,
      finish,
      [
        [l.u, 0],
        [r.u, deep],
        [l.u, deep],
      ],
      [l.low, r.high, l.high]
    )
    l = r
  }
}

// Deck edge b–c runs northwest to southeast. Join the pipe rails again
// before the railway. Segment the weathered cap on top of the red band.
function parapet(k: Kit, deck: Deck) {
  const limit = deck.find(({ end }) => end >= 28)!.end
  const rand = rng(281)
  for (const { b, c, start, end } of deck) {
    if (start < 0 || end > limit) continue
    const width = Math.hypot(c[0] - b[0], c[2] - b[2])
    const slope = (c[1] - b[1]) / width
    const turn = Math.atan2(b[2] - c[2], c[0] - b[0])
    k.at(b[0], b[1], b[2], turn, () => {
      const span = Math.hypot(width, c[1] - b[1])
      const course = (y: number, h: number, w: number, depth: number, finish: string) =>
        k.box(width / 2, (slope * width) / 2 + y, w, span + 0.003, h, depth, finish, 0, 0, Math.atan(slope))
      course(-0.16, 0.87, 0.17, 0.35, blue)
      course(0.276, 0.09, 0.169, 0.42, 'castConcrete:#86919b')
      course(0.865, 1.12, 0.162, 0.34, red)
      course(1.49, 0.14, 0.16, 0.4, soot)
      const n = Math.ceil(width / 0.88)
      for (let j = 0; j < n; j++) {
        const x = (width * (j + 0.5)) / n
        const finish = ['castConcrete:#aa9f8b', 'castConcrete:#b8ad92', coping, 'castConcrete:#a19680'][
          Math.floor(rand(4))
        ]
        k.box(x, 1.529 + x * slope, 0.16, span / n - 0.012, 0.21, 0.45, finish, 0, 0, Math.atan(slope))
      }
    })
  }
  return limit
}

// Both walls have a deep shadow inside the opening. Map the bond along
// their length, including the sloping wings, with a darker damp course
// just above the paving. Use the same line as the ground-level guards.
function walls(k: Kit) {
  cheeks.forEach((line, side) => {
    const depth = side ? cheekDepth : -cheekDepth
    const light = side ? [1.12, 1.48, 1.09, 0.33, 0.3, 0.97] : [1.02, 0.87, 0.8, 0.31, 0.28, 0.81]
    for (let i = 0; i < line.length - 1; i++) {
      const [s, r, high] = line[i]
      const [t, v, top] = line[i + 1]
      const a = k.ground(r, -s)
      const b = k.ground(v, -t)
      const panel = (u: number, w: number, lo: number, low: number, hi: number, h: number, gain: number) => {
        const p: Point = [u, lo, -s],
          q: Point = [w, low, -t]
        const l: Point = [u, hi, -s],
          m: Point = [w, h, -t]
        const left = gain * light[i],
          right = gain * light[i + 1]
        k.tri(
          p,
          q,
          m,
          blue,
          [
            [s, lo],
            [t, low],
            [t, h],
          ],
          [left, right, right]
        )
        k.tri(
          p,
          m,
          l,
          blue,
          [
            [s, lo],
            [t, h],
            [s, hi],
          ],
          [left, right, left]
        )
      }
      panel(r, v, a - 0.36, b - 0.36, a + 0.17, b + 0.17, 0.61)
      panel(r, v, a + 0.17, b + 0.17, high, top, 1)
      panel(r + depth, v + depth, a - 0.44, b - 0.44, high, top, 0.85)
      if (i === 0 || i === line.length - 2) {
        const [j, x, y] = i === 0 ? line[0] : line[i + 1]
        const bottom = k.ground(x, -j) - 0.41
        quad(k, [x, bottom, -j], [x + depth, bottom, -j], [x + depth, y, -j], [x, y, -j], blue)
      }
      if (i >= 2) continue
      // Project the sloping precast coping beyond both faces.
      const near = -depth * 0.081,
        far = depth * 1.081
      const p = (offset: number, rise: number): Point => [r + offset, high + rise, -s]
      const q = (offset: number, rise: number): Point => [v + offset, top + rise, -t]
      for (const x of [near, far]) {
        quad(k, p(x, 0), q(x, 0), q(x, 0.04), p(x, 0.04), soot)
        quad(k, p(x, 0.04), q(x, 0.04), q(x, 0.18), p(x, 0.18), coping)
      }
      const edge = near + depth * 0.075
      quad(k, p(near, 0.18), p(edge, 0.202), q(edge, 0.202), q(near, 0.18), coping)
      washed(
        k,
        p(edge, 0.202),
        q(edge, 0.202),
        p(far, 0.18),
        q(far, 0.18),
        'castConcrete:#726452',
        64 + i + side * 5,
        0.19
      )
      if (!i) quad(k, p(near, 0), p(far, 0), p(far, 0.18), p(near, 0.18), coping)
    }
  })
  // Two red uprights shown against the left wing. Keep the fittings
  // tight to its sloping line and outside the width of the cycle track.
  for (const s of [1.89, 2.48]) {
    const r = -6.4 + (s * 0.55) / 6 + 0.049
    const foot = k.ground(r, -s)
    k.cyl(r, foot + 0.82, -s, 0.04, 0.04, 1.71, 'enamel:#93222a', 8)
    k.cyl(r, foot + 1.66, -s, 0.041, 0.041, 0.074, 'metal:#c1bcaf', 8)
  }
}

// The red ring, strokes and inward-pointing arrows are all geometry.
// Local +Z faces the approaching buses.
function limitSign(k: Kit) {
  k.cyl(0, 0, 0, 0.383, 0.383, 0.049, 'metal:#77746f', 28, Math.PI / 2)
  k.cyl(0, 0, 0.026, 0.366, 0.366, 0.01, 'enamel:#b22521', 28, Math.PI / 2)
  k.cyl(0, 0, 0.035, 0.296, 0.296, 0.009, 'enamel:#eeeae2', 28, Math.PI / 2)
  for (const d of [-1, 1])
    k.tri([-0.087, d * 0.26, 0.044], [0.087, d * 0.26, 0.044], [0, d * 0.166, 0.044], black)
  vinyl(k, -0.137, 0.074, 0.044, 0.075, 0.111, '3', black)
  k.box(-0.069, 0.022, 0.045, 0.019, 0.019, 0.005, black)
  vinyl(k, 0.003, 0.074, 0.044, 0.08, 0.111, '7', black)
  vinyl(k, 0.122, 0.059, 0.044, 0.103, 0.077, 'M', black)
  vinyl(k, -0.09, -0.083, 0.044, 0.155, 0.093, '12', black)
  vinyl(k, 0.079, -0.083, 0.044, 0.063, 0.093, '1', black)
  for (const x of [0.019, 0.137, 0.159]) k.box(x, -0.057, 0.046, 0.012, 0.041, 0.005, black, 0, 0, -0.16)
}

function beam(k: Kit) {
  // The entrance beam drops 36 cm below the main soffit. The highest
  // road sample beneath the lip is about 10.2 m above game datum.
  const foot = hillsRoadSoffit - 0.36
  k.box(-0.975, foot + 0.355, -6.165, 9.78, 0.71, 0.39, 'castConcrete:#8c897e')
  const edge = (x: number, y: number): Point => [x, foot + y, -5.962]
  washed(
    k,
    edge(-5.85, 0),
    edge(3.9, 0),
    edge(-5.85, 0.673),
    edge(3.9, 0.673),
    'castConcrete:#adaaa5',
    152,
    0.085
  )
  k.box(-0.975, foot + 0.688, -5.951, 9.78, 0.041, 0.09, 'metal:#858380')
  k.box(-0.61, foot + 0.14, -5.936, 6.31, 0.282, 0.083, black)
  // Opposed warning stripes close in a V below the height disc.
  for (const d of [-1, 1]) {
    const at = (x: number, high: number): Point => [-0.61 + d * x, foot + high, -5.888]
    for (let i = 0; i < 10; i++) {
      const x = 0.304 * i
      quad(k, at(x, 0), at(x + 0.147, 0), at(x + 0.35, 0.281), at(x + 0.203, 0.281), 'enamel:#d49614')
    }
  }
  k.box(-0.61, foot + 0.708, -5.953, 0.32, 0.45, 0.19, 'metal:#525153')
  k.at(-0.61, foot + 0.708, -5.844, 0, () => limitSign(k))
}

// Bridge edge in the lower road's frame. The rear two vertices overlap
// the outer face of the parapet by a few centimetres, clear of the walk.
function returnSlab(k: Kit) {
  const left = -6.55,
    right = 4.61
  const a: Point = [left, 15.29, -6]
  const b: Point = [right, 16.05, -6]
  const c: Point = [right, 15.6, -7.8]
  const d: Point = [left, 15.19, -16.97]
  quad(k, a, b, c, d, 'castConcrete:#777369')
  const low = ([x, , z]: Point): Point => [x, hillsRoadSoffit - 0.011, z]
  quad(k, low(a), low(d), low(c), low(b), soot)
  quad(k, low(a), low(b), b, a, blue)
  // The projecting drip continues the blue-grey band on the upper road.
  const span = Math.hypot(right - left, b[1] - a[1])
  const tilt = Math.atan2(b[1] - a[1], right - left)
  k.box((left + right) / 2, (a[1] + b[1]) / 2, -6.043, span, 0.105, 0.19, 'castConcrete:#798088', 0, 0, tilt)
  for (const [p, q] of [
    [a, d],
    [b, c],
  ]) {
    const [r, h, z] = p
    const [, y, w] = q
    k.tri(low(p), low(q), q, blue, [
      [z, hillsRoadSoffit],
      [w, hillsRoadSoffit],
      [w, y],
    ])
    k.tri(low(p), q, p, blue, [
      [z, hillsRoadSoffit],
      [w, y],
      [z, h],
    ])
  }
  // Exposed steel seams recede through the dark opening. Stop before
  // the skew exit. Two small lamp lenses sit above the shared footway.
  for (let i = 0; i < 9; i++)
    k.box(-1.02, hillsRoadSoffit - 0.046, -7.47 - i * 2.25, 9.86, 0.081, 0.125, 'metal:#565457')
  for (const s of [8.4, 17.55]) {
    k.box(-4.92, hillsRoadSoffit - 0.039, -s, 0.24, 0.078, 0.71, 'enamel:#343338')
    k.box(-4.92, hillsRoadSoffit - 0.082, -s, 0.18, 0.017, 0.57, '!#d2b675')
  }
}

// Tangled stems and trailing greenery on the slope above the eastern
// cheek. The busway painter owns the guard at its foot and the fence.
function bank(k: Kit) {
  const rows: Point[][] = [
    [
      [5.78, 10.62, 11.536],
      [7.94, 9.47, 11.536],
      [11.55, 9.36, 11.536],
    ],
    [
      [5.27, 12.01, 6],
      [7.94, 12.68, 6],
      [11.55, 10.18, 6],
    ],
    [
      [4.61, 13.8, 0],
      [7.94, 15.61, 0],
      [11.55, 13.27, 0],
    ],
    [
      [4.61, 15.41, -6],
      [7.94, 15.8, -4.89],
      [11.55, 15.47, -1.94],
    ],
    [
      [4.61, 15.58, -7.8],
      [7.94, 15.8, -5.06],
      [11.55, 15.47, -2.1],
    ],
  ]
  const leaves = foliage('#6c703e')
  const woody = foliage('#745f47')
  const seed = foliage('#beb19a')
  const rand = rng(6538019)
  // Bent thorny stems and small forks, interleaved with bare runners.
  // Two crossed tapers give each shoot a fine silhouette from the road.
  const tip = (base: Point, end: Point, r: number, tint: string) => {
    const [x, y, z] = base
    k.tri([x - r, y, z], [x + r, y, z], end, tint)
    k.tri([x, y, z - r], [x, y, z + r], end, tint)
  }
  for (let i = 1; i < rows.length; i++) {
    const prev = rows[i - 1],
      row = rows[i]
    for (let j = 0; j < 2; j++) {
      const a = prev[j],
        b = prev[j + 1],
        c = row[j + 1],
        d = row[j]
      quad(k, a, b, c, d, 'foliage:#675842')
      if (i === 1) quad(k, [a[0], 9.26, a[2]], [b[0], 9.26, b[2]], b, a, 'foliage:#685c46')
      if (i === rows.length - 1) continue
      // Barycentric roots share the two soil triangles exactly.
      for (let n = 0; n < 53; n++) {
        const u = rand(),
          v = rand()
        const at = (m: number) =>
          (1 - Math.max(u, v)) * a[m] + Math.min(u, v) * c[m] + Math.abs(u - v) * (u > v ? b[m] : d[m])
        const x = at(0),
          y = at(1),
          z = at(2)
        // Stay on the bank, away from the top walk behind the parapet.
        if (-z + x * 0.82 > 10.1) continue
        const crest = Math.max(0, (y - 11) / 5)
        const patch = 0.6 + Math.sin(z * 1.5 + x) * 0.22 + Math.cos(x * 2.7 - z) * 0.17
        const h = 0.25 + patch * (0.44 + rand(0.35) + crest * (0.74 + rand(1.05)))
        const dx = (rand(1.35) - 0.82) * Math.min(h, 1)
        const dz = (rand(1.12) - 0.29) * h
        const tint = rand() < 0.58 ? '#514231' : '#65503c'
        const root: Point = [x, y - 0.14, z]
        const fork: Point = [x + dx * 0.52, y + h * 0.48, z + dz * 0.39]
        const top: Point = [x + dx, y + h, z + dz]
        tip(root, fork, 0.012 + rand(0.008), tint)
        tip(fork, top, 0.011, tint)
        const bare = rand() < 0.27
        for (let sprig = 0; sprig < 3; sprig++) {
          const turn = rand(Math.PI * 2)
          const sx = Math.sin(turn),
            sz = Math.cos(turn)
          const reach = 0.19 + rand(0.47)
          const cx = fork[0] + reach * sx,
            cy = fork[1] + (rand(0.91) - 0.19) * h,
            cz = fork[2] + reach * sz
          tip(fork, [cx, cy, cz], 0.009, tint)
          if (bare) continue
          const finish = rand() < 0.09 ? seed : rand() < 0.65 * (1 - crest) ? leaves : woody
          const size = 0.13 + rand(0.32)
          const rise = (rand(1.6) - 0.67) * size
          for (const side of [-1, 1]) {
            leafCard(
              k,
              (p, q) => [
                cx + (sx * q + sz * p * 0.28) * size * side,
                cy + q * rise + p * 0.068,
                cz + (sz * q - sx * p * 0.28) * size * side,
              ],
              finish.tints[(sprig + n) % 4],
              [0.57, 0.94]
            )
          }
        }
      }
    }
    const a = prev[2],
      b = row[2]
    quad(k, a, b, [12.75, 9.32, b[2]], [12.75, 9.32, a[2]], 'foliage:#584f3e')
  }
}

export function hillsRoadBridge(k: Kit, deck: Deck) {
  const limit = parapet(k, deck)
  k.at(1184.5, 0, 1481.1, buswayYaw, () => {
    walls(k)
    returnSlab(k)
    beam(k)
    bank(k)
  })
  return limit
}
