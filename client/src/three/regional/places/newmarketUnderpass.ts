import { chisholmCut as cut, terrainHeight } from '@camwalk/shared'
import { absolute, terrain, type Kit } from '../../kit'
import { clump } from '../../plants'
import { beam, plane } from '../conduitShell'
import type { Place } from '../placePainters'
import { sheet, type P3 } from '../placeParts'
import { strip } from '../ruralParts'
import {
  cheeks,
  deck,
  estate,
  north,
  slopes,
  south,
  span,
  station,
  steps,
  trails,
} from './plans/newmarketUnderpass'

// View back from the common in September 2022 and the chapel bend
// in December 2021. The timber rails and black spikes are permanent.
// Leave out the temporary works fencing and site offices.
// https://www.geograph.org.uk/photo/7359529
// https://www.geograph.org.uk/photo/7052722
// https://www.geograph.org.uk/photo/7072165
const road = 'asphalt:#c6c1b7'
// North cycle lane seen from the Leper Chapel, 5 January 2026.
// https://www.geograph.org.uk/photo/8227733
const cycle = 'asphalt:#a5665c'
const walk = 'asphalt:#a9a69f'
const trail = 'asphalt:#aba5a0'
const shoulder = 'aggregate:#b29979'
const white = 'marking:#e9e7dd'
const wall = 'stone:#ac825b'
const cap = 'castConcrete:#d3c9af'
const kerb = 'castConcrete:#c4bfb4'
const concrete = 'castConcrete:#a7a49c'
const iron = 'metal:#292a2c'
const timber = 'weatheredOak:#9d794f'
const lift = ([x, y, z]: P3, h: number): P3 => [x, y + h, z]
const mix = (p: P3, q: P3, t: number): P3 => [
  p[0] + (q[0] - p[0]) * t,
  p[1] + (q[1] - p[1]) * t,
  p[2] + (q[2] - p[2]) * t,
]
const lower = ([x, , z]: P3, d = 0.11): P3 => [x, terrainHeight(x, z) - d, z]
const offset = ([x, y, z]: P3, v: number): P3 => station(cut.local(x, z)[0], cut.local(x, z)[1] + v, y)

// Keep only the two parts off the deck. At the two skew lines the deck
// meets the same terrain triangles as the pavement and cycle lanes.
function outside(k: Kit, corners: P3[], finish: string) {
  const cross = corners.map(([x, , z]) => cut.local(x, z)[1])
  for (const side of [-1, 1]) {
    const kept: P3[] = []
    corners.forEach((p, i) => {
      const j = (i + 1) % corners.length
      const a = cross[i] * side - span,
        b = cross[j] * side - span
      if (a >= 0) kept.push(p)
      if (a * b < 0) kept.push(mix(p, corners[j], a / (a - b)))
    })
    sheet(k, kept, finish)
  }
}

const ribbon: NonNullable<Place['ribbon']> = (k, f, i, section) => {
  const { d, point, half } = section
  if (f.id === steps.way) {
    strip(k, section, -0.79, 0.79, shoulder, -0.025, 0, 0.28 / d)
    strip(k, section, -0.79, 0.79, shoulder, -0.025, 4.31 / d, 1)
    return
  }
  if (trails.includes(f.id)) {
    strip(k, section, -half, half, trail, -0.017)
    const bend = f.id === trails[0]
    if (bend && i >= 2) strip(k, section, -0.045, 0.045, white, -0.008)
    if (!bend && !i) strip(k, section, -half - 0.48, -half, shoulder, -0.028)
    return
  }
  const band = (from: number, to: number, y: number, finish: string) => {
    outside(k, [point(0, from, y), point(0, to, y), point(1, to, y), point(1, from, y)], finish)
  }
  if (f.tags.highway === 'primary') {
    if (f.id === 'w4188083') {
      band(-half, -half + 1.25, -0.009, cycle)
      band(-half + 1.25, half, -0.009, road)
    } else band(-half, half, -0.009, road)
    band(-half - 0.14, -half, -0.018, kerb)
    band(-half - 2.1, -half - 0.14, -0.02, walk)
    band(-half + 1.25, -half + 1.4, -0.004, white)
  } else band(-half, half, -0.021, walk)
}

