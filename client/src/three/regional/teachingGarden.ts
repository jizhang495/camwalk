import { rng } from '../../art/pixel'
import type { Vec2 } from '../../geo'
import { rigid, terrain, type Kit } from '../kit'
import { foliage, leafCard } from '../plants'
import { balusters } from './sidgwickFronts'
import { hoops } from './sidgwickFurniture'
import { yewHedge } from './sidgwickPlanting'
import { lay, slabs } from './sidgwickPrecinct'
import { settingGround } from './sidgwickSettingGround'
import {
  birches,
  bridge,
  doorHedge,
  doorRail,
  garden,
  gravel,
  hall,
  hornbeams,
  inGarden,
  inHall,
  pool,
  poolSeat,
  pushPost,
  rampWall,
  rooflight,
  rooflights,
  standRow,
  wallBench,
} from './teachingPlan'

// Birch garden between the Institute of Criminology and Lecture Block A, and the
// ground beside both. Sources stand in blocks/w26987089.ts, places in teachingPlan.ts.
// The planting follows the architects' photographs of about 2004. By 2024 the birches
// had grown past the eaves and shrubs hid the pool.
const paved = -0.013,
  inlaid = -0.008,
  edging = -0.003,
  buff = 'aggregate:#cfb283',
  mulch = 'aggregate:#55534d',
  kerb = 'portland:#c8cacd',
  setts = 'setts:#a6b0bd',
  steel = 'metal:#aeb2b1',
  black = 'enamel:#24272a',
  timber = ['matte:#8a6a50', 'matte:#7c5e47', 'matte:#94735a'],
  precast = 'portland:#d0d2d5'

const rect = (l: number, r: number, n: number, s: number): Vec2[] => [
  [l, n],
  [r, n],
  [r, s],
  [l, s],
]
const placed = (k: Kit, [u, v]: Vec2, turn: number, paint: () => void) => {
  const [x, z] = inGarden(u, v)
  k.at(x, 0, z, garden.turn + turn, () => rigid(k, k.ground(0, 0), paint))
}

function surfaces(k: Kit) {
  const sheet = (ring: Vec2[], y: number, finish: string, holes: Vec2[][] = []) =>
    lay(k, {
      ring: ring.map((p) => inGarden(...p)),
      holes: holes.map((h) => h.map((p) => inGarden(...p))),
      y,
      finish,
    })
  const g = gravel,
    p = pool
  terrain(k, () => {
    // Slabs round the pool and under the box, then the way to the south.
    sheet(
      [
        [-19.5, -0.2],
        [0, -0.2],
        [0, 7.4],
        [g.east, 7.4],
        [g.east, g.north],
        [-19.5, g.north],
      ],
      paved,
      slabs,
      [rect(p.west, p.east, p.north, p.south)]
    )
    sheet(
      [
        [-19.5, g.north],
        [g.west, g.north],
        [g.west, 49.45],
        [-21.5, 49.2],
        [-22.1, 44.5],
        [-23.9, 44.5],
        [-23.7, 21],
        [-22.3, 20.9],
        [-18.9, 19.7],
        [-18.7, 13.7],
        [-19.5, 12.7],
      ],
      paved,
      slabs
    )
    sheet(
      [
        [g.west, 43.1],
        [-0.02, 43.1],
        [-0.02, 44.32],
        [13.5, 44.4],
        [13.5, 49.92],
        [2.33, 49.84],
        [2.46, 45.42],
        [-2.27, 45.36],
        [-2.38, 49.67],
        [-14.75, 49.49],
        [g.west, 49.45],
      ],
      paved,
      slabs
    )
    sheet(rect(g.west, g.east, g.north, g.south), inlaid, buff)
    sheet(rect(g.east, 0, 7.4, 43.2), inlaid, mulch)
    for (const [l, r, n, s] of [
      [g.east - 0.16, g.east + 0.16, g.north, g.south],
      [g.west - 0.16, g.west + 0.16, g.north, g.south],
    ])
      sheet(rect(l, r, n, s), edging, kerb)
    // Dark water in a frame of pale slabs.
    sheet(rect(p.west, p.east, p.north, p.south), inlaid, 'water:#2f3b38')
    const w = 0.3
    for (const [l, r, n, s] of [
      [p.west - w, p.east, p.north - w, p.north],
      [p.west - w, p.east, p.south, p.south + w],
      [p.west - w, p.west, p.north, p.south],
      [p.east - 0.12, p.east + 0.1, p.north, p.south],
    ])
      sheet(rect(l, r, n, s), edging, kerb)
    // Strip beside the service road.
    sheet(rect(12.25, 13.5, -5.3, 44.4), inlaid, 'aggregate:#8b8981')
  })
}

