import { terrainHeight } from '@camwalk/shared'
import { rng } from '../../art/pixel'
import type { Vec2 } from '../../geo'
import { later, type Kit } from '../kit'
import { foliage, leafCard } from '../plants'

// Eastern ramp of w5236371. Metres west from the bollards and north of the axis.
const length = Math.hypot(53.2, 13.4)
function point(west: number, north: number): Vec2 {
  return [1666.9 + (13.4 * north - 53.2 * west) / length, 950.2 - (53.2 * north + 13.4 * west) / length]
}

// John Sutton, 27 Aug 2025, https://www.geograph.org.uk/photo/8135998.
// The south hedge gives way to the blue screen. Taller growth on the north
// bank breaks up behind the white panels. Keep the lower path and rails clear.
type Patch = [west: number, north: number, height: number]
const south: Patch[] = [
  [1.7, -3.46, 3.08],
  [2.9, -3.58, 2.99],
  [4.1, -3.45, 2.87],
  [5.4, -3.65, 3.1],
  [6.7, -3.47, 3.38],
  [8, -3.55, 3.67],
  [9.3, -3.68, 4.7],
  [10.7, -3.82, 5.19],
  [12, -3.54, 5.07],
  [13.4, -3.34, 3.94],
]
const north: Patch[] = [
  [1.1, 3.54, 3.39],
  [2.45, 3.49, 3.06],
  [3.7, 3.62, 3.32],
  [5, 3.53, 3.84],
  [6.35, 3.57, 4.36],
  [7.7, 3.47, 4.12],
  [9.1, 3.9, 5.38],
  [10.6, 3.85, 5.89],
  [12, 3.56, 5.12],
  [13.4, 3.75, 4.36],
  [14.8, 3.84, 3.71],
  [16.1, 3.48, 4.27],
  [17.5, 3.56, 4.32],
  [18.8, 4, 4.86],
  [20.3, 3.72, 4.62],
  [21.7, 4.12, 4.73],
]
const northPatches: Patch[][] = [
  [[25.8, 3.76, 3.71]],
  [
    [32.2, 4.16, 4.31],
    [33.1, 3.9, 5.8],
    [34.6, 4.42, 5.35],
  ],
  [
    [46.8, 3.88, 4.48],
    [48.4, 3.64, 5.26],
  ],
]

type P3 = [number, number, number]
type Random = ReturnType<typeof rng>
const between = (a: P3, b: P3, t: number): P3 => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
  a[2] + (b[2] - a[2]) * t,
]

// The shared cutout has several leaves on a single twig. Vary both its roll
// and inclination so that light catches isolated tips amongst the darker wood.
function twig(k: Kit, [x, y, z]: P3, [dx, dy, dz]: P3, tint: string, random: Random) {
  const turn = Math.atan2(dz, dx)
  const half = Math.hypot(dx, dy, dz) * (0.14 + random(0.1))
  const roll = random(2.6) - 1.3
  const u = -Math.sin(turn) * half * Math.cos(roll)
  const v = Math.sin(roll) * half
  const w = Math.cos(turn) * half * Math.cos(roll)
  leafCard(k, (a, b) => [x + dx * b + u * a, y + dy * b + v * a, z + dz * b + w * a], tint, [0.64, 1.07])
}

// A continuous, rounded cross-section from the rail up over the bank. A row
// of individual upright shrubs left pointed gaps and bared their lower cores.
const profile: Vec2[] = [
  [-0.92, -0.06],
  [-1, 0.13],
  [-0.97, 0.33],
  [-0.94, 0.51],
  [-0.82, 0.72],
  [-0.64, 0.86],
  [-0.39, 0.95],
  [-0.09, 1],
  [0.26, 0.97],
  [0.61, 0.87],
  [0.89, 0.64],
  [1, 0.36],
  [0.94, -0.06],
]

