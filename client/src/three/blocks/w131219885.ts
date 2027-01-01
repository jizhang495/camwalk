import type { Kit } from '../kit'
import { oval, panel } from '../regional/millPanels'
import { glazed, houseDoor } from '../regional/placeParts'
import { lining, shelves } from './displayJoinery'
import type { BuildingDetail } from './types'

// R.I Studio's operator gallery shows a white door just right of its pole,
// stained weatherboards and projecting iron letters on reclaimed planks.
// https://www.fresha.com/a/r-i-studio-hairdressers-tattoos-piercings-cambridge-40b-green-end-road-bvk793j3
const board = 'weatheredOak:#886f61',
  iron = 'metal:#573124',
  white = 'enamel:#eeeae1',
  glass = 'plateGlass:#b2c0bc',
  dark = 'enamel:#29282b',
  ivory = '#f1ede0'
const l = 0.92,
  r = 3.667,
  head = 2.188
const width = Math.hypot(5.7, 5.3)
const print = { weight: 600, border: false, height: 0.944 }

function pole(k: Kit) {
  const red = 'enamel:#9b513b'
  const colours = ['#da7954', '#f2e4d7', '#638bc0', '#f3ebdb']
  const point = (i: number, j: number): [number, number, number] => {
    const a = (i * Math.PI) / 6
    return [Math.sin(a) * 0.091, 0.0625 * j, Math.cos(a) * 0.091]
  }
  // Follow the diagonal between neighbouring facets, keeping each pair
  // of triangles on a flat face of the cylinder.
  const stripe = (offset: number) => colours[Math.floor(((offset + 22) % 12) / 3)]
  for (let j = 0; j < 8; j++) {
    for (let i = 0; i < 12; i++) {
      const a = point(i, j),
        b = point(i + 1, j + 1)
      k.tri(a, point(i + 1, j), b, stripe(i - j))
      k.tri(a, b, point(i, j + 1), stripe(i - j - 1))
    }
  }
  for (const s of [-1, 1]) {
    k.box(0, 0.25 + s * 0.291, -0.103, 0.047, 0.052, 0.165, iron)
    k.cyl(0, 0.25 + s * 0.315, 0, 0.105, 0.105, 0.134, red, 12)
    k.cyl(0, 0.25 + s * 0.259, 0, 0.116, 0.116, 0.04, red, 12)
  }
}

function sign(k: Kit) {
  k.box(2.458, 2.587, 0.054, 4.248, 0.816, 0.178, white)
  k.box(2.456, 2.587, 0.149, 4.139, 0.81, 0.026, iron)
  for (let i = 0; i < 3; i++)
    k.box(
      2.455,
      2.319 + i * 0.266,
      0.168,
      i === 1 ? 4.187 : 4.096,
      0.261,
      0.049,
      i === 0 ? 'weatheredOak:#d9b593' : 'weatheredOak:#c8ab8e'
    )
  for (const x of [0.834, 4.113]) {
    k.box(x, 2.607, 0.204, 0.039, 0.39, 0.019, iron)
    for (const y of [2.46, 2.603, 2.754]) oval(k, x, y, 0.219, 0.023, 0.023, '#c39878', 7)
  }
  const letters = { ...print, raised: true, tracking: 0.145, pixelsPerMetre: 338 }
  k.sign(2.411, 2.704, 0.231, 2.778, 0.433, 'TATTOOS', 'transparent', '#663b2c', 0, letters)
  k.sign(2.399, 2.318, 0.229, 2.527, 0.199, 'BARBERS & VAPES', 'transparent', '#572e20', 0, {
    ...letters,
    weight: 500,
  })
  k.sign(0.782, 2.304, 0.2, 0.483, 0.079, 'R.I STUDIO', 'transparent', '#65483b', 0, print)
}

function vinyl(k: Kit) {
  k.sign(1.456, 1.893, 0.015, 0.783, 0.143, 'TATTOOS', 'transparent', ivory, 0, print)
  k.sign(1.451, 1.252, 0.015, 0.773, 0.091, 'OPENING TIMES', 'transparent', ivory, 0, print)
  for (const [y, label] of [
    [1.141, 'MONDAY - SATURDAY'],
    [1.026, 'SUNDAY'],
  ] as const)
    k.sign(1.45, y, 0.016, 0.658, 0.063, label, 'transparent', ivory, 0, print)
  for (const [y, label] of [
    [1.864, 'BARBERS'],
    [1.554, 'VAPES'],
    [1.183, 'MERCH'],
  ] as const)
    k.sign(3.248, y, 0.015, 0.543, 0.158, label, 'transparent', ivory, 0, print)
  for (const x of [1.455, 3.242])
    k.sign(x, 0.556, 0.017, 0.428, 0.262, 'R.I', 'transparent', '#6c4335', 0, print)
}

