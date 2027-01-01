import type { Kit } from '../kit'
import { panel, windowGlass } from '../wallPanel'
import { masonry } from './ansteyOutbuildings'
import { pitched, sheet, type P3 } from './placeParts'
import { house, wing, returns } from './places/plans/oldHouse'

const red = 'brick:#b6ada1:#ad9780:1'
const patch = 'stock:#e7bf96:#ad9983:0.81'
const cap = 'honedStone:#968a72'
const tiles = 'agedClay:#594638'
const iron = 'metal:#514e47'
const eaves = 4.778
const ridge = 7.974

// Small, dark mullions and leads in the old range. The 1924 wing has
// white casements with much larger rectangular lights.
function casement(k: Kit, x: number, y: number, w: number, h: number, lights = 3, white = false) {
  const frame = white ? '#e6e2d9' : '#51473f'
  const bars = white ? '#d2cec3' : '#766d60'
  const width = (w - 0.075) / lights
  windowGlass(k, x, y, 0.013, w, h, Math.round(x * 13), y < 2, white ? 'glass:#7c8480' : 'glass:#68746f')
  for (let j = 0; j <= lights; j++) k.box(x + (j - lights / 2) * width, y, 0.034, 0.075, h, 0.07, frame)
  for (let j = 0; j < lights; j++)
    panel(k, x + (j - (lights - 1) / 2) * width, y, 0.027, white ? 0.024 : 0.015, h, bars)
  const n = white ? 3 : 5
  for (let j = 1; j < n; j++) panel(k, x, y + (j / n - 0.5) * h, 0.026, w, white ? 0.024 : 0.014, bars)
  for (const s of [-1, 1]) k.box(x, y + s * (h / 2 - 0.036), 0.037, w, 0.072, 0.073, frame)
  k.box(x, y - h / 2 - 0.026, 0.049, w + 0.08, 0.059, 0.135, white ? '#e3e1d5' : '#877765')
  if (white) return
  const top = y + h / 2 + 0.089
  k.box(x, top, 0.025, w + 0.16, 0.156, 0.074, 'brick:#ae7252')
  if (y > 2) {
    // Projecting label with short turned-down stops over the upper lights.
    k.box(x, top + 0.082, 0.039, w + 0.245, 0.068, 0.102, 'brick:#9e684c')
    for (const s of [-1, 1])
      k.box(x + s * (w / 2 + 0.09), top - 0.084, 0.041, 0.074, 0.351, 0.105, 'brick:#955f43')
  }
}

// Stepped parapets on both ends of the range and on each rear gable.
// Local x follows the gable and z points away from the house.
function parapet(k: Kit, half: number, top: number, steps: number, shoulder: number) {
  const rise = (top - eaves) / steps
  const run = (half - shoulder) / steps
  for (let j = 0; j < steps; j++) {
    const width = 2 * (half - run * j)
    const y = eaves + j * rise
    k.box(0, y + rise / 2, -0.115, width, rise, 0.286, red)
    for (const s of [-1, 1]) {
      const x = (s * (width - run)) / 2
      k.box(x, y + rise, -0.112, run + 0.062, 0.119, 0.374, j % 3 ? cap : 'honedStone:#887d68')
      k.box(x, y + rise - 0.107, -0.116, run + 0.036, 0.094, 0.321, 'brick:#af947a')
    }
  }
  if (shoulder < 0.4) k.box(0, top + 0.057, -0.12, 2 * shoulder + 0.083, 0.15, 0.356, cap)
}

