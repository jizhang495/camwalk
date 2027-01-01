import type { Feature } from '../../geo'
import { at, mix, panel, sheet } from '../blocks/botolphMasonry'
import { edge, handrail } from '../blocks/kestrelRiseFlats'
import { terrain, type Kit } from '../kit'
import { coat } from './homeFinish'

const eaves = 4.487
const ridge = 7.318
const dark = 'metal:#454248'
const pale = 'metal:#bebcbb'
const slate = 'slate:#96959a'
const brick = coat('brick:#ad6044:#b9957f:0.58')

// Two projecting sets of French doors interrupt the eaves. A short
// standing-seam roof and the side cheeks return into the slate pitch.
function dormer(k: Kit) {
  const w = 1.394
  k.box(0, 5.531, -0.632, w + 0.154, 0.119, 1.614, pale)
  k.box(0, 5.609, -0.642, w + 0.219, 0.052, 1.728, dark)
  for (const s of [-1, 1]) {
    k.box(s * 0.532, 5.652, -0.641, 0.023, 0.049, 1.721, pale)
    k.box((s * (w - 0.085)) / 2, 4.888, -0.607, 0.096, 1.201, 1.427, pale)
  }
  k.box(0, 4.144, 0.041, w, 2.684, 0.119, pale)
  for (const s of [-1, 1]) {
    panel(k, s * 0.318, 4.291, 0.118, 0.561, 2.203, 'glass:#768084', 0.816, 0.651)
    panel(k, s * 0.318, 3.765, 0.127, 0.573, 0.061, pale)
  }
  k.at(0, 0, 0.242, 0, () => handrail(k, w + 0.047, 2.878))
}

function forecourt(k: Kit, w: number) {
  // Extend under the path edge while preserving the existing kerb surface.
  const l = 0.067,
    r = w - 0.067
  terrain(k, () => {
    const paving = 'setts:#e6d8bd'
    k.tri([l, -0.028, 3.487], [r, -0.028, 3.487], [r, -0.028, 0], paving)
    k.tri([l, -0.028, 3.487], [r, -0.028, 0], [l, -0.028, 0], paving)
  })
  const bay = w / 4
  for (let j = 0; j < 4; j++) {
    const x = bay * (j + 0.5),
      door = bay - 0.31
    const base = -0.172 + x * 0.024
    panel(k, x, 1.051, 0.014, door + 0.13, 2.984, dark)
    panel(k, x, base + 1.029, 0.042, door, 2.632, j % 2 ? 'matte:#9e6744' : 'matte:#996348', 0.91, 1.03)
    for (let i = 1; i <= 4; i++) panel(k, x, base + 0.466 * i, 0.051, door, 0.018, '#80512e')
    k.box(x, base + 0.924, 0.072, 0.175, 0.069, 0.066, dark)
    k.box(x, base + 0.932, 0.112, 0.128, 0.017, 0.028, pale)
    k.box(x, base + 0.04, 0.067, door, 0.062, 0.078, dark)
  }
  for (const side of [-1, 1]) {
    k.at(w / 2 + side * bay, 0, 0, 0, () => dormer(k))
    const x = w / 2 + side * (w / 2 - 0.117)
    k.cyl(x, 2.071, 0.101, 0.048, 0.05, 4.531, dark, 7)
    k.cyl(x, 4.299, 0.101, 0.069, 0.068, 0.151, dark, 7)
  }
  k.cyl(w / 2, 2.071, 0.104, 0.048, 0.05, 4.556, dark, 7)
  for (const i of [0, 1, 2]) {
    const l = i === 0 ? 0 : (i - 0.5) * 2 * bay + 0.699
    const r = i === 2 ? w : (i + 0.5) * 2 * bay - 0.699
    k.box((l + r) / 2, eaves - 0.059, 0.049, r - l, 0.112, 0.148, dark)
  }
}

// The paired roof runs along Falcon Road, with the same four closed
// garage doors as before. Match each slightly skewed surveyed footprint.
export function garage(k: Kit, { points }: Feature) {
  const [a, b, c, d] = [points[3], points[0], points[1], points[2]]
  for (const [i, start] of [a, b, c, d].entries()) {
    edge(k, start, [b, c, d, a][i], (w) => {
      panel(k, w / 2, (eaves - 0.473) / 2, 0, w, eaves + 0.473, brick.tint, brick.gain)
      if (i === 0) forecourt(k, w)
      if (i === 2) {
        k.box(w / 2, eaves - 0.064, 0.067, w, 0.127, 0.156, dark)
        for (const dir of [-1, 1]) {
          const x = w * (0.5 + dir * 0.256)
          panel(k, x, 1.128, 0.016, 0.937, 2.463, 'weatheredOak:#866345')
          panel(k, x, 1.556, 0.028, 0.731, 0.798, 'glass:#6a7379')
        }
      }
    })
  }
  const p = at(mix(a, d, 0.5), ridge),
    q = at(mix(b, c, 0.5), ridge)
  sheet(k, at(a, eaves), at(b, eaves), q, p, slate)
  sheet(k, p, q, at(c, eaves), at(d, eaves), slate)
  const shade = [brick.gain, brick.gain, brick.gain] as [number, number, number]
  k.tri(at(a, eaves), p, at(d, eaves), brick.tint, undefined, shade)
  k.tri(at(b, eaves), at(c, eaves), q, brick.tint, undefined, shade)
  k.rod(...p, ...q, 0.079, dark, 7)
}
