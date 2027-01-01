import type { Kit } from '../kit'
import { panel, stroke, type Point } from './botolphMasonry'

const iron = 'enamel:#302925'
const white = '#f0ebdb'

// The lower part of the large sheet is screened. There is a view of
// the front room through the door, the toplights and the strip above
// the sign. The worktop, equipment and colours behind it are estimates.
function frontRoom(k: Kit) {
  k.box(2.457, 0.059, -1.96, 4.912, 0.136, 3.829, '#897669')
  k.box(2.457, 2.942, -1.964, 4.912, 0.134, 3.854, '#b6b1a0')
  k.box(2.456, 1.449, -3.816, 4.912, 2.936, 0.128, '#5f716d')
  for (const x of [-0.019, 4.906]) k.box(x, 1.427, -1.969, 0.123, 2.973, 3.793, '#998f7e')
  for (const x of [1.276, 3.625]) {
    k.box(x, 2.85, -1.33, 1.278, 0.052, 0.135, '#75807d')
    k.box(x, 2.819, -1.33, 1.172, 0.037, 0.091, 'light:#ffe8bf')
  }
  // The side wall is visible through the narrow glazed door. A pair
  // of looped leads hangs from a short rail clear of the threshold.
  k.at(0.058, 1.936, -1.269, Math.PI / 2, () => {
    k.box(0, 0, 0, 0.884, 0.116, 0.034, '#9a774c')
    for (const [x, length, tint] of [
      [-0.242, 0.637, '#83534b'],
      [0.216, 0.751, '#305655'],
    ] as const) {
      k.box(x, 0, 0.065, 0.033, 0.047, 0.107, 'metal:#b7b4a3')
      for (const s of [-1, 1]) k.rod(x, 0.014, 0.092, x + s * 0.082, -length, 0.094, 0.016, tint, 5)
      k.rod(x - 0.082, -length, 0.094, x + 0.082, -length, 0.094, 0.016, tint, 5)
    }
  })
  // A grooming bench with a pedestal, non-slip surface and a slim arm.
  k.at(1.252, 0.127, -1.693, 0.111, () => {
    k.box(0, 0.062, 0, 0.788, 0.107, 0.542, '#445354')
    k.cyl(0, 0.431, 0, 0.11, 0.136, 0.698, 'metal:#8d9592', 8)
    k.box(0, 0.79, 0, 1.39, 0.086, 0.653, 'metal:#9c9e95')
    k.box(0, 0.845, 0, 1.366, 0.032, 0.625, '#283b3b')
    k.box(-0.681, 1.312, -0.199, 0.042, 1.222, 0.042, 'metal:#a6b1aa')
    k.box(-0.27, 1.903, -0.199, 0.852, 0.042, 0.042, 'metal:#a6b1aa')
    for (const side of [-1, 1])
      k.rod(0.083, 1.895, -0.202, 0.083 + side * 0.095, 1.603, -0.194, 0.012, '#47382f', 5)
    k.rod(-0.012, 1.603, -0.194, 0.178, 1.603, -0.194, 0.012, '#47382f', 5)
  })
  // A pair of folded towels and a few pump bottles on open shelves.
  k.box(3.819, 0.584, -3.365, 1.76, 0.908, 0.714, '#54675c')
  k.box(3.819, 1.051, -3.359, 1.815, 0.072, 0.769, '#b9ae94')
  for (const y of [1.472, 1.925]) {
    k.box(3.693, y, -3.533, 1.935, 0.043, 0.361, '#987e60')
    for (let i = 0; i < 4; i++) {
      const x = 3.569 + i * 0.206
      const h = i % 2 ? 0.204 : 0.247
      k.cyl(x, y + 0.018 + h / 2, -3.479, 0.067, 0.068, h, i % 3 ? '#c5d5cb' : '#80a8a7', 7)
      k.box(x, y + h + 0.068, -3.479, 0.04, 0.093, 0.044, '#c5d5cb')
      k.box(x + 0.026, y + h + 0.121, -3.479, 0.09, 0.018, 0.034, '#69807c')
      k.box(x, y + h * 0.5, -3.408, 0.077, 0.082, 0.008, '#eee0bd')
    }
    for (let i = 0; i < 2; i++)
      k.box(3.103, y + 0.078 + i * 0.11, -3.521, 0.464, 0.103, 0.272, i ? '#a7b0aa' : '#d6cfb7')
  }
}

