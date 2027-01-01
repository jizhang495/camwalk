import type { Kit } from '../../kit'
import { panel } from '../../wallPanel'
import { brickHead, rooflight, stack } from '../defrevilleParts'
import { coat } from '../homeFinish'
import { paintWall, type Hole } from '../homeFronts'
import type { Place } from '../placePainters'
import { along, glazed, houseDoor, pave, pitched, sheet } from '../placeParts'
import { at, yaw } from './plans/palamasHouse'

// Listed pair, Nos. 25–27 High Street, Chesterton. The recent daylight
// view shows the dark broken pediment back over the central door.
// https://www.bidwells.co.uk/properties/25-27-chesterton-high-street/237522/
const stock = 'stock:#fff9e9:#bcad91:0.54'
const brick = coat('gault:#d5be99:#c1b392:0.52')
const dress = coat('brick:#ba7a4b:#b8a488:0.57')
const putty = 'enamel:#515d64'
const dark = 'enamel:#404c50'
const grey = 'metal:#827e76'
const iron = 'metal:#383634'
const tile = 'plainClay:#93583f'
const lime = 'paintedStock:#efece4'
const width = 18.93
const centres = [3.19, 6.24, 9.52, 12.82, 16.07]

// Two-over-two sashes. The upper meeting rail stands forward and the
// lower sash has a thin glazing bar in place of a second mullion.
function sash(k: Kit, x: number, sill: number, w: number, h: number, frame = putty) {
  const mid = sill + h / 2
  for (const side of [-1, 1]) {
    const z = side > 0 ? 0.041 : 0.014
    const glass = side > 0 ? 'glass:#706f69' : 'glass:#4f5253'
    panel(k, x, mid + side * h * 0.25, z + 0.0125, w - 0.07, h * 0.5, glass)
    k.box(x, mid + side * h * 0.25, z + 0.024, 0.023, h * 0.5, 0.022, frame)
    k.box(x + side * (w / 2 - 0.042), mid, 0.056, 0.086, h, 0.117, frame)
    k.box(x, mid + side * (h / 2 - 0.042), 0.054, w, 0.087, 0.121, frame)
  }
  k.box(x, mid, 0.083, w - 0.03, 0.061, 0.091, frame)
}

function entrance(k: Kit, x: number) {
  // Slender pilasters on square plinths. Above the projecting cornice
  // the raking mouldings break either side of the narrow opening.
  for (const side of [-1, 1]) {
    const u = x + side * 0.842
    k.box(u, 1.24, 0.082, 0.256, 2.395, 0.211, dark)
    k.box(u, 1.23, 0.175, 0.16, 1.93, 0.067, putty)
    for (const y of [0.186, 2.274]) k.box(u, y, 0.116, 0.319, 0.202, 0.286, putty)
    const angle = -side * 0.389
    for (const [dy, len, h, out] of [
      [0, 0.882, 0.16, 0.227],
      [0.071, 0.935, 0.05, 0.284],
      [0.126, 1.01, 0.047, 0.32],
    ])
      k.box(x + side * 0.691, 2.711 + dy, out * 0.5, len, h, out, dark, 0, 0, angle)
  }
  for (const [y, w, h, out] of [
    [2.413, 1.984, 0.137, 0.222],
    [2.508, 2.242, 0.066, 0.279],
    [2.574, 2.355, 0.069, 0.336],
  ])
    k.box(x, y, 0.5 * out, w, h, out, putty)
  k.box(x, 1.184, -0.212, 1.334, 2.382, 0.034, dark)
  for (const side of [-1, 1]) {
    k.box(x + side * 0.599, 1.216, -0.091, 0.105, 2.263, 0.275, putty)
    for (const y of [0.561, 1.538]) k.box(x + side * 0.211, y, -0.127, 0.341, 0.784, 0.026, putty)
  }
  k.box(x - 0.263, 1.078, -0.079, 0.261, 0.048, 0.049, 'metal:#b8ad94')
  k.box(x, 2.191, -0.038, 1.123, 0.293, 0.091, 'glass:#665f56')
  for (let j = -2; j <= 2; j++) k.box(x + j * 0.224, 2.183, 0.012, 0.021, 0.292, 0.041, dark)
  k.box(x + 0.504, 1.19, -0.063, 0.058, 0.205, 0.066, 'metal:#c4b69a')
  k.box(x + 1.198, 1.34, 0.079, 0.131, 0.226, 0.157, iron)
  k.box(x + 1.198, 1.366, 0.157, 0.093, 0.082, 0.015, '#798385')
}

