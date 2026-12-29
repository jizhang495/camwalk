import { rng } from '../../../art/pixel'
import type { Vec2 } from '../../../geo'
import { rigid, terrain, type Kit } from '../../kit'
import { clump, foliage, leafCard, leafyShrub } from '../../plants'
import type { Place } from '../placePainters'
import { lampColumn, pave, type P3 } from '../placeParts'
import { centre, height, island, lamps } from './plans/radegundCorner'

// John Sutton, 20 November 2023, https://www.geograph.org.uk/photo/7655892
// Looking from the southern Perne Road crossing towards Radegund Road.
// EA TL4555, 2018–19, gives 9.77 m ODN at centre, 9.37 near the bed edge
// and about 8.9 at the kerb. The terrain grid already includes part of
// that rise. Model just the remaining relief and the upstand.
const sectors = 46
const bed = 12.28
const toe = 13.86
const pale = ['aggregate:#e7ddca', 'aggregate:#ebdfce', 'aggregate:#dcd5c7']
const dark = 'aggregate:#524a43'

// Build the stepped arrows into the courses. Interpolate along a chord
// so neighbouring rows meet even where the steps break at different points.
function apron(k: Kit, i: number) {
  const a = island((360 * i) / sectors, 1)
  const b = island((360 * (i + 1)) / sectors, 1)
  const at = (f: number, r: number, y: number): P3 => [
    centre[0] + r * (a[0] - centre[0] + f * (b[0] - a[0])),
    y,
    centre[1] + r * (a[1] - centre[1] + f * (b[1] - a[1])),
  ]
  const band = (r: number, y: number, R: number, Y: number, tint: string, lo = 0, hi = 1) => {
    const p = at(hi, r, y),
      q = at(lo, r, y),
      s = at(lo, R, Y),
      t = at(hi, R, Y)
    const u = (f: number) => (-(i + f) * 2 * Math.PI * 13.12) / sectors
    const v = (x: number, h: number) => Math.hypot(toe - x, 0.077 - h)
    const left = u(hi),
      right = u(lo),
      base = v(r, y),
      top = v(R, Y)
    k.tri(p, q, s, tint, [
      [left, base],
      [right, base],
      [right, top],
    ])
    k.tri(p, s, t, tint, [
      [left, base],
      [right, top],
      [left, top],
    ])
  }
  band(14.8, -0.045, 14.8, 0.084, 'stone:#bcb8b1')
  band(14.8, 0.084, 14.64, 0.09, 'stone:#f5f2e9')
  band(14.64, 0.09, toe, 0.077, 'setts:#f6ead5')
  // About 90 px between the nearest arrow tips and 17–19 px across
  // the dark blocks. Separate the courses with narrow, darker bed joints.
  const slope = (row: number): Vec2 => [toe + ((bed - toe) * row) / 9, 0.077 + (0.363 * row) / 9]
  for (let j = 0; j < 9; j++) {
    const lead = 0.2 + 0.16 * (1 - Math.abs(j - 4) / 4)
    const low = slope(j),
      high = slope(j + 0.91)
    band(...low, ...high, pale[(i + j) % 3], 0, lead)
    band(...low, ...high, dark, lead, lead + 0.2)
    band(...low, ...high, pale[(2 * i + j) % 3], lead + 0.2, 1)
    band(...high, ...slope(j + 1), 'aggregate:#746e66')
  }
  k.tri(at(1, bed, 0.44), at(0, bed, 0.44), [centre[0], 0.48, centre[1]], 'grass:#617242')
}