function studio(k: Kit) {
  // The operator's station photo shows dark slats, a tall framed mirror,
  // a pale reclining chair and adjustable lights. Keep this a closed display.
  const black = 'matte:#26272b',
    timber = 'weatheredOak:#cfad78'
  k.at(2.588, 0, -0.017, 0, () => lining(k, 3.49, 2.367, 3.675, black, 'aggregate:#746f68'))
  for (let i = 1; i < 18; i++) panel(k, 2.588, 0.128 * i, -3.64, 3.378, 0.012, '#74716c')
  k.box(1.677, 1.087, -3.61, 1.042, 2.139, 0.052, timber)
  panel(k, 1.677, 1.074, -3.574, 0.891, 1.732, 'glass:#879596')
  k.at(3.522, 0, -3.396, 0, () => shelves(k, 1.26, black, ['#b7772f', '#9d8a52', '#827871', '#ccb583'], 5))
  k.at(2.458, 0, -1.975, -0.231, () => {
    k.box(0, 0.069, 0, 0.612, 0.134, 0.555, 'metal:#a3a39e')
    k.cyl(0, 0.28, 0, 0.086, 0.114, 0.451, dark, 8)
    k.box(0, 0.505, 0, 0.684, 0.121, 0.661, black)
    const leather = 'matte:#d5cbb9'
    k.box(0, 0.609, 0, 0.621, 0.102, 0.629, leather)
    k.box(0, 1.016, -0.393, 0.604, 0.848, 0.159, leather, -0.271)
    k.box(0, 0.446, 0.511, 0.581, 0.122, 0.524, leather, 0.604)
    for (const x of [-0.326, 0.326]) k.box(x, 0.778, 0.012, 0.066, 0.076, 0.517, dark)
  })
  k.box(3.045, 1.634, -2.482, 0.031, 1.461, 0.035, dark)
  k.box(2.845, 1.922, -2.468, 0.527, 0.086, 0.235, dark, -0.591)
  k.box(2.845, 1.881, -2.441, 0.482, 0.014, 0.215, 'light:#fff1ca', -0.591)
}

function front(k: Kit) {
  studio(k)
  panel(k, (l + r) / 2, head / 2, -0.008, r - l, head, glass)
  for (const x of [0.945, 1.94, 2.831, 3.631]) k.box(x, 1.106, 0.035, 0.093, 2.204, 0.151, white)
  for (const y of [0.071, 0.842, 2.093]) k.box(2.285, y, 0.037, 2.692, 0.095, 0.153, white)
  k.box(2.293, -0.061, 0.022, 2.78, 0.152, 0.22, 'stone:#aaa69a')
  for (const [x, w] of [
    [1.443, 0.931],
    [2.384, 0.823],
    [3.23, 0.742],
  ])
    panel(k, x, 0.446, 0.001, w, 0.73, '#9d968c')
  k.box(2.068, 1.083, 0.137, 0.202, 0.022, 0.063, 'metal:#a2a2a2')
  k.box(0.862, 1.336, 0.082, 0.067, 0.149, 0.063, dark)
  k.box(0.853, 1.494, 0.123, 0.163, 0.113, 0.179, 'metal:#aca79f')
  k.sign(0.725, 1.11, 0.032, 0.313, 0.173, '40B', 'transparent', '#49372d', 0, { ...print, raised: true })
  vinyl(k)
  sign(k)
  k.at(0.527, 1.459, 0.172, 0, () => pole(k))
  k.box(0.235, 1.249, 0.038, 0.279, 0.208, 0.018, white)
  for (const [height, label] of [
    [1.276, 'PRIVATE'],
    [1.223, 'DRIVEWAY'],
  ] as const)
    k.sign(0.235, height, 0.049, 0.237, 0.044, label, 'transparent', '#6b6157', 0, print)
}

export default {
  id: 'w131219885',
  name: 'R.I Studio',
  aliases: ['R I Barbers'],
  view: [2058.321, -2421.532, 2062.543, -2426.073, 1.528],
  wall: 'render:#e4dfcc',
  roof: 'concreteTile:#796b5e',
  eaves: 5.741,
  roofRise: 2.074,
  shopOpenings: [{ from: [2060.9, -2427.6], to: [2066.6, -2422.3], head, span: [l / width, r / width] }],
  facade(k, { a, w }) {
    const street = a[0] === 2060.9,
      drive = a[0] === 2076.5
    k.at(-w / 2, 0, 0, 0, () => {
      // Keep the separate access down the left side clear.
      if (street || drive) {
        const run = street ? w : 6.622
        const start = street ? 0 : w - run
        for (const [left, right] of street
          ? [
              [0, l],
              [r, w],
            ]
          : [[start, w]]) {
          const x = (left + right) / 2
          k.box(x, 1.412, 0.001, right - left, 3.181, 0.043, board)
          for (let i = 1; i <= 18; i++) panel(k, x, 0.159 * i, 0.026, right - left, 0.014, '#534237')
        }
        k.box(start + run / 2, 3.053, 0.03, run, 0.111, 0.131, white)
        for (let i = 1; i < 16; i++) panel(k, start + run / 2, 3.056 + i * 0.166, 0.007, run, 0.01, '#b7ac95')
      }
      if (street) {
        front(k)
        glazed(k, 5.909, 0.837, 1.753, 1.299, { frame: white, transom: 0.743 })
        for (const x of [2.249, 5.969]) glazed(k, x, 3.663, 1.782, 1.297, { frame: white, transom: 0.743 })
      } else {
        const n = Math.round(w / 4.613)
        for (let i = 0; i < n; i++) {
          const x = ((i + 0.5) * w) / n
          glazed(k, x, 3.787, 1.196, 1.16)
          if (drive && i === n - 2) houseDoor(k, x, 0, dark)
          else if (!drive || i < n - 2) glazed(k, x, 1.07, 1.041, 1.077)
        }
      }
      if (!street) k.cyl(0.112, 2.77, 0.079, 0.047, 0.053, 5.785, dark, 7)
      if (drive) k.cyl(w - 0.263, 2.77, 0.075, 0.047, 0.053, 5.785, dark, 7)
    })
    return true
  },
} satisfies BuildingDetail
