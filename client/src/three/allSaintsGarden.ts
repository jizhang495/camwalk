import { rng } from '../art/pixel'
import { city, type Vec2 } from '../geo'
import { absolute, rigid, type Kit } from './kit'
import { clump, foliage, leafCard, leafyShrub } from './plants'

// All Saints’ Garden, w229900115. Both Monday views show the open gravel
// between markets. The Saturday stalls have no fixed pitches.
// https://www.cambridge.gov.uk/market-trading-licences
// https://www.geograph.org.uk/photo/7949571 (30 December 2024, bench and trees)
// https://www.geograph.org.uk/photo/8206976 (5 December 2025, fork and hedge)
// https://www.geograph.org.uk/photo/6815564 (12 April 2021, cross and bedding)
// https://www.geograph.org.uk/photo/6702615 (10 August 2020, rail and grass)
const cross = city.pois.find((p) => p.id === 'n2384369088')!.point
const radius = 2.84
const bin: Vec2 = [cross[0] + 0.74, cross[1] + 3.14]
// Back to the south-east rail. Estimated from the feet of the bench.
const seat: Vec2 = [52.72, -385.56]
const yaw = -1.93
const ring = (i: number, r = radius): Vec2 => {
  const angle = (i * Math.PI) / 8
  return [cross[0] + r * Math.cos(angle), cross[1] - r * Math.sin(angle)]
}
const rim = Array.from({ length: 16 }, (_, i) => ring(i))
const finial = { r: 0.037, y: 0.424, half: 0.041 }
export const gardenFurniture = [
  // Guard the posts individually. The chain dips to step height between
  // them and the turf within the ring stays at its own ground level.
  ...rim.map((pos) => ({ pos, r: finial.r, h: finial.y + finial.half })),
  { pos: bin, r: 0.26, h: 0.91 },
  ...[-0.68, -0.23, 0.23, 0.68].map((u) => ({
    pos: [seat[0] + u * Math.cos(yaw), seat[1] - u * Math.sin(yaw)] as Vec2,
    r: 0.31,
    h: 0.92,
  })),
]

function bench(k: Kit) {
  const timber = '#706046'
  rigid(k, k.ground(...seat), () =>
    k.at(seat[0], -0.04, seat[1], yaw, () => {
      for (const x of [-0.84, 0.84]) {
        k.box(x, 0.295, 0.23, 0.07, 0.73, 0.07, timber)
        k.box(x, 0.427, -0.225, 0.074, 1.01, 0.072, timber, -0.14)
        k.box(x, 0.65, 0, 0.086, 0.05, 0.58, timber)
        for (const h of [0.16, 0.4]) k.box(x, h, 0, 0.045, 0.07, 0.48, timber)
      }
      for (let i = 0; i < 5; i++) k.box(0, 0.44, 0.22 - i * 0.092, 1.65, 0.034, 0.076, timber)
      for (const y of [0.44, 0.895]) k.box(0, y, -0.225 - (y - 0.43) * 0.14, 1.69, 0.081, 0.052, timber)
      for (let i = -6; i <= 6; i++) k.box(i * 0.12, 0.67, -0.26, 0.053, 0.4, 0.035, timber, -0.14)
    })
  )
}

function memorialBed(k: Kit) {
  k.convexGround(rim, -0.016, 'grass:#696735')
  const iron = 'enamel:#303329'
  const hooks = rim.map(([x, z]) => k.ground(x, z) + 0.37)
  for (const [i, [x, z]] of rim.entries()) {
    const next = (i + 1) % rim.length
    const [u, v] = rim[next]
    k.cyl(x, 0.16, z, 0.023, 0.032, 0.49, iron, 6)
    k.ball(x, finial.y, z, finial.r, finial.half, finial.r, iron)
    const midX = (x + u) / 2
    const midZ = (z + v) / 2
    const sag = k.ground(midX, midZ) + 0.22
    absolute(k, () => {
      k.rod(x, hooks[i], z, midX, sag, midZ, 0.009, iron, 4)
      k.rod(midX, sag, midZ, u, hooks[next], v, 0.009, iron, 4)
    })
    const [a, b] = ring(i, 2.22)
    // Keep the west-facing inscription visible from the arrival point.
    const high = i === 2 || i === 5 || i === 11 || i === 14
    const leaves = foliage(i % 3 === 0 ? '#788548' : '#60773a')
    rigid(k, k.ground(a, b), () =>
      leafyShrub(k, [a, -0.025, b], high ? 1.38 : 0.93, high ? 1.4 : 0.37, leaves, {
        seed: i,
        cards: high ? 110 : 29,
      })
    )
  }
  // The terracotta bin seen from the passage in July 2020 looks much
  // darker under the trees in April 2021. https://www.geograph.org.uk/photo/6714516
  k.at(bin[0], -0.04, bin[1], 0, () => {
    k.cyl(0, 0.38, 0, 0.256, 0.211, 0.82, '#79422f', 12)
    k.cyl(0, 0.81, 0, 0.27, 0.27, 0.05, '#623527', 12)
    k.cyl(0, 0.877, 0, 0.188, 0.26, 0.11, '#8b4b36', 12)
    k.cyl(0, 0.935, 0, 0.141, 0.141, 0.008, '#302523', 12)
  })
}

