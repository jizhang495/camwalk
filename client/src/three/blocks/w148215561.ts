import type { Kit } from '../kit'
import { bronze, climber, lead } from './queensWest'
import type { BuildingDetail } from './types'

const stock = 'stock:#dbb183'
const gutter = 'enamel:#423d39'
const frame = 'metal:#bac2bc'
const pane = 'plateGlass:#95b0be'

// The roof over the yard doors continues along the little west spur.
// A second, shorter range backs on to it along the Grove.
function store(k: Kit, w: number, yard: boolean) {
  const d = 3.39,
    pitch = 0.407
  k.box(0, 1.04, 0, w, 2.83, d, stock)
  for (const s of [-1, 1]) {
    k.box(0, 2.81, s * 0.887, w + 0.2, 0.11, 2.014, 'slate:#aca297', s * pitch)
    k.box(0, 2.39, s * 1.817, w + 0.23, 0.119, 0.121, gutter)
    k.at((s * w) / 2, 0, 0, (s * Math.PI) / 2, () => {
      k.tri([-1.74, 2.43, 0], [1.74, 2.43, 0], [0, 3.19, 0], stock)
      for (const side of [-1, 1])
        k.box(side * 0.894, 2.77, 0.093, 1.97, 0.141, 0.076, gutter, 0, 0, -side * pitch)
    })
  }
  k.box(0, 3.2, 0, w + 0.24, 0.119, 0.18, 'slate:#99867a')
  if (yard) {
    for (const x of [-6.3, 2.62, 6.5]) {
      k.cyl(x, 3.27, 0, 0.096, 0.096, 0.448, gutter)
      k.cyl(x, 3.49, 0, 0.138, 0.138, 0.054, lead)
    }
    for (const x of [-8.8, -3.3]) k.box(x, 3.03, 0.63, 1.33, 0.09, 0.73, 'glass:#54616c', pitch)
  }
}

function light(k: Kit, x: number, w: number, y: number, h: number) {
  k.box(x, y, 0.022, w + 0.129, h + 0.13, 0.097, bronze)
  k.box(x, y, 0.069, w, h, 0.029, 'glass:#44525a')
  k.box(x, y, 0.089, 0.056, h, 0.064, bronze)
  k.box(x, y + h * 0.243, 0.091, w, 0.051, 0.061, bronze)
  k.box(x, y - h / 2 - 0.086, 0.083, w + 0.187, 0.083, 0.194, 'brick:#a57659')
}

function doors(k: Kit, x: number, w: number) {
  k.box(x, 1.065, 0.021, w + 0.184, 2.37, 0.137, gutter)
  k.box(x, 1.042, 0.094, w, 2.26, 0.049, '#715c44')
  for (let n = 1; n < 8; n++) k.box(x + (n / 8 - 0.5) * w, 1.047, 0.121, 0.016, 2.24, 0.014, '#423529')
  if (w > 1.5) {
    k.box(x, 1.14, 0.126, 0.049, 2.1, 0.034, bronze)
    for (const side of [-1, 1])
      for (const y of [0.44, 1.82]) {
        k.box(x + side * 0.391 * w, y, 0.132, 0.4, 0.045, 0.019, gutter)
      }
  } else {
    k.box(x, 1.674, 0.12, 0.466, 0.596, 0.039, gutter)
    k.box(x, 1.674, 0.143, 0.401, 0.541, 0.022, 'glass:#354449')
  }
  k.box(x + (w > 1.5 ? 0.097 : 0.349), 1.07, 0.164, 0.139, 0.042, 0.091, lead)
}

function yardFront(k: Kit) {
  k.box(10.97, 0.169, 0.014, 21.87, 0.245, 0.047, 'brick:#b48469')
  for (const x of [0.33, 7.46, 14.48, 21.77]) {
    k.cyl(x, 1.17, 0.076, 0.058, 0.058, 2.57, gutter, 8)
    for (const h of [0.49, 1.89]) k.box(x, h, 0.076, 0.16, 0.056, 0.14, bronze)
  }
  for (const x of [1.64, 5.54, 8.35, 12.47, 16.98, 19.77]) light(k, x, 0.999, 1.53, 1.144)
  doors(k, 3.53, 1.053)
  doors(k, 10.38, 1.89)
  doors(k, 15.47, 1)
  for (const x of [4.4, 9.05, 16.23]) {
    k.box(x, 1.991, 0.057, 0.243, 0.276, 0.137, gutter)
    k.box(x, 1.974, 0.144, 0.187, 0.172, 0.076, '#eee6cf')
  }
  // The creepers are trained close to the brick between openings.
  for (const x of [6.55, 13.7, 18.31]) {
    k.rod(x, 0.106, 0.084, x - 0.23, 2.18, 0.093, 0.034, '#64533c')
    climber(k, [
      [0.87, x - 0.12, x - 0.055],
      [1.33, x - 0.24, x - 0.097],
      [1.87, x - 0.351, x + 0.07],
      [2.158, x - 0.46, x + 0.59],
    ])
  }
}

