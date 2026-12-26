import type { Kit } from '../kit'
import { foliage, leafCard } from '../plants'
import { panel } from '../wallPanel'

// The older courts at Christ's. Keep the ashlar and ironwork close to the adjoining chapel.
export const cream = 'portland:#efdebe'
export const freestone = 'portland:#dac39f'
export const worn = 'portland:#aa9273'
export const white = 'plaster:#f3ead6'
export const lead = 'metal:#777879'
export const iron = 'metal:#45403a'
export const brass = 'metal:#d3a756'
export const shadow = '#372f28'
export const sides = [-1, 1]

// Infill and moulded edge from springing line to crown. The four-centred heads
// flatten at the outer springers but retain the sharp meeting at the apex.
export function arch(
  k: Kit,
  x: number,
  y: number,
  z: number,
  r: number,
  rise: number,
  border: number,
  fill: string,
  moulding: string,
  pointed = false
) {
  for (const side of sides) {
    for (let i = 0; i < 6; i++) {
      const point = (t: number, d: number): [number, number, number] => [
        x + side * (r + d) * (pointed ? 1 - t * t : Math.cos((t * Math.PI) / 2)),
        y + (rise + d) * (pointed ? t : Math.sin((t * Math.PI) / 2)),
        z,
      ]
      const a = point(i / 6, 0),
        b = point((i + 1) / 6, 0)
      const c = point((i + 1) / 6, border),
        d = point(i / 6, border)
      k.tri([x, y, z], a, b, fill)
      k.tri(a, d, c, moulding)
      k.tri(a, c, b, moulding)
    }
  }
}

// Pitched roof in the long wall's frame. Its opposite eave sits at -depth.
export function pitched(
  k: Kit,
  w: number,
  depth: number,
  y: number,
  rise: number,
  roof: string,
  gable: string
) {
  const slope = Math.hypot(depth / 2, rise)
  for (const s of sides) {
    const x = (s * w) / 2
    k.box(
      0,
      y + rise / 2,
      -depth / 2 + (s * depth) / 4,
      w + 0.146,
      0.09,
      slope,
      roof,
      s * Math.atan2(rise, depth / 2)
    )
    k.tri([x, y, 0], [x, y, -depth], [x, y + rise, -depth / 2], gable, [
      [0, 0],
      [depth, 0],
      [depth / 2, rise],
    ])
  }
  k.box(0, y + rise, -depth / 2, w + 0.178, 0.13, 0.19, lead)
}

export function stack(k: Kit, x: number, z: number, low: number, h: number, w: number, tint: string) {
  k.box(x, low + h / 2, z, w, h, w * 0.83, tint)
  k.box(x, low + h - 0.18, z, w + 0.09, 0.18, w * 0.83 + 0.09, worn)
  k.box(x, low + h, z, w + 0.21, 0.17, w * 0.83 + 0.21, tint)
}

// White timber dormers. The outer cheeks disappear into the slope.
export function dormer(k: Kit, x: number, y: number, z: number, w: number, round: boolean, roof: string) {
  k.box(x, y + 0.49, z - 1.55, w, 1.14, 3.1, white)
  panel(k, x, y + 0.46, z + 0.02, w - 0.17, 0.91, 'glass:#4d5c69')
  panel(k, x, y + 0.46, z + 0.035, 0.09, 0.92, white)
  panel(k, x, y + 0.47, z + 0.04, w - 0.17, 0.046, white)
  k.box(x, y + 1.04, z - 0.1, w + 0.14, 0.12, 0.41, lead)
  if (round) {
    arch(k, x, y + 1.09, z + 0.04, w / 2 - 0.04, w * 0.4, 0.085, white, lead)
    k.cyl(x, y + 1.06, z - 1.58, w * 0.45, w * 0.45, 3.15, roof, 12, Math.PI / 2)
  } else {
    k.tri([x - w / 2, y + 1.08, z], [x + w / 2, y + 1.08, z], [x, y + 1.08 + w * 0.37, z], white)
    for (const s of sides)
      k.box(x + (s * w) / 4, y + 1.09 + w * 0.185, z - 1.49, w * 0.69, 0.105, 3.14, roof, 0, 0, -s * 0.637)
  }
}

// Climbers trained along the masonry of First Court. A few leaf cards
// follow each length of stem instead of obscuring the windows with a hedge.
export function climber(k: Kit, path: [number, number][], bloom = false) {
  const leaf = foliage('#71903c'),
    flower = foliage('#c7acdf')
  let state = 735 + Math.round(Math.abs(path[0][0]) * 1000)
  const random = () => (state = (state * 16807) % 2147483647) / 2147483647
  for (let i = 1; i < path.length; i++) {
    const [x, y] = path[i - 1],
      [a, b] = path[i]
    const d = y > 2 ? 0.334 : 0.156,
      e = b > 2 ? 0.334 : 0.156
    k.rod(x, y, d, a, b, e, i === 1 ? 0.047 : 0.034, '#68503c', 5)
    const count = Math.ceil(Math.hypot(a - x, b - y) * 17)
    for (let j = 0; j < count; j++) {
      const t = random(),
        u = x + (a - x) * t,
        v = y + (b - y) * t
      const z = v < 1.95 ? 0.236 + random() * 0.004 : 0.369 + random() * 0.135
      const hanging = bloom && v > 1.47 && j % 4 === 0
      const { tints, light = 1 } = hanging ? flower : leaf
      const angle = hanging ? -Math.PI / 2 + (random() - 0.5) * 0.32 : random() * Math.PI * 2
      const c = Math.cos(angle),
        s = Math.sin(angle),
        r = bloom ? 0.493 + random() * 0.536 : 0.427 + random() * 0.483
      leafCard(
        k,
        (across, up) => [
          u + r * (c * up - s * across * 0.233),
          v + r * (s * up + c * across * 0.233),
          z + up * 0.006,
        ],
        tints[j % 4],
        [0.73 * light, light]
      )
    }
  }
}
