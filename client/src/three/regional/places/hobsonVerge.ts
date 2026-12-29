import { rng } from '../../../art/pixel'
import type { Vec2 } from '../../../geo'
import { absolute, terrain, type Kit } from '../../kit'
import { clump, foliage, leafCard } from '../../plants'
import { clump as sedge } from '../hauserParts'
import type { Place } from '../placePainters'
import { along, type P3 } from '../placeParts'
import plan, { brook } from './plans/hobsonVerge'

// North from the public path w27048297. N Chadwick, 16 July 2023.
// https://www.geograph.org.uk/photo/7780696
// The water belongs to Region, including under Main Walk. The 16 m
// ground does not resolve the hollow, so build a low lip above the stream
// and return it to the dry ground inside the iron boundary.
type Row = (typeof brook)[number]
type Side = 'west' | 'east'
function lip(row: Row, side: Side): P3[] {
  const [x, z] = row[side],
    sign = side === 'west' ? -1 : 1,
    h = row.rise * (side === 'west' ? 1 : 0.67)
  const at = (d: number, y: number): P3 => [x + sign * d, y, z - sign * d * 0.15]
  return [at(0, -0.025), at(0.075, h * 0.38 - 0.009), at(0.21, h), at(0.68, -0.112)]
}
function bank(k: Kit, a: Row, b: Row, side: Side) {
  const p = lip(side === 'west' ? b : a, side),
    q = lip(side === 'west' ? a : b, side)
  // Damp exposed soil beneath the turf, darkest on the wooded bend.
  const finishes =
    a.east[1] < 1186
      ? ['aggregate:#393a2a', 'grass:#536138', 'grass:#75894e']
      : ['aggregate:#493f30', 'grass:#62733f', 'grass:#859556']
  for (const [j, finish] of finishes.entries()) {
    k.tri(p[j], q[j], q[j + 1], finish)
    k.tri(p[j], q[j + 1], p[j + 1], finish)
  }
}

// Short tussocks interspersed with exposed soil. Leave the eastern
// abutment and the coping stones by the lawn clear.
function margin(k: Kit, a: Row, b: Row, side: Side) {
  const [x, z] = a[side],
    [u, v] = b[side],
    rand = rng(Math.round(113 * x + 937 * z)),
    west = side === 'west',
    near = west && z > 1189 && z < 1199,
    n = Math.ceil(Math.hypot(x - u, z - v) / (near ? 0.23 : 0.31))
  const greens = ['#829c52', '#a4af67', '#8da05f', '#bdba79']
  for (let i = 0; i < n; i++) {
    const t = (i + rand()) / n
    const pz = z + t * (v - z)
    if ((!west && pz > 1188.43 && pz < 1195) || rand() < 0.12) continue
    const width = 0.23 + rand(near ? 0.24 : 0.41)
    const out = 0.06 + rand(near ? 0.51 : 0.37)
    const px = x + t * (u - x) + (west ? -out : out)
    const base = k.ground(px, pz) - 0.032
    const h = near ? 0.21 + rand(0.29) : 0.26 + rand(0.37)
    clump(k, [px, base, pz], h, width, greens[i % 4], { seed: x + i, cards: 5 })
    if (near || (pz < 1186 && pz > 1176)) {
      // In July a few fine, bowed stems rise above the green bank.
      // Keep gaps between the heads, especially across the near water.
      const count = Math.floor(rand(near ? 2.9 : 4.3))
      for (let j = 0; j < count; j++) {
        const dx = (west ? 1 : -1) * (rand(0.62) - 0.13),
          dz = rand(0.4) - 0.2,
          rise = h + 0.15 + rand(0.43)
        const knee: P3 = [px + dx * 0.49, base + rise * 0.72, pz + dz * 0.52]
        const tip: P3 = [px + dx, base + rise, pz + dz]
        k.rod(px, base, pz, ...knee, 0.0024, '#9f9f63', 3)
        k.rod(...knee, ...tip, 0.0019, '#b8ae79', 3)
        k.rod(...tip, tip[0] + dx * 0.23, tip[1] + 0.083, tip[2] + dz * 0.28, 0.004, '#d3bf85', 3)
      }
    }
  }
}

