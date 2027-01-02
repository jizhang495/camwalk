import { rng } from '../../art/pixel'
import type { Vec2 } from '../../geo'
import { absolute, type Kit } from '../kit'
import { clump, leafCard } from '../plants'
import type { P3 } from './placeParts'

const grass = 'grass:#6b8846'
const soil = 'aggregate:#434632'
const water = 'water:#645837'
const finishes = [grass, 'grass:#577835', soil, water, soil, 'grass:#597b3f', grass]
const sedges = ['#748c46', '#759b53', '#69834d', '#657d3e']

function section(k: Kit, x: number, z: number, end: boolean): P3[] {
  const half = 0.15 + 0.038 * Math.sin(x * 2.2) + 0.024 * Math.sin(x * 0.83)
  const wet = Math.max(k.ground(x, z - half), k.ground(x, z + half)) + (end ? -0.08 : 0.015)
  const point = (r: number, h: number): P3 => [x, k.ground(x, z + r) + (end ? -0.08 : h), z + r]
  return [
    point(1.12, -0.07),
    point(0.69, 0.17 + 0.016 * Math.cos(x)),
    point(half + 0.12, 0.115 + 0.035 * Math.cos(x)),
    [x, wet, z + half],
    [x, wet, z - half],
    point(-half - 0.1, 0.128),
    point(-0.79, 0.21 + 0.04 * Math.sin(x * 1.3)),
    point(-1.78, -0.08),
  ]
}

// Two reaches of the same drain, interrupted by the service entrance.
// Start in the east. The banks shade the water. Longer grass and patches
// of low broad leaves overhang the exposed clay on both sides.
export function* churchillDitch(k: Kit, course: Vec2[]) {
  const rand = rng(7685495)
  let [x, z] = course[0]
  let a = section(k, x, z, true)
  for (const [i, [u, v]] of course.slice(1).entries()) {
    const steps = Math.ceil((x - u) / 1.3)
    absolute(k, () => {
      for (let j = 1; j <= steps; j++) {
        const t = j / steps
        const b = section(k, x + (u - x) * t, z + (v - z) * t, i === course.length - 2 && j === steps)
        for (const [n, finish] of finishes.entries()) {
          const wet = finish === water
          k.tri(a[n], a[n + 1], b[n + 1], finish, undefined, wet ? [0.73, 0.31, 0.31] : undefined)
          k.tri(a[n], b[n + 1], b[n], finish, undefined, wet ? [0.73, 0.31, 0.73] : undefined)
        }
        for (const edge of [2, 5]) {
          const side = edge === 2 ? 1 : -1
          for (let s = 0; s < 15; s++) {
            const t = (s + rand()) / 15
            const r = rand()
            const [x, y, z] = a[edge].map((_, n) => {
              const lip = (p: P3[]) => (1 - r) * p[edge][n] + r * p[edge - side][n]
              return (1 - t) * lip(a) + t * lip(b)
            })
            const h = 0.07 + rand(0.125)
            clump(k, [x, y - 0.014, z], h, 0.25 + rand(0.23), sedges[s % 4], {
              seed: rand(6),
              cards: 1,
            })
            if (r < 0.25 + 0.14 * Math.sin(x * 1.35 + side)) {
              const drift = rand(0.5) - 0.25
              const lean = side * (0.11 + rand(0.19))
              leafCard(k, (u, v) => [x + u * h + drift * v, y + h * v, z - lean * v], sedges[s % 4], [0.48, 1])
            }
          }
        }
        a = b
      }
    })
    x = u
    z = v
    yield
  }
}