function keepLeft(k: Kit) {
  const [x, z] = island(203.4, 11.57)
  rigid(k, k.ground(x, z), () =>
    k.at(x, 2.08, z, (-23.4 * Math.PI) / 180, () => {
      const white = '#f5f4ed'
      k.cyl(0, -0.79, 0, 0.039, 0.044, 1.86, 'metal:#898988', 8)
      k.cyl(0, 0, 0.057, 0.322, 0.322, 0.035, 'metal:#a7a8a2', 24, Math.PI / 2)
      k.cyl(0, 0, 0.08, 0.32, 0.32, 0.015, white, 24, Math.PI / 2)
      k.cyl(0, 0, 0.091, 0.295, 0.295, 0.01, '#133ac1', 24, Math.PI / 2)
      k.box(0.06, 0, 0.1, 0.31, 0.068, 0.008, white)
      k.tri([-0.225, 0, 0.104], [-0.095, -0.128, 0.104], [-0.095, 0.128, 0.104], white)
      k.box(0, -0.466, 0.053, 0.34, 0.23, 0.032, 'metal:#b6ada0')
      k.box(0, -0.466, 0.075, 0.31, 0.2, 0.015, '#e3d7c8')
    })
  )
  // Thin freestanding notice left of the arrow. Retain the pale panel
  // and coloured bands without fixing a sponsor or phone number in time.
  const [u, v] = island(214, 11.82)
  rigid(k, k.ground(u, v), () =>
    k.at(u, 1.24, v, (-29 * Math.PI) / 180, () => {
      k.box(0, -0.4, 0, 0.042, 0.88, 0.045, 'metal:#43433d')
      k.box(0, 0, 0.039, 1.02, 0.485, 0.043, '#e1d5bf')
      k.box(0, 0.158, 0.064, 1, 0.116, 0.012, '#813a27')
      k.box(0, -0.118, 0.064, 0.98, 0.032, 0.012, '#6c644e')
    })
  )
}

// Drops at w941967869 / w941967868. Estimate the yellow lines and tactile
// slabs from the feet of the kerb, keeping the existing path and level.
function crossing(k: Kit) {
  const edge: Vec2[] = [
    [2511.35, 1355.57],
    [2512.67, 1358.16],
    [2513.43, 1359.56],
    [2514.02, 1361.12],
    [2514.32, 1362.19],
    [2514.56, 1363.21],
    [2514.74, 1364.34],
    [2515.08, 1367.85],
  ]
  const line = (p: Vec2, width: number): Vec2 => [p[0] + width, p[1] - 0.22 * width]
  for (const [i, b] of edge.slice(1).entries()) {
    const a = edge[i]
    // Pale stone lip returns into the angled tactile pad. Keep the
    // tapered crossing flush where the existing pavement meets it.
    if (i >= 2) pave(k, [line(a, -0.14), line(b, -0.14), b, a], 0.012, 'stone:#d9d3c9')
    for (const d of [0.1, 0.23])
      pave(
        k,
        [line(a, d), line(b, d), line(b, d + 0.043), line(a, d + 0.043)],
        0.005,
        i === 3 || i === 5 ? 'marking:#b49f5b' : 'marking:#ceb45d'
      )
  }
  const slab = (s: number, r: number): Vec2 => [2513.2 - 0.18 * s + 0.984 * r, 1361.97 + 0.984 * s + 0.18 * r]
  pave(
    k,
    [slab(0, 0), slab(0.28, 0.8), slab(1.8, 1.5), slab(3.2, 1.5), slab(3.2, 0)],
    0.008,
    'tactile:#edd19b',
    ([x, z]) => [
      ((x - 2513.2) * 0.984 + (z - 1361.97) * 0.18) / 0.4,
      ((z - 1361.97) * 0.984 - (x - 2513.2) * 0.18) / 0.4,
    ]
  )
  for (const d of [-0.32, -0.1]) {
    for (let j = 0; j < 7; j++) {
      const t = 0.14 + j * 0.42
      pave(
        k,
        [slab(t, d), slab(t, d + 0.08), slab(t + 0.25, d + 0.08), slab(t + 0.25, d)],
        0.009,
        'marking:#e4dfcc'
      )
    }
  }
  // Low rounded splitter nose between w941967877 and w941967876.
  const tip: Vec2 = [2521.47, 1361.66]
  const rim: Vec2[] = [[2520.45, 1363.83]]
  for (let i = 0; i <= 10; i++) {
    const a = (Math.PI * i) / 10
    rim.push([tip[0] - 0.68 * Math.cos(a), tip[1] - 0.68 * Math.sin(a)])
  }
  rim.push([2522.4, 1363.83])
  const lip = (x: number, z: number): Vec2 => [tip[0] + (x - tip[0]) * 0.83, tip[1] + (z - tip[1]) * 0.83]
  pave(
    k,
    rim.map(([x, z]) => lip(x, z)),
    0.074,
    'asphalt:#9b9386'
  )
  terrain(k, () => {
    for (let i = 0; i < rim.length; i++) {
      const [x, z] = rim[i],
        [X, Z] = rim[(i + 1) % rim.length]
      const [u, v] = lip(x, z),
        [U, V] = lip(X, Z)
      const a: P3 = [x, 0.074, z],
        b: P3 = [X, 0.074, Z]
      const tint = 'stone:#beb6a8'
      k.tri([x, -0.04, z], a, b, tint)
      k.tri([x, -0.04, z], b, [X, -0.04, Z], tint)
      k.tri(a, [u, 0.074, v], [U, 0.074, V], tint)
      k.tri(a, [U, 0.074, V], b, tint)
    }
  })
  pave(
    k,
    [
      [2519.4, 1360.84],
      [2520.28, 1361.16],
      [2520.4, 1361.02],
    ],
    0.004,
    'marking:#e1dbcc'
  )
}