/** Slatted deck over the pool, its rail on the east and a seat on the west side. */
function footbridge(k: Kit) {
  const wide = bridge.east - bridge.west,
    long = pool.south - pool.north + 0.5,
    boards = Math.round(long / 0.145)
  placed(k, [(bridge.west + bridge.east) / 2, (pool.north + pool.south) / 2], 0, () => {
    for (const s of [-0.9, 0.9]) k.box(s, 0.02, 0, 0.12, 0.12, long, black)
    for (let i = 0; i < boards; i++)
      k.box(0, 0.085, ((i + 0.5) / boards - 0.5) * long, wide, 0.03, long / boards - 0.012, timber[i % 3])
    const x = wide / 2 - 0.05
    for (let i = 0; i < 5; i++) k.box(x, 0.56, (i / 4 - 0.5) * (long - 0.7), 0.05, 0.98, 0.075, steel)
    k.box(x, 1.08, 0, 0.075, 0.05, long - 0.5, timber[1])
  })
  placed(k, [poolSeat.u, poolSeat.v], 0, () => {
    const l = poolSeat.long
    for (let i = 0; i < 5; i++) k.box((i - 2) * 0.1, 0.5, 0, 0.075, 0.045, l, timber[i % 3])
    for (const s of [-1, 1]) {
      const z = s * (l / 2 - 0.02)
      k.box(0, 0.46, z, 0.52, 0.1, 0.05, steel)
      k.box(-0.27, 0.42, z, 0.06, 0.84, 0.05, steel)
    }
    k.box(-0.27, 0.82, 0, 0.06, 0.07, l, steel)
    k.box(-0.27, 0.64, 0, 0.03, 0.09, l, timber[0])
  })
}

type V = [number, number, number]
/**
 * Birch with one clear white stem. Limbs leave it above head height at a steep angle,
 * and small leaves hang from the outer half of each, with much sky between them.
 */
function birch(k: Kit, h: number, r: ReturnType<typeof rng>) {
  const bark = ['matte:#e6e2d8', 'matte:#cfc6b6', 'matte:#9b8271'],
    tints = ['#dbe59f', '#c5d58a', '#e6e9b2', '#b3c67a'],
    girth = 0.1,
    fork = 2.05 + r(0.35),
    lean = [r(0.5) - 0.25, r(0.5) - 0.25]
  const stem = (y: number): V => {
    const t = Math.max(0, y - fork) / h
    return [lean[0] * t * t * 2, y, lean[1] * t * t * 2]
  }
  const thick = (y: number) => girth * (1.02 - 0.92 * (y / h))
  k.cyl(0, 0.04, 0, girth * 1.05, girth * 1.55, 0.2, bark[1], 10)
  k.cyl(0, fork / 2 + 0.05, 0, thick(fork), thick(0.05), fork, bark[0], 12)
  const joints = [fork, h * 0.42, h * 0.58, h * 0.76, h]
  for (let i = 1; i < joints.length; i++)
    k.rod(...stem(joints[i - 1]), ...stem(joints[i]), thick(joints[i - 1]), bark[i > 3 ? 1 : 0], 7)
  // Short dark dashes round the bark, thicker near the root.
  for (let i = 0; i < 22; i++) {
    const y = 0.1 + 2.1 * (i / 22) ** 1.2,
      wide = 0.03 + r(0.05),
      high = i < 6 ? 0.03 + r(0.06) : 0.008 + r(0.012)
    k.at(0, y, 0, i * 2.39996 + r(0.6), () => {
      const z = thick(y) + 0.004,
        side = Math.sqrt(z * z - wide * wide),
        tint = 'matte:#4a453f'
      for (const s of [-1, 1]) {
        const end: V = [s * wide, 0, side],
          top: V = [0, high, z],
          foot: V = [0, -high, z]
        if (s > 0) k.tri(foot, end, top, tint)
        else k.tri(foot, top, end, tint)
      }
    })
  }
  const limbs = 17
  for (let i = 0; i < limbs; i++) {
    const t = (i + 0.3) / limbs,
      a = i * 2.39996 + r(0.8),
      from = fork + (h * 0.86 - fork) * t * 0.86,
      reach = (0.55 + 1.75 * Math.sin(Math.PI * (0.22 + 0.72 * t))) * (0.8 + r(0.3)) * (h / 8.8),
      rise = reach * (1.05 + r(0.5)) + 0.35
    const root = stem(from),
      top = Math.min(h + 0.1, from + rise)
    const at = (u: number): V => [
      root[0] + Math.cos(a) * reach * u,
      from + (top - from) * (1.28 * u - 0.28 * u * u),
      root[2] + Math.sin(a) * reach * u,
    ]
    const w = 0.012 + thick(from) * 0.3
    k.rod(...at(0), ...at(0.5), w, bark[1], 6)
    k.rod(...at(0.5), ...at(1), w * 0.5, bark[2], 5)
    for (let j = 0; j < 3; j++) {
      const u = 0.38 + j * 0.24,
        b = a + (j % 2 ? 1 : -1) * (0.6 + r(0.7)),
        p = at(u),
        l = 0.45 + r(0.45)
      k.rod(...p, p[0] + l * Math.cos(b), p[1] + l * (r(0.9) - 0.1), p[2] + l * Math.sin(b), 0.007, bark[2], 4)
    }
    const n = Math.round(19 + reach * 11)
    for (let j = 0; j < n; j++) {
      const u = 0.22 + 0.84 * Math.sqrt((j + r()) / n),
        off = 0.12 + r(0.55) * u,
        b = r(Math.PI * 2),
        size = 0.2 + r(0.13),
        turn = r(Math.PI * 2),
        tilt = r(1.3) - 0.65
      const p = at(u)
      const [x, y, z] = [p[0] + off * Math.cos(b), p[1] + r(0.5) - 0.32, p[2] + off * Math.sin(b)]
      const [c, s, d, e] = [Math.cos(turn), Math.sin(turn), Math.cos(tilt), Math.sin(tilt)]
      // Hanging sprigs, with the stalk at the top.
      leafCard(
        k,
        (across, up) => {
          const o = across * 0.42 * size * d + up * size * e,
            f = across * 0.42 * size * e - up * size * d
          return [x + c * o + s * 0.25 * f, y + f, z - s * o + c * 0.25 * f]
        },
        tints[(i + j) % 4],
        [0.9, 1.1]
      )
    }
  }
}

