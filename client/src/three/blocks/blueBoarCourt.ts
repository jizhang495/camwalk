import type { Kit } from '../kit'
import { panel } from '../wallPanel'

// The podium is continuous across the accommodation and the common room.
// Use the court-facing thresholds as zero. The walk here follows the DTM.
export const stock = 'stock:#e4bc8a'
export const stone = 'portland:#e5cda4'
export const coping = 'portland:#f0dbb9'
export const steel = 'metal:#35373a'
export const lead = 'metal:#73777b'
export const slate = 'slate:#727e87'
export const glass = 'glass:#415060'
export const shadow = '#1e1c1c'
export const eaves = 8.15

export function podium(k: Kit, w: number) {
  k.box(0, 0.44, 0.012, w + 0.014, 4.02, 0.112, stone)
  k.box(0, -0.525, 0.045, w + 0.016, 1.96, 0.067, 'portland:#cab28f')
  k.box(0, 2.45, 0.065, w + 0.032, 0.11, 0.153, coping)
}

// Dark steel casements with independently opening lights. A few show a
// pale strip of curtaining at one jamb, as in the Blue Boar photographs.
export function light(k: Kit, x: number, y: number, z: number, w: number, h: number, curtain = 0) {
  k.box(x, y, z, w, h, 0.095, steel)
  panel(k, x, y, z + 0.053, w - 0.123, h - 0.128, curtain ? 'glass:#576372' : glass)
  if (curtain) {
    const edge = x + Math.sign(curtain) * (w / 2 - 0.081)
    panel(k, edge - curtain / 2, y, z + 0.063, Math.abs(curtain), h - 0.175, '#b4b1a2')
    panel(k, edge - curtain * 0.72, y, z + 0.072, 0.025, h - 0.175, '#918e81')
  }
}

export function ribbon(k: Kit, x: number, w: number, count: number, top = eaves) {
  const unit = w / count
  k.box(x, top - 2.175, 0.19, w, 0.21, 0.645, stone)
  k.box(x, top - 1.1, 0.104, w, 1.95, 0.222, shadow)
  for (let i = 0; i < count; i++) {
    const u = x - w / 2 + (i + 0.5) * unit
    const offset = i % 4 === 2 ? 0.224 : 0.337
    light(k, u, top - 1.105, offset, unit - 0.013, 1.884, i % 4 === 3 ? -0.28 : i % 5 === 0 ? 0.22 : 0)
    if (i % 3 === 0) panel(k, u - unit * 0.18, top - 1.105, offset + 0.066, 0.053, 1.847, steel)
  }
  k.box(x, top - 0.08, 0.211, w + 0.1, 0.19, 0.72, steel)
}

export function oriel(k: Kit, x: number, w = 2.14, curtain = 0) {
  const centre = w - 0.96
  k.at(x, 0, 0, 0, () => {
    // Each side light splays out from the wall to the full-depth centre.
    light(k, 0, 4.09, 0.655, centre, 3.075, curtain)
    for (const s of [-1, 1]) {
      // Close the tapered soffit behind each splayed cheek.
      const l = (s * centre) / 2
      for (const y of [2.062, 5.632])
        k.tri([l, y, s > 0 ? 0.025 : 0.683], [l + 0.472 * s, y, 0.025], [l, y, s > 0 ? 0.683 : 0.025], stone)
      k.at(s * (centre / 2 + 0.234), 0, 0.345, s * 0.913, () => {
        light(k, 0, 4.09, 0, 0.831, 3.075, s < 0 ? 0.101 : 0)
        for (const y of [2.285, 5.805]) k.box(0, y, -0.096, 0.805, y < 3 ? 0.452 : 0.352, 0.23, stone)
      })
    }
    for (const y of [2.285, 5.805]) k.box(0, y, 0.316, centre + 0.036, y < 3 ? 0.452 : 0.352, 0.782, stone)
    k.box(0, 2.522, 0.427, centre + 0.08, 0.075, 0.641, lead)
  })
}

export function eye(k: Kit, x: number, y: number, r: number, z = 0.05) {
  k.cyl(x, y, z, r, r, 0.186, coping, 24, Math.PI / 2)
  k.cyl(x, y, z + 0.082, r * 0.804, r * 0.82, 0.102, shadow, 24, Math.PI / 2)
  k.cyl(x, y, z + 0.128, r * 0.69, r * 0.69, 0.045, glass, 24, Math.PI / 2)
}

export function pipe(k: Kit, x: number, h = eaves) {
  k.cyl(x, h / 2 + 0.37, 0.19, 0.053, 0.053, h - 0.77, steel, 8)
  k.box(x, 0.83, 0.146, 0.296, 0.241, 0.206, steel)
  k.box(x, 0.968, 0.141, 0.36, 0.043, 0.215, lead)
}

// Small lanterns, staircase turrets and the main ranges have similar low
// hips. The flat lid underneath remains on the surveyed, irregular plan.
export function hip(k: Kit, w: number, d: number, rise: number, tint = slate) {
  const a = w / 2,
    b = d / 2,
    c = Math.max(0, a - b * 0.81)
  const run = Math.hypot(b, rise)
  k.box(0, -0.06, 0, w, 0.125, d, steel)
  for (const s of [-1, 1])
    k.at(0, 0, 0, s < 0 ? Math.PI : 0, () => {
      k.tri([-a, 0, b], [a, 0, b], [-c, rise, 0], tint, [
        [-a, 0],
        [a, 0],
        [-c, run],
      ])
      if (c > 0.01)
        k.tri([a, 0, b], [c, rise, 0], [-c, rise, 0], tint, [
          [a, 0],
          [c, run],
          [-c, run],
        ])
      k.tri([a, 0, b], [a, 0, -b], [c, rise, 0], tint, [
        [-b, 0],
        [b, 0],
        [0, Math.hypot(a - c, rise)],
      ])
    })
  if (c > 0.01) k.box(0, rise, 0, 2 * c + 0.11, 0.083, 0.16, lead)
}

export function lantern(k: Kit, w: number, d: number, h: number) {
  k.box(0, h / 2, 0, w, h, d, shadow)
  for (const s of [-1, 1]) {
    for (const f of [-0.5, -0.17, 0.17, 0.5]) k.box(w * f, h / 2, (s * d) / 2, 0.1, h, 0.117, lead)
    k.box((s * w) / 2, h / 2, 0, 0.106, h, 0.13, lead)
  }
  k.at(0, h, 0, 0, () => hip(k, w + 0.91, d + 0.86, 0.36, lead))
}