// The winter returns miss the taller stems. Estimate their spacing and
// heights from the 2023 photograph. Give the forks an open centre and let
// the late-summer leaf colour vary between the overlapping crowns.
function grove(k: Kit, x: number, z: number, top: number, spread: number, tint: string) {
  const random = rng(Math.round(x * 100 + z * 37))
  const { tints, light = 1 } = foliage(tint)
  const bark = '#bdb5a6'
  rigid(k, k.ground(x, z), () => {
    const start = random(6)
    for (let i = 0; i < 3; i++) {
      const a = start + 2.1 * i,
        dx = Math.cos(a),
        dz = Math.sin(a)
      const foot: P3 = [x + 0.29 * dx, 0.38, z + 0.29 * dz]
      const fork: P3 = [x + dx * 0.73, 2 + random(0.8), z + dz * 0.73]
      const peak: P3 = [x + dx * spread * 0.44, top - 1.25 - random(0.42), z + dz * spread * 0.44]
      k.rod(...foot, ...fork, 0.092, bark, 7)
      k.rod(...fork, ...peak, 0.053, bark, 6)
      for (let j = 0; j < 10; j++) {
        const f = j / 10
        const base: P3 = [
          fork[0] + f * (peak[0] - fork[0]),
          fork[1] + f * (peak[1] - fork[1]),
          fork[2] + f * (peak[2] - fork[2]),
        ]
        const b = a + j * 2.4 + random(0.5)
        const arm = spread * (0.47 + random(0.24)) * Math.sqrt(1 - f)
        const tip: P3 = [
          base[0] + arm * Math.cos(b),
          base[1] + (peak[1] - base[1]) * (0.16 + random(0.31)),
          base[2] + arm * Math.sin(b),
        ]
        k.rod(...base, ...tip, 0.028, '#8e8372', 5)
        for (let n = 0; n < 28; n++) {
          const turn = b + n * 2.4 + random(0.3)
          const up = (n + 0.5) / 14 - 1
          const flat = Math.sqrt(1 - up * up)
          // Smaller sprays starting at staggered distances along a twig
          // keep patches of sky visible through the pale forks at zoom.
          const offset = 0.24 * Math.abs(Math.sin(n * 3.8 + b))
          const reach = 1 + random(0.5),
            half = 0.214 + random(0.165)
          const c = Math.cos(turn),
            s = Math.sin(turn)
          const roll = random(Math.PI)
          const tilt = Math.cos(roll) * half,
            lift = Math.sin(roll) * half
          const shade = light * (0.8 + f * 0.32 + random(0.26))
          leafCard(
            k,
            (u, v) => [
              tip[0] + (base[0] - tip[0]) * offset + c * flat * reach * v - (s * tilt + c * up * lift) * u,
              tip[1] + (base[1] - tip[1]) * offset + up * reach * v + flat * lift * u,
              tip[2] + (base[2] - tip[2]) * offset + s * flat * reach * v + (c * tilt - s * up * lift) * u,
            ],
            tints[n % tints.length],
            [0.62 * shade, 1.23 * shade]
          )
        }
      }
    }
  })
}

