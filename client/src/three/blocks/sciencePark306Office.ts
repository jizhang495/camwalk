import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { deck } from '../regional/accordiaParts'
import { bay } from '../regional/places/plans/sciencePark300'
import { panel } from '../wallPanel'
import { louvres } from './alliaParts'
import { ceiling, frame } from './sciencePark300Parts'
import { doors, lounge } from './scienceParkNorthParts'
import { clear, silver } from './scienceParkOfficeParts'
import { along, glazing } from './trinityCentreParts'

const navy = 'metal:#253149',
  blue = 'metal:#344a6b',
  grey = 'render:#ccc6ba'
const high = 7.251

// The outer bank of fins stops above the dark brick plinth. It turns
// the corner and screens both floors of the new bay.
function fins(k: Kit, w: number) {
  k.box(w / 2, -0.024, -0.084, w, 0.562, 0.205, 'brick:#534f54')
  k.box(w / 2, 6.855, -0.078, w, 0.794, 0.152, navy)
  k.at(0, 0.192, -0.075, 0, () => glazing(k, w, 6.297, Math.ceil(w / 1.188), clear, navy))
  k.box(w / 2, 3.464, 0.018, w, 0.499, 0.133, navy)
  louvres(k, 0.031, w - 0.031, 0.601, 6.038, 17, blue)
}

function portal(k: Kit, w: number) {
  const x = w - 1.746
  k.at(0, 0.076, -0.088, 0, () => glazing(k, w, 2.474, 4, clear, navy))
  k.at(0, 0.083, 0.043, 0, () => doors(k, x, silver, 2.341))
  for (const u of [x - 1.539, x + 1.539]) k.box(u, 1.279, 0.046, 0.101, 2.427, 0.216, navy)
  k.box(x, 2.548, 0.102, 3.169, 0.154, 0.314, navy)
  k.box(w / 2, 3.086, 0.48, w, 0.921, 1.135, navy)
}

export function entrance(k: Kit, turn: Vec2, left: Vec2) {
  along(k, turn, bay[0], (w) => glazing(k, w, 3.488, 2, clear, navy))
  along(k, bay[0], bay[1], (w) => portal(k, w))
  along(k, bay[1], bay[2], (w) => k.box(w / 2, 1.64, -0.1, w, 3.869, 0.212, navy))
  along(k, turn, bay[2], (w) => {
    k.box(w / 2, 3.056, -0.102, w, 0.991, 0.261, navy)
    k.at(0, 3.535, -0.043, 0, () => glazing(k, w, 3.121, 9, clear, navy))
    k.box(w / 2, 6.898, 0.017, w + 0.17, 0.705, 0.218, navy)
    k.box(w / 2, 6.612, 0.192, w + 0.173, 0.089, 0.593, 'metal:#a7a396')
  })
  along(k, bay[2], bay[3], (w) => fins(k, w))
  along(k, bay[3], bay[4], (w) => fins(k, w))
  const outline: Vec2[] = [turn, ...bay, [36.6, -13.57], left]
  deck(k, outline, 0.094, 'matte:#696863')
  deck(k, outline, 3.41, 'matte:#696863')
  deck(k, outline, 3.182, grey, true)
  const cap = outline.filter((_, i) => i !== 1 && i !== 2)
  deck(k, cap, high - 0.017, 'metal:#8b8a87')
  deck(k, cap, high - 0.294, grey, true)
  // Close the return in front of the old office eaves. The shell and
  // the new entrance meet at different angles behind the upper glass.
  k.box(28.036, 3.43, -14.174, 13.069, 7.067, 0.171, grey)
  k.box(34.572, 3.43, -17.09, 0.181, 7.059, 6.034, grey)
  k.at(34.461, 0, -19.816, -Math.PI / 2, () => {
    for (const y of [0.116, 3.491]) {
      panel(k, 2.687, y + 1.288, 0.017, 5.374, 2.576, 'glass:#69777c')
      for (let i = 0; i <= 5; i++) k.box(i * 1.074, y + 1.287, 0.041, 0.063, 2.587, 0.103, frame)
    }
  })
  k.box(29.717, 0.096, -18.226, 2.974, 0.042, 1.679, 'matte:#423e39')
  k.at(25.156, 0.095, -14.804, Math.PI, () => lounge(k, 2.621, 'matte:#54646c'))
  k.box(29.451, 3.122, -16.587, 2.318, 0.058, 0.625, 'light:#f8f3e8')
  for (const x of [26.364, 30.443]) k.box(x, 6.905, -16.272, 0.648, 0.053, 2.436, 'light:#fff8e8')
}

