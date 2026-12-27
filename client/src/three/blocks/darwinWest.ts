import type { Kit } from '../kit'
import { strip } from './darwinCollege'

// HKPA's two insertions have colder brick and lead than the adjoining houses.
// The opening is measured to the outside of the steel frame.
export const grey = 'stock:#c8c2b8'
export const folded = 'metal:#72777c'
export const edging = 'enamel:#353d40'
export const cast = 'stone:#bab5a9'

export function casement(
  k: Kit,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  glass: string,
  lights = 1
) {
  k.box(x, y, z - 0.034, w, h, 0.094, edging)
  strip(k, x, y, z + 0.021, w - 0.095, h - 0.1, glass)
  for (let n = 1; n < lights; n++) k.box(x + (n / lights - 0.5) * w, y, z + 0.039, 0.055, h, 0.055, edging)
}
