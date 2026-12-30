import type { Kit } from './kit'
import { buildingLevel } from './foundations'
import { panel, windowGlass } from './wallPanel'
import { sashWindow } from './blocks/sashWindow'
import { taperedRoom } from './blocks/benetCounters'
import { bistro } from './blocks/displayJoinery'
import { masonry, opening, sheet } from './blocks/botolphMasonry'

// w134521110. The separate Tap and restaurant doors follow the wall axes in
// BenetStreet. Smb1001's 17 Sep 2022 view (benet/friar.jpg) shows the corner.
// Cmglee's view from the Eagle (benet/sign.jpg) shows the lane roof and dormer.
const lime = 'render:#f6f4ef',
  infill = 'render:#f0efed',
  white = '#f5f0df'
const frame = '#322e2b',
  ink = '#27252a',
  iron = 'metal:#353331',
  brass = 'metal:#be9254'
const clay = 'plainClay:#b08a77',
  amber = '#b88952'
const sides = [-1, 1]
type Point = [number, number, number]

function upper(k: Kit, w: number, face: 'gable' | 'lane' | 'restaurant') {
  const lane = face !== 'gable'
  const restaurant = face === 'restaurant'
  const eaves = restaurant ? 9 : 9.06
  // The restaurant threshold is downhill. The shop head and floor rail in
  // the Eagle view continue horizontally across both measured footprints.
  const lift = restaurant ? buildingLevel('w134521110') - buildingLevel('w134521108') : 0
  // Shallow panels of painted render with a projecting black bressummer.
  k.box(w / 2, (3.61 + eaves) / 2, 0.014, w, eaves - 3.61, 0.071, lime)
  k.box(w / 2, 6.563 + lift, 0.077, w + 0.072, 0.105, 0.18, ink)
  if (restaurant) {
    k.box(w / 2, 3.61 + lift, 0.15, w + 0.035, 0.105, 0.34, ink)
    k.box(w / 2, 3.61 + lift / 2, 0.145, w, lift + 0.014, 0.274, white)
    k.box(0, 6.304, 0.027, 0.107, 5.398, 0.074, lime)
  } else {
    k.box(w / 2, 3.61, 0.077, w + 0.072, 0.105, 0.18, ink)
    k.box(w / 2, 3.458, 0.097, w, 0.147, 0.245, white)
  }
  if (lane) k.box(w / 2, eaves - 0.027, 0.072, w + 0.044, 0.137, 0.322, iron)
  if (!restaurant) {
    const x = lane ? 0.018 : w - 0.018
    k.box(x, 6.334, 0.051, 0.089, 5.441, 0.159, ink)
    if (lane) k.box(x, 6.349, 0.109, 0.165, 0.305, 0.181, frame, -0.371)
  }
  for (const [low, high] of [
    [3.857 + lift, 6.444 + lift],
    [6.661 + lift, eaves - 0.135],
  ]) {
    const top = high > 8
    for (let i = 0; i < 5; i++) {
      const pitch = (w - 0.248) / 5
      const x = 0.124 + pitch * (i + 0.5)
      k.box(x, (low + high) / 2, 0.054, pitch - 0.082, high - low, 0.039, infill)
    }
    const y = (top ? 7.897 + lift / 2 : 5.183 + lift) + (lane ? 0 : 0.095)
    const centres = restaurant ? [0.731] : lane ? [0.302, 0.758] : [0.475]
    for (const centre of centres) {
      const x = w * centre
      // Keep the heads under each building's own surveyed gutter.
      const h = top ? 1.814 - lift : 1.923
      const span = lane ? 1.058 : 1.424
      k.box(x, y, 0.072, span + 0.184, h + 0.174, 0.024, frame)
      sashWindow(k, x, y, 0.085, span, h, 3, white)
      for (const s of sides) k.box(x + s * (span / 2 + 0.05), y, 0.112, 0.089, h + 0.174, 0.097, ink)
      k.box(x, y + h / 2 + 0.048, 0.108, span, 0.084, 0.101, ink)
      if (lane)
        for (const s of sides) {
          const u = x + s * 0.808
          k.box(u, y, 0.079, 0.491, h + 0.117, 0.064, frame)
          sashWindow(k, u, y, 0.112, 0.394, h, 1, white)
        }
      k.box(x, y - h / 2 - 0.054, 0.124, lane ? 2.21 : 1.62, 0.079, 0.169, iron)
      k.box(x, low + 0.194, 0.084, lane ? 2.184 : 1.557, 0.324, 0.055, lime)
    }
  }
}

