import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { deck } from '../regional/accordiaParts'
import { hipped } from '../regional/annsCourt'
import { panel } from '../wallPanel'
import { silver } from './scienceParkOfficeParts'

// Long hipped roofs with shallow ridges over the two older offices.
// The tall link on 270 has a wider, nearly flat crown.
export function officeRoof(
  k: Kit,
  l: number,
  r: number,
  b: number,
  f: number,
  eave: number,
  ridge: number,
  tile: string,
  hip: number
) {
  const footprint: Vec2[] = [
    [l, f],
    [r, f],
    [r, b],
    [l, b],
  ]
  const crown = hipped(k, footprint, [0, 0, 0, 0], [hip, hip, hip, hip], eave, ridge, tile)
  deck(k, crown, ridge, tile)
  k.box((l + r) / 2, eave - 0.118, (b + f) / 2, r - l, 0.238, f - b, 'metal:#e5e1d7')
}

// Closed glass doors in a clear curtain wall. Leave a gap in the
// central rails so the pull bars read at walking distance.
export function doors(k: Kit, x: number, trim: string, h = 2.53) {
  for (const v of [x - 1.15, x, x + 1.15]) k.box(v, h / 2, 0.021, 0.053, h, 0.094, trim)
  k.box(x, h, 0.015, 2.382, 0.153, 0.244, trim)
  for (const s of [-1, 1]) {
    k.box(x + 0.165 * s, 1.185, 0.139, 0.034, 0.783, 0.042, silver)
    for (const y of [0.877, 1.489]) {
      k.box(x + 0.165 * s, y, 0.082, 0.033, 0.031, 0.154, silver)
      for (let i = 1; i < 8; i++) panel(k, x + s * 0.141 * i, y, 0.025, 0.023, 0.028, 'matte:#d6ded9')
    }
  }
}

export function lounge(k: Kit, width: number, tint: string) {
  k.box(0, 0.225, 0, width - 0.153, 0.337, 0.692, 'metal:#4b4a45')
  k.box(0, 0.458, 0, width, 0.193, 0.779, tint)
  k.box(0, 0.752, -0.328, width, 0.604, 0.183, tint, -0.075)
  for (const s of [-1, 1]) k.box((width / 2 - 0.067) * s, 0.596, 0.024, 0.134, 0.431, 0.742, tint)
}