function planting(k: Kit) {
  const r = rng(2004)
  // One fan of fine blades, leaning away from the middle of its plant.
  const fan = (k: Kit, x: number, z: number, high: number, half: number, lean: number, tint: string) => {
    const a = r(Math.PI * 2),
      [c, s] = [Math.cos(a), Math.sin(a)]
    k.tri(
      [x, -0.05, z],
      [x + c * lean - s * half, high, z + s * lean + c * half],
      [x + c * lean + s * half, high, z + s * lean - c * half],
      'blades:' + tint,
      [
        [0.25, 0],
        [0.5, 1],
        [0, 1],
      ],
      [0.5, 1, 1]
    )
  }
  // Rushes fill most of the pool west of the bridge and a little to the east.
  const beds: [number, number, number][] = [
    [pool.west + 0.25, bridge.west - 0.5, 1250],
    [bridge.east + 0.3, pool.east - 0.25, 300],
  ]
  const middle = (pool.north + pool.south) / 2
  for (const [l, e, n] of beds)
    placed(k, [(l + e) / 2, middle], 0, () => {
      for (let i = 0; i < n; i++) {
        // Open water stays along the south edge.
        const v = (r() ** 1.25 - 0.5) * (pool.south - pool.north - 0.4)
        fan(
          k,
          (r() - 0.5) * (e - l),
          v,
          0.7 + r(0.42),
          0.09 + r(0.07),
          r(0.16),
          ['#90a35a', '#7c914c', '#a39c5e', '#6f8647'][i % 4]
        )
      }
    })
  // Rows of low grasses between the gravel and the wall, open round the rooflights.
  for (let v = 8; v < 42.9; v += 0.68)
    for (let u = -5.95; u < -0.35; u += 0.66) {
      const [x, z] = [u + r(0.24) - 0.12, v + r(0.24) - 0.12]
      if (rooflights.some(([a, b]) => Math.hypot(x - a, z - b) < rooflight.radius + 0.3)) continue
      const tint = ['#93a463', '#7d9250', '#a9a670'][Math.floor(r(3))],
        size = 0.8 + r(0.4)
      placed(k, [x, z], 0, () => {
        for (let i = 0; i < 9; i++)
          fan(k, 0, 0, (0.4 - 0.026 * i) * size, 0.1 * size, (0.05 + 0.032 * i) * size, tint)
      })
    }
  for (const [u, v, size] of birches) {
    placed(k, [u, v], 0, () => birch(k, 8.8 * size, rng(Math.round(u * u * 31 + v * 97))))
  }
}