// Two rows of fittings and drainage strips follow the skew. Keep all
// lights above the specified 2.7 m clear height.
function passage(k: Kit) {
  const { soffit: h } = cut
  const portal = (s: (r: number) => number, r: number) => station(s(r), r, h)
  const left = -2.5,
    right = 2.5
  plane(
    k,
    [portal(north, left), portal(south, left), portal(south, right), portal(north, right)],
    'castConcrete:#898581',
    true
  )
  for (const r of [-1.72, 1.72]) {
    const a = north(r),
      b = south(r)
    beam(k, station(a, r, h - 0.013), station(b, r, h - 0.013), 0.026, 0.23, iron)
    for (let i = 0; i < 15; i++) {
      const m = a + ((i + 0.5) * (b - a)) / 15
      beam(k, station(m - 0.56, r, h - 0.034), station(m + 0.56, r, h - 0.034), 0.018, 0.145, 'glow:#f3f7f7')
    }
  }
}

// Refer to the warm aluminium panels, coloured light and cycle wheels
// of the 2022 installation. The geometric patterns here are original.
// https://paperrhino.co.uk/portfolio/cambridge-mural/
function lining(k: Kit, side: number) {
  const r = side * 2.5
  const a = north(r),
    b = south(r)
  const p = (s: number, h: number, lip = 0) => station(s, r - side * lip, h)
  const face = (points: P3[], finish: string) => sheet(k, side === 1 ? points : points.reverse(), finish)
  face([p(a, 0.26), p(b, 0.26), p(b, cut.soffit), p(a, cut.soffit)], 'castConcrete:#786e64')
  const colours = ['#ab6b45', '#527e82', '#af9450', '#708964']
  for (let i = 0; i < 12; i++) {
    const x = a + 0.024 + (i * (b - a)) / 12,
      y = a - 0.024 + ((i + 1) * (b - a)) / 12
    const l = 0.71,
      h = 3.11,
      mid = (x + y) / 2
    face(
      [p(x, l, 0.012), p(y, l, 0.012), p(y, h, 0.012), p(x, h, 0.012)],
      i % 2 ? 'enamel:#baa886' : 'enamel:#c3b496'
    )
    const tone = colours[(i + (side > 0 ? 1 : 0)) % 4]
    const level = i % 2 ? [1.72, 2.26] : [2.26, 1.72]
    face(
      [
        p(x, level[0], 0.018),
        p(y, level[1], 0.018),
        p(y, level[1] + 0.13, 0.018),
        p(x, level[0] + 0.13, 0.018),
      ],
      tone
    )
    if (i % 3 === 2) {
      for (let j = 0; j < 20; j++) {
        const arc = (n: number, d: number) =>
          p(mid + d * Math.cos((n * Math.PI) / 10), 1.91 + d * Math.sin((n * Math.PI) / 10), 0.023)
        face([arc(j, 0.65), arc(j, 0.705), arc(j + 1, 0.705), arc(j + 1, 0.65)], tone)
      }
    }
  }
}

function runningSurface(k: Kit) {
  const band = (r: number, v: number, finish: string, h: number) => {
    sheet(
      k,
      [station(north(r), r, h), station(south(r), r, h), station(south(v), v, h), station(north(v), v, h)],
      finish
    )
  }
  band(-2.36, 2.36, 'asphalt:#817d79', -0.014)
  for (const side of [-1, 1]) {
    const a = side < 0 ? -2.5 : 2.36
    band(a, a + 0.14, 'metal:#6e6960', -0.014)
    band(a + 0.058, a + 0.082, 'metal:#383433', -0.007)
  }
  // Splay back to the mapped three metre paths outside the mouths.
  for (const outer of [false, true]) {
    const edge = outer ? south : north
    const s = outer ? cut.length + 4.1 : -3.8,
      r = outer ? 0.2 : 0.39
    plane(
      k,
      [
        station(edge(-2.5), -2.5, -0.021),
        station(edge(2.5), 2.5, -0.021),
        station(s, r + 1.5, -0.021),
        station(s, r - 1.5, -0.021),
      ],
      trail
    )
  }
}