// Loose flat heads in the white and yellow drifts outside the rail.
// Tilt the florets to catch light from either direction.
function flowers(k: Kit) {
  const rand = rng(7780696)
  for (const [x, z, count, tint] of [
    [407.55, 1192.45, 7, '#e1bb3f'],
    [407.93, 1193.38, 10, '#e6c243'],
    [408.4, 1194.46, 8, '#edead8'],
    [408.64, 1195.06, 11, '#f0ede0'],
    [408.99, 1195.42, 9, '#e9e9d6'],
    [409.23, 1196.58, 6, '#d9ae36'],
    [405.34, 1184.56, 8, '#f2e9c4'],
    [409.32, 1178.64, 9, '#c89ac1'],
  ] as const) {
    for (let i = 0; i < count; i++) {
      const drift = rand(0.62) - 0.31,
        px = x + 0.39 * drift + rand(0.15) - 0.075,
        pz = z + drift,
        y = k.ground(px, pz),
        h = y + 0.29 + rand(0.31),
        tip = px + rand(0.17) - 0.085
      k.rod(px, y - 0.055, pz, tip, h, pz, 0.003, '#668342', 4)
      for (let j = 0; j < 5; j++) {
        const a = j * 2.4 + rand(0.5),
          dx = Math.cos(a) * 0.022,
          dz = Math.sin(a) * 0.022,
          rise = h + 0.012 + rand(0.016)
        const root: P3 = [tip, h, pz]
        const end: P3 = [tip + dx * 1.39, rise - 0.006, pz + dz * 1.39]
        k.tri(root, [tip + dx - dz * 0.56, rise, pz + dz + dx * 0.56], end, tint)
        k.tri(root, end, [tip + dx + dz * 0.56, rise, pz + dz - dx * 0.56], tint)
      }
    }
  }
}

function gardenEdge(k: Kit) {
  const rand = rng(3907)
  // The coping ends just beyond the low shrub by the eastern seat.
  // Follow the wet edge from there, leaving the casting in the open.
  const [x, z] = brook[9].east,
    [u, v] = brook[10].east
  const edge = (t: number): Vec2 => [x + t * (u - x), z + t * (v - z)]
  along(k, [edge(0.62), ...brook.slice(10, 13).map(({ east }) => east)], 1.45, (run) => {
    k.box(0, 0.018, -0.114, run, 0.17, 0.2, 'stone:#756e5d')
    k.box(0, 0.117, -0.113, run - 0.009, 0.054, 0.242, 'stone:#bcb6a6')
  })
  // Uneven stone fragments in the short break between cap and seat.
  terrain(k, () => {
    for (const [t, shift, width, rise] of [
      [0.11, 0.05, 0.25, 0.12],
      [0.27, 0.03, 0.18, 0.086],
      [0.37, 0.16, 0.23, 0.067],
      [0.49, 0.04, 0.21, 0.082],
      [0.58, 0.11, 0.14, 0.057],
    ]) {
      const [px, pz] = edge(t)
      k.at(px - shift, -0.034, pz, 0.12 + t, () => k.ball(0, 0, 0, width * 0.75, rise, width, 'stone:#918b78'))
    }
  })
  // Small isolated fans clear of both abutments. Leave the ripple field
  // open between them. The blades start below the existing water surface.
  const tints = ['#77934a', '#98b468', '#80944c', '#a7b373']
  for (const [x, z, width, height] of [
    [411.46, 1190.87, 0.36, 0.51],
    [411.32, 1191.22, 0.24, 0.26],
    [411.62, 1193.1, 0.51, 0.53],
    [411.91, 1193.08, 0.41, 0.46],
    [411.59, 1193.32, 0.34, 0.26],
    [411.87, 1193.38, 0.39, 0.32],
    [408.98, 1183.46, 0.62, 0.45],
    [412.95, 1189.77, 0.19, 0.17],
    [411.7, 1184.71, 0.35, 0.36],
    [410.37, 1181.87, 0.41, 0.34],
    [409.18, 1179.32, 0.37, 0.3],
    [409.54, 1194.69, 0.18, 0.19],
    [409.24, 1193.63, 0.22, 0.23],
  ])
    sedge(k, [x, z], { tints, width, height, blade: 0.008, count: 7 }, rand)
}

