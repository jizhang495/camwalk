import type { Kit } from '../kit'
import { panel, windowGlass } from '../wallPanel'
import { masonry } from './ansteyOutbuildings'
import { glazed, pitched, sheet, type P3 } from './placeParts'
import { bays, frontage, rear } from './places/plans/whitlocks'
import type { Range } from './places/plans/ansteyFarm'

const brick = 'stock:#fff5d9:#c4af8d:0.52'
const dark = 'enamel:#5b3730'
const trim = 'metal:#494546'
const roof = 'agedClay:#675e51'
const lead = 'metal:#bab4a7'
const glass = 'glass:#838982'

// A small run of ordinary flats occupies each bay. The occasional
// long light on the front has a projecting Juliet rail.
function light(k: Kit, x: number, y: number, w: number, h: number, seed: number, balcony = false) {
  const panes = w < 0.916 ? 1 : 2
  windowGlass(k, x, y + h / 2, 0.026, w, h, seed, y < 2, seed % 3 ? 'glass:#65706e' : 'glass:#6d7380')
  const top = y + h
  for (let i = 0; i <= panes; i++)
    k.box(x + (w - 0.057) * (i / panes - 0.5), y + h / 2, 0.041, 0.062, h, 0.071, dark)
  for (const v of [y, top, top - 0.346]) k.box(x, v, 0.043, w, 0.062, 0.074, dark)
  if (w > 1.01) panel(k, x, top - 0.166, 0.086, w - 0.075, 0.267, 'glass:#a29585')
  k.box(x, y - 0.056, 0.064, w + 0.113, 0.061, 0.157, trim)
  if (!balcony) return
  panel(k, x, y + 0.471, 0.261, w + 0.26, 0.962, 'plateGlass:#7a887c')
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 + 0.177), y + 0.496, 0.276, 0.044, 1.098, 0.057, trim)
    k.box(x + s * (w / 2 + 0.177), y + 0.991, 0.119, 0.048, 0.053, 0.338, trim)
  }
  for (const v of [-0.034, 1.002]) k.box(x, y + v, 0.265, w + 0.417, 0.052, 0.074, trim)
}

function dormer(k: Kit, x: number, y: number, z: number, width: number) {
  const h = 1.463
  k.at(x, y, z, 0, () => {
    k.box(0, h / 2, -1.483, width, h, 2.966, lead)
    glazed(k, 0, 0.076, width - 0.221, h - 0.148, { frame: dark, lights: 3, glass, sill: trim })
    k.box(0, h, -1.373, width + 0.129, 0.088, 2.962, 'metal:#b5ac9e')
    for (const s of [-1, 1]) k.box(s * (width / 2 - 0.048), h / 2, 0.044, 0.096, h, 0.11, lead)
  })
}