function atticLight(k: Kit, x: number, y: number, z: number, w: number, h: number) {
  k.box(x, y, z, w + 0.17, h + 0.145, 0.105, ink)
  windowGlass(k, x, y, z + 0.057, w, h, 4, false, 'glass:#788595')
  for (let i = -2; i <= 2; i++)
    k.box(x + (i * w) / 4, y, z + 0.071, i === 0 ? 0.063 : 0.03, h + 0.044, 0.036, white)
  for (let i = 0; i <= 3; i++) k.box(x, y + (i / 3 - 0.5) * h, z + 0.092, w, 0.03, 0.039, white)
}

function gableRoof(k: Kit, w: number) {
  const top: Point = [w / 2, 11.78, 0.052],
    rear: Point = [3.344, 11.78, -7.935]
  k.tri([0, 9.028, 0.052], [w, 9.028, 0.052], top, lime)
  // Project the rear corners of the same footprint into the gable frame.
  // The tile rows run along the ridge, rising from each surveyed eave.
  const end: Point[] = [
    [-0.588, 9.06, -8.047],
    [7.276, 9.06, -7.823],
  ]
  for (const i of [0, 1]) {
    const front: Point = [i * w, 9.06, 0.052]
    k.tri(front, top, rear, clay, [
      [0, 0],
      [0, 5.168],
      [7.988, 4.782],
    ])
    k.tri(front, rear, end[i], clay, [
      [0, 0],
      [7.988, 4.782],
      [0.052 - end[i][2], 0],
    ])
    k.rod(front[0], 9.06, 0.086, w / 2, 11.78, 0.086, 0.068, '#665042', 8)
  }
  k.tri(end[0], rear, end[1], lime)
  k.rod(...top, ...rear, 0.074, '#8e5840', 8)
  atticLight(k, w * 0.459, 10.113, 0.089, 1.461, 1.052)
}

function dormer(k: Kit, w: number) {
  const x = 0.668 * w
  // Dark upright cheeks set back from the gutter, with a tiled hood.
  k.box(x, 10.187, -1.713, 1.297, 0.918, 1.744, frame)
  atticLight(k, x, 10.18, -0.807, 1.113, 0.688)
  k.tri([x - 0.753, 10.627, -0.81], [x + 0.753, 10.627, -0.81], [x, 11.054, -0.81], frame)
  for (const s of sides) {
    const a: Point = [x + s * 0.806, 10.601, -0.72],
      b: Point = [x, 11.106, -0.72]
    const c: Point = [x, 11.106, -3.484],
      d: Point = [a[0], 10.601, -3.484]
    k.tri(a, b, c, clay, [
      [0, 0],
      [0, 0.953],
      [2.764, 0.953],
    ])
    k.tri(a, c, d, clay, [
      [0, 0],
      [2.764, 0.953],
      [2.764, 0],
    ])
  }
  const stack = w - 0.784
  k.box(stack, 11.652, -3.648, 0.915, 1.821, 0.941, 'brick:#b38a74')
  k.box(stack, 12.504, -3.648, 1.043, 0.174, 1.065, 'brick:#b69880')
  for (const s of sides)
    for (const t of sides)
      k.cyl(stack + s * 0.227, 12.769, -3.648 + t * 0.245, 0.114, 0.139, 0.427, '#996045', 8)
}