// Bearing, radius, spread and height above the raised bed. The low front
// bank is broken into domes, leaving a clear visible stem below the sign.
const planting: [number, number, number, number, string][] = [
  [154, 10.81, 2.23, 1.12, '#84964a'],
  [166, 10.28, 2.95, 0.86, '#68803c'],
  [174, 10.36, 1.77, 1.01, '#8b9346'],
  [181, 10.48, 2.54, 0.92, '#898d3e'],
  [177, 9.45, 2.5, 1.84, '#415d36'],
  [193, 9.56, 2.62, 1.18, '#98733a'],
  [197, 10.89, 1.66, 0.89, '#5c7339'],
  [202, 10.33, 1.75, 1.04, '#638050'],
  [209, 10.74, 1.84, 0.94, '#546933'],
  [207, 7.8, 2.41, 1.62, '#567332'],
  [217, 9.1, 3.3, 1.37, '#5f7539'],
  [217, 10.59, 1.95, 0.89, '#485622'],
  [223, 10.38, 1.83, 0.96, '#455d2b'],
  [228, 10.51, 1.39, 0.6, '#788542'],
  [231, 8.8, 2.77, 1.07, '#945635'],
  [232, 10.31, 1.63, 0.82, '#73572e'],
  [239, 10.55, 1.47, 0.55, '#8e9945'],
  [249, 10.61, 1.86, 0.52, '#818741'],
  [253, 10.36, 1.73, 1.08, '#637338'],
  [259, 10.88, 1.96, 1.05, '#4f6230'],
  [266, 11.08, 2.04, 1.14, '#516529'],
  [272, 9.43, 2.78, 0.91, '#4d672c'],
  [298, 7.9, 3.05, 1.15, '#516932'],
  [345, 8.7, 2.95, 0.89, '#6b8035'],
  [9, 8.7, 2.59, 0.96, '#526b31'],
  [63, 9.5, 3.08, 1.11, '#6e7c39'],
  [99, 10.26, 2.76, 1.05, '#657835'],
  [127, 9.48, 2.72, 0.7, '#53712d'],
]

export default {
  *paint(k) {
    for (let i = 0; i < sectors; i++) {
      terrain(k, () => apron(k, i))
      if (i % 4 === 3) yield
    }
    keepLeft(k)
    for (const [x, z] of lamps) lampColumn(k, x, z, Math.atan2(centre[0] - x, centre[1] - z), height)
    crossing(k)
    yield
    for (const [angle, r, width, h, tint] of planting) {
      const [x, z] = island(angle, r)
      rigid(k, k.ground(x, z), () =>
        leafyShrub(k, [x, 0.39, z], width, h, foliage(tint), {
          seed: angle + r,
          cards: r > 10.3 ? 90 : 58,
          size: 0.25 + 0.105 * h,
        })
      )
      yield
    }
    // Grasses grow in small groups with an open stretch around the posts.
    const random = rng(7655892)
    for (const angle of [158, 170, 188, 192, 225, 238, 243, 249, 263]) {
      for (let i = 0; i < 3; i++) {
        const [x, z] = island(angle + random(3.8), 11.12 + random(0.74))
        rigid(k, k.ground(x, z), () =>
          clump(k, [x, 0.418, z], 0.14 + random(0.19), 0.36 + random(0.3), i ? '#85963e' : '#a58b41', {
            seed: angle + i,
          })
        )
      }
    }
    yield
    grove(k, 2521.4, 1341, 7.53, 3.18, '#698238')
    yield
    grove(k, 2525, 1337.8, 8.03, 3.2, '#56723b')
    yield
    grove(k, 2524.6, 1341.4, 9.46, 3.48, '#859844')
    yield
    grove(k, 2528.5, 1342.9, 8.64, 2.82, '#849341')
  },
} satisfies Place