// Small sprays with independent lengths, angles and rolls. Shade the
// inside of the mass without a solid centre showing between branches.
function sprays(
  k: Kit,
  [x, y, z]: P3,
  radius: number,
  rise: number,
  tint: string,
  count: number,
  rand: ReturnType<typeof rng>
) {
  const { tints, light = 1 } = foliage(tint)
  for (let i = 0; i < count; i++) {
    const a = i * 2.4 + rand(0.74),
      v = rand(2) - 1,
      r = 0.19 + rand(0.72),
      flat = radius * r * Math.sqrt(1 - v * v),
      px = x + flat * Math.cos(a),
      py = y + rise * r * v,
      pz = z + flat * Math.sin(a)
    const turn = a + rand(3.8) - 1.9,
      c = Math.cos(turn),
      s = Math.sin(turn),
      tilt = rand(1.62) - 0.65,
      roll = rand(2) - 1,
      size = Math.min(1.3, 0.12 + radius * 0.52) * (0.69 + rand(0.6)),
      reach = size * Math.sqrt(1 - tilt * tilt),
      up = size * tilt,
      half = size * 0.33 * roll,
      lift = 0.33 * Math.sqrt(1 - roll * roll)
    leafCard(
      k,
      (p, t) => [
        px + c * reach * (t - 0.42) - p * (s * half + c * up * lift),
        py + up * (t - 0.42) + p * reach * lift,
        pz + s * reach * (t - 0.42) + p * (c * half - s * up * lift),
      ],
      tints[i % tints.length],
      [0.68 * light, (0.85 + 0.26 * r) * light]
    )
  }
}

function undergrowth(k: Kit) {
  const rand = rng(4016)
  for (const [x, z, width, h, tint] of [
    [406.41, 1186.55, 1.02, 1.09, '#a1bd58'],
    [405.52, 1184.77, 1.07, 0.83, '#a1be58'],
    [404.13, 1181.96, 1.04, 0.85, '#89a44f'],
    [401.73, 1174.24, 1.18, 1.17, '#91a653'],
    [406.41, 1171.69, 1.64, 1.18, '#788f50'],
    [407.63, 1174.48, 1.54, 1.25, '#94a769'],
    [408.73, 1176.55, 1.79, 0.92, '#a4b567'],
    [409.55, 1178.51, 1.69, 1.44, '#90a762'],
    [410.24, 1180.07, 1.05, 0.79, '#97a65c'],
    [410.77, 1181.12, 0.96, 0.92, '#719148'],
    [411.38, 1182.31, 1.13, 0.89, '#779545'],
    [411.7, 1183.36, 0.83, 0.76, '#789452'],
    [412.31, 1185.19, 0.73, 0.38, '#77934b'],
    [413.26, 1189.4, 0.61, 0.38, '#688746'],
    [413.48, 1184.88, 0.55, 0.37, '#7e916c'],
    [415.29, 1184.62, 0.62, 0.35, '#758366'],
    [417.19, 1184.32, 0.57, 0.4, '#84927b'],
    // Short trailing growth partly hides the straight wet edge.
    [408.31, 1177.19, 0.65, 0.34, '#638448'],
    [409.08, 1178.79, 0.72, 0.42, '#678c46'],
    [410.65, 1182.25, 0.93, 0.49, '#577a42'],
    [411.11, 1183.19, 0.56, 0.36, '#71934f'],
    [411.99, 1185.54, 0.67, 0.33, '#699045'],
    [408.54, 1192.31, 0.48, 0.29, '#728d4c'],
    [409.19, 1193.86, 0.47, 0.26, '#77924c'],
  ] as const) {
    const ground = k.ground(x, z)
    sprays(k, [x, ground + 0.44 * h, z], width / 2, h * 0.56, tint, 38 + Math.round(55 * h), rand)
    clump(k, [x, ground - 0.03, z], h * 0.54, width * 0.71, tint, { seed: x, cards: 5 })
  }
  // Taller grass on the garden side of the low brickwork.
  for (let i = 0; i < 17; i++) {
    const x = 413.24 + i * 0.35,
      z = 1184 - 0.145 * (x - 413.24) - rand(0.37)
    clump(k, [x, k.ground(x, z) - 0.035, z], 0.62 + rand(0.49), 0.56, '#aaaf69', {
      seed: z,
      cards: 4,
    })
  }
}

// The July view has low, shaded growth between the spreading crowns.
// Carry it down to the scrub, leaving openings around the main forks.
function lowerBranches(k: Kit) {
  const rand = rng(11643)
  for (const [x, z, h, radius, rise, tint] of [
    [404.56, 1160.72, 2.69, 1.87, 1.21, '#5c7746'],
    [406.05, 1160.05, 2.83, 1.51, 1.41, '#68804d'],
    [408.72, 1162.93, 2.76, 1.96, 1.42, '#67854c'],
    [410.74, 1163.84, 3.36, 1.91, 1.81, '#7e925a'],
    [412.36, 1164.5, 3.07, 1.57, 1.38, '#5e7947'],
    [418.55, 1165.53, 2.62, 1.78, 1.32, '#5d7a4b'],
    [419.62, 1167.2, 2.94, 1.83, 1.52, '#52703f'],
    [422.34, 1166.45, 1.75, 1.96, 1.77, '#557341'],
    [424.27, 1167.45, 1.34, 1.86, 1.58, '#627e47'],
  ] as const)
    sprays(k, [x, k.ground(x, z) + h, z], radius, rise, tint, 103, rand)
}

