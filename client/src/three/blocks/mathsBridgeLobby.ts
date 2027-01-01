import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { concrete, edge, glass, quad, steel } from '../regional/mathsCentreParts'
import type { P3 } from '../regional/placeParts'
import { level } from '../regional/places/plans/mathsBridge'
import { entryNotice, entryReader } from './mathsPavilionDoors'

// The two automatic screens on the Pavilion B link, AccessAble survey
// of 2 September 2024. The red chairs also appear in the photograph
// of the H link. Fit only the part seen through the two closed pairs.
// https://www.accessable.co.uk/university-of-cambridge/clarkson-road/access-guides/mathematics-pavilion-a-central-core
const pale = 'enamel:#bbb8ad',
  silver = 'metal:#dfdfd6',
  frame = 'enamel:#484649',
  tile = 'flags:#87715f',
  light = 'light:#ffedbb',
  red = 'render:#bf423d',
  white = 'render:#f1e7d7'

function automatic(k: Kit) {
  quad(k, -0.9, 0.9, 0.047, 2.104, 0, 'plateGlass:#999c93')
  k.box(0, 2.374, 0, 2.04, 0.5, 0.135, frame)
  for (const x of [-0.935, 0.935]) k.box(x, 1.062, 0, 0.07, 2.125, 0.132, frame)
  for (const m of [-1, 1]) {
    const x = 0.45 * m,
      pull = 0.086 * m
    for (const side of [0.035, 0.865]) k.box(m * side, 1.062, 0, 0.067, 2.124, 0.083, pale)
    for (const y of [0.052, 2.052]) k.box(x, y, 0, 0.793, 0.104, 0.084, pale)
    k.box(x, 2.074, 0.062, 0.79, 0.071, 0.065, frame)
    k.box(x, 2.082, 0.097, 0.729, 0.031, 0.014, silver)
    k.rod(pull, 0.697, 0.109, pull, 1.351, 0.109, 0.014, silver, 7)
    for (const y of [0.697, 1.351]) k.rod(pull, y, 0.109, pull, y, 0.026, 0.014, silver, 7)
    // Blue circular keep-clear decal below the white label.
    k.at(0.149 * m, 1.336, 0.022, 0, () => {
      k.box(0, 0, 0, 0.164, 0.356, 0.009, '#e6e5d4')
      k.cyl(0, -0.046, 0.008, 0.059, 0.059, 0.009, 'enamel:#245e85', 12, Math.PI / 2)
      for (const y of [-0.032, -0.078]) k.box(0, y, 0.016, 0.012, y < -0.05 ? 0.012 : 0.057, 0.006, '#ffffff')
      k.box(0, -0.14, 0.01, 0.143, 0.052, 0.008, '#245e85')
      k.sign(0, 0.108, 0.009, 0.138, 0.031, 'Automatic', 'transparent', '#373633', 0, { border: false })
      k.sign(0, 0.066, 0.009, 0.066, 0.031, 'door', 'transparent', '#373633', 0, { border: false })
    })
  }
}

// Metres from the outer reveal. The two photographs fix the door
// sizes and relative direction more reliably than the radius.
const radius = 8.58,
  bend = 0.707,
  recess = 1.396
const point = (angle: number, x: number): Vec2 => [
  radius - (radius - x) * Math.cos(angle),
  -recess - (radius - x) * Math.sin(angle),
]
function turn(k: Kit, a: number, paint: () => void) {
  const [x, z] = point(a, 0)
  k.at(x, 0, z, -a, paint)
}
function gallery(k: Kit) {
  const step = bend / 10
  for (let i = 0; i < 10; i++) {
    for (const m of [-1, 1]) {
      const [x, z] = point(step * (i + 0.5), m)
      const w = 2 * (radius - m) * Math.tan(step / 2)
      k.at(x, 0, z, -step * (i + 0.5), () => {
        k.box(0, 1.321, 0, 0.144, 2.642, w + 0.021, m > 0 ? red : white)
        k.box(-m * 0.071, 0.045, 0, 0.036, 0.09, w + 0.013, frame)
      })
    }
  }
  const low = (x: number, z: number): P3 => [x, 0.008, z]
  const uv = ([x, , z]: P3): Vec2 => [2.9 * x - 2.9 * z, 2.25 * x + 2.25 * z]
  function floor(a: P3, b: P3, c: P3, d: P3) {
    k.tri(a, b, c, tile, [uv(a), uv(b), uv(c)])
    k.tri(a, c, d, tile, [uv(a), uv(c), uv(d)])
  }
  floor(low(-1, 0.153), low(1.067, 0.153), low(1, -recess), low(-1, -recess))
  for (let i = 0; i < 10; i++) {
    const p = (j: number, x: number) => low(...point(j * step, x))
    floor(p(i, -1), p(i, 1), p(i + 1, 1), p(i + 1, -1))
  }
  k.box(0, 2.688, -1.49, 2.321, 0.154, 3.023, concrete)
  k.box(1.068, 2.688, -5.446, 4.287, 0.154, 4.889, concrete)
  // Suspended shade and the exposed conduit in the curved ceiling.
  turn(k, 0.494, () => {
    k.cyl(0, 2.237, 0, 0.581, 0.581, 0.026, steel, 20)
    k.cyl(0, 2.214, 0, 0.112, 0.112, 0.049, light, 12)
    for (const x of [-0.188, 0.188]) k.cyl(x, 2.434, 0, 0.009, 0.009, 0.39, silver, 5)
    k.cyl(0, 2.451, 0, 0.017, 0.017, 0.385, steel, 6)
    k.rod(0, 2.568, 0, 0.953, 2.568, 0, 0.012, steel, 6)
  })
  turn(k, 0.29, () => k.box(0.083, 0.017, 0, 1.358, 0.018, 2.841, 'aggregate:#b67741'))
}

