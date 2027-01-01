import type { Kit } from '../kit'
import { beam } from '../regional/conduitShell'
import { office436, spiral } from '../regional/places/plans/astexCourt'
import { panel } from '../wallPanel'
import { spiralEscape } from './scienceParkEscape'
import { doors, lounge } from './scienceParkNorthParts'
import { clear, ribbon, silver } from './scienceParkOfficeParts'
import { along, glazing } from './trinityCentreParts'
import type { BuildingDetail } from './types'

const trim = 'metal:#969a9c',
  wall = 'stock:#e2bd89',
  band = 'glass:#202e33',
  white = 'metal:#e8e4d9'
const dark = 'metal:#464542',
  screen = 'ribbedMetal:#9b9a93'

function upperScreen(k: Kit, w: number, base: number, top: number) {
  const n = Math.ceil(w / 1.49)
  k.box(w / 2, (base + top) / 2, -0.083, w, top - base, 0.178, 'ribbedMetal:#817f7a')
  for (let i = 0; i <= n; i++) k.box((w * i) / n, (base + top) / 2, 0.026, 0.051, top - base, 0.062, trim)
  for (let i = 0; i <= 5; i++) k.box(w / 2, base + ((top - base) * i) / 5, 0.039, w, 0.031, 0.049, silver)
}

function bay(k: Kit, w: number) {
  const n = Math.max(1, Math.round(w / 1.537))
  for (const [base, top] of [
    [0.12, 3.423],
    [3.432, 7.528],
    [7.533, 9.382],
  ]) {
    ribbon(k, 0, w, base, top, n, trim)
    k.box(w / 2, base + 0.816, 0.051, w, 0.066, 0.088, trim)
  }
  for (const y of [3.389, 7.514]) {
    panel(k, w / 2, y - 0.362, 0.013, w, 0.655, band)
    k.box(w / 2, y, 0.361, w, 0.091, 0.795, white)
    for (let i = 1; i < n; i++)
      k.rod((w * i) / n, y - 0.181, 0.074, (w * i) / n, y + 0.013, 0.68, 0.021, silver, 5)
  }
}

// The corporate photographs show a single sloping roof above the west
// curve. Follow the mapped changes of direction around the car park.
const west: [number, number][] = [
  [-5.557, -42.221],
  [-13.322, -38.763],
  [-20.321, -38.179],
  [-22.014, -36.374],
  [-27.38, -26.611],
  [-29.22, -17.097],
  [-28.957, -7.274],
  [-12.091, -7.317],
  [-11.718, -11.721],
  [-5.481, -11.458],
]
function height(x: number, z: number) {
  if (x > -12 && z > -14) return 10.649
  return Math.max(9.636, 10.133 + Math.min(1, (x + 29) / 16.909) * 2.326 - 0.061 * Math.max(0, -z - 7.22))
}

function flank(k: Kit) {
  west.forEach((a, i) => {
    const b = west[(i + 1) % west.length]
    const y = height(...a),
      h = height(...b)
    k.tri([-16.446, height(-16.446, -24.231), -24.231], [a[0], y, a[1]], [b[0], h, b[1]], trim)
    k.rod(a[0], y, a[1], b[0], h, b[1], 0.133, white, 6)
    along(k, a, b, (w) => {
      if (i !== 8) k.box(w / 2, 0.013, -0.063, w, 0.547, 0.148, dark)
      if (i < 6) {
        bay(k, w)
        panel(k, w / 2, 9.49, -0.04, w, 0.417, screen)
      } else if (i === 6) brickFront(k, w)
      else if (i === 8) frontHall(k, w)
      else bay(k, w)
      k.tri([0, 9.321, 0], [w, 9.321, 0], [w, h, 0], i === 6 ? wall : screen)
      k.tri([0, 9.321, 0], [w, h, 0], [0, y, 0], i === 6 ? wall : screen)
      beam(k, [0, y - 0.274, 0.119], [w, h - 0.274, 0.119], 0.279, 0.552, white)
    })
  })
}

function brickFront(k: Kit, w: number) {
  panel(k, w / 2, 4.642, -0.044, w, 9.461, wall)
  const l = 2.711,
    r = w - 1.874
  for (const y of [0.162, 3.509]) {
    ribbon(k, l, r, y, y === 0.162 ? 3.481 : 7.446, 7, trim)
    k.box((l + r) / 2, y + 1.517, 0.028, r - l, 0.062, 0.121, silver)
  }
  panel(k, (l + r) / 2, 4.054, 0.016, r - l, 1.036, band)
  for (const y of [3.457, 7.401]) k.box((l + r) / 2, y, 0.391, r - l, 0.108, 0.846, white)
  k.cyl(0.423, 4.947, 0.063, 0.082, 0.082, 9.874, silver, 6)
  for (const i of [2, 3, 5, 6]) {
    const x = l + ((i + 0.5) * (r - l)) / 7
    panel(k, x, 6.755, 0.018, (r - l) / 7 - 0.099, i === 3 ? 1.173 : 0.551, 'matte:#929795')
  }
}

