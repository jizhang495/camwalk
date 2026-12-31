import type { Kit } from '../kit'
import { panel } from '../wallPanel'

export { climber } from '../climber'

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