type Point = [number, number, number]

// Darker compacted soil between the roots, fading into the existing gravel.
// Subdivide the local 4 m terrain cells along the same NW–SE diagonal so
// that the vertex shading follows the slope and keeps the ground UVs.
function wornGravel(k: Kit, x: number, z: number) {
  const rand = rng(8206976)
  const row = (b: number) =>
    Array.from({ length: 13 }, (_, j) => {
      const a = Math.round(x) - 3 + j * 0.5
      const r = Math.hypot((a - x) / 2.64, (b - z) / 2.05)
      const wear = Math.max(0, 1 - r * (0.9 + rand(0.39)))
      return { p: [a, k.ground(a, b) - 0.023, b] as Point, light: 1 - 0.76 * wear }
    })
  let prev = row(Math.round(z) - 2.5)
  absolute(k, () => {
    for (let i = 1; i <= 10; i++) {
      const next = row(Math.round(z) - 2.5 + i * 0.5)
      for (let j = 1; j < next.length; j++) {
        const a = prev[j - 1],
          b = next[j - 1],
          c = next[j],
          d = prev[j]
        if (a.light + b.light + c.light + d.light === 4) continue
        const gravel = 'aggregate:#aa8968'
        k.tri(a.p, b.p, c.p, gravel, undefined, [a.light, b.light, c.light])
        k.tri(a.p, c.p, d.p, gravel, undefined, [a.light, c.light, d.light])
      }
      prev = next
    }
  })
}

const forkFoot: Vec2 = [43.97, -394.96] // centreTrees.ts

// The tree splits just above the roots in both December photographs.
// Ground is prepared while the bark maps load. Paint this second leader
// with the street details, after the grove's shared scans are ready.
export function allSaintsFork(k: Kit) {
  const [x, z] = forkFoot
  rigid(k, k.ground(x, z), () => {
    // Kit takes the finished tint. Match the grove's slightly raised
    // scan colour and let its normal map carry the smaller fissures.
    const bark = 'bark:#504233'
    // One repeat around the bough, about 1.1 m of bark per repeat vertically.
    const rings = [
      [-0.1, -0.09, 0.06, 0.26],
      [-0.2, 0.44, 0.11, 0.2],
      [-0.31, 1.57, 0.17, 0.161],
      [-0.56, 2.38, 0.35, 0.17],
      [-0.91, 3.6, 0.54, 0.155],
      [-1.18, 4.56, 0.64, 0.162],
      [-1.09, 5.33, 0.69, 0.123],
      [-0.92, 6.72, 0.83, 0.087],
      [-1.11, 8.4, 1.2, 0.018],
    ].map(([dx, h, dz, r]) =>
      Array.from({ length: 18 }, (_, i): Point => {
        const angle = (i * Math.PI) / 9 + h * 0.09
        const radius = r * (1 + 0.066 * Math.sin(3 * angle + h) - (i % 3 === 0 ? 0.045 : 0))
        return [x + dx + radius * Math.cos(angle), h, z + dz + radius * Math.sin(angle)]
      })
    )
    for (let i = 1; i < rings.length; i++) {
      const low = rings[i - 1],
        high = rings[i]
      const v = low[0][1] / 1.1,
        w = high[0][1] / 1.1
      for (let j = 0; j < low.length; j++) {
        const next = (j + 1) % low.length
        const l = j / low.length,
          r = (j + 1) / low.length
        const u = j % 3 === 0 ? 0.78 : 1,
          v1 = next % 3 === 0 ? 0.78 : 1
        k.tri(
          low[j],
          high[j],
          high[next],
          bark,
          [
            [l, v],
            [l, w],
            [r, w],
          ],
          [u, u, v1]
        )
        k.tri(
          low[j],
          high[next],
          low[next],
          bark,
          [
            [l, v],
            [r, w],
            [r, v],
          ],
          [u, v1, v1]
        )
      }
    }
    k.rod(x - 1.17, 4.49, z + 0.64, x - 1.91, 5.64, z + 0.86, 0.087, bark, 7)
    k.rod(x - 1.88, 5.6, z + 0.85, x - 2.83, 6.62, z + 1.35, 0.056, bark, 6)
  })
}