function sign(k: Kit) {
  const ink = '#262525',
    ground = '#e0e4da'
  // Keep the lettering independent of the glass. The centre of the
  // oval sits above the top of the privacy film.
  k.at(3.263, 1.62, -0.057, 0, () => {
    const rim = (u: number, v: number, z: number, tint: string) => {
      const circle = (a: number): Point => [u * Math.cos(a), v * Math.sin(a), z]
      for (let i = 0; i < 24; i++)
        k.tri([0, 0, z], circle((i * Math.PI) / 12), circle(((i + 1) * Math.PI) / 12), tint)
    }
    rim(0.794, 0.517, 0, ink)
    rim(0.763, 0.488, 0.006, ground)
    for (const x of [-0.645, 0.645]) k.cyl(x, 0, 0.015, 0.034, 0.034, 0.017, ink, 8, Math.PI / 2)
    for (const [text, y, w, h] of [
      ['GENTLE', 0.308, 0.801, 0.179],
      ['DOG', 0.093, 0.365, 0.131],
      ['PARLOUR', -0.064, 0.642, 0.144],
      ['GROOM', -0.298, 0.798, 0.191],
    ] as const)
      k.sign(0, y, 0.017, w, h, text, 'transparent', ink, 0, {
        font: 'Georgia, serif',
        weight: 700,
        height: 0.922,
        border: false,
      })
  })
}

export function salon(k: Kit) {
  frontRoom(k)
  const left = 0.148,
    right = 4.732,
    bottom = 0.126,
    top = 2.818,
    bar = 2.291
  const glass = 'plateGlass:#9baeb4'
  // Three lower panes with a narrow door to the left of the display.
  // The frame closes the frontage. No continuation through the door.
  panel(k, 0.553, (bottom + bar) / 2, -0.109, 0.79, bar - bottom, glass)
  panel(k, 1.387, (bottom + bar) / 2, -0.109, 0.844, bar - bottom, glass)
  panel(k, 3.268, 0.337, -0.104, 2.911, 0.413, iron)
  panel(k, 0.55, 0.357, -0.086, 0.805, 0.421, iron)
  panel(k, 3.268, 1.18, -0.109, 2.903, 1.303, 'glass:#9d9d8b', 0.91, 0.99)
  panel(k, 3.268, 2.061, -0.109, 2.903, 0.456, glass)
  panel(k, (right + left) / 2, (bar + top) / 2, -0.109, right - left, top - bar, glass)
  for (const x of [left, 0.947, 1.801, right])
    k.box(x, (bottom + top) / 2, -0.061, 0.052, top - bottom + 0.018, 0.117, iron)
  for (const x of [2.707, 3.715]) k.box(x, (bar + top) / 2, -0.067, 0.042, top - bar, 0.109, iron)
  for (const y of [bottom, bar, top])
    k.box((right + left) / 2, y, -0.058, right - left + 0.044, 0.063, 0.121, iron)
  k.box(3.269, 0.544, -0.073, 2.887, 0.041, 0.092, white)
  k.box(1.032, 1.016, -0.014, 0.039, 0.414, 0.062, 'metal:#beb8a5')
  k.box(1.371, 0.075, 0.013, 1.023, 0.109, 0.332, 'stone:#b4a88f')
  panel(k, 2.439, 2.997, 0.028, 4.861, 0.272, white)
  k.box(2.437, 2.863, 0.011, 4.887, 0.084, 0.072, '#cec9b9')
  // Circular extractor grille in the top light.
  k.cyl(3.257, 2.55, -0.024, 0.198, 0.198, 0.064, white, 16, Math.PI / 2)
  k.cyl(3.257, 2.55, 0.014, 0.165, 0.165, 0.026, iron, 16, Math.PI / 2)
  for (let i = -3; i <= 3; i++) {
    const s = i * 0.031,
      t = Math.sqrt(0.0126 - s * s)
    stroke(k, 3.257 + s - t, 2.55 + s + t, 3.257 + s + t, 2.55 + s - t, 0.034, 0.012, white)
  }
  sign(k)
}
