import type { Kit } from '../kit'
import { opening, panel } from './botolphMasonry'
import type { Wall } from './downingLabs'

// The McDonald Institute and West Building share bronze casements,
// inset pale spandrels and three bands interrupted by the low glazing.
export const bronze = 'metal:#343132'
export const dress = 'portland:#ead9b9'
export const plumStock = 'brick:#a9c4e3'
export const zinc = 'metal:#707787'

export function casement(
  wall: Wall,
  x: number,
  w: number,
  sill: number,
  head: number,
  n: number,
  framed = true,
  split = 0.65
) {
  const { k, holes } = wall
  const h = head - sill,
    y = sill + h / 2
  holes.push(opening(x, w, sill, head, 0.171))
  panel(
    k,
    x,
    y,
    -0.171,
    w,
    h,
    sill < 4 ? 'glass:#394856' : sill < 8 ? 'glass:#586a77' : 'glass:#748395',
    0.97,
    0.63
  )
  for (let i = 0; i <= n; i++) {
    const u = x + w * (i / n - 0.5)
    panel(k, u, y, -0.139, framed ? 0.205 : 0.062, h, bronze)
    if (framed) k.box(u, y, -0.054, 0.149, h + 0.173, 0.219, dress)
  }
  if (split) panel(k, x, sill + h * split, -0.112, w, 0.085, bronze)
  for (const s of [-1, 1]) panel(k, x, y + s * (h / 2 - 0.031), -0.109, w, 0.065, bronze)
  if (framed) {
    k.box(x, head + 0.09, -0.047, w + 0.192, 0.187, 0.222, dress)
    k.box(x, sill - 0.094, 0.002, w + 0.209, 0.192, 0.327, dress)
  }
}

export function group(wall: Wall, x: number, w: number, n: number) {
  const { k } = wall
  casement(wall, x, w, 4.877, 7.126, n)
  casement(wall, x, w, 8.562, 10.812, n)
  panel(k, x, 7.856, 0.061, w + 0.162, 1.112, dress)
  for (let i = 0; i < n; i++) {
    const u = x + w * ((i + 0.5) / n - 0.5)
    panel(k, u, 7.837, 0.072, w / n - 0.089, 0.884, '#bda987')
    panel(k, u, 7.805, 0.083, w / n - 0.148, 0.805, '#d8c6a8')
    if (i > 0) panel(k, u - w / (2 * n), 7.844, 0.094, 0.137, 1.236, dress)
  }
}

// Cut each stone course back to the reveals, including the low steel
// entry lights. The two later ranges use different parapet heights.
export function bands({ k, holes, w }: Wall, height: number) {
  const sorted = holes.slice().sort((a, b) => a.x - b.x)
  for (const [y, h] of [
    [1.489, 0.328],
    [2.363, 0.341],
    [3.238, 0.348],
    [7.372, 0.262],
    [height - 2.062, 0.283],
  ]) {
    let left = -w / 2
    function end(x: number) {
      if (x > left) panel(k, (x + left) / 2, y, 0.025, x - left, h, dress)
    }
    for (const o of sorted)
      if (o.sill < y + h / 2 && o.head > y - h / 2) {
        end(o.x - o.w / 2)
        left = o.x + o.w / 2
      }
    end(w / 2)
  }
  k.box(0, 3.827, 0.054, w + 0.047, 0.193, 0.194, dress)
  k.box(0, height - 0.087, 0.027, w + 0.049, 0.164, 0.151, dress)
}

export function glazedEntry(wall: Wall, x: number, w: number, steps: number) {
  const { k, base, grade, holes } = wall
  const low = grade(x),
    sill = low + steps * 0.169,
    head = sill + 2.217
  const z = -0.191 * steps - 0.164
  holes.push(opening(x, w, base, 3.486, -z))
  panel(k, x, (3.486 + base) / 2, z, w, 3.486 - base, 'glass:#465055', 0.96, 0.66)
  panel(k, x, (sill + head) / 2, z + 0.025, w, head - sill, 'glass:#69696a', 0.89, 0.54)
  for (const s of [-1, 1]) {
    const u = x + (s * w) / 2
    k.box(u, (3.47 + sill) / 2, z + 0.061, 0.118, 3.47 - sill, 0.132, bronze)
    panel(k, x + s * 0.046, sill + 1.113, z + 0.034, 0.087, 2.214, bronze)
    panel(k, x + (s * w) / 4, sill + 0.889, z + 0.051, w * 0.463, 0.311, 'metal:#b9b5ac')
    k.box(x + s * 0.123, sill + 1.116, z + 0.119, 0.036, 2.237, 0.041, 'metal:#b2a78d')
    panel(k, x + s * w * 0.182, sill + 1.297, z + 0.062, 0.118, 0.173, '#315080')
    if (steps) {
      k.box(u + s * 0.202, 2.05, 0.071, 0.346, 3.43, 0.192, dress)
      k.box(u - s * 0.052, low + 0.51, 0.179, 0.059, 1.031, 0.063, bronze)
      k.rod(u - s * 0.052, low + 1.021, 0.179, u - s * 0.052, sill + 1, z + 0.224, 0.032, bronze)
    }
  }
  k.box(x, head + 0.109, z + 0.076, w, 0.224, 0.174, steps ? bronze : dress)
  k.box(x, 3.581, 0.057, w + 0.186, 0.191, 0.182, dress)
  k.box(x, sill - 0.104, z + 0.15, w, 0.207, 0.3, 'stone:#cfc4ac')
  for (let i = 0; i < steps; i++)
    k.box(x, low + 0.169 * i + 0.059, 0.091 - i * 0.191, w, 0.22, 0.292, 'stone:#cfc4ac')
}

// Octagonal louvred cap. The base ring sits on a sloping zinc skirt.
// Use broad strips to describe the louvres instead of a mesh of rods.
export function lantern(k: Kit, x: number, z: number, y: number, r: number, h: number, yaw: number) {
  const angle = Math.PI / 8
  k.at(x, y, z, yaw, () => {
    k.cyl(0, 0.511, 0, r, 1.34 * r, 1.028, zinc, 8, 0, -angle)
    k.cyl(0, 1.021 + h / 2, 0, r, r, h, '#363841', 8, 0, -angle)
    k.cyl(0, 1.023 + h, 0, r + 0.06, r + 0.06, 0.159, zinc, 8, 0, -angle)
    const front = r * Math.cos(angle),
      w = 2 * r * Math.sin(angle)
    for (let i = 0; i < 8; i++)
      k.at(0, 0, 0, (i * Math.PI) / 4, () => {
        for (const x of [-w / 2, 0]) k.box(x, 1.027 + h / 2, front, 0.094, h, 0.104, zinc)
        for (let j = 0; j < 9; j++) panel(k, 0, 1.043 + ((j + 0.5) * h) / 9, front + 0.019, w, 0.082, '#636679')
        k.rod(w * 0.67, 0, front * 1.34, w / 2, 1.04, front, 0.043, 'metal:#9195a5')
      })
  })
}