// The screen beside the opening has a single rounded shoulder, with a
// handful of taller shoots. Its western face falls just inside the lawn.
function gateHedge(k: Kit) {
  const x = 46.95,
    z = -397.86
  const rand = rng(7949571)
  const level = k.ground(x, z)
  const { core, tints, light = 1 } = foliage('#97ba78')
  const at = (a: number, y: number, r: number): Point => {
    const foot = 1 - Math.min(1, Math.max(0, y / 0.65))
    const spread = r * (1 + foot * 0.06 * Math.sin(7 * a) + 0.022 * Math.cos(5 * a + 2 * y))
    const u = x + 1.16 * spread * Math.cos(a),
      w = z + 0.87 * spread * Math.sin(a)
    const ground = foot ? k.ground(u, w) - level : 0
    const lift = foot * ground + (1 - foot) * 0.083 * r * Math.cos(a)
    return [u, y + lift, w]
  }
  const profile = [
    [-0.12, 0.73, 0.29],
    [0.12, 0.8, 0.5],
    [0.44, 0.94, 0.89],
    [1.96, 1, 1],
    [2.33, 0.91, 1.09],
    [2.51, 0.7, 1.14],
    [2.62, 0, 1.18],
  ]
  rigid(k, level, () => {
    for (let i = 0; i < 16; i++) {
      const a = (i * Math.PI) / 8,
        b = ((i + 1) * Math.PI) / 8
      const u = i * 0.4,
        v = (i + 1) * 0.4
      for (let j = 1; j < profile.length; j++) {
        const [y, r, lo] = profile[j - 1],
          [h, s, hi] = profile[j]
        const p = at(a, y, r),
          q = at(b, y, r),
          m = at(a, h, s),
          n = at(b, h, s)
        k.tri(
          p,
          m,
          q,
          core,
          [
            [u, y],
            [u, h],
            [v, y],
          ],
          [lo, hi, lo]
        )
        if (s)
          k.tri(
            m,
            n,
            q,
            core,
            [
              [u, h],
              [v, h],
              [v, y],
            ],
            [hi, hi, lo]
          )
      }
    }
    // Short, shade-grown leaves break the edge of the woody foot.
    for (let i = 0; i < 26; i++) {
      const a = i * 2.39996 + rand(0.23)
      const [u, , w] = at(a, 0, 0.79 + rand(0.1))
      clump(
        k,
        [u, k.ground(u, w) - level - 0.064, w],
        0.2 + rand(0.17),
        0.26 + rand(0.14),
        i % 3 ? '#555735' : '#746242',
        { cards: 2, seed: a }
      )
    }
    const count = 368
    for (let i = 0; i < count; i++) {
      const a = i * 2.39996 + rand(0.72)
      const h = 0.09 + 2.47 * ((i + rand()) / count)
      const j = profile.findIndex(([y]) => y > h)
      const [y, r] = profile[j - 1],
        [top, s] = profile[j]
      const radius = r + ((s - r) * (h - y)) / (top - y)
      const [u, v, w] = at(a, h, radius)
      // Most shoots hang or spread across the face. Only the new growth
      // on the crown points up. Rotate both axes to keep each spray broad.
      const tip = h > 2.36 && rand() < 0.58
      const tilt = tip ? rand(1.3) - 0.65 : Math.PI + rand(4.7) - 2.35
      const rise = Math.cos(tilt),
        sweep = Math.sin(tilt)
      const reach = (tip ? 0.26 : 0.17) + rand(0.16),
        half = reach * (0.24 + rand(0.095)),
        twist = rand(0.056) - 0.028
      const c = Math.cos(a),
        d = Math.sin(a)
      const bright = light * (0.43 + 0.34 * Math.min(1, h / 0.85))
      leafCard(
        k,
        (across, up) => {
          const along = reach * (up - 0.35)
          const side = sweep * along + rise * across * half,
            out = 0.011 + 0.078 * up + twist * across
          return [u + c * out + d * side, v + rise * along - sweep * across * half, w + d * out - c * side]
        },
        tints[Math.floor(rand(tints.length))],
        [0.59 * bright, 0.88 * bright]
      )
    }
  })
}