// Tangled growth under the taller trees. Vary both sides of the brush
// line and let the stems show through where the canopy forks low.
function scrub(k: Kit, line: Vec2[], depth: number, height: number) {
  const rand = rng(166749621)
  const tints = ['#728a50', '#79905c', '#637d44', '#849754']
  for (let i = 1; i < line.length; i++) {
    const [x, z] = line[i - 1],
      [u, w] = line[i],
      n = Math.ceil(Math.hypot(u - x, w - z) / 1.36)
    for (let j = 0; j < n; j++) {
      const t = (j + rand(0.84)) / n,
        px = x + t * (u - x),
        pz = z + t * (w - z) + rand(0.83) - 0.41,
        base = k.ground(px, pz),
        h = height * (0.51 + rand(0.53))
      k.rod(px, base - 0.08, pz, px + 0.16, base + 0.71 * h, pz, 0.049, 'bark:#605743', 5)
      sprays(k, [px, base + 0.48 * h, pz], 0.56 * depth, 0.65 * h, tints[(j + i) % 4], 104, rand)
    }
  }
}

// Low lateral boughs under the interleaving EA crowns at the garden
// bend. Stem centres and branches are estimates from the July photograph.
function fork(k: Kit, tree: number, joint: P3, branches: [number, number, number, number][]) {
  const [x, z] = plan.trees[tree],
    y = k.ground(x, z),
    rand = rng(Math.round(1161 * x)),
    shoulder: P3 = [joint[0], y + joint[1], joint[2]]
  const tints = ['#759356', '#68874d', '#84995d', '#829557']
  k.rod(x, y - 0.08, z, ...shoulder, 0.195, 'bark:#514939', 8)
  for (const [i, [u, h, w, r]] of branches.entries()) {
    const elbow: P3 = [0.57 * u + 0.43 * joint[0], y + h - 0.79, w + rand(1.44) - 0.72]
    k.rod(...shoulder, ...elbow, 0.11, 'bark:#584f40', 6)
    k.rod(...elbow, u, y + h, w, 0.071, 'bark:#665f50', 5)
    sprays(k, [u, y + h, w], r, 0.87 * r, tints[i % 4], 163, rand)
  }
}

export default {
  *paint(k) {
    for (let i = 1; i < brook.length; i++) {
      const a = brook[i - 1],
        b = brook[i]
      if (!a.rise && !b.rise) continue
      for (const side of ['west', 'east'] as const) {
        terrain(k, () => bank(k, a, b, side))
        absolute(k, () => margin(k, a, b, side))
      }
      if (i % 3 === 0) yield
    }
    gardenEdge(k)
    absolute(k, () => flowers(k))
    yield
    absolute(k, () => undergrowth(k))
    yield
    for (const [, line, depth, height] of plan.walls) {
      absolute(k, () => scrub(k, line, depth, height))
      yield
    }
    absolute(k, () => lowerBranches(k))
    yield
    absolute(k, () =>
      fork(
        k,
        1,
        [406.58, 2.67, 1162.17],
        [
          [402.08, 5.73, 1159.35, 2.25],
          [403.19, 3.46, 1160.38, 1.81],
          [405.36, 5.46, 1162.97, 2.04],
          [408.12, 4.84, 1164.07, 2.28],
          [410.68, 6.39, 1161.32, 2.12],
        ]
      )
    )
    yield
    absolute(k, () =>
      fork(
        k,
        3,
        [415.95, 2.94, 1164.92],
        [
          [412.84, 5.39, 1163.81, 2.17],
          [414.18, 3.56, 1165.93, 2.01],
          [415.47, 6.05, 1166.53, 2.24],
          [418.68, 4.56, 1167.54, 2.36],
        ]
      )
    )
    yield
    absolute(k, () =>
      fork(
        k,
        4,
        [421.95, 3.26, 1167.73],
        [
          [420.08, 6.31, 1167.21, 2.31],
          [421.69, 3.66, 1168.31, 2.28],
          [423.84, 5.78, 1167.03, 2.32],
          [424.88, 3.37, 1166.69, 2.09],
        ]
      )
    )
  },
} satisfies Place