function street(k: Kit) {
  const holes: Hole[] = centres.flatMap((x, i): Hole[] => [
    i === 1 || i === 2
      ? {
          kind: 'door',
          x,
          w: i === 1 ? 0.918 : 1.332,
          low: 0.023,
          top: i === 1 ? 2.13 : 2.36,
          deep: 0.221,
          lights: 0,
        }
      : { kind: 'window', x, w: 1.466, low: 0.718, top: 2.32, deep: 0.182, lights: 2 },
    { kind: 'window', x, w: 1.43, low: 3.285, top: 4.884, deep: 0.18, lights: 2 },
  ])
  paintWall(k, {
    w: width,
    base: -0.73,
    tops: [
      [0, 6.239],
      [width, 6.239],
    ],
    holes,
    paint: () => brick,
    sills: 'street',
  })
  for (const hole of holes) {
    const { x, w, low, top, deep } = hole
    if (hole.kind === 'window') {
      k.at(x, 0, -deep, 0, () => sash(k, 0, low, w, top - low))
      k.box(x, low - 0.027, -0.06, w + 0.086, 0.065, 0.269, grey)
    } else k.at(x, 0, -deep, 0, () => houseDoor(k, 0, 0.104, dark, putty, false))
    if (x !== centres[2] || low > 1) brickHead(k, x, top, w, dress)
  }
  entrance(k, centres[2])
  k.box(width / 2, 5.692, 0.032, width + 0.049, 0.127, 0.101, 'stock:#fff6df')
  for (const u of [0.28, width - 0.417]) k.cyl(u, 3.031, 0.074, 0.056, 0.057, 6.24, iron, 8)
}

// The lower slope carries the five lead cheeks. An independent narrow
// upper pitch continues over the dormers without cutting off their heads.
function mansard(k: Kit) {
  const depth = 6.112
  for (const rear of [false, true])
    k.at(rear ? width : 0, 0, rear ? -depth : 0, rear ? Math.PI : 0, () => {
      for (const [bottom, top, z0, z1] of [
        [6.09, 8.445, 0.09, -1.16],
        [8.445, 9.37, -1.16, -depth / 2],
      ]) {
        sheet(
          k,
          [
            [-0.086, bottom, z0],
            [width + 0.086, bottom, z0],
            [width + 0.086, top, z1],
            [-0.086, top, z1],
          ],
          tile
        )
        for (const u of [0, width]) k.rod(u, bottom, z0, u, top, z1, 0.064, 'agedClay:#81533d', 7)
      }
      k.box(width / 2, 6.118, 0.108, width + 0.248, 0.096, 0.166, iron)
      for (const u of rear ? [6.24, 9.92, 13.41, 16.86] : centres) {
        k.box(u, 7.477, -0.757, 1.316, 1.796, 1.108, grey)
        k.box(u, 8.365, -0.751, 1.387, 0.089, 1.219, grey)
        k.box(u, 6.902, -0.199, 1.427, 0.084, 0.192, grey)
        k.at(u, 0, -0.195, 0, () => {
          if (rear) glazed(k, 0, 7.11, 1.104, 0.943, { frame: putty, lights: 2, sill: '' })
          else sash(k, 0, 6.936, 1.144, 1.326)
        })
      }
    })
  k.rod(-0.087, 9.399, -depth / 2, width + 0.087, 9.399, -depth / 2, 0.101, 'agedClay:#995d44', 7)
  // The oblique Green Court view places the stacks against the ends of
  // the ridge. The inset in the frontal photograph is perspective.
  for (const u of [0.427, width - 0.427])
    stack(k, {
      u: [u - 0.386, u + 0.386],
      v: [2.408, 3.733],
      foot: 8.061,
      top: 10.029,
      brick,
      pots: 2,
      high: 0.492,
      flare: 0.067,
      tint: '#cfba95',
    })
}

function end(k: Kit) {
  sheet(
    k,
    [
      [-3.056, 6.16, 0],
      [3.056, 6.16, 0],
      [1.896, 8.44, 0],
      [0, 9.37, 0],
      [-1.896, 8.44, 0],
    ],
    stock
  )
  k.box(0, 2.722, -0.117, 6.112, 6.932, 0.234, stock)
}