// The glazed wings either side of the burgundy doors look into a
// shallow vestibule. Keep the outer door shut and the apartments private.
function entrance(k: Kit, [l, r, b, f]: Range, main: boolean) {
  const x = (l + r) / 2,
    w = r - l,
    d = f - b
  k.at(x, 0, f, 0, () => {
    const opening = w - 0.802
    k.box(0, 0.17, -d / 2, w, 0.397, d, 'honedStone:#928579')
    k.box(0, 2.993, -d / 2, w, 0.312, d, brick)
    k.box(0, 5.604, -d / 2, w, 0.279, d, brick)
    for (const s of [-1, 1]) k.box(s * (w / 2 - 0.205), 2.748, -d / 2, 0.41, 5.914, d, brick)
    // Floor mat, inner lining, door controls and notices behind the glass.
    panel(k, 0, 1.526, -d + 0.009, opening, 2.627, 'plaster:#dbcfb4')
    k.box(0, 0.383, -d / 2, opening - 0.151, 0.035, d - 0.033, '#49443d')
    k.box(0, 2.815, -d / 2, opening, 0.056, d, '#746756')
    k.box(-opening / 2 + 0.304, 1.579, -d + 0.082, 0.446, 0.692, 0.047, '#3b302a')
    for (const s of [-1, 1])
      panel(k, -opening / 2 + 0.311 + 0.092 * s, 1.619, -d + 0.112, 0.161, 0.31, '#d8d2ba')
    for (const s of [-1, 1]) {
      const side = (opening - 1.063) / 2,
        u = (s * (1.063 + side)) / 2
      panel(k, u, 1.59, 0.016, side, 2.371, 'plateGlass:#aabbb0')
      for (const v of [0.525, 1.012, 1.705, 2.327, 2.791]) k.box(u, v, 0.049, side, 0.063, 0.072, dark)
      for (const a of [0.536, opening / 2]) k.box(a * s, 1.567, 0.047, 0.063, 2.494, 0.084, dark)
    }
    k.box(0, 1.425, 0.026, 1.031, 2.178, 0.087, '#522927')
    k.box(-0.336, 1.463, 0.092, 0.042, 0.813, 0.071, 'metal:#c2b9a3')
    panel(k, 0, 2.655, 0.027, 1.039, 0.264, 'glass:#474a46')
    k.box(-w / 2 + 0.262, 1.542, 0.052, 0.136, 0.367, 0.094, 'metal:#706c63')
    for (let n = 0; n < 4; n++) panel(k, -w / 2 + 0.26, 1.457 + n * 0.041, 0.104, 0.082, 0.018, '#cfcabb')
    if (main)
      k.sign(-opening / 2 + 0.363, 1.975, 0.096, 0.519, 0.193, 'FLATS', '#493c33', '#f7ecd8', 0, {
        border: false,
        height: 0.67,
      })

    // Full-height brown frame and white stair guard above each canopy.
    panel(k, 0, 4.286, -d + 0.01, opening, 2.339, 'plaster:#e0d5bd')
    k.box(0, 5.385, -d / 2, opening - 0.09, 0.036, d - 0.058, '#efece0')
    k.box(0, 5.349, -d / 2, 0.318, 0.046, 0.189, '#e0ddca')
    k.box(0, 3.154, -d / 2, opening, 0.112, d, '#7b6759')
    k.box(0, 4.03, -0.168, opening, 0.047, 0.063, '#eee5d0')
    const bars = main ? 18 : 12
    for (let j = 0; j <= bars; j++)
      k.box(opening * (j / bars - 0.5), 3.621, -0.18, 0.022, 0.833, 0.028, '#e2ddcb')
    panel(k, 0, 4.318, 0.013, opening, 2.283, 'plateGlass:#b9cdc9')
    for (const q of [-0.5, -0.178, 0.178, 0.5]) k.box(q * opening, 4.302, 0.033, 0.071, 2.317, 0.076, dark)
    for (const h of [3.171, 5.061, 5.465]) k.box(0, h, 0.032, opening, 0.074, 0.073, dark)
    for (const h of [3.812, 4.331]) k.box(0, h, 0.03, opening * 0.366, 0.064, 0.067, dark)
  })
}

function mailboxes(k: Kit) {
  const x = 20.824
  k.box(x, 1.489, 0.051, 1.937, 0.794, 0.116, 'enamel:#dfdac4')
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 5; j++) {
      const u = x + (i - 1.5) * 0.473,
        y = 1.489 + (j - 2) * 0.151
      panel(k, u, y, 0.112, 0.448, 0.125, 'enamel:#e3dfd1')
      panel(k, u, y + 0.012, 0.117, 0.321, 0.024, '#685f52')
    }
  k.box(22.411, 1.903, 0.024, 0.826, 0.338, 0.055, '#3c5261')
  for (const y of [1.881, 1.957]) panel(k, 22.353, y, 0.054, 0.489, 0.028, '#c0beb4')
}

