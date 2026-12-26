import type { Kit } from '../kit'
import { panel } from '../wallPanel'

// The two footprints share this shopfront. The current Cambridge
// restaurant's photo (12 December 2026) shows the same cream fascia,
// black window frames, lanterns and tables continuing along Jesus Lane.
// https://thesushico.com/wp-content/uploads/2026/12/cambridge-1024x576.jpg
export const butter = 'enamel:#efe2bc',
  frame = 'enamel:#222022',
  blond = 'stock:#efdaac'
const brass = 'metal:#cba96c',
  screen = '#382c24'

export function fascia(k: Kit, w: number, sign?: number) {
  k.box(w / 2, 2.946, -0.16, w + 0.009, 0.658, 0.344, butter)
  for (const [y, d, h] of [
    [3.239, 0.148, 0.051],
    [3.303, 0.196, 0.083],
    [3.377, 0.257, 0.082],
  ])
    k.box(w / 2, y, -0.029, w + 0.016, h, d, y > 3.34 ? 'metal:#74787c' : 'portland:#decca8')
  if (sign !== undefined) {
    k.sign(sign, 2.912, 0.024, 1.567, 0.306, 'SUSHI CO', 'transparent', '#19191b', 0, {
      font: 'Arial, sans-serif',
      weight: 800,
      border: false,
      height: 0.975,
    })
    k.sign(sign - 0.638, 3.118, 0.024, 0.306, 0.132, 'THE', 'transparent', '#1d1c1e', 0, {
      font: 'Arial, sans-serif',
      weight: 800,
      border: false,
      height: 0.975,
    })
    k.box(sign + 0.444, 2.782, 0.031, 0.702, 0.024, 0.017, '#9e372f', 0, 0, 0.145)
  }
}

export function pilaster(k: Kit, x: number) {
  k.box(x, 1.244, -0.072, 0.426, 3.221, 0.327, butter)
  k.box(x, 0.046, -0.031, 0.509, 0.514, 0.376, frame)
  for (const y of [0.345, 0.792, 2.491]) k.box(x, y, 0.016, 0.526, 0.079, 0.281, butter)
  k.box(x, 0.563, 0.011, 0.437, 0.368, 0.219, butter)
  panel(k, x, 1.641, 0.096, 0.327, 1.458, '#dfceaa')
  panel(k, x, 1.641, 0.102, 0.279, 1.402, '#efe2bc')
}

/** Inset dining room seen through the dark shop frames. */
export function restaurant(k: Kit, w: number, lights: number, menu = false) {
  const sill = 0.674,
    top = 2.624
  k.box(w / 2, 0.086, -0.223, w, sill + 0.47, 0.464, blond)
  k.box(w / 2, sill, -0.013, w, 0.073, 0.194, frame)
  panel(k, w / 2, 1.557, -1.026, w, 2.476, screen)
  k.box(w / 2, 0.653, -0.622, w, 0.046, 0.912, '#7c5f47')
  k.box(w / 2, 2.565, -0.414, w, 0.19, 1.05, frame)
  for (const x of [0, w]) k.box(x, 1.594, -0.556, 0.054, 1.968, 0.97, screen)
  const span = w / lights
  for (let i = 0; i < lights; i++) {
    const x = (i + 0.5) * span
    panel(k, x, 1.613, -0.044, span, 1.836, 'plateGlass:#adb8bb')
    if (menu && i === 0) {
      k.box(x, 1.563, -0.156, 0.537, 0.908, 0.043, '#d1d6c9')
      for (let j = 0; j < 6; j++)
        panel(k, x, 1.334 + 0.09 * j, -0.123, 0.383 - 0.083 * (j % 2), 0.021, '#847e66')
      panel(k, x, 1.937, -0.122, 0.398, 0.071, '#a5432d')
      continue
    }
    if (span < 0.928) continue
    const half = Math.min(0.36, span * 0.295)
    k.box(x, 0.743, -0.552, 0.096, 0.382, 0.087, frame)
    k.box(x, 0.942, -0.552, 2 * half, 0.071, 0.537, '#b38a5b')
    k.box(x + 0.119, 1.057, -0.482, 0.117, 0.166, 0.076, '#854029')
    k.cyl(x - 0.147, 1.043, -0.437, 0.086, 0.046, 0.097, '#ddd5be', 7)
    for (const s of [-1, 1]) {
      k.box(x + s * (half + 0.073), 0.931, -0.577, 0.058, 0.622, 0.446, '#6c4436')
      k.box(x + s * (half + 0.073), 1.215, -0.577, 0.081, 0.082, 0.484, '#9d7653')
    }
    k.box(x, 2.424, -0.548, 0.021, 0.288, 0.026, frame)
    k.cyl(x, 2.273, -0.548, 0.135, 0.256, 0.159, '#dfb47f', 10)
    k.cyl(x, 2.147, -0.548, 0.257, 0.114, 0.105, '!#f3cd91', 10)
    k.cyl(x, 2.082, -0.548, 0.125, 0.121, 0.05, brass, 8)
  }
  for (let i = 0; i <= lights; i++)
    k.box(i * span, (top + sill) / 2, -0.014, i === 0 || i === lights ? 0.106 : 0.069, top - sill, 0.104, frame)
}