function furniture(k: Kit) {
  for (const p of rooflights)
    placed(k, p, 0, () => {
      const { radius: R, high: h } = rooflight
      k.cyl(0, h / 2 - 0.1, 0, R, R, h + 0.1, 'metal:#4a4248', 28)
      k.cyl(0, h - 0.03, 0, R + 0.03, R + 0.03, 0.06, 'metal:#3a3539', 28)
      k.cyl(0, h + 0.008, 0, R - 0.09, R - 0.09, 0.02, 'glass:#6d8f8c', 28)
    })

  // Wall beside the path along the Lecture Block, with its rail on that side.
  const { west, east, v, deep, high } = rampWall,
    bays = Math.round((east - west) / 3.1),
    bay = (east - west) / bays
  const [x, z] = inGarden(west, v)
  k.at(x, 0, z, garden.turn, () =>
    terrain(k, () => {
      for (let i = 0; i < bays; i++) {
        const m = (i + 0.5) * bay
        k.box(m, high / 2 - 0.2, 0, bay - 0.014, high + 0.28, deep, precast)
        k.box(m, high - 0.02, 0, bay - 0.014, 0.08, deep + 0.05, 'stone:#dcd8cd')
        k.box(m, 1.13, 0.06, bay + 0.01, 0.045, 0.05, black)
      }
      for (let i = 0; i <= bays * 2; i++) {
        const u = Math.min(east - west - 0.05, Math.max(0.05, (i * bay) / 2))
        k.box(u, 0.92, 0.06, 0.045, 0.42, 0.045, black)
      }
    })
  )

  // Bench, hedge and railing at the north end.
  placed(k, [wallBench.u, wallBench.v], -Math.PI / 2, () => {
    const w = wallBench.long,
      wood = 'matte:#a8845a'
    for (let i = 0; i < 4; i++) k.box(0, 0.43, 0.2 - i * 0.12, w, 0.03, 0.09, wood)
    for (const y of [0.58, 0.86]) k.box(0, y, -0.24, w, 0.06, 0.04, wood)
    for (let i = 0; i < 11; i++) k.box((i - 5) * (w / 11.5), 0.72, -0.24, 0.045, 0.26, 0.02, wood)
    for (const s of [-1, 1]) {
      k.box(s * (w / 2), 0.44, -0.24, 0.06, 0.88, 0.06, wood)
      k.box(s * (w / 2), 0.31, 0.24, 0.06, 0.62, 0.06, wood)
      k.box(s * (w / 2), 0.63, 0, 0.07, 0.035, 0.56, wood)
    }
  })
  const { from, to } = doorHedge
  yewHedge(k, inGarden(to, doorHedge.v), inGarden(from, doorHedge.v), doorHedge.high, doorHedge.deep)
  placed(k, [(doorRail.from + doorRail.to) / 2, doorRail.v], 0, () => {
    const w = doorRail.to - doorRail.from,
      grey = 'metal:#5b6063'
    for (let i = 0; i < 5; i++) k.box((i / 4 - 0.5) * (w - 0.06), 0.5, 0, 0.05, 1.1, 0.05, grey)
    k.box(0, 1.04, 0, w, 0.05, 0.05, grey)
    balusters(k, -w / 2, 0.05, 0, w, 0.5, 0.085, grey)
  })
  placed(k, pushPost, 0, () => {
    k.cyl(0, 0.46, 0, 0.055, 0.055, 0.96, steel, 14)
    k.cyl(0, 0.955, 0.02, 0.055, 0.055, 0.03, 'metal:#d2d5d4', 14, 0.35)
  })
}

/** The institute's garden, up to the wall beside the path. */
export function birchGarden(k: Kit) {
  if (k.scope === 'building') return
  surfaces(k)
  footbridge(k)
  planting(k)
  furniture(k)
}