function frontHall(k: Kit, w: number) {
  // A closed glazed entrance under the linking roof. Infer only the
  // shallow lobby visible through the glass from the public drive.
  k.box(w / 2, -0.02, -2.814, w, 0.196, 5.668, 'flags:#c1b9a1')
  k.box(w / 2, 4.687, -5.678, w, 9.518, 0.143, 'matte:#7b7a70')
  for (const x of [0, w]) k.box(x, 4.663, -2.819, 0.165, 9.478, 5.713, 'render:#dee2d8')
  k.box(w / 2, 9.374, -2.817, w, 0.147, 5.74, 'matte:#ece1cb')
  glazing(k, w, 9.321, 4, clear, trim)
  for (const y of [2.64, 3.501, 6.433, 8.518]) k.box(w / 2, y, 0.027, w, 0.109, 0.113, silver)
  k.box(w / 2, 9.326, 0.311, w, 0.112, 0.842, white)
  doors(k, w / 2, dark)
  k.box(w / 2, 0.078, -0.983, 2.863, 0.026, 1.854, 'matte:#43433e')
  k.box(w * 0.36, 0.622, -4.378, 2.711, 1.015, 0.833, 'matte:#b7a17e')
  for (const z of [-1.311, -3.761]) k.box(w / 2, 3.376, z, 2.308, 0.052, 0.216, 'light:#ece4cb')
  k.at(w - 0.658, 0.063, -2.531, -Math.PI / 2, () => lounge(k, 1.891, 'matte:#4a666e'))
}

function easternWing(k: Kit) {
  // At the end of the recessed entrance the curtain wall returns into
  // a deep brick pier, then a short glazed bay before the barrel roof.
  along(k, [-5.481, -11.458], [-5.312, -0.859], (w) => {
    bay(k, w)
    upperScreen(k, w, 9.361, 11.512)
  })
  along(k, [-5.312, -0.859], [-0.121, -1.111], (w) => {
    k.box(w / 2, 4.514, -0.132, w, 9.57, 0.203, wall)
    upperScreen(k, w, 9.236, 11.15)
  })
  k.box(-0.043, 4.443, -0.657, 0.264, 9.843, 1.36, wall)
  k.box(0, 10.207, -0.665, 0.271, 1.862, 1.449, screen)
  k.box(0, 10.424, -21.959, 10.571, 1.344, 41.988, screen)
  bay(k, 4.439)
  upperScreen(k, 4.423, 9.318, 11.701)
  k.box(12.909, 4.534, -0.116, 16.995, 9.631, 0.233, 'metal:#dedbd4')
  for (let i = 1; i < 6; i++) k.box(4.438 + i * 2.786, 4.615, 0.019, 0.046, 9.377, 0.051, silver)
  for (const y of [3.207, 6.486, 9.308]) k.box(12.91, y, 0.019, 16.972, 0.047, 0.065, trim)
  for (let j = 0; j < 9; j++) {
    const x = 4.442 + j * 1.887,
      h = (u: number) => 12.709 - 0.0172 * (u - 12.84) ** 2
    const u = x + 1.887,
      y = h(x),
      top = h(u)
    k.tri([x, 9.282, 0], [u, 9.282, 0], [u, top, 0], screen)
    k.tri([x, 9.282, 0], [u, top, 0], [x, y, 0], screen)
    if (j % 2 === 0) k.box(x, (y + 9.28) / 2, 0.033, 0.091, y - 9.28, 0.085, trim)
    beam(k, [x, y - 0.096, 0.235], [u, top - 0.096, 0.235], 0.213, 0.627, white)
    beam(k, [x, y, -19.957], [u, top, -19.957], 0.171, 40.134, trim)
  }
  // A short, lower range follows the back line of the plot.
  k.box(7.842, 3.853, -41.662, 25.82, 7.856, 4.896, 'metal:#a8b0b4')
  k.box(7.842, 7.929, -41.667, 26.127, 0.284, 5.208, trim)
  along(k, [21.414, 0], [20.775, -39.896], (w) => {
    k.box(w / 2, 5.547, -0.157, w, 11.713, 0.276, 'metal:#d4d3d1')
    for (let i = 0; i < 9; i++) {
      const x = 1.539 + i * 4.236
      k.box(x, 5.81, -0.011, 0.062, 11.742, 0.081, trim)
      if (i > 2) ribbon(k, x + 0.216, x + 3.97, 4.173, 6.139, 3, trim)
    }
  })
  k.box(7.738, 5.851, -39.789, 26.301, 11.973, 0.347, 'metal:#c7c8c7')
  for (const x of [2.719, 14.285])
    for (const z of [-2.531, -15.512, -29.471]) {
      k.box(x, 13.25, z, 1.772, 3.579, 1.826, white)
      k.box(x, 15.019, z, 1.869, 0.14, 1.932, silver)
      for (const v of [-0.437, 0.017, 0.466]) k.cyl(x + v, 15.229, z, 0.111, 0.111, 0.352, trim, 6)
    }
  for (const x of [6.71, 13.951]) k.box(x, 5.721, -0.132, 0.063, 11.482, 0.448, white)
}

export default {
  id: 'w32554657',
  name: '436 Cambridge Science Park',
  aliases: ['Astex Pharmaceuticals headquarters'],
  view: [1477.19, -3620.45, 1542.97, -3635.41, 5.713],
  wall,
  roof: '#999a97',
  eaves: 10.124,
  roofRise: 2.58,
  mass(k) {
    k.at(...office436, () => {
      flank(k)
      easternWing(k)
      k.at(spiral[0], 0, spiral[1], 0, () => spiralEscape(k, 5.345, 1.247))
      k.box(4.533, 6.299, 0.044, 1.197, 1.929, 0.098, 'glass:#49606a')
    })
    return true
  },
} satisfies BuildingDetail