function barWindow(k: Kit, x: number, w: number, sill: number, panes: number, z = 0) {
  const top = 3.373,
    h = top - sill
  const middle = sill + h / 2
  const gable = panes === 5
  if (z) {
    for (const s of sides) k.box(x + s * w * 0.435, middle, z + 0.099, 0.112 * w, h, 0.018, '#705344')
  }
  for (const s of sides) k.box(x + (s * w) / 2, middle, z + 0.142, 0.109, h, z ? 0.14 : 0.224, frame)
  for (const y of [sill, top]) k.box(x, y, z + 0.161, w + 0.202, 0.093, z ? 0.15 : 0.254, frame)
  const counter = sill + h / (gable ? 5 : 4)
  if (!z) {
    // The painted bottom strip only fills the right-hand Bene’t Street light.
    if (gable && x > 4.47) k.box(x, sill + h / 10, 0.158, w, h / 5, 0.031, '#19171a')
    k.box(x, counter + 0.066, -0.151, w, 0.084, 0.524, 'weatheredOak:#ae7c4b')
    for (const side of sides) {
      const u = x + side * w * 0.381
      k.box(u, (counter + sill) / 2, -0.144, 0.038, counter - sill + 0.056, 0.049, iron)
      k.box(u, sill - 0.015, -0.025, 0.038, 0.056, 0.277, iron)
      k.rod(u, counter - 0.28, -0.127, u, counter + 0.019, -0.364, 0.017, iron, 6)
      if (!gable || x > 4.47) stool(k, x + side * w * 0.237, -0.715)
    }
  } else {
    for (const row of [0, 1]) {
      const y = row ? sill + h * 0.639 : counter + 0.069
      const n = Math.floor(w / (row ? 0.344 : 0.273))
      k.box(x, y, z + 0.129, w, row ? 0.027 : 0.063, 0.109, row ? '#47362f' : '#956c4a')
      for (let j = 0; j < n; j++) {
        if ((j + row + panes) % 5 === 0 || (row && (j + panes) % 3 === 1)) continue
        const i = j + row * 2
        const u = x + w * ((j + 0.46) / n - 0.5)
        const b = y + (row ? 0.013 : 0.031),
          height = 0.163 + (i % 3) * 0.045
        const bottle = ['#4f674c', '#874624', '#795532', '#586260'][i % 4]
        k.cyl(u, b + height / 2, z + 0.137, 0.037, 0.037, height, bottle, 6)
        k.cyl(u, b + height + 0.041, z + 0.137, 0.017, 0.017, 0.082, bottle, 6)
        panel(k, u, b + height * 0.52, z + 0.176, 0.058, 0.076, i % 2 ? amber : white)
      }
    }
  }
  k.box(x, middle, z + 0.19, w, h, 0.009, 'plateGlass:#99b2be')
  for (let i = 1; i < panes; i++) k.box(x + (i / panes - 0.5) * w, middle, z + 0.21, 0.042, h, 0.048, frame)
  const rows = gable ? 5 : 4
  for (let j = 1; j < rows; j++) k.box(x, sill + (h * j) / rows, z + 0.214, w, 0.038, 0.053, frame)
  k.box(x, sill - 0.062, z + 0.172, w + 0.137, 0.041, 0.125, ink)
}

function bracket(k: Kit, x: number) {
  k.box(x, 3.332, 0.164, 0.314, 0.147, 0.369, frame)
  k.box(x, 3.148, 0.168, 0.204, 0.377, 0.232, frame, -0.457)
  for (const s of [-1, 0, 1]) k.rod(x + s * 0.068, 3.291, 0.327, x + s * 0.047, 2.985, 0.204, 0.018, ink, 6)
}

// Round black wall badge with a small red and white fire motif.
function badge(k: Kit, x: number, y: number, z: number, r: number) {
  k.cyl(x, y, z, r, r, 0.033, ink, 18, Math.PI / 2)
  for (let i = 0; i < 20; i++) {
    const a = (i * Math.PI) / 10
    k.box(
      x + Math.cos(a) * r * 0.895,
      y + Math.sin(a) * r * 0.895,
      z + 0.016,
      r * 0.309,
      r * 0.157,
      0.018,
      i < 5 || i > 14 ? '#93ab9a' : '#a3382b',
      0,
      0,
      a
    )
  }
  k.cyl(x, y, z + 0.018, r * 0.519, r * 0.519, 0.018, '#a3382b', 18, Math.PI / 2)
  for (const s of [-1, 0, 1]) {
    const u = x + s * 0.262 * r
    k.tri(
      [u - 0.105 * r, y - 0.318 * r, z + 0.03],
      [u + 0.092 * r, y - 0.311 * r, z + 0.03],
      [u + 0.116 * r, y + 0.427 * r, z + 0.03],
      white
    )
  }
}

const oak = 'weatheredOak:#a57046'

function stool(k: Kit, x: number, z: number) {
  k.cyl(x, 0.23, z, 0.143, 0.211, 0.061, iron, 10)
  k.cyl(x, 0.574, z, 0.032, 0.041, 0.66, iron, 8)
  k.cyl(x, 0.904, z, 0.172, 0.172, 0.067, oak, 10)
  k.box(x, 0.478, z + 0.054, 0.261, 0.021, 0.026, brass)
}