function button(k: Kit, y: number, exit = false) {
  k.box(0, y, 0, 0.146, 0.146, 0.046, frame)
  k.cyl(0, y, 0.034, 0.048, 0.048, 0.038, exit ? '#719779' : silver, 12, Math.PI / 2)
  k.sign(0, y, 0.055, 0.078, 0.022, exit ? 'EXIT' : 'PUSH', 'transparent', '#323435', 0, { border: false })
}
function controls(k: Kit) {
  turn(k, 0.53, () => k.at(-0.918, 0, 0, Math.PI / 2, () => button(k, 1.005)))
  turn(k, 0.218, () =>
    k.at(0.91, 0, 0, -Math.PI / 2, () => {
      button(k, 1.206, true)
      for (const m of [1, 2])
        k.box(-m * 0.112, 1.211, -0.004, 0.096, 0.101, 0.051, m === 2 ? '#922c25' : '#43735b')
      k.box(0.094, 1.472, 0, 0.307, 0.211, 0.024, '#e1dcc5')
      k.box(0.094, 1.544, 0.014, 0.292, 0.043, 0.011, '#547258')
      k.box(0.094, 1.429, 0.014, 0.232, 0.064, 0.011, '#a89875')
      k.box(-0.102, 1.446, 0, 0.117, 0.336, 0.024, '#ebe4d1')
      k.box(-0.102, 1.589, 0.014, 0.115, 0.03, 0.008, '#993626')
      k.box(0, 0.497, 0.026, 0.517, 0.952, 0.05, frame)
      for (const x of [-0.104, 0.104]) {
        k.box(x, 0.887, 0.062, 0.172, 0.13, 0.016, '#dcd09f')
        k.cyl(x, 0.395, 0.151, 0.092, 0.092, 0.717, 'enamel:#ab211b', 10)
        k.cyl(x, 0.792, 0.151, 0.031, 0.092, 0.078, 'enamel:#ab211b', 10)
        k.box(x, 0.839, 0.157, 0.139, 0.044, 0.047, steel)
        k.box(x, 0.585, 0.244, 0.101, 0.153, 0.018, '#d9d5c7')
      }
    })
  )
  turn(k, 0.347, () => {
    k.box(0.891, 1.03, 0, 0.083, 1.849, 0.811, frame)
    for (let i = -6; i <= 6; i++) k.cyl(0.84, 1.03, i * 0.063, 0.026, 0.026, 1.819, steel, 6)
    k.cyl(0.89, 2.263, -0.376, 0.022, 0.022, 0.722, red, 6)
  })
}

function returnBay(k: Kit) {
  automatic(k)
  k.box(0, -0.071, -1.469, 3.691, 0.14, 2.96, tile)
  k.box(0, 2.661, -1.452, 3.699, 0.1, 2.99, white)
  k.box(0, 1.32, -2.916, 3.69, 2.64, 0.134, glass)
  for (const m of [-1, 1]) {
    k.box(m * 1.847, 1.32, -1.444, 0.098, 2.64, 2.925, white)
    k.box(m * 1.387, 1.32, -0.026, 0.916, 2.64, 0.112, frame)
    k.box(m * 0.953, 1.322, -2.829, 0.081, 2.643, 0.086, steel)
  }
  // Red seats and a service trolley, the limit of the visible return.
  for (const x of [-1.39, -0.711]) {
    k.box(x, 0.46, -1.032, 0.533, 0.117, 0.487, 'matte:#ac382d')
    k.box(x, 0.746, -1.248, 0.556, 0.273, 0.075, 'matte:#a31d21')
    for (const side of [-0.239, 0.239]) {
      for (const z of [-0.841, -1.217]) k.cyl(x + side, 0.314, z, 0.016, 0.016, 0.633, silver, 5)
      k.box(x + side, 0.627, -1.036, 0.062, 0.053, 0.449, '#cc8f42')
    }
  }
  for (const y of [0.131, 0.522, 0.899]) k.box(0.086, y, -1.632, 0.753, 0.048, 0.533, steel)
  for (const x of [-0.269, 0.444]) {
    for (const z of [-1.868, -1.411]) k.cyl(x, 0.5, z, 0.02, 0.02, 0.952, edge, 6)
  }
  k.box(0.086, 1.032, -1.632, 0.715, 0.246, 0.514, '#c5bdac')
}

export function mathsBridgeLobby(k: Kit) {
  k.at(0, level, 0, 0, () => {
    k.box(-1, 1.324, -0.67, 0.146, 2.648, 1.462, white)
    k.box(0, 3.059, 0.003, 2.366, 0.93, 0.218, frame)
    k.box(1.163, 1.324, 0.024, 0.135, 2.648, 0.228, red)
    k.box(-1.139, 1.324, 0.237, 0.412, 2.648, 0.081, white)
    k.at(-0.918, 1.48, -0.304, Math.PI / 2, () => {
      k.box(0, 0, 0, 0.208, 0.446, 0.057, frame)
      k.box(0, 0, 0.037, 0.134, 0.324, 0.028, light)
    })
    // Splay the red cheek to meet the near side of the angled bridge.
    k.at(1.085, 0, -0.405, 0.075, () => {
      k.box(0, 1.324, 0, 0.146, 2.648, 2.016, red)
      k.at(-0.084, 0, 0.34, -Math.PI / 2, () => {
        button(k, 0.96)
        entryReader(k, -0.185, 1.22)
      })
    })
    k.at(0, 0, -recess, 0, () => {
      automatic(k)
      entryNotice(k, -0.31, 1.26)
    })
    gallery(k)
    controls(k)
    turn(k, bend, () => returnBay(k))
  })
}