// Two banks of white bench desks flank the aisle. The near desks
// carry the clear divider, freestanding screens and black wheeled chairs.
function bench(k: Kit, left: boolean, near: boolean) {
  const paint = 'metal:#e0e0da',
    black = 'matte:#27272b'
  k.box(0, 0.725, 0, 4.604, 0.061, 1.611, paint)
  for (const x of [-2.244, 0.288, 2.244]) k.box(x, 0.344, 0, 0.097, 0.696, 1.583, paint)
  k.box(left ? 1.121 : -1.121, 0.317, 0.224, 0.444, 0.633, 0.679, paint)
  panel(k, 0, 1.029, 0.016, 4.491, 0.552, 'plateGlass:#9baeb1')
  for (const x of [-1.516, 0, 1.516]) {
    k.box(x, 0.908, 0.183, 0.056, 0.319, 0.062, black)
    k.box(x, 1.137, 0.181, 0.811, 0.472, 0.049, black, 0, left ? -0.128 : 0.154)
    if (near) {
      k.box(x, 0.776, 0.533, 0.39, 0.035, 0.158, black)
      k.box(x, 0.775, 0.175, 0.33, 0.037, 0.171, black)
    }
  }
  const x = left ? 1.27 : -1.27
  k.box(x, 0.447, 1.185, 0.525, 0.104, 0.551, black)
  k.box(x, 0.797, 1.434, 0.552, 0.724, 0.081, black, -0.113)
  k.cyl(x, 0.218, 1.174, 0.061, 0.061, 0.373, frame, 5)
  for (const s of [-1, 1]) k.box(x, 0.074, 1.196, 0.714, 0.071, 0.063, black, 0, 0.72 * s)
}

export function desks(k: Kit) {
  const wing: Vec2[] = [
    [0.169, -1.571],
    [13.709, -1.571],
    [13.716, -13.649],
    [13.416, -32.821],
    [0.196, -32.821],
  ]
  deck(k, wing, 0.003, 'matte:#585457')
  deck(k, wing, 2.781, grey, true)
  k.box(13.548, 1.328, -7.607, 0.203, 2.825, 12.263, grey)
  k.box(6.884, 1.327, -1.625, 13.018, 2.829, 0.123, grey)
  k.box(6.853, 1.333, -32.624, 12.981, 2.828, 0.108, grey)
  k.at(0.287, 0, -1.487, 0, () => ceiling(k, 13.075, 31.112, 6, 13))
  k.at(4.019, 0.027, -32.483, 0, () => glazing(k, 6.193, 2.644, 6, clear, frame))
  panel(k, 7.057, 1.417, -32.553, 5.963, 2.369, 'glass:#868678')
  for (let j = 0; j < 6; j++) {
    const z = -9.053 - j * 4.061
    k.at(3.51, 0, z, 0, () => bench(k, true, j < 2))
    if (j) k.at(10.413, 0, z, 0, () => bench(k, false, j < 3))
  }
  for (const [x, z] of [
    [9.218, -9.229],
    [8.665, -10.429],
    [10.328, -10.429],
    [9.219, -11.061],
  ]) {
    k.box(x, 0.009, z, 1.069, 0.014, 0.589, 'matte:#827e81')
  }
}
