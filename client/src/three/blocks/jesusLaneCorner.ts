import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { counter } from './displayJoinery'

// The two footprints share this shopfront. The current Cambridge
// restaurant's photo (12 December 2026) shows the same cream fascia,
// black window frames, lanterns and tables continuing along Jesus Lane.
// https://thesushico.com/wp-content/uploads/2026/12/cambridge-1024x576.jpg
export const butter = 'enamel:#efe2bc',
  frame = 'enamel:#222022',
  blond = 'stock:#efdaac'
const brass = 'metal:#cba96c',
  screen = '#382c24',
  oak = 'weatheredOak:#b38a5b',
  porcelain = '#f1e5ce'

// The mapped footprints have different foundation heights. Continue the
// dining floor across their join at the top of the circular entrance step.
export const cornerFloor = 0.223
export const laneFloor = cornerFloor + 0.10956
export const diningFloor = 'weatheredOak:#986f50'
const sides = [-1, 1]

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
export function restaurant(k: Kit, w: number, lights: number, menu = false, floor = cornerFloor) {
  const sill = 0.674,
    top = 2.624
  k.box(w / 2, 0.086, -0.223, w, sill + 0.47, 0.464, blond)
  k.box(w / 2, sill, -0.013, w, 0.073, 0.194, frame)
  k.box(w / 2, 0.658, -0.263, w, 0.044, 0.479, oak)
  k.box(w / 2, 2.565, -0.414, w, 0.19, 1.05, frame)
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
    k.at(x, floor, -1.062, 0, () => table(k))
    k.box(x, 2.464, -1.062, 0.021, 0.342, 0.026, frame)
    k.cyl(x, 2.273, -1.062, 0.135, 0.256, 0.159, '#dfb47f', 10)
    k.cyl(x, 2.147, -1.062, 0.257, 0.114, 0.105, '!#f3cd91', 10)
    k.cyl(x, 2.082, -1.062, 0.125, 0.121, 0.05, brass, 8)
  }
  for (let i = 0; i <= lights; i++)
    k.box(i * span, (top + sill) / 2, -0.014, i === 0 || i === lights ? 0.106 : 0.069, top - sill, 0.104, frame)
}

function table(k: Kit) {
  k.box(0, 0.026, 0, 0.429, 0.052, 0.431, frame)
  k.box(0, 0.381, 0, 0.096, 0.662, 0.087, frame)
  k.box(0, 0.732, 0, 0.722, 0.05, 0.669, oak)
  k.box(0.061, 0.846, -0.196, 0.112, 0.178, 0.073, '#854029')
  k.cyl(-0.119, 0.817, -0.164, 0.063, 0.049, 0.119, porcelain, 7)
  // Lacquer tray, salmon nigiri and a pair of chopsticks.
  k.box(-0.036, 0.768, 0.087, 0.428, 0.022, 0.196, frame)
  for (let j = -1; j <= 1; j++) {
    k.box(-0.036 + j * 0.118, 0.807, 0.087, 0.087, 0.056, 0.112, porcelain)
    k.box(-0.036 + j * 0.118, 0.849, 0.087, 0.092, 0.028, 0.148, j ? '#dc7751' : '#9aaa5d')
  }
  for (const s of sides) {
    k.box(-0.014, 0.764, 0.266 + s * 0.014, 0.255, 0.013, 0.012, screen)
    const x = s * 0.555
    k.box(x, 0.441, 0, 0.403, 0.062, 0.439, '#764b3b')
    for (const leg of sides) {
      k.box(x - 0.166 * s, 0.206, leg * 0.171, 0.044, 0.412, 0.044, screen)
      k.box(x + 0.165 * s, 0.431, leg * 0.171, 0.044, 0.862, 0.044, screen)
    }
    k.box(x + 0.175 * s, 0.756, 0, 0.061, 0.211, 0.443, '#986444')
  }
}