function flue(k: Kit, pots: number, top: number) {
  const ledge = top - 1.368
  k.box(0, (ledge + 7.31) / 2, -0.227, 1.185, ledge - 7.31, 0.502, red)
  k.box(0, (ledge + top) / 2, -0.225, 1.178, top - ledge, 0.342, red)
  for (const s of [-1, 1]) k.box(s * 0.329, (ledge + top) / 2, -0.222, 0.529, top - ledge, 0.531, red)
  for (const y of [ledge, top - 0.105]) k.box(0, y, -0.228, 1.266, 0.129, 0.624, 'brick:#af957d')
  k.box(0, top, -0.228, 1.314, 0.114, 0.654, cap)
  // Sloping brick surround to the little lozenge below the flue.
  for (const s of [-1, 1])
    for (const t of [-1, 1])
      k.rod(0, 7.883 + s * 0.307, 0.054, 0.23 * t, 7.883, 0.054, 0.054, 'brick:#a76142', 4)
  for (let j = 0; j < pots; j++) {
    const x = (j - (pots - 1) / 2) * 0.562
    k.rod(x, top, -0.224, x, top + 0.357, -0.224, 0.132, '#b4795b', 7)
    k.rod(x, top + 0.306, -0.224, x, top + 0.38, -0.224, 0.168, '#8c563c', 7)
    if (pots > 1) k.rod(x, top + 0.408, -0.224, x, top + 0.466, -0.224, 0.171, iron, 7)
  }
}

function end(k: Kit, east: boolean) {
  const half = (house[3] - house[2]) / 2
  parapet(k, half, 8.233, 6, 0.59)
  flue(k, east ? 1 : 2, east ? 9.922 : 9.864)
  if (!east) return
  for (const y of [2.229, 4.753]) k.box(0, y, 0.022, half * 2, 0.098, 0.131, cap)
  for (const s of [-1, 1]) {
    casement(k, s * 1.61, 3.646, 0.794, 0.791, 2)
    k.box(0.696 * s, 6.446, 0.067, 0.632, 0.051, 0.081, iron)
    // Two opposed S-shaped iron ties at the upper band.
    const tie = [
      [-0.296, -0.097],
      [-0.241, -0.214],
      [-0.095, -0.249],
      [-0.006, -0.128],
      [0.046, 0.177],
      [0.137, 0.262],
      [0.252, 0.217],
      [0.286, 0.12],
    ]
    for (let j = 1; j < tie.length; j++) {
      const [u, v] = tie[j - 1],
        [x, y] = tie[j]
      k.rod(s * (2.081 - u), 4.826 + v, 0.112, s * (2.081 - x), 4.826 + y, 0.112, 0.034, iron, 5)
    }
  }
}

function oldRange(k: Kit) {
  const [l, r, b, f] = house
  const mid = (b + f) / 2
  masonry(k, house, eaves, red)
  k.at((l + r) / 2, 0, mid, 0, () =>
    pitched(k, {
      w: (r - l) / 2 - 0.145,
      d: (f - b) / 2,
      eaves,
      ridge,
      wall: red,
      finish: tiles,
      over: 0.106,
      verge: 0,
      trim: iron,
    })
  )
  k.at(r, 0, mid, Math.PI / 2, () => end(k, true))
  k.at(l, 0, mid, -Math.PI / 2, () => end(k, false))
  k.at(0, 0, b, Math.PI, () => {
    const half = (l + r) / 2
    k.box(-half, 2.232, 0.031, r - l, 0.111, 0.116, cap)
    k.box(-half, 2.146, 0.021, r - l, 0.079, 0.078, 'brick:#b37753')
    panel(k, -15.156, 0.444, 0.007, 1.83, 0.897, patch)
    // The darker repair under the middle light feathers into the older bond.
    const worn = 'brick:#988775:#97867a:1'
    panel(k, -18.687, 0.489, 0.007, 1.023, 0.445, worn)
    panel(k, -18.637, 0.746, 0.007, 0.611, 0.069, worn)
    panel(k, -18.828, 0.225, 0.007, 0.808, 0.084, worn)
    for (const x of [15.113, 21.17]) casement(k, -x, 1.421, 1.457, 1.013)
    for (const x of [15.113, 18.136, 21.17]) casement(k, -x, 3.689, 1.467, 1.037)
    k.rod(-l - 0.062, 4.662, 0.201, -l - 0.062, 4.288, 0.105, 0.054, iron, 6)
  })
  k.at(0, 0, f, 0, () => {
    for (const y of [1.42, 3.686]) casement(k, 15.049, y, 1.451, 0.989)
  })
  // The east downpipe steps around the window on its way from the gutter.
  k.rod(r + 0.06, 4.681, b - 0.115, r + 0.06, 4.118, b + 0.461, 0.054, iron, 6)
  k.rod(r + 0.06, 4.118, b + 0.461, r + 0.06, 0.087, b + 0.461, 0.054, iron, 6)
  for (const bounds of returns) {
    const [x1, x2, , z] = bounds,
      w = (x2 - x1) / 2
    masonry(k, bounds, eaves, red)
    k.at(x1 + w, 0, z, 0, () => {
      parapet(k, w, 6.489, 4, 0.122)
      casement(k, 0, 3.733, 1.09, 0.802, 2)
      casement(k, 0, 1.415, 1.237, 0.978, 2)
      for (const s of [-1, 1]) {
        const side: P3[] = [
          [s * w, eaves, -0.099],
          [s * w, eaves, -4.354],
          [0, 6.286, -4.354],
          [0, 6.286, -0.099],
        ]
        sheet(k, s > 0 ? side : side.reverse(), tiles)
      }
    })
  }
}