// Concrete lintel with a lighter drip and the black finials standing
// above the headwall. Skew the ends to follow their respective kerbs.
function parapet(k: Kit, p: P3, q: P3, outer: boolean) {
  const top = outer ? 5.06 : 4.73
  const a: P3 = [p[0], top, p[2]],
    b: P3 = [q[0], top, q[2]]
  const behind = outer ? -0.19 : 0.19
  function back([x, y, z]: P3): P3 {
    const [s, r] = cut.local(x, z)
    return station(s + behind, r, y)
  }
  const bottom = (pt: P3): P3 => [pt[0], cut.soffit, pt[2]]
  function face(points: P3[], finish: string) {
    sheet(k, outer ? points : points.reverse(), finish)
  }
  face([bottom(a), bottom(b), b, a], concrete)
  face([back(p), back(a), back(b), back(q)], 'castConcrete:#979289')
  plane(k, [a, b, back(b), back(a)], cap)
  for (const y of [0.04, 0.37]) beam(k, lift(bottom(a), y), lift(bottom(b), y), 0.07, 0.044, cap)
  for (const y of [0.27, 1.31]) beam(k, lift(a, y), lift(b, y), 0.052, 0.053, iron)
  const yaw = Math.atan2(a[2] - b[2], b[0] - a[0])
  for (let i = 0; i <= 36; i++) {
    const post = i % 12 === 0,
      w = post ? 0.088 : 0.025,
      h = post ? 1.77 : 1.58
    const base = mix(a, b, i / 36)
    k.box(...lift(base, h / 2), w, h, w, iron, 0, yaw)
    if (post) k.box(...lift(base, h - 0.072), 0.13, 0.04, 0.13, iron, 0, yaw)
  }
}

function boards(k: Kit, a: P3, b: P3, end = false) {
  const n = Math.ceil(Math.hypot(b[0] - a[0], b[2] - a[2]) / 2.1)
  for (let i = 0; i < n + (end ? 1 : 0); i++) {
    const p = mix(a, b, i / n)
    k.box(...lift(p, 0.56), 0.103, 1.26, 0.103, timber, 0, Math.atan2(a[2] - b[2], b[0] - a[0]))
  }
  for (const y of [0.28, 0.66, 1.04]) beam(k, lift(a, y), lift(b, y), 0.105, 0.05, timber)
}

// The deck and road share the same strips for vehicles and walkers.
// Close the small verges above the cut where they return to the slope.
function edge(k: Kit, a: P3, b: P3, outer: boolean) {
  const r = cut.local((a[0] + b[0]) / 2, (a[2] + b[2]) / 2)[1]
  if (Math.abs(r) < 0.1) return parapet(k, a, b, outer)
  const wallFace = [lower(a), lower(b), b, a]
  sheet(k, outer ? wallFace : wallFace.reverse(), wall)
  if (Math.abs(r) < 12) boards(k, a, b, r > 8)
}

const finishes = [
  'grass:#869354',
  walk,
  kerb,
  cycle,
  white,
  road,
  road,
  white,
  road,
  kerb,
  walk,
  'grass:#869354',
]
function highway(k: Kit, strip: (typeof deck)[number]) {
  for (const { band, corners } of strip) sheet(k, corners, finishes[band])
  // Close the narrow apron all the way to the original road, including
  // the last two metres beyond the ends of the timber guard.
  const [a, , , d] = strip[0].corners
  const [, b, c] = strip.at(-1)!.corners
  edge(k, a, d, false)
  edge(k, b, c, true)
}

function wing(k: Kit, { outer, side, rim }: (typeof cheeks)[number]) {
  const direction = outer ? side > 0 : side < 0
  function face(points: P3[], finish: string) {
    sheet(k, direction ? points : points.reverse(), finish)
  }
  const out = (p: P3) => offset(p, 0.39 * side)
  for (let i = 1; i < rim.length; i++) {
    const a = rim[i - 1],
      b = rim[i],
      c = out(b),
      d = out(a)
    const end = i === rim.length - 1
    const bottom = (p: P3): P3 => [p[0], 0.19, p[2]]
    face([bottom(a), bottom(b), b, a], outer ? wall : 'stone:#a69271')
    face([bottom(c), bottom(d), d, c], wall)
    if (end) face([bottom(b), bottom(c), c, b], wall)
    plane(k, [a, b, c, d], cap)
    // A pale course runs down the top and returns over the end block.
    beam(k, lift(a, -0.119), lift(b, -0.119), 0.245, 0.077, cap)
    if (end) beam(k, lift(b, -0.11), lift(c, -0.11), 0.22, 0.062, cap)
    boards(k, mix(a, d, 0.5), mix(b, c, 0.5), end)
  }
}