function gateLawn(k: Kit) {
  // The grass narrows at the street and broadens towards the hedge. Follow
  // the worn edge in short strips, leaving a gap between the two shrubs.
  const edge: Vec2[] = [
    [36.85, -401.1],
    [39.57, -400.67],
    [40.4, -400.36],
    [41.23, -400.29],
    [42.5, -399.63],
    [43.44, -399.42],
    [44.75, -398.69],
    [46.78, -397.64],
  ]
  const back = (t: number): Vec2 => [36.85 + 8.76 * t, -405.68 + 2.8 * t]
  const last = edge.length - 1
  const rand = rng(6815564)
  for (let i = 0; i < last; i++) {
    k.convexGround([edge[i], edge[i + 1], back((i + 1) / last), back(i / last)], -0.015, 'grass:#8bae59')
    const [x, z] = edge[i],
      [u, v] = edge[i + 1]
    // Short, broken grass at the gravel edge, with a little growth along
    // the existing rail. No new posts across the passage entrance.
    for (let j = 0; j < Math.ceil((u - x) * 6); j++) {
      const t = rand()
      const a = x + (u - x) * t,
        b = z + (v - z) * t + rand(0.2) - 0.15
      rigid(k, k.ground(a, b), () =>
        clump(k, [a, -0.035, b], 0.06 + rand(0.082), 0.17 + rand(0.25), j % 3 ? '#819557' : '#a29764', {
          cards: 3,
          seed: rand(6),
        })
      )
    }
  }
  for (let i = 0; i < 28; i++) {
    const z = -404.98 + i * 0.27,
      x = 36.93 + rand(0.24)
    rigid(k, k.ground(x, z), () =>
      clump(k, [x, -0.039, z], 0.086 + rand(0.099), 0.34, '#7b864e', { cards: 3, seed: rand(6) })
    )
  }
  // Viewed end-on from the cross and across the gravel from the bench.
  // Keep the two groups separate, with the way to All Saints' Passage open.
  gateHedge(k)
  rigid(k, k.ground(51.24, -399.48), () =>
    leafyShrub(k, [51.24, -0.035, -399.48], 1.39, 1.98, foliage('#90a663'), {
      seed: 51.24,
      size: 0.32,
      cards: 155,
    })
  )
}

export function allSaintsGarden(k: Kit) {
  wornGravel(k, ...forkFoot)
  gateLawn(k)
  // Narrow return along the school.
  k.convexGround(
    [
      [49.18, -399.93],
      [59.48, -397.2],
      [59.78, -398.36],
      [49.18, -401.72],
    ],
    -0.015,
    'grass:#9bb659'
  )
  k.convexGround(
    [
      [59.48, -397.2],
      [68.38, -389.45],
      [69.62, -390.09],
      [59.78, -398.36],
    ],
    -0.015,
    'grass:#9bb659'
  )
  // Flush stone rectangles in the gravel south of the memorial.
  for (const [x, z, angle] of [
    [45.6, -379.8, 0.23],
    [50.7, -380.1, 0.39],
  ]) {
    k.at(x, 0, z, angle, () => {
      for (const u of [-0.71, 0, 0.71])
        k.convexGround(
          [
            [u - 0.35, -0.48],
            [u - 0.35, 0.48],
            [u + 0.35, 0.48],
            [u + 0.35, -0.48],
          ],
          -0.029,
          'york:#b7ab99'
        )
    })
  }
  memorialBed(k)
  bench(k)
}