function slats(k: Kit, x: number, z: number, w: number) {
  k.box(x, 1.183, z, w, 2.366, 0.088, screen)
  const count = Math.round(w / 0.208)
  for (let i = 0; i < count; i++)
    k.box(x + ((i + 0.5) / count - 0.5) * w, 1.173, z + 0.061, 0.062, 2.346, 0.047, oak)
  k.box(x, 2.25, z + 0.101, w, 0.029, 0.058, 'light:#ffddac')
}

// Local x follows the first run of windows on Jesus Lane. Leave the
// curved entrance clear and set the screens on the Bridge Street side.
export function collection(k: Kit) {
  slats(k, 1.178, -8.411, 8.561)
  k.at(0.317, 0, -6.681, 0, () => counter(k, 3.87, screen, oak))
  k.sign(0.317, 1.909, -8.284, 2.227, 0.312, 'COLLECTION', '#292425', porcelain, 0, { border: false })
  for (const s of sides) {
    const x = -2.018 + s * 0.419
    k.box(x, 0.419, -5.922, 0.578, 0.838, 0.47, frame)
    k.box(x, 1.292, -5.936, 0.615, 0.956, 0.094, frame)
    panel(k, x, 1.292, -5.884, 0.539, 0.871, 'light:#efdfc5')
    for (let i = 0; i < 3; i++) {
      const y = 1.042 + i * 0.228
      k.cyl(x - 0.117, y, -5.87, 0.077, 0.077, 0.011, i % 2 ? '#78885d' : '#d48251', 8, Math.PI / 2)
      panel(k, x + 0.101, y, -5.868, 0.167, 0.042, screen)
    }
    k.at(3.193 + s * 1.047, 0, -3.981, 0, () => table(k))
    k.box(1.013, 2.343, -4.295 + s * 1.815, 7.425, 0.055, 0.081, frame)
    for (let j = -1; j <= 1; j++)
      k.cyl(1.013 + j * 2.807, 2.282, -4.295 + s * 1.815, 0.079, 0.102, 0.103, 'light:#ffdeab', 8)
  }
  for (let i = 0; i < 4; i++) {
    const x = -1.177 + i * 0.386
    k.box(x, 1.118, -6.724, 0.306, 0.356, 0.203, '#c29766')
    k.box(x, 1.177, -6.614, 0.083, 0.115, 0.021, porcelain)
    for (const s of sides) k.rod(x + s * 0.079, 1.289, -6.724, x, 1.399, -6.724, 0.009, screen, 5)
  }
}

export function laneDining(k: Kit) {
  const w = 13.421
  k.box(w / 2, -0.025, -3.331, w, 0.05, 6.579, diningFloor)
  k.box(w / 2, 2.312, -3.331, w, 0.073, 6.579, '#e1c79f')
  k.box(w - 0.056, 1.159, -3.331, 0.112, 2.318, 6.579, screen)
  slats(k, w / 2, -6.551, w)
  k.box(5.135, 0.248, -6.152, 9.572, 0.496, 0.612, '#8b503c')
  k.box(5.135, 0.788, -6.368, 9.572, 0.592, 0.151, '#9a6245')
  for (let i = 0; i < 5; i++) {
    const x = 1.398 + i * 1.891
    k.at(x, 0, -5.291, 0, () => table(k))
    k.cyl(x, 2.116, -5.27, 0.012, 0.012, 0.389, frame, 6)
    k.cyl(x, 1.812, -5.27, 0.148, 0.158, 0.264, 'light:#ffc280', 10)
    for (const y of [1.678, 1.946]) k.cyl(x, y, -5.27, 0.132, 0.132, 0.022, frame, 10)
  }
  k.at(11.749, 0, -4.976, 0, () => counter(k, 2.755, frame, oak))
  k.box(11.749, 1.57, -6.371, 2.722, 1.115, 0.14, frame)
  k.box(11.749, 1.113, -6.166, 2.692, 0.087, 0.436, oak)
  for (let j = 0; j < 4; j++)
    for (let i = 0; i < 3; i++)
      k.cyl(10.947 + j * 0.521, 1.212 + i * 0.057, -6.163, 0.135, 0.071, 0.106, porcelain, 8)
}