// Rear elevations from the same listing. The white-painted return
// terminates before the lower buff range with its bank of roof lights.
function court(k: Kit) {
  k.at(11.91, 0, -6.112, Math.PI, () => {
    for (const u of [2.2, 5.85, 9.436]) {
      glazed(k, u, 3.608, 1.91, 0.909, { lights: 3, frame: putty })
      glazed(k, u, 0.259, 2.016, 2.134, { lights: 3, transom: 0.71, frame: dark })
    }
    houseDoor(k, 3.98, 0.086, dark, putty, false)
  })
  k.at(11.91, 0, -13.26, -Math.PI / 2, () => {
    // The back wall of the old wing is 7 m behind the back of the house.
    k.box(3.59, 2.722, -3.51, 7.18, 6.911, 7.02, lime)
    for (const u of [1.414, 5.725]) sash(k, u, 3.174, 1.371, 1.671)
    sash(k, 1.42, 0.783, 1.262, 1.643)
    glazed(k, 4.084, 0.083, 2.57, 2.298, { frame: putty, lights: 2, sill: '' })
    k.box(4.084, 2.583, 0.55, 3.18, 0.081, 1.166, 'glass:#a4a197')
    for (const u of [2.62, 5.55]) k.rod(u, 2.97, 0, u, 2.629, 1.019, 0.019, grey)
    for (const u of [2.491, 5.699]) {
      k.box(u, 1.736, 0.094, 0.141, 0.27, 0.19, iron)
      k.box(u, 1.71, 0.195, 0.115, 0.149, 0.018, '#d5c5aa')
    }
    k.cyl(7.089, 3.028, 0.079, 0.053, 0.053, 6.24, iron, 8)
    k.at(3.59, 0, -3.51, 0, () =>
      pitched(k, {
        w: 3.59,
        d: 3.51,
        eaves: 6.173,
        ridge: 8.903,
        wall: lime,
        finish: tile,
        trim: iron,
        over: 0.112,
        verge: 0.043,
      })
    )
    stack(k, {
      u: [2.411, 3.362],
      v: [3.92, 4.67],
      foot: 7.238,
      top: 9.149,
      brick,
      pots: 2,
      high: 0.472,
      flare: 0.071,
    })
    k.at(3.59, 0, -7.02, Math.PI, () => {
      for (const u of [-1.969, 1.74]) for (const y of [0.852, 3.481]) sash(k, u, y, 1.081, 1.586)
    })
  })
  k.at(12.974, 0, -23.91, -Math.PI / 2, () => {
    const w = 10.651
    k.box(w / 2, 1.815, -2.978, w, 5.011, 5.956, stock)
    k.at(w / 2, 0, -2.978, 0, () =>
      pitched(k, {
        w: w / 2,
        d: 2.978,
        eaves: 4.323,
        ridge: 5.979,
        wall: stock,
        finish: 'slate:#656669',
        trim: iron,
        over: 0.119,
      })
    )
    for (const u of [1.272, 3.914, 6.316, 9.153]) {
      glazed(k, u, 2.879, 1.049, 1.087, { frame: dark, lights: 1, sill: '' })
      rooflight(k, u, 5.131, 1.383, 0, 0.5075, 1.133, 1.303)
    }
    for (const u of [2.32, 7.154]) houseDoor(k, u, 0.095, dark, putty)
    for (const u of [3.575, 8.425]) glazed(k, u, 0.428, 1.062, 1.748, { frame: putty, lights: 1, sill: '' })
    k.at(w / 2, 0, -5.956, Math.PI, () => {
      for (const u of [-3.621, -0.44, 3.192]) glazed(k, u, 1.016, 1.374, 1.384, { frame: putty })
    })
  })
}

function pair(k: Kit) {
  const [x, z] = at(0, 0)
  k.at(x, 0, z, yaw, () => {
    k.box(width / 2, 2.73, -3.191, width - 0.281, 6.931, 5.842, stock)
    k.box(5.948, 2.742, -6.061, 11.896, 6.929, 0.109, lime)
    k.at(0, 0, -3.056, -Math.PI / 2, () => end(k))
    k.at(width, 0, -3.056, Math.PI / 2, () => {
      end(k)
      // Dark attic opening and plain plaster return beside No. 29a.
      k.box(0, 2.517, 0.007, 6.081, 6.226, 0.027, 'render:#c4bbad')
      glazed(k, -1.336, 6.459, 1.038, 1.074, { frame: dark, lights: 1, transom: 0.5, sill: '' })
    })
    street(k)
    mansard(k)
    court(k)
  })
}

export default {
  homes: { w221605124: pair },
  paint(k) {
    pave(
      k,
      [
        at(0.07, -6.09),
        at(11.94, -6.09),
        at(11.94, -13.24),
        at(12.98, -13.24),
        at(12.98, -23.84),
        at(0.07, -23.84),
      ],
      -0.017,
      'aggregate:#a38d77'
    )
    const bed = [at(4.24, -19.18), at(7.21, -19.18), at(7.21, -14.93), at(4.24, -14.93)]
    pave(k, bed, -0.006, 'aggregate:#614939')
    along(k, [...bed, bed[0]], 2, (w) => k.box(0, 0.053, 0, w + 0.045, 0.17, 0.106, 'weatheredOak:#76543c'))
  },
} satisfies Place