function glasshouse(k: Kit, w: number, d: number, bays: number) {
  const h = 1.94,
    rise = 0.209 * d,
    pitch = Math.atan(0.418)
  const run = Math.hypot(d / 2, rise) + 0.054
  const gable = 'glass:#6e8382'
  k.box(0, 0.09, 0, w, 0.745, d, 'stock:#c7a179')
  for (const s of [-1, 1]) {
    k.box(0, h + rise / 2, (s * d) / 4, w + 0.079, 0.052, run, gable, s * pitch)
    k.box(0, h, (s * d) / 2, w + 0.17, 0.137, 0.11, frame)
    k.box(0, 1.176, s * (d / 2 - 0.046), w - 0.088, 1.483, 0.018, pane)
    k.box(0, 1.379, (s * d) / 2, w, 0.051, 0.046, frame)
    k.at((s * w) / 2, 0, 0, (s * Math.PI) / 2, () => {
      k.tri([-d / 2, h, 0], [d / 2, h, 0], [0, h + rise, 0], gable)
      k.box(0, 1.19, -0.041, d, 1.54, 0.025, pane)
      k.box(0, h, 0, d, 0.078, 0.084, frame)
      for (const side of [-1, 1]) {
        k.box((side * d) / 4, h + rise / 2, 0.018, run, 0.086, 0.081, frame, 0, 0, -side * pitch)
        k.box(side * 0.519, 1.09, 0.034, 0.064, 2.084, 0.098, frame)
      }
      k.box(0, 1.958, 0.042, 1.087, 0.126, 0.088, frame)
      k.box(-0.413, 1.004, 0.099, 0.074, 0.217, 0.097, bronze)
    })
  }
  for (let n = 0; n <= bays; n++) {
    const x = (n / bays - 0.5) * w
    for (const s of [-1, 1]) {
      k.box(x, h + rise / 2 + 0.019, (s * d) / 4, 0.048, 0.072, run, frame, s * pitch)
      k.box(x, 1.139, (s * d) / 2, 0.054, 1.584, 0.063, frame)
    }
  }
  k.box(0, h + rise, 0, w + 0.153, 0.118, 0.12, frame)
  // Low benches behind the long panes, leaving the end door clear.
  for (const s of [-1, 1]) {
    const z = s * (d / 2 - 0.481)
    k.box(0, 0.72, z, w - 1.2, 0.091, 0.63, '#846451')
    for (let i = 0; i < 5; i++) {
      const x = ((i - 2) * (w - 1.2)) / 5
      k.box(x, 0.59, z, 0.074, 0.321, 0.571, bronze)
      k.box(x, 0.864, z, (w - 2) / 5, 0.206, 0.516, '#956647')
      k.ball(
        x,
        0.98,
        z,
        (w - 2) * 0.106,
        0.18 + 0.103 * ((i + 1) % 3),
        0.284,
        i % 2 ? 'foliage:#6b873d' : 'foliage:#455e2d'
      )
    }
  }
}

export default {
  id: 'w148215561',
  name: 'Gardeners’ compound in the Grove, Queens’ College',
  view: [-293.613, 158.491, -283.06, 177.177, 1.87],
  wall: stock,
  roof: 'slate:#aca297',
  eaves: 2.43,
  roofRise: 0.77,
  mass(k) {
    k.at(-297.18, 0, 192.72, Math.atan2(17.77, 32), () => {
      k.at(10.98, 0, -1.695, 0, () => store(k, 21.96, true))
      k.at(14.77, 0, -5.08, 0, () => store(k, 14.39, false))
      yardFront(k)
      k.at(14.77, 0, -6.775, Math.PI, () => {
        for (const x of [-5.8, -3.5, 2.63, 5.26]) light(k, x, 1.259, 1.677, 0.737)
        doors(k, -0.49, 2.19)
        for (const x of [-6.92, 6.89]) k.cyl(x, 1.19, 0.076, 0.058, 0.058, 2.67, gutter, 8)
      })
      k.at(3.789, 0, -3.39, Math.PI, () => doors(k, -0.894, 2.365))
      k.at(7.575, 0, -5.089, -Math.PI / 2, () => light(k, 0, 1.411, 1.62, 0.799))
      k.at(0, 0, -1.693, -Math.PI / 2, () => light(k, 0, 1.172, 1.59, 1.017))
      k.at(29.294, 0, -2.077, 0, () => glasshouse(k, 14.55, 4.115, 15))
      k.at(27.103, 0, -5.524, 0, () => glasshouse(k, 10.149, 2.604, 11))
    })
    return true
  },
} satisfies BuildingDetail