function bottle(k: Kit, x: number, y: number, z: number, i: number) {
  const glass = ['#5a6045', '#a2502b', '#655742', '#4a7364', '#8d522b'][i % 5]
  const h = 0.173 + (i % 3) * 0.03
  k.cyl(x, y + h / 2, z, 0.044, 0.044, h, glass, 6)
  k.cyl(x, y + h + 0.043, z, 0.017, 0.017, 0.089, glass, 6)
  k.box(x, y + 0.094, z + 0.039, 0.062, 0.096, 0.014, i % 3 === 0 ? amber : white)
}

function tapRoom(k: Kit, w: number) {
  // The lane converges with the east party wall. Keep a single floor and
  // ceiling right into the corner where the two window runs meet.
  const rear = 7.434
  const laneInset = 1.435
  const end = w - laneInset
  sheet(
    k,
    [0.27, 0.201, 0.071],
    [w + 0.033, 0.201, 0.071],
    [end + 0.035, 0.201, -rear],
    [0.27, 0.201, -rear],
    'weatheredOak:#815333'
  )
  sheet(
    k,
    [0.27, 3.39, 0.071],
    [0.27, 3.39, -rear],
    [end + 0.035, 3.39, -rear],
    [w + 0.033, 3.39, 0.071],
    '#392e29'
  )
  k.box(0.269, 1.754, -3.697, 0.104, 3.298, 7.533, 'brick:#ac7860')
  k.box((0.269 + end) / 2, 1.753, -rear, end - 0.269, 3.302, 0.116, '#393431')
  k.box(4.47, 0.129, -0.225, 1.201, 0.14, 0.597, 'stone:#aa977a')
  k.box(4.47, 0.213, -0.472, 1.102, 0.024, 0.891, '#413833')
  for (const [i, z] of [-1.02, -3.306, -5.588].entries()) {
    const span = w + (z * laneInset) / rear - 0.301
    k.box(0.301 + span / 2, 3.307, z, span, 0.189, 0.147, frame)
    for (const x of [1.747, i === 2 ? 5.268 : 6.184]) {
      k.box(x, 2.915, z, 0.013, 0.618, 0.013, iron)
      k.cyl(x, 2.562, z, 0.061, 0.209, 0.149, iron, 10)
      k.cyl(x, 2.484, z, 0.191, 0.191, 0.023, '!#ffc477', 10)
      k.ball(x, 2.441, z, 0.056, 0.071, 0.056, '!#ffda98')
    }
  }
  // Back bar with copper-coloured dispensing rail, dark oak frontage,
  // varied rows of spirit bottles and a short return.
  const x = 3.818
  k.box(x, 0.687, -5.289, 4.961, 0.978, 0.551, frame)
  k.box(x, 1.212, -5.289, 5.142, 0.097, 0.742, oak)
  k.box(1.59, 0.687, -6.164, 0.502, 0.978, 1.235, frame)
  k.box(1.59, 1.212, -6.164, 0.665, 0.097, 1.267, oak)
  for (let i = 0; i < 18; i++)
    k.box(x + (i - 8.5) * 0.27, 0.688, -5.005, 0.253, 0.874, 0.041, i % 3 ? '#704631' : '#81533a')
  k.box(x, 0.437, -4.836, 4.754, 0.033, 0.026, brass)
  for (const u of [1.514, 3.818, 6.122]) k.box(u, 0.437, -4.91, 0.036, 0.036, 0.191, brass)
  for (const u of [1.83, 2.618, 4.762, 5.69]) stool(k, u, -4.479)
  for (const u of [3.07, 4.028]) k.cyl(u, 1.457, -5.211, 0.042, 0.062, 0.393, brass, 8)
  k.box(3.55, 1.654, -5.211, 1.209, 0.093, 0.089, brass)
  for (let i = 0; i < 5; i++) {
    const u = 3.116 + i * 0.218
    k.rod(u, 1.653, -5.216, u, 1.503, -5.059, 0.018, iron, 6)
    k.cyl(u, 1.752, -5.211, 0.023, 0.02, 0.216, iron, 6)
    k.cyl(u, 1.732, -5.141, 0.066, 0.066, 0.027, i % 2 ? amber : '#b33627', 10, Math.PI / 2)
  }
  k.box(x, 0.737, -7.118, 5.26, 1.086, 0.516, ink)
  for (let row = 0; row < 3; row++) {
    const y = 1.272 + row * 0.421
    k.box(x, y, -7.112, 5.266, 0.063, 0.494, oak)
    k.box(x, y + 0.034, -7.234, 5.002, 0.037, 0.046, '!#eba54d')
    for (let i = 0; i < 26; i++) {
      if ((i + row) % 7 === 3) continue
      bottle(k, x + (i - 12.5) * 0.193, y + 0.033, -7.074, i + row)
    }
  }
  k.sign(x, 2.829, -7.349, 3.698, 0.33, 'SMOKEWORKS TAP', 'transparent', '#e5ac70', 0, {
    border: false,
    tracking: 0.137,
  })
  // High two-tops and a padded bench against the exposed brick.
  k.box(0.657, 0.534, -2.467, 0.652, 0.668, 3.793, '#593830')
  k.box(0.447, 1.109, -2.467, 0.222, 0.675, 3.79, '#873d30')
  for (const z of [-1.45, -3.469]) {
    k.box(1.504, 1.172, z, 1.068, 0.077, 0.884, oak)
    k.box(1.504, 0.662, z, 0.096, 0.95, 0.099, iron)
    k.box(1.504, 0.232, z, 0.574, 0.063, 0.544, iron)
    stool(k, 2.266, z)
    bottle(k, 1.194, 1.211, z + 0.128, 2)
    k.cyl(1.391, 1.282, z + 0.112, 0.053, 0.04, 0.143, '#bb772f', 8)
    k.cyl(1.391, 1.355, z + 0.112, 0.053, 0.053, 0.023, white, 8)
  }
}

