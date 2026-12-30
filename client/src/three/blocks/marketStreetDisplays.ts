import type { Kit } from '../kit'

const steel = 'metal:#777675'

// Left-hand party walls at nos. 16 and 22 run inwards from the outer jamb.
export function taperedRoom(
  k: Kit,
  w: number,
  h: number,
  depth: number,
  taper: number,
  wall: string,
  floor: string
) {
  const edge = w / 2
  for (const y of [0, h]) {
    const tint = y ? '#e8e3da' : floor
    k.tri([-edge, y, 0], [edge, y, 0], [edge, y, -depth], tint)
    k.tri([-edge, y, 0], [edge, y, -depth], [taper - edge, y, -depth], tint)
  }
  k.box(
    -edge + taper / 2,
    h / 2,
    -depth / 2,
    0.067,
    h,
    Math.hypot(taper, depth),
    wall,
    0,
    -Math.atan2(taper, depth)
  )
  k.box(edge, h / 2, -depth / 2, 0.067, h, depth, wall)
  k.box(taper / 2, h / 2, -depth, w - taper, h, 0.064, wall)
}

// Freestanding hanging rail, with the nearest sleeve folded over each top.
export function clothesRail(k: Kit, w: number, cloth: string[]) {
  k.box(0, 1.71, 0, w, 0.033, 0.033, steel)
  for (const side of [-1, 1]) {
    const x = side * (w / 2 - 0.021)
    k.box(x, 0.875, 0, 0.038, 1.67, 0.038, steel)
    k.box(x, 0.02, 0, 0.057, 0.04, 0.63, steel)
  }
  const n = Math.floor((w - 0.12) / 0.18)
  const pitch = (w - 0.12) / n
  for (let i = 0; i < n; i++) {
    const x = (i - (n - 1) / 2) * pitch
    const colour = cloth[Math.floor(i * 0.63) % cloth.length]
    const h = 0.71 + (i % 4) * 0.061
    k.box(x, 1.65, 0, 0.016, 0.142, 0.016, steel)
    k.box(x, 1.59 - h / 2, 0, pitch * 0.84, h, 0.383, colour)
    k.box(x, 1.275, 0.198, pitch * 0.7, 0.534, 0.07, colour, -0.167)
  }
}

export function foldedTable(k: Kit, w: number, h: number, top: string, cloth: string[]) {
  k.box(0, h - 0.031, 0, w, 0.062, 0.79, top)
  for (const x of [-1, 1])
    for (const z of [-1, 1])
      k.box(x * (w / 2 - 0.077), (h - 0.062) / 2, z * 0.324, 0.088, h - 0.062, 0.088, top)
  const n = Math.floor(w / 0.376)
  for (let i = 0; i < n; i++) {
    const x = ((i + 0.5) / n - 0.5) * w
    for (let j = 0; j < 3 + (i % 3); j++)
      k.box(
        x + 0.008 * (j % 2),
        h + 0.028 + 0.056 * j,
        0.067,
        0.336,
        0.055,
        0.41,
        cloth[(i + Math.floor(j / 2)) % cloth.length]
      )
  }
}

// Two group heads, dark drip tray and a stack of takeaway cups.
export function espresso(k: Kit, paint: string, cup: string) {
  k.box(0, 0.035, 0, 0.873, 0.07, 0.502, steel)
  k.box(0, 0.17, -0.114, 0.827, 0.21, 0.223, paint)
  k.box(0, 0.338, 0, 0.889, 0.151, 0.429, paint)
  for (const side of [-1, 1]) {
    const x = side * 0.191
    k.cyl(x, 0.234, 0.103, 0.075, 0.054, 0.059, steel, 8)
    k.rod(x, 0.222, 0.137, x + 0.102, 0.211, 0.274, 0.022, '#2b2726')
    k.cyl(x, 0.531, 0, 0.064, 0.043, 0.235, cup, 10)
    for (const y of [0.597, 0.624, 0.651]) k.cyl(x, y, 0, 0.067, 0.067, 0.014, '#fcf6e7', 10)
  }
}