// The low wing is nearly vertical below the break. The white dormers
// stand clear of this face with cheeks and a shallow lead-covered hood.
function mansard(k: Kit) {
  const [l, r, b, f] = wing,
    mid = (b + f) / 2
  const low = 2.471,
    high = 5.092,
    top = 6.732
  const faded = 'brick:#bcaf9f:#ae9f8b:1'
  masonry(k, wing, low, faded)
  for (const s of [-1, 1]) {
    const z = s < 0 ? b - 0.114 : f + 0.114,
      knee = mid + s * 1.778
    const x1 = s < 0 ? r : l - 0.043,
      x2 = s < 0 ? l - 0.043 : r
    sheet(
      k,
      [
        [x1, low, z],
        [x2, low, z],
        [x2, high, knee],
        [x1, high, knee],
      ],
      tiles
    )
    sheet(
      k,
      [
        [x1, high, knee],
        [x2, high, knee],
        [x2, top, mid],
        [x1, top, mid],
      ],
      tiles
    )
    k.box((l + r) / 2, low - 0.055, z, r - l, 0.113, 0.26, iron)
    k.box((l + r) / 2, high - 0.035, knee, r - l, 0.091, 0.107, '#524639')
  }
  sheet(
    k,
    [
      [l, low, b - 0.114],
      [l, low, f + 0.114],
      [l, high, mid + 1.778],
      [l, top, mid],
      [l, high, mid - 1.778],
    ],
    faded
  )
  k.box((l + r) / 2, top, mid, r - l, 0.11, 0.144, '#655344')
  k.at(0, 0, b, Math.PI, () => casement(k, -4.684, 1.337, 1.606, 1.052, 3, true))
  for (const x of [4.683, 8.988]) {
    const z = b + 0.137
    k.box(x, 3.804, z + 0.234, 1.785, 1.15, 0.468, 'agedClay:#664e3e')
    k.at(x, 0, z, Math.PI, () => casement(k, 0, 3.797, 1.738, 1.107, 3, true))
    sheet(
      k,
      [
        [x + 0.973, 4.401, z - 0.117],
        [x - 0.973, 4.401, z - 0.117],
        [x - 0.973, 4.526, z + 0.592],
        [x + 0.973, 4.526, z + 0.592],
      ],
      'metal:#817e79'
    )
    k.box(x, 4.378, z - 0.085, 1.928, 0.057, 0.083, 'metal:#938981')
    k.at(x, 0, f, 0, () => casement(k, 0, 1.322, 1.492, 1.024, 3, true))
  }

  k.box(7.216, 7.324, mid, 0.901, 2.932, 0.844, red)
  for (const y of [7.886, 8.784]) k.box(7.216, y, mid, 1.019, 0.082, 0.983, 'brick:#ab6f4e')
  k.rod(7.046, 8.781, mid - 0.226, 7.046, 9.154, mid - 0.226, 0.134, '#9c6241', 7)
  k.rod(7.046, 9.081, mid - 0.226, 7.046, 9.158, mid - 0.226, 0.168, '#714932', 7)
  for (const x of [l + 0.164, l + 1.343]) k.rod(x, 0.042, b - 0.093, x, low, b - 0.093, 0.061, iron, 6)
}

export function oldHouse(k: Kit) {
  oldRange(k)
  mansard(k)
}
