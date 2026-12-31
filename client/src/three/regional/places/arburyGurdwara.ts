import { rigid, type Kit } from '../../kit'
import { sheet, type Point } from '../homeFinish'
import type { Place } from '../placePainters'
import { alongParts, pave } from '../placeParts'
import { paintYard } from '../yardParts'
import { angle, at, fence, gate, poles, storage, storageAngle, yard } from './plans/arburyGurdwara'

const dark = 'matte:#393635'
const iron = 'metal:#353838'
const blue = 'enamel:#264679'
const brass = 'metal:#c99449'

// Spaced vertical pales, so the approach, flags and entrance can
// still be seen across the road. Rails climb the slight gradient.
function palings(k: Kit, w: number, last: boolean) {
  const n = Math.round(w / 0.237),
    pitch = w / n
  for (const y of [0.299, 1.067]) k.box(0, y, 0, w, 0.089, 0.054, dark)
  for (let i = 0; i < n; i++) {
    const x = (i + 0.5) * pitch - w / 2,
      height = 1.307 + 0.014 * Math.sin(i * 4.3)
    sheet(k, x - 0.067, x + 0.067, 0.053, height, 0.054, ['#4a4441', '#433e39', '#393635', '#4c4036'][i % 4])
    const side = x + 0.067
    k.tri([side, 0.053, 0.054], [side, 0.053, 0.018], [side, height, 0.018], dark)
    k.tri([side, 0.053, 0.054], [side, height, 0.018], [side, height, 0.054], dark)
  }
  k.box(-w / 2, 0.599, 0, 0.097, 1.452, 0.113, iron)
  if (last) k.box(w / 2, 0.599, 0, 0.099, 1.477, 0.116, iron)
}

function notice(k: Kit) {
  k.box(0, 0.671, 0, 0.089, 1.525, 0.089, 'enamel:#266051')
  k.box(0.074, 1.017, 0.063, 0.621, 0.432, 0.028, 'enamel:#224837')
  for (const [i, text] of ['CAR PARK', 'FOR PATRONS ONLY'].entries()) {
    k.sign(
      0.074,
      1.127 - i * 0.124,
      0.082,
      i === 0 ? 0.377 : 0.544,
      i === 0 ? 0.113 : 0.067,
      text,
      'transparent',
      '#e9e5cf',
      0,
      {
        font: 'Arial,sans-serif',
        weight: 700,
        height: 0.92,
        border: false,
        pixelsPerMetre: 370,
      }
    )
  }
  for (let j = 0; j < 3; j++) sheet(k, -0.124, 0.276, 0.861 + j * 0.026, 0.868 + j * 0.026, 0.081, '#99ab94')
}

function containers(k: Kit, i: number) {
  if (i) {
    // Tall blue collection bank behind the wheeled bin.
    k.box(0, 0.838, 0, 1.643, 1.721, 1.051, 'enamel:#426594')
    k.box(0, 1.723, 0, 1.644, 0.096, 1.107, 'metal:#48474a', -0.053)
    sheet(k, -0.681, 0.644, 1.112, 1.247, 0.538, '#232a33')
    for (const x of [-0.362, 0.128]) sheet(k, x, x + 0.347, 1.311, 1.559, 0.539, '#e0c45c')
    return
  }
  k.box(0, 0.699, 0, 1.527, 1.061, 0.979, blue)
  k.box(0, 1.183, 0, 1.652, 0.093, 1.061, 'enamel:#28528d')
  k.box(0, 1.307, -0.016, 1.619, 0.137, 1.044, dark, -0.051)
  for (const s of [-1, 1]) {
    k.box(s * 0.792, 1.126, 0, 0.058, 0.158, 0.545, iron)
    for (const z of [-0.351, 0.351]) k.cyl(s * 0.627, 0.102, z, 0.117, 0.117, 0.108, dark, 8, 0, 0, Math.PI / 2)
  }
}

// Saffron triangular flags over the main porch in John Sutton's July
// 2020 photograph. Leave the separate side sign unobstructed as in 2025.
function flag(k: Kit) {
  k.cyl(0, 2.408, 0, 0.032, 0.032, 5.038, 'metal:#b0aca5', 7)
  k.cyl(0, 4.931, 0, 0.064, 0.064, 0.126, brass, 7)
  const a: Point = [0, 4.875, 0],
    b: Point = [0, 3.718, 0],
    c: Point = [-0.294, 4.046, 0.149],
    d: Point = [-0.521, 3.322, 0.031]
  k.tri(a, b, c, '#f87726')
  k.tri(b, d, c, '#e55017')
  k.tri(c, d, [-0.817, 3.033, 0.243], '#ff7923')
}

export default {
  *paint(k) {
    pave(
      k,
      [
        at(-3.653, -0.972),
        at(-3.742, -7.753),
        at(-7.753, -14.817),
        at(13.933, -26.327),
        at(32.479, 3.762),
        at(31.797, 8.868),
        at(29.558, 11.133),
        at(23.831, 11.215),
        at(23.888, 10.167),
        at(24.166, 0.043),
        at(0.067, 0.038),
        at(0.076, 3.012),
        at(-3.207, 3.021),
      ],
      -0.016,
      'asphalt:#af9790'
    )
    pave(
      k,
      [at(25.63, 2.039), at(27.946, 2.051), at(27.916, 8.612), at(25.631, 8.643)],
      -0.011,
      'flags:#cbc0b2'
    )
    yield
    for (const line of fence) yield* alongParts(k, line, 2.207, (w, _, last) => palings(k, w, last))
    const [x, z] = gate
    rigid(k, k.ground(x, z), () => k.at(x, -0.189, z, angle + 0.99, () => notice(k)))
    for (const [i, [x, z]] of storage.entries())
      rigid(k, k.ground(x, z), () => k.at(x, 0, z, storageAngle, () => containers(k, i)))
    yield
    for (const [x, z] of poles) rigid(k, k.ground(x, z), () => k.at(x, 0, z, angle + 0.647, () => flag(k)))
    yield* paintYard(k, yard)
  },
} satisfies Place
