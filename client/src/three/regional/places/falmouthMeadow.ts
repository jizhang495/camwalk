import { rng } from '../../../art/pixel'
import type { Vec2 } from '../../../geo'
import { absolute, type Kit } from '../../kit'
import { fenceBoards } from '../../materials'
import { falmouthSolar } from '../falmouthSolar'
import type { Place } from '../placePainters'
import { alongParts, gardenWall } from '../placeParts'
import { masonry } from '../yardParts'
import { offset } from '../yardPlan'
import { boards, brick, high } from './plans/falmouthMeadow'

// Darwin Green from Lawrence Weaver Road. Hugh Venables, 8 June 2023,
// CC BY-SA 2.0, https://www.geograph.org.uk/photo/7718318.
// Upright weathered boards on the two long returns. Use the same paired
// faces as the garden kit, about 15 cm per board, with a cap and posts.
function* fence(k: Kit, line: Vec2[]) {
  const wood = ['#cabdad', '#c2b3a1', '#d0c0ae', '#bfb5ab', '#c7b7a5']
  yield* alongParts(k, line, 1.83, (width, i, last) => {
    const w = width / 2
    const finish = 'fence:' + wood[i % wood.length]
    for (const side of [1, -1]) {
      const l = -w * side,
        r = w * side,
        z = 0.012 * side
      const u = ((i % 6) * 2 + (side < 0 ? 1 : 0)) / fenceBoards
      const v = u + Math.round(width / 0.15) / fenceBoards
      k.tri([l, -0.14, z], [r, -0.14, z], [r, high, z], finish, [
        [u, 0],
        [v, 0],
        [v, 1],
      ])
      k.tri([l, -0.14, z], [r, high, z], [l, high, z], finish, [
        [u, 0],
        [v, 1],
        [u, 1],
      ])
    }
    for (const x of last ? [-w, w] : [-w]) k.box(x, high / 2 - 0.04, 0, 0.1, high + 0.18, 0.1, '#a39382')
    k.box(0, high - 0.01, 0, width, 0.04, 0.065, '#b7a895')
  })
}

// Stations and offsets from segment 1 of w656658121. The existing rail
// is 8.65 m out. The ordinary grass surface is at −0.10 m.
const road: Vec2[] = [
  [-1383.7, -2179.9],
  [-1323.8, -2247.6],
]
const turf = ['#82954d', '#908b54', '#878949', '#7e9047', '#937e56']
const grass = ['#839253', '#837c51', '#849154', '#796947', '#928950', '#855f50']
const heads = ['#f7efdb', '#ebe3bd', '#fff9e7', '#e8e3c9']
type Point = [number, number, number]

function* meadow(k: Kit) {
  const rand = rng(7718318)
  const scatter = rng(165947245)
  const pick = (palette: string[]) => palette[Math.floor(rand(palette.length))]

  // Low, overlapping swells. Carry the lawn's world UVs across each one
  // and sink the irregular rim into the field so there is no cut edge.
  const swell = (s: number, r: number, along: number, across: number, slope: number) => {
    const point = (u: number, v: number, rise: number): Point => {
      const [x, z] = offset(road, s + u, r + v + u * slope)
      return [x, k.ground(x, z) - 0.1 + rise, z]
    }
    const centre = point(0, 0, 0.12 + rand(0.12))
    const rim = Array.from({ length: 8 }, (_, i) => {
      const a = ((i + rand(0.6)) * Math.PI) / 4
      const d = 0.78 + rand(0.22)
      return point(Math.cos(a) * along * d, Math.sin(a) * across * d, -0.04)
    })
    const tint = 'grass:' + pick(turf)
    const uv = ([x, , z]: Point): Vec2 => [x, -z]
    rim.forEach((p, i) => {
      const q = rim[(i + 1) % rim.length]
      k.tri(centre, q, p, tint, [uv(centre), uv(q), uv(p)], [0.84, 1, 1])
    })
  }

  // Keep the blades low. Separate small heads above the grass survive
  // mip filtering without turning the whole clump into a white triangle.
  const sow = (s: number, r: number, flowering: boolean) => {
    const [x, z] = offset(road, s, r)
    const y = k.ground(x, z) - 0.1
    const a = rand(2 * Math.PI)
    const half = flowering ? 0.24 + rand(0.14) : 0.09 + rand(0.09)
    const dx = half * Math.cos(a),
      dz = half * Math.sin(a)
    const h = (flowering ? 0.48 : 0.25) + rand(0.22)
    const top = (side: number, height: number): Point => [x + side * dx + 0.06, y + height, z + side * dz]
    k.tri(
      [x, y - h, z],
      top(1, h),
      top(-1, h),
      'blades:' + pick(grass),
      [
        [0.25, 0],
        [0.49, 1],
        [0.01, 1],
      ],
      [0.84, 1.14, 1.14]
    )
    if (flowering) {
      const tip = h * (0.84 + rand(0.12))
      const colour = pick(heads)
      for (let i = 0; i < 5; i++) {
        const t = (i + scatter(1)) * 0.33 - 0.825
        const [cx, cy, cz] = top(t, tip - scatter(0.14))
        const size = 0.026 + scatter(0.036)
        const u = size * Math.cos(a + i),
          v = size * Math.sin(a + i)
        k.tri([cx - u, cy, cz - v], [cx + u, cy, cz + v], [cx + v, cy - size, cz - u], colour)
      }
    }
  }

  // Strongest growth along the run behind the two young trees.
  for (let s = 5; s < 73; s += 4) {
    absolute(k, () => {
      for (const r of [12, 15, 18]) swell(s + 0.8 + rand(2.4), r - 0.25 + rand(0.5), 2.65, 2.55, 0)
    })
    yield
    const n = s >= 13 && s <= 29 ? 210 : 90
    for (let i = 0; i < n; i += 30) {
      absolute(k, () => {
        for (let j = 0; j < 30; j++) {
          const r = 9.35 + rand(11)
          sow(s + rand(4), r, j === 0 && r > 15)
        }
      })
      yield
    }
  }

  // Overlapping drifts with different lengths and directions, thinning
  // into lower grass before the end of each garden.
  for (const [s, r, along, across, slope, n] of [
    [27, 27, 9, 5, -0.23, 312],
    [38, 33, 12, 9, 0.34, 326],
    [51, 39, 14, 8, 0.07, 240],
    [41, 59, 15, 11, 0.36, 210],
    [63, 63, 15, 9, -0.19, 156],
    [72, 23, 10, 6, -0.12, 88],
    [17, 46, 9, 12, 0.38, 130],
  ]) {
    absolute(k, () => {
      for (let i = 0; i < 8; i++) {
        const a = i * 2.4,
          d = Math.sqrt(i / 8) * 0.52
        const u = Math.cos(a) * along * d
        swell(s + u, r + Math.sin(a) * across * d + u * slope, along * 0.48, across * 0.48, slope)
      }
    })
    yield
    for (let base = 0; base < n; base += 40) {
      absolute(k, () => {
        for (let i = base; i < Math.min(n, base + 40); i++) {
          const a = rand(6.283),
            radius = Math.sqrt(rand())
          const u = Math.cos(a) * along * radius
          const v = Math.sin(a) * across * radius + u * slope
          sow(s + u, r + v, rand() > radius ** 5)
        }
      })
      yield
    }
  }
}

export default {
  *paint(k) {
    falmouthSolar(k)
    yield
    gardenWall(k, brick, high - 0.06, masonry('brick:#995f4d'), masonry('brick:#865345'))
    yield
    for (const line of boards) yield* fence(k, line)
    yield* meadow(k)
  },
} satisfies Place