function bank(k: Kit, line: Patch[]) {
  const side = Math.sign(line[0][1])
  const random = rng(Math.round(511 * line[0][0]))
  const ivy = foliage('#648363')
  const green = foliage('#738a4f')
  const rings: P3[][] = []
  // Tile the shared broad-leaf surface more closely for the smaller ivy.
  const uv = (u: number, v: number): Vec2 => [1.55 * u, 1.55 * v]
  function section([s, r, high]: Patch, scale = 1) {
    const edge = 1.96 + 0.075 * Math.sin(s * 1.96)
    const rise = high + 0.14 * Math.sin(2.1 * s) + 0.07 * Math.sin(4.7 * s)
    const ring = profile.map(([out, up], i): P3 => {
      const reach = (Math.abs(r) - edge) * scale
      const offset = r + side * reach * (out + 0.035 * Math.sin(3.1 * s + 2.4 * i))
      const [x, z] = point(s, offset)
      // The low skirt on the left falls away to the foot of the bicycle lane.
      const skirt = side < 0 && s < 9 ? Math.max(0, -out) ** 4 * (9 - s) * 0.062 : 0
      const height = rise * up * (1 - skirt) * (0.48 + 0.52 * scale)
      return [x, terrainHeight(x, z) + height, z]
    })
    rings.push(ring)
  }

  const end = (p: Patch, d: number) => {
    for (const f of d < 0 ? [0, 0.55, 0.87] : [0.87, 0.55, 0])
      section([p[0] + d * Math.sqrt(1 - f * f), p[1], p[2]], f)
  }
  end(line[0], -1)
  for (const [i, patch] of line.entries()) {
    if (i) section(between(line[i - 1], patch, 0.5))
    section(patch)
  }
  end(line[line.length - 1], 1)
  if (side > 0) rings.reverse()

  let along = 0
  for (let i = 1; i < rings.length; i++) {
    const a = rings[i - 1],
      b = rings[i]
    const next = along + Math.hypot(b[0][0] - a[0][0], b[0][2] - a[0][2])
    const atEnd = i < 4 || i > rings.length - 4
    let up = 0,
      far = 0
    for (let j = 1; j < a.length; j++) {
      const p = a[j - 1],
        q = b[j - 1],
        r = b[j],
        t = a[j]
      const h = Math.hypot(t[0] - p[0], t[1] - p[1], t[2] - p[2])
      const rise = Math.hypot(r[0] - q[0], r[1] - q[1], r[2] - q[2])
      const look = j < 6 ? ivy : green
      const low = 0.69 + 0.39 * profile[j - 1][1]
      const high = 0.69 + 0.39 * profile[j][1]
      k.tri(p, q, r, ivy.core, [uv(along, up), uv(next, far), uv(next, far + rise)], [low, low, high])
      k.tri(p, r, t, ivy.core, [uv(along, up), uv(next, far + rise), uv(along, up + h)], [low, high, high])
      up += h
      far += rise
      const count = Math.floor(h * (next - along) * (atEnd ? 22 : j < 9 ? 10 : 2) + random())
      for (let n = 0; n < count; n++) {
        const u = random(),
          v = random()
        // Anchor the twig to the actual pair of triangles.
        const origin =
          u > v
            ? between(between(p, q, (u - v) / (1 - v)), r, v)
            : between(between(p, t, (v - u) / (1 - u)), r, u)
        const angle = random(Math.PI * 2)
        const reach = 0.09 + random(0.12)
        const lift = j >= 6 && j <= 9 ? 0.09 + random(0.17) : random(0.4) - 0.15
        twig(k, origin, [reach * Math.cos(angle), lift, reach * Math.sin(angle)], look.tints[n % 4], random)
      }
    }
    along = next
  }
}

// Branched heads over the darker bank. Lower forks run along the ramp, the
// outer tips spread away from it. Leave spaces between the finer upper shoots.
function crown(k: Kit, west: number, north: number, height: number) {
  const side = Math.sign(north)
  const random = rng(Math.round(west * 532))
  const [x, z] = point(west, north)
  const ground = terrainHeight(x, z)
  const bark = '#50473b'
  const stem: P3 = [x, ground - 0.08, z]
  const leader: P3 = [x - 0.3, ground + height * 0.81, z - 0.08]
  k.rod(...stem, ...leader, 0.098, bark, 7)
  const lower = foliage('#536d3e'),
    upper = foliage(side < 0 ? '#79934d' : '#637f3e')
  for (let i = 0; i < 23; i++) {
    const f = (i + 0.5) / 23
    const angle = 2.4 * i + random(0.7)
    const spread = (0.75 + random(0.25)) * Math.sqrt(1 - f ** 5)
    const out = Math.sin(angle) * spread
    const [u, v] = point(
      west + 0.96 + Math.cos(angle) * spread * 3.55,
      north + side * out * (out > 0 ? 3.05 : 1.46)
    )
    const root = between(stem, leader, 0.32 + f * 0.66)
    const tip: P3 = [u, ground + height * (0.49 + 0.46 * f) + random(0.42) - 0.23, v]
    const elbow = between(root, tip, 0.48)
    elbow[1] += random(0.63)
    elbow[0] -= random(0.54)
    k.rod(...root, ...elbow, 0.043, bark, 5)
    k.rod(...elbow, ...tip, 0.019, bark, 4)

    // A fan of short, independently tilted shoots on each bud. Avoid an
    // enlarged single branch picture as the outline of the whole crown.
    const look = f < 0.45 ? lower : upper
    const buds = 22 + Math.floor(random(14))
    for (let j = 0; j < buds; j++) {
      const t = 0.1 + 0.9 * Math.sqrt((j + random()) / buds)
      const start = t < 0.5 ? between(root, elbow, 2 * t) : between(elbow, tip, 2 * t - 1)
      const a = j * 2.4 + random(0.65)
      const reach = 0.19 + random(0.22)
      const shoot: P3 = [Math.cos(a) * reach, random(0.72) - 0.23, Math.sin(a) * reach]
      twig(k, start, shoot, look.tints[j % 4], random)
      const bud: P3 = [start[0] + shoot[0], start[1] + shoot[1], start[2] + shoot[2]]
      for (const fork of [-1, 0, 1]) {
        const turn = a + fork * (0.43 + random(0.92))
        const size = 0.16 + random(0.18)
        const lift = shoot[1] * 0.58 + random(0.34) - 0.14
        twig(
          k,
          bud,
          [Math.cos(turn) * size, lift, Math.sin(turn) * size],
          look.tints[(j + fork + 1) % 4],
          random
        )
      }
    }
  }
}

export function carterPlanting(k: Kit) {
  // The distal north bank breaks after 22 m. Leave the survey gaps open.
  for (const line of [south, north, ...northPatches]) {
    later(k, () => bank(k, line))
  }
  // EA, Dec 2019. Winter returns 4.4 m south and 6.1 m north inform the
  // lower mass. Fine branches and full summer heights are photo estimates.
  later(k, () => crown(k, 10.9, -4.08, 8.48))
  later(k, () => crown(k, 8.6, 4.22, 8.65))
}