export function friarGable(k: Kit, w: number) {
  upper(k, w, 'gable')
  gableRoof(k, w)
  tapRoom(k, w)
  k.box(w / 2, 3.476, 0.035, w, 0.214, 0.083, frame)
  k.box(w / 2, -0.413, 0.035, w, 0.892, 0.083, frame)
  for (const [a, b] of [
    [0, 0.494],
    [3.551, 3.888],
    [5.034, 5.337],
    [w - 0.442, w],
  ]) {
    k.box((a + b) / 2, 1.699, 0.031, b - a, 3.422, 0.141, frame)
  }

  for (const [a, b] of [
    [0.489, 3.558],
    [5.33, w - 0.431],
  ]) {
    const x = (a + b) / 2,
      span = b - a
    barWindow(k, x, span, 0.965, 5)
    k.box(x, 0.467, 0.124, span + 0.14, 0.941, 0.142, lime)
    k.box(x, 0.494, 0.209, span - 0.132, 0.686, 0.039, ink)
    const right = x > 4.47
    if (right) {
      badge(k, x, 0.495, 0.232, 0.277)
      k.sign(x - 0.806, 0.517, 0.236, 0.945, 0.248, 'Craft Beers', 'transparent', white, 0, {
        font: 'cursive',
        weight: 400,
        border: false,
      })
      // Centre the lettering on each pane using one fixed-pitch sheet.
      // The sign painter uses 96.9% of the width on a borderless sign.
      const labels = ['RUM', 'COCKTAILS', 'CRAFT BEERS', 'GIN', 'BOURBON']
        .map((label) => label.padStart((13 + label.length) / 2).padEnd(13))
        .join('')
      k.sign(x, 1.214, 0.204, span / 0.969, 0.155, labels, 'transparent', white, 0, {
        font: 'monospace',
        border: false,
        weight: 700,
        height: 0.851,
      })
    }
    k.sign(
      x + (right ? 0.807 : 0),
      0.489,
      0.236,
      right ? 1.034 : span - 0.454,
      right ? 0.247 : 0.341,
      right ? 'Cocktails' : 'BBQ • BOURBON • BEER',
      'transparent',
      white,
      0,
      { font: 'cursive', weight: 400, border: false, height: 0.881 }
    )
  }
  for (const x of [0.221, 3.743, 5.191, w - 0.212]) {
    k.box(x, 1.703, 0.1, 0.317, 3.461, 0.222, frame)
    bracket(k, x)
  }
  // Retain the established 120 mm step and pull at the Tap stop.
  const door = 4.47
  k.box(door, 0.14, 0.165, 1.21, 0.12, 0.243, 'stone:#c7b28c')
  for (const side of sides) k.box(door + side * 0.464, 1.776, 0.051, 0.258, 3.192, 0.095, frame)
  for (const [bottom, top] of [
    [0.194, 1.211],
    [2.583, 2.79],
    [3.178, 3.392],
  ]) {
    k.box(door, (bottom + top) / 2, 0.051, 0.691, top - bottom, 0.095, frame)
  }
  k.box(door, 1.897, 0.06, 0.678, 1.386, 0.008, 'plateGlass:#a2b6bf')
  k.box(door, 2.986, 0.06, 0.678, 0.406, 0.008, 'plateGlass:#a2b6bf')
  k.sign(door, 2.979, 0.077, 0.627, 0.143, 'SMOKEWORKS', 'transparent', '#d15a32', 0, { border: false })
  k.box(door, 0.679, 0.088, 0.701, 0.672, 0.036, frame)
  for (const z of [-0.046, 0.14]) k.rod(4.141, 1.21, z, 4.141, 1.47, z, 0.018, brass)
  for (const y of [1.21, 1.47]) k.box(4.141, y, 0.048, 0.035, 0.035, 0.195, brass)
}