// The grass bank follows the flared cheeks. Plant the slope itself
// so the tufts rise from the retained soil, above the cut terrain.
function bank(k: Kit) {
  slopes.forEach(({ corners, last }, i) => {
    const [a, b, c, d] = corners
    plane(k, [a, b, c], 'grass:#858d50')
    plane(k, [a, c, d], 'grass:#858d50')
    if (last) {
      const end = [lower(c), lower(d), d, c]
      sheet(k, end, wall)
      sheet(k, end.reverse(), wall)
    }
    for (let j = 0; j < 4; j++) {
      const t = 0.14 + 0.22 * j,
        u = 0.17 + ((i * 7 + j * 11) % 13) * 0.039
      const root = u > t ? mix(a, mix(b, c, t / u), u) : mix(a, mix(d, c, u / t), t)
      if (root[1] < terrainHeight(root[0], root[2])) continue
      clump(k, lift(root, -0.07), 0.82, 0.3 + u * 0.35, j % 2 ? '#64723c' : '#929650', {
        seed: i + j * 1.3,
        cards: 3,
      })
    }
  })
}

// The low rail close to the right verge of the north bend remains
// clear of the separate flight and the bend in the 3 m shared path.
function estateRail(k: Kit, i: number) {
  const [x, z] = estate[i],
    [u, v] = estate[i + 1]
  const n = Math.ceil(Math.hypot(u - x, v - z) / 2.25)
  function point(t: number): P3 {
    const a = x + t * (u - x),
      b = z + t * (v - z)
    return [a, terrainHeight(a, b), b]
  }
  let prev = point(0)
  for (let j = 0; j <= n; j++) {
    const p = point(j / n)
    if (j || i === 0) {
      k.cyl(...lift(p, 0.41), 0.038, 0.043, 1.05, iron, 7)
      k.cyl(...lift(p, 0.951), 0.021, 0.056, 0.072, iron, 7)
      k.cyl(...lift(p, 0.1), 0.056, 0.076, 0.29, iron, 7)
    }
    if (j)
      for (const h of [0.23, 0.54, 0.85]) {
        k.rod(...lift(prev, h), ...lift(p, h), 0.019, iron, 6)
      }
    prev = p
  }
}

// Eight earth treads on timber risers. Keep a sloping physical surface
// through the centres and both rail ends out of the cycleway.
function stair(k: Kit) {
  const [a, b, c, d] = steps.corners
  let left = a,
    right = b
  for (let i = 0; i < 8; i++) {
    const t = i / 8,
      u = (i + 1) / 8
    const p = mix(a, d, t),
      q = mix(b, c, t),
      r = mix(b, c, u),
      s = mix(a, d, u)
    p[1] = s[1] = (p[1] + s[1]) / 2
    q[1] = r[1] = (q[1] + r[1]) / 2
    sheet(k, [left, right, q, p], timber)
    sheet(k, [p, q, r, s], shoulder)
    beam(k, lift(p, 0.008), lift(q, 0.008), 0.02, 0.08, timber)
    for (const side of [
      [p, s],
      [q, r],
    ]) {
      const [l, h] = side
      const face = [lower(l), lower(h), h, l]
      sheet(k, l === p ? face.reverse() : face, timber)
    }
    left = s
    right = r
  }
  sheet(k, [left, right, c, d], timber)
  for (const [u, v] of [
    [a, d],
    [b, c],
  ]) {
    beam(k, lift(u, 0.97), lift(v, 0.97), 0.083, 0.089, timber)
    beam(k, lift(u, 0.43), lift(v, 0.43), 0.084, 0.049, timber)
    for (let i = 0; i < 4; i++) k.box(...lift(mix(u, v, i / 3), 0.48), 0.095, 1.15, 0.095, timber)
  }
}

export default {
  ribbon,
  *paint(k: Kit) {
    terrain(k, () => runningSurface(k))
    yield
    for (const strip of deck) {
      absolute(k, () => highway(k, strip))
      yield
    }
    absolute(k, () => bank(k))
    yield
    for (let i = 0; i + 1 < estate.length; i++) {
      absolute(k, () => estateRail(k, i))
      yield
    }
    for (const cheek of cheeks) {
      absolute(k, () => wing(k, cheek))
      yield
    }
    for (const side of [-1, 1]) {
      absolute(k, () => lining(k, side))
      yield
    }
    absolute(k, () => {
      passage(k)
      stair(k)
    })
  },
} satisfies Place