const green = foliage('#5d7a35')
/** Upright hornbeam: a dense egg-shaped crown from knee height, wider below the middle. */
function hornbeam(k: Kit, h: number, r: ReturnType<typeof rng>) {
  const foot = 0.75,
    crown = h - foot,
    wide = h * 0.205
  const radius = (t: number) => wide * Math.min(1, 0.5 + 1.9 * t) * Math.sqrt(Math.max(0, 1 - t ** 1.7))
  k.cyl(0, 0.45, 0, 0.085, 0.12, 1.1, 'matte:#77705f', 9)
  for (let i = 0; i < 5; i++)
    k.rod(0, 0.5, 0, 0.4 * Math.cos(i * 1.26), 1.15, 0.4 * Math.sin(i * 1.26), 0.03, 'matte:#77705f', 5)
  // Dark leafy core inside the outer branches.
  const levels = [0.02, 0.14, 0.34, 0.58, 0.8, 0.95],
    n = 10
  const at = (i: number, t: number): V => {
    const a = (i / n) * Math.PI * 2,
      q = radius(t) * 0.8
    return [q * Math.cos(a), foot + crown * t, q * Math.sin(a)]
  }
  for (let i = 0; i < n; i++)
    for (let j = 1; j < levels.length; j++) {
      const [low, high] = [levels[j - 1], levels[j]],
        w = (2 * Math.PI * wide) / n
      const uv = (u: number, t: number): Vec2 => [(i + u) * w, crown * t]
      k.tri(at(i, low), at(i, high), at(i + 1, high), green.core, [uv(0, low), uv(0, high), uv(1, high)])
      k.tri(at(i, low), at(i + 1, high), at(i + 1, low), green.core, [uv(0, low), uv(1, high), uv(1, low)])
    }
  const cards = 620,
    light = green.light ?? 1
  for (let i = 0; i < cards; i++) {
    const t = 0.97 * ((i + r()) / cards) ** 0.86,
      a = i * 2.39996 + r(0.5),
      size = 0.4 + r(0.2),
      out = radius(t) * 0.86,
      [c, s] = [Math.cos(a), Math.sin(a)],
      turn = r(1.5) - 0.75,
      // Branch ends point up and a little outwards.
      up: V = [c * 0.42 - s * turn * 0.7, 0.86, s * 0.42 + c * turn * 0.7],
      side: V = [-s * 0.9, turn * 0.6, c * 0.9],
      shade = light * (0.72 + 0.4 * t)
    leafCard(
      k,
      (across, along) => [
        c * out + (up[0] * (along - 0.35) + side[0] * across * 0.36) * size,
        foot + crown * t + (up[1] * (along - 0.35) + side[1] * across * 0.36) * size,
        s * out + (up[2] * (along - 0.35) + side[2] * across * 0.36) * size,
      ],
      green.tints[i % green.tints.length],
      [0.55 * shade, 1.05 * shade]
    )
  }
}

/** Setts with upright hornbeams south of the Lecture Block, and the cycle stands behind it. */
export function hallGround(k: Kit) {
  if (k.scope === 'building') return
  settingGround(k, 'lectures')
  terrain(k, () => {
    lay(k, {
      ring: rect(12.2, 34.2, hall.deep + 0.1, 27.5).map((q) => inHall(...q)),
      y: inlaid,
      finish: setts,
    })
  })
  const r = rng(1960)
  for (const [i, p] of hornbeams.entries()) {
    const [x, z] = inHall(...p)
    // Rough stones and black cycle hoops round the foot of each tree.
    k.at(x, 0, z, r(3), () =>
      rigid(k, k.ground(0, 0), () => {
        hornbeam(k, 6.7 * [1, 1.05, 0.9, 1.08][i], r)
        for (let j = 0; j < 15; j++) {
          const a = (j / 15) * Math.PI * 2 + r(0.25),
            out = 0.75 + r(0.5),
            size = 0.24 + r(0.2)
          k.box(
            out * Math.cos(a),
            size * 0.3,
            out * Math.sin(a),
            size * 1.25,
            size * (0.7 + r(0.5)),
            size,
            ['portland:#a9abac', 'portland:#94979a', 'portland:#bbbcbb'][j % 3],
            r(0.6) - 0.3,
            r(3),
            r(0.7) - 0.35
          )
        }
        for (let j = 0; j < 6; j++)
          k.at(1.62 * Math.cos(j * 1.047), 0, 1.62 * Math.sin(j * 1.047), -j * 1.047, () => {
            for (const s of [-0.3, 0.3]) k.rod(s, -0.1, 0, s, 0.72, 0, 0.024, black, 6)
            k.rod(-0.31, 0.72, 0, 0.31, 0.72, 0, 0.024, black, 6)
          })
      })
    )
  }
  hoops(
    k,
    inHall(standRow.from, standRow.v),
    inHall(standRow.to, standRow.v),
    standRow.count,
    [1, 2, 0, 1, 1, 2, 0, 1]
  )
}