export function friarLane(k: Kit, w: number) {
  upper(k, w, 'lane')
  dormer(k, w)
  const near = w * 0.284,
    far = w * 0.766
  for (const [a, b] of [
    [0, near - 1.21],
    [near + 1.21, far - 0.97],
    [far + 0.97, w],
  ]) {
    k.box((a + b) / 2, 1.361, 0.019, b - a, 4.456, 0.093, lime)
  }
  k.box(w / 2, 3.479, 0.019, w, 0.211, 0.093, lime)
  for (const [x, width, sill, panes] of [
    [near, 2.426, 1.029, 4],
    [far, 1.943, 0.963, 3],
  ]) {
    k.box(x, (sill - 0.866) / 2, 0.019, width, sill + 0.866, 0.093, lime)
    barWindow(k, x, width, sill, panes)
  }
  // Stand the plate proud of the projecting window head.
  k.box(w * 0.239, 3.492, 0.25, 2.107, 0.189, 0.087, frame)
  k.sign(w * 0.239, 3.492, 0.296, 2.081, 0.163, 'FREE SCHOOL LANE', '#e9dfcc', ink, 0, {
    height: 0.833,
    weight: 700,
  })
  k.sign(w * 0.766, 0.661, 0.082, 1.299, 0.238, 'COCKTAILS', 'transparent', ink, 0, { border: false })
  for (const s of sides) {
    const vent = w * 0.766 + s * 0.508
    k.box(vent, 0.231, 0.078, 0.24, 0.345, 0.06, '#c7c3b9')
    for (let i = -2; i <= 2; i++) panel(k, vent, 0.237 + i * 0.051, 0.11, 0.179, 0.022, '#7a736a')
  }
  k.box(0.602, 2.111, 0.102, 0.55, 0.886, 0.121, frame)
  panel(k, 0.602, 2.11, 0.17, 0.494, 0.833, '#e7d9ba')
  panel(k, 0.602, 2.416, 0.177, 0.456, 0.131, '#973e29')
  for (let j = 0; j < 5; j++) panel(k, 0.603, 2.254 - 0.094 * j, 0.181, 0.388, 0.028, '#5d5044')
  // Two doglegs follow the projecting floor and the corner bracket.
  const pipe: Point[] = [
    [0.21, 9.089, 0.18],
    [0.21, 6.547, 0.18],
    [0.061, 6.201, 0.254],
    [0.061, 4.01, 0.254],
    [0.322, 3.556, 0.278],
    [0.132, 3.248, 0.221],
    [0.132, 0.092, 0.221],
  ]
  for (let i = 1; i < pipe.length; i++) {
    k.rod(...pipe[i - 1], ...pipe[i], 0.052, iron, 8)
    k.cyl(...pipe[i], 0.064, 0.064, 0.072, iron, 8)
  }
}