function street(k: Kit) {
  const [l, r, b, f] = frontage
  masonry(k, frontage, 5.803, brick)
  bays.forEach((bay, i) => entrance(k, bay, i === 1))
  k.at(0, 0, f, 0, () => {
    for (const [i, x] of [0.131, 2.514, 8.715, 10.591, 12.444, 14.324].entries()) {
      const narrow = [0, 3, 4].includes(i)
      light(k, x, narrow ? 0.927 : 0.29, narrow ? 0.616 : 1.217, narrow ? 1.305 : 2.233, 53 + i)
      light(k, x, narrow ? 3.532 : 2.816, narrow ? 0.616 : 1.217, narrow ? 1.301 : 2.189, 81 + i, !narrow)
    }
    light(k, 20.854, 3.301, 1.243, 1.48, 27)
    mailboxes(k)
    for (const x of [l + 0.272, 4.384, 15.883, r - 0.318])
      k.rod(x, 0.08, 0.096, x, 5.811, 0.096, 0.053, trim, 6)
  })
  // A deep soffit and front pitch turn the corner above the entrance.
  const left = l - 0.478,
    right = r + 1.464,
    front = f + 1.117,
    low = 5.863,
    high = 9.657
  const span = right - left
  const peak: P3 = [right - 5.683, high, -9.258]
  const far: P3 = [left, high, -9.258]
  const end: P3 = [right, low, front]
  sheet(k, [[left, low, front], end, peak, far], roof)
  sheet(k, [[left, low, b - 0.483], [left, low, front], far], brick)
  sheet(k, [[right, low, b - 0.483], [left, low, b - 0.483], far, peak], roof)
  sheet(k, [end, [right, low, b - 0.483], peak], roof)
  k.box(
    (right + left) / 2,
    low - 0.079,
    (b + front - 0.483) / 2,
    right - left,
    0.173,
    front - b + 0.483,
    '#b9a489'
  )
  k.box((right + left) / 2, low - 0.014, front, span, 0.115, 0.133, trim)
  for (let i = 0; i < 30; i++)
    k.box(left + (span * (i + 0.5)) / 30, low + 0.088, front + 0.013, 0.026, 0.257, 0.048, 'metal:#b0a995')
  k.box((right + left) / 2, low + 0.214, front + 0.018, span, 0.026, 0.026, 'metal:#ada89f')
  for (const x of [2.933, 7.907, 15.092, 20.227]) dormer(k, x, 6.282, -3.065, 2.327)
  for (const x of [2.93, 12.019]) k.box(x, 9.559, -8.972, 0.674, 1.253, 0.898, brick)
  for (const y of [1.011, 3.624])
    k.at(0, 0, b, Math.PI, () => {
      for (const x of [1.157, 4.091, 6.616]) light(k, -x, y, 1.428, 1.362, Math.round(x * 5))
    })
}

function sideWing(k: Kit) {
  const [l, r, b, f] = rear
  masonry(k, rear, 6.136, brick)
  const half = (r - l) / 2
  const nose = -8.656
  k.at((l + r) / 2, 0, (b + nose) / 2, Math.PI / 2, () =>
    pitched(k, {
      w: (nose - b) / 2,
      d: half,
      eaves: 6.14,
      ridge: 11.116,
      wall: brick,
      finish: roof,
      over: 0.791,
      verge: 0.239,
      trim,
    })
  )
  k.at((l + r) / 2, 0, nose + 0.266, 0, () => {
    sheet(
      k,
      [
        [-2.565, 9.532, 0],
        [2.565, 9.532, 0],
        [0, 11.068, 0],
      ],
      'glass:#6e665d'
    )
    for (const s of [-1, 1]) {
      k.box(s * 0.917, 9.989, 0.015, 0.086, 0.852, 0.083, trim)
      k.rod(0, 11.068, 0.067, s * 2.565, 9.532, 0.067, 0.068, '#a59778', 5)
      k.rod(0, 10.899, 0.072, s * 2.226, 9.532, 0.072, 0.039, dark, 5)
    }
  })
  for (const s of [-1, 1])
    k.at(s < 0 ? l : r, 0, 0, (s * Math.PI) / 2, () => {
      for (let i = 0; i < 9; i++) {
        const x = s * (13.312 + 4.914 * i)
        dormer(k, x, 6.998, -1.405, 2.375)
        light(k, x, 3.175, 1.786, 2.145, 31 + i, true)
        light(k, x + 1.745, 3.547, 0.693, 1.411, 67 + i)
        if (s < 0 || i < 4) {
          light(k, x, 0.591, 1.781, 1.796, 71 + i)
          light(k, x + 1.745, 0.969, 0.671, 1.406, 67 + i)
        } else {
          // Screen the private undercroft. A service road runs outside.
          panel(k, x + 0.186, 1.339, 0.011, 4.311, 2.897, '#343332')
          for (let j = 0; j < 15; j++)
            k.box(x + 0.186, 0.264 + j * 0.162, 0.054, 4.351, 0.058, 0.091, 'metal:#645d51')
        }
      }
    })
  for (const x of [l + 1.446, r - 1.446]) k.box(x, 2.546, b - 0.032, 0.302, 5.572, 0.164, brick)
  k.at((l + r) / 2, 0, b, Math.PI, () => {
    for (const y of [1.119, 3.584])
      for (const x of [-4.74, -1.674, 1.674, 4.74]) light(k, x, y, 1.512, 1.551, Math.round(y + x * 19))
  })
}

export function whitlocks(k: Kit) {
  street(k)
  sideWing(k)
}