// No. 2 Free School Lane (w134521108). The painted panels continue across
// the restaurant to a third triple sash in the view from the Eagle. Retain
// the surveyed 9 m eaves and the shell, step and jambs in BenetStreet.
export function smokeEntrance(k: Kit, w: number) {
  upper(k, w, 'restaurant')
  const bays = [
    opening(w * 0.395, w * 0.21 - 0.202, 0.922, 3.373, 0.291),
    opening(w * 0.742, w * 0.414, 0.922, 3.373, 0.291),
  ]
  k.at(w / 2, 0, 0.278, 0, () =>
    masonry(
      k,
      w,
      -0.51,
      3.61,
      lime,
      [opening(1.055, 0.76, 0.18, 3.515, 0.291), ...bays].map((o) => ({ ...o, x: o.x - w / 2 })),
      frame
    )
  )
  k.at(1.055, 0, 0.292, 0, () =>
    masonry(k, 0.76, 0.18, 3.515, ink, [opening(0, 0.635, 0.894, 3.288, 0.081)], frame)
  )
  panel(k, 1.055, 2.091, 0.243, 0.635, 2.395, 'plateGlass:#a4b0b2')
  // The September 2022 portrait shows an inset board above the entrance
  // and a narrow pale canopy with dark lettering above the larger light.
  k.box(1.055, 2.981, 0.262, 0.599, 0.31, 0.044, frame)
  k.sign(1.055, 2.981, 0.286, 0.553, 0.222, 'BBQ', '#d0b48d', ink, 0, { border: false })
  k.box(w * 0.742, 3.512, 0.328, w * 0.423, 0.139, 0.451, '#d1c6aa')
  k.sign(w * 0.742, 3.509, 0.561, 1.51, 0.124, 'SMOKEWORKS', 'transparent', ink, 0, { border: false })
  smokeDining(k)
  k.box(1.337, 1.306, 0.329, 0.033, 0.405, 0.051, brass)
  badge(k, 0.291, 2.626, 0.307, 0.254)
  for (const x of [0.313, 1.841]) k.at(x, 0, 0.12, 0, () => bracket(k, 0))
  barWindow(k, bays[0].x, bays[0].w, bays[0].sill, 3, 0.196)
  // Far end largely hidden by the churchyard tree. Continue the dark
  // timber grid without copying temporary advertising onto the low plinth.
  barWindow(k, bays[1].x, bays[1].w, bays[1].sill, 4, 0.196)
}

// The lane and party wall meet at an acute angle. Keep the restaurant
// separate from the neighbouring Tap room and its own window seats.
function smokeDining(k: Kit) {
  taperedRoom(k, [0.443, 6.881, 0.024], [1.692, 6.881, -5.811], 0.18, 3.423, 'brick:#924d36', '#61564c')
  k.box(4.119, 0.664, -4.118, 4.556, 0.974, 0.769, iron)
  k.box(4.119, 1.189, -4.118, 4.657, 0.079, 0.826, oak)
  for (let i = 0; i < 8; i++) bottle(k, 2.192 + i * 0.156, 1.229, -4.082, i)
  k.box(4.353, 2.651, -5.007, 4.857, 0.563, 1.466, 'metal:#767878')
  k.cyl(4.353, 3.161, -5.031, 0.415, 0.428, 0.456, iron, 9)
  for (const x of [2.825, 5.152]) {
    k.at(x, 0.18, -1.364, 0, () => bistro(k, oak, ink))
    // Ribs and sauce on a metal tray below the industrial shades.
    k.box(x - 0.068, 0.951, -1.434, 0.383, 0.036, 0.214, iron)
    for (let i = -2; i <= 2; i++)
      k.box(x - 0.068 + i * 0.063, 1.004, -1.434, 0.059, 0.07, 0.179, i % 2 ? '#8e4526' : '#b9592a', 0, 0.12)
    bottle(k, x - 0.153, 0.932, -1.192, 1)
    k.cyl(x, 2.876, -1.364, 0.017, 0.017, 1.096, ink, 6)
    k.cyl(x, 2.223, -1.364, 0.105, 0.329, 0.227, iron, 10)
    k.cyl(x, 2.102, -1.364, 0.286, 0.286, 0.031, '!#ffcf81', 10)
    k.box(x, 1.294, -5.302, 1.844, 2.225, 0.818, frame)
    for (const y of [0.813, 1.771]) {
      k.box(x, y, -4.876, 1.456, 0.776, 0.103, ink)
      k.box(x, y + 0.181, -4.806, 1.117, 0.046, 0.069, 'metal:#b28d6c')
      k.cyl(x + 0.483, y - 0.079, -4.812, 0.084, 0.084, 0.033, white, 8, Math.PI / 2)
    }
  }
  badge(k, 4.1, 2.655, -4.239, 0.243)
}
