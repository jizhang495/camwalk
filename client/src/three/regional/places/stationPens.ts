import type { Kit } from '../../kit'
import { flat, onSite } from '../hillsVillas'
import type { Place } from '../placePainters'
import { along, sheet, shrub } from '../placeParts'
import { divisions } from './plans/stationPens'

// The research station barns, photographed from opposite ends on
// MD Ecology sheets 28 and 29. Broken boarding reveals the roof
// trusses and partitions. No openings are public entrances.
// https://eddington-cambridge.co.uk/wp-content/uploads/NWC.08_ENVIRONMENTAL-STATEMENT_VOLUME-3_SEPTEMBER-2025_part_3.pdf#page=115
const corrugated = 'ribbedMetal:#72766c'
const dark = 'metal:#454946'
const chalk = 'castConcrete:#b7b6a5'
const stained = 'plaster:#a4a496'
const post = 'wood:#807961'
const lining = 'wood:#54473a'
const base = -0.59
const boards = ['#898778', '#656453', '#757768', '#757364', '#696f57']

// The grain runs along the lap. Leave a narrow shadow under each board.
function lap(k: Kit, l: number, r: number, y: number, z: number, i: number, pitch = 0.19) {
  const t = y + pitch + 0.011
  sheet(
    k,
    [
      [r, y, z + 0.018],
      [r, t, z],
      [l, t, z],
      [l, y, z + 0.018],
    ],
    'weatheredOak:' + boards[i % boards.length]
  )
  flat(k, l, r, y - 0.013, y + 0.002, z, '#383d34')
}

function roof(k: Kit, w: number, d: number, h: number, t: number, p: number, f: number) {
  for (const [a, b, y, Y] of [
    [-0.094, p, h, t],
    [p, w + 0.094, t, h],
  ]) {
    const front = -f + 0.138,
      rear = -d - 0.075
    sheet(
      k,
      [
        [a, y, rear],
        [a, y, front],
        [b, Y, front],
        [b, Y, rear],
      ],
      corrugated
    )
    sheet(
      k,
      [
        [a, y - 0.06, front],
        [a, y - 0.06, rear],
        [b, Y - 0.06, rear],
        [b, Y - 0.06, front],
      ],
      'ribbedMetal:#6d6351'
    )
    k.box(
      (a + b) / 2,
      (y + Y) / 2 - 0.025,
      front,
      Math.hypot(b - a, Y - y),
      0.087,
      0.102,
      dark,
      0,
      0,
      Math.atan2(Y - y, b - a)
    )
  }
  k.box(p, t, -(f + d) / 2, 0.116, 0.109, d - f + 0.32, dark)
  for (const x of [-0.056, w + 0.056]) k.box(x, h - 0.023, -(f + d) / 2, 0.083, 0.101, d - f + 0.239, dark)
  k.at(w, 0, -d, Math.PI, () => {
    flat(k, 0, w, base, h, 0, 'plank:#625e4f')
    k.tri([0, h, 0], [w, h, 0], [w - p, t, 0], 'plank:#625e4f')
  })
}

// Barn 1. The shallow lean-to stands ahead of the higher gable.
// A narrow sightline leads past the end partition and dark stall to
// the second opening in the interior photograph on sheet 28.
function lowBarn(k: Kit) {
  const w = 4.972,
    d = 16.99,
    h = 2.57,
    t = 3.94,
    p = 2.65,
    f = 1.27
  roof(k, w, d, h, t, p, f)
  for (const x of [0.031, w - 0.031]) {
    k.box(x, 0.978, -(d + f) / 2, 0.067, 3.14, d - f, 'plank:#696753')
    k.box(x, 0.876, -f / 2, 0.067, 2.931, f, 'plank:#6b6856')
  }
  const l = 0.982,
    r = 2.153
  for (let i = 0; i < 15; i++) {
    const y = base + i * 0.198
    lap(k, 0, l, y, 0, i, 0.198)
  }
  k.box((r + w) / 2, 0.899, -0.037, w - r, 2.962, 0.074, 'ribbedMetal:#83877a')
  for (const x of [0.092, l, r, w - 0.094]) k.box(x, 0.92, -0.039, 0.084, 2.988, 0.145, post)
  k.box((r + l) / 2, 2.283, 0.036, r - l, 0.172, 0.097, lining)
  sheet(
    k,
    [
      [-0.12, 2.362, 0.204],
      [w + 0.11, 2.362, 0.204],
      [w + 0.11, h, -f],
      [-0.12, h, -f],
    ],
    corrugated
  )
  k.box(w / 2, 2.358, 0.185, w + 0.239, 0.056, 0.092, 'metal:#686b47')
  k.tri([0, h, -f], [w, h, -f], [p, t, -f], 'plank:#434438')
  for (let i = 0; i < 7; i++) {
    const a = (i + 0.42) / 7
    lap(k, p * a, w - (w - p) * a, h + i * 0.194, -f + 0.012, i, 0.194)
  }
  k.box(2.46, 2.243, -2.13, 4.91, 0.073, 4.31, lining)
  k.box(2.46, 0.148, -3.39, 4.91, 0.128, 6.61, 'concrete:#655f54')
  k.box(2.49, 1.143, -6.24, 4.83, 2.474, 0.086, '#645647')
  k.box(0.796, 1.116, -4.136, 1.442, 2.265, 0.134, lining)
  for (let i = 0; i < 10; i++) k.box(0.137 + i * 0.144, 1.117, -4.061, 0.129, 2.166, 0.044, 'wood:#483d33')
  k.box(0.792, 0.629, -2.706, 1.19, 0.928, 1.921, 'wood:#393731')
  k.box(1.36, 1.124, -2.69, 0.106, 0.111, 1.956, post)
  k.rod(1.224, 1.104, -1.844, 1.416, 2.287, -1.844, 0.051, dark, 6)
  k.box(1.878, 2.163, -2.57, 0.058, 0.065, 0.82, '#c6c5b4')
}

// Barn 2. Light comes through the missing boards below the eaves.
// Keep the heavy tension ties, the long feeders and the open cross
// frames visible from the broken south-west gable.
function frameBarn(k: Kit) {
  const w = 5.882,
    d = 17.23,
    h = 2.47,
    t = 3.89,
    p = 3.044
  roof(k, w, d, h, t, p, 0)
  for (const x of [0.056, w - 0.056]) {
    k.box(x, -0.309, -d / 2, 0.122, 0.628, d, stained)
    k.box(x, 1.07, -d / 2, 0.115, 0.092, d, post)
    k.box(x, 2.148, -d / 2, 0.101, 0.114, d, post)
    for (let i = 0; i < 11; i++) k.box(x, 1.198, -0.105 - (i * (d - 0.21)) / 10, 0.141, 2.516, 0.133, post)
  }
  // A partly raised hatch on the left flank.
  k.at(0, 0, 0, -Math.PI / 2, () => {
    for (let i = 0; i < 11; i++) {
      const y = 0.183 * i
      lap(k, -1.72, 0, y, 0.018, i, 0.183)
      lap(k, -d, -4.43, y, 0.018, i + 1, 0.183)
      if (i < 5 || i > 8) lap(k, -4.43, -1.72, y, 0.018, i + 2, 0.183)
    }
    k.box(-3.075, 1.477, 0.352, 2.692, 0.034, 0.859, 'metal:#887856', -0.49)
    k.rod(-1.888, 1.11, 0.051, -1.888, 1.263, 0.69, 0.019, dark, 5)
  })
  k.box(w - 0.038, 0.638, -d / 2, 0.083, 1.411, d, 'wood:#6c6655')
  for (let i = 0; i < 7; i++) {
    const z = -0.164 - 2.804 * i
    for (const [x, X, low, high] of [
      [0, p, h, t],
      [p, w, t, h],
    ]) {
      k.box(
        (x + X) / 2,
        (low + high) / 2 - 0.135,
        z,
        Math.hypot(X - x, high - low),
        0.184,
        0.151,
        post,
        0,
        0,
        Math.atan2(high - low, X - x)
      )
    }
    k.box(w / 2, 2.652, z, w - 0.975, 0.154, 0.138, lining)
    k.box(p, 2.971, z, 0.12, 1.604, 0.146, post)
    k.box(3.44, 0.411, z, 4.58, 0.973, 0.093, 'wood:#54564b')
    k.box(3.44, 0.968, z, 4.58, 0.086, 0.125, dark)
  }
  k.box(3.06, 1.658, -d / 2, 0.164, 0.298, d, lining)
  k.rod(2.84, 2.13, 0, 2.84, 2.13, -d, 0.026, dark, 6)
  k.box(w / 2, -0.317, -0.057, w, 0.65, 0.136, stained)
  for (let i = 0; i < 11; i++) {
    const x = 0.063 + ((w - 0.126) * i) / 10
    const y = h + (t - h) * (x < p ? x / p : (w - x) / (w - p))
    k.box(x, y / 2, -0.051, 0.092, y, 0.103, post)
  }
  for (let i = 0; i < 8; i++) lap(k, i === 7 ? 1.479 : 0, w, 0.194 * i, 0.023, i, 0.194)
  k.box(w / 2, 2.03, 0.047, w, 0.059, 0.056, post)
  k.rod(2.639, 1.471, -0.061, 3.425, 2.421, -0.061, 0.055, post, 5)
  k.rod(4.413, 1.512, -0.068, 3.684, 2.452, -0.068, 0.054, post, 5)
  for (let i = 0; i < 5; i++) {
    const y = 2.302 + i * 0.191
    const a = Math.max(0, (y + 0.122 - h) / (t - h))
    lap(k, p * a, w - (w - p) * a, y, 0.017, i + 2, 0.191)
  }
  // Rusted horizontal ribs cover the lower wall. A torn edge
  // uncovers a small triangle of darker boarding underneath.
  const iron = 'ribbedMetal:#b7ae93'
  sheet(
    k,
    [
      [5.756, -0.071, 0.099],
      [5.756, 0.797, 0.099],
      [2.171, 0.797, 0.099],
      [2.171, 0.298, 0.099],
      [2.435, -0.071, 0.099],
    ],
    iron
  )
  sheet(
    k,
    [
      [0.34, 0.797, 0.099],
      [0.34, -0.072, 0.099],
      [1.548, -0.072, 0.099],
      [2.078, 0.299, 0.099],
      [2.078, 0.797, 0.099],
    ],
    iron
  )
  for (const [x, b] of [
    [0.439, 0.013],
    [2.118, 0.259],
    [5.612, -0.05],
  ]) {
    flat(k, x - 0.083, x + 0.083, b, 0.806, 0.105, '#713a28')
    for (let i = 0; i < 6; i++)
      flat(k, x - 0.122, x + 0.161, b + i * 0.106, b + 0.028 + i * 0.106, 0.116, '#92573e')
  }
  k.box(4.48, 1.14, 0.148, 0.134, 3.053, 0.167, post, 0, 0, -0.029)
}

// The folded edge on sheet 30 is above eye height by only a few
// centimetres. Give it a real underside and the wavy profile here.
function penRoof(k: Kit, w: number, d: number, h: number) {
  const width = w + 0.242,
    steps = 4 * Math.round(width / 0.19)
  let x = -0.121,
    y = h
  for (let i = 1; i <= steps; i++) {
    const X = -0.121 + (width * i) / steps,
      Y = h + 0.032 * Math.sin((i * Math.PI) / 2)
    const front = 0.176,
      back = -d - 0.054
    sheet(
      k,
      [
        [x, y, front],
        [X, Y, front],
        [X, Y + 0.126, back],
        [x, y + 0.126, back],
      ],
      'metal:#77786d'
    )
    sheet(
      k,
      [
        [x, y - 0.033, front],
        [X, Y - 0.033, front],
        [X, Y, front],
        [x, y, front],
      ],
      stained
    )
    sheet(
      k,
      [
        [x, y + 0.093, back],
        [X, Y + 0.093, back],
        [X, Y - 0.033, front],
        [x, y - 0.033, front],
      ],
      'metal:#47473e'
    )
    x = X
    y = Y
  }
}

function shelter(k: Kit, north: boolean) {
  const w = north ? 14.56 : 13.15
  const d = north ? 2.99 : 2.62
  const h = north ? 1.55 : 1.67
  const bays = north ? [0.12, 3.64, 7.27, 10.91, w - 0.084] : [0.12, 2.48, 5.77, 9.05, w - 0.084]
  k.box(w / 2, h / 2 - 0.215, -d + 0.034, w, h + 0.673, 0.098, 'castConcrete:#8a887a')
  k.box(w / 2, h - 0.141, -0.071, w, 0.173, 0.19, 'castConcrete:#938e7a')
  for (const [i, x] of bays.entries()) {
    k.box(x, h / 2 - 0.318, -d / 2, 0.112, h + 0.556, d, 'castConcrete:#9a9988')
    k.box(x, h / 2 - 0.318, 0.017, 0.157, h + 0.591, 0.103, chalk)
    if (!i) continue
    const a = bays[i - 1],
      l = a + (i === 1 ? 0.103 : 1.164)
    if (i > 1) {
      k.box((a + l) / 2, h / 2 - 0.338, -0.038, l - a, h + 0.539, 0.121, chalk)
      k.box(l, h / 2 - 0.303, 0.023, 0.104, h + 0.514, 0.101, stained)
      for (const y of [0.511, 1.031]) flat(k, a + 0.081, l - 0.053, y, y + 0.016, 0.024, '#665f4e')
    }
    for (const y of [0.58, 1.095]) flat(k, a + 0.057, x - 0.057, y, y + 0.028, -d + 0.087, '#595446')
    k.box((a + x) / 2, 0.027, -d / 2, x - a, 0.145, d, 'concrete:#796c5b')
    k.box((l + x) / 2, h - 0.288, -0.011, x - l, 0.082, 0.152, '#817b68')
  }
  penRoof(k, w, d, h)
}

// The small stock shelter between Shed 6 and Barn 1. Figure 3 groups
// several shelters. Use sheet 31 as a type reference, estimating the
// shutter position and worn cladding where the individual hut is unclear.
// https://eddington-cambridge.co.uk/wp-content/uploads/NWC.08_ENVIRONMENTAL-STATEMENT_VOLUME-3_SEPTEMBER-2025_part_3.pdf#page=117
function stockShelter(k: Kit) {
  const w = 4.893,
    d = 5.092,
    h = 2.245,
    t = 3.791,
    p = d / 2
  const left = 1.801,
    right = 3.17
  for (let i = 0; i < 14; i++) {
    const y = -0.361 + i * 0.184
    lap(k, 0, left, y, 0, i, 0.184)
    lap(k, right, w, y, 0, i + 1, 0.184)
  }
  for (const x of [left, right]) k.box(x, 0.927, 0.056, 0.149, 2.197, 0.117, post)
  k.box((left + right) / 2, 2.035, 0.061, right - left + 0.23, 0.123, 0.159, 'wood:#888674')
  flat(k, left, right, 2.086, h, 0, post)
  // Lower leaf closed, with pale streaks left by the old paint.
  k.box(2.485, 0.46, 0.042, 1.234, 1.44, 0.086, 'wood:#394244')
  for (let i = 0; i < 12; i++) {
    const y = i < 8 ? 0.934 + 0.198 * Math.sin(4.3 * i) : 1.146
    const x = 1.871 + i * 0.102
    if (i < 9) flat(k, x, x + 0.099, -0.066, y, 0.088, 'plaster:#afb0a5')
    else flat(k, x + 0.029, x + 0.052, 0.736, y, 0.088, '#79847e')
  }
  k.box(2.935, 0.96, 0.096, 0.19, 0.031, 0.033, dark)
  k.box(0.251, 1.551, 0.067, 0.205, 0.132, 0.031, '#c9983f')
  // The angle through the door puts the small light on the left,
  // towards the back of the shed.
  k.box(w / 2, 1.021, -d, w, 2.601, 0.067, lining)
  k.box(w / 2, 0.016, -d / 2, w, 0.151, d, 'concrete:#5a554f')
  k.box(w / 2, 2.153, -d / 2, w, 0.144, d, lining)
  k.at(0.118, 0, -3.293, Math.PI / 2, () => {
    k.box(0, 1.63, 0, 0.953, 0.546, 0.05, dark)
    for (const x of [-0.228, 0.228])
      for (const y of [1.508, 1.746])
        flat(k, x - 0.208, x + 0.208, y - 0.105, y + 0.105, 0.031, 'glass:#677e66')
  })
  for (const side of [-1, 1]) {
    k.at(side < 0 ? 0 : w, 0, -d / 2, (side * Math.PI) / 2, () => {
      k.box(0, 0.795, -0.046, d, 2.249, 0.083, 'plank:#51493a')
      for (let i = 0; i < 12; i++) lap(k, -p, p, -0.361 + i * 0.184, 0, i, 0.184)
      for (let i = -3; i <= 3; i++) k.box(i * 0.748, 1.947, -0.018, 0.078, 0.466, 0.067, post)
      k.tri([-p, h, 0], [p, h, 0], [0, t, 0], 'wood:#494936')
      for (let i = 0; i < 9; i++) {
        const r = p * (1 - (i + 0.67) / 9)
        lap(k, -r, r, 2.167 + i * 0.179, 0.015, i + 1, 0.179)
      }
    })
  }
  for (const [a, b, A, B] of [
    [-0.124, p, h, t],
    [p, d + 0.124, t, h],
  ]) {
    sheet(
      k,
      [
        [-0.091, A, -a],
        [w + 0.091, A, -a],
        [w + 0.091, B, -b],
        [-0.091, B, -b],
      ],
      'ribbedMetal:#787767'
    )
    k.box(
      w + 0.057,
      (A + B) / 2 - 0.038,
      -(a + b) / 2,
      0.121,
      0.147,
      Math.hypot(b - a, B - A),
      dark,
      Math.atan2(B - A, b - a)
    )
  }
  k.box(w / 2, t, -p, w + 0.237, 0.09, 0.19, 'metal:#868e87')
  k.box(w / 2, h - 0.048, 0.135, w + 0.214, 0.086, 0.106, dark)
  k.cyl(w, 0.985, 0.113, 0.042, 0.042, 2.396, dark, 8)
}

export default {
  homes: {
    w1117582357(k, { points: p }) {
      onSite(k, p[2], p[3], () => stockShelter(k))
    },
    w155194949(k, { points: p }) {
      onSite(k, p[1], p[2], () => lowBarn(k))
    },
    w155194958(k, { points: p }) {
      onSite(k, p[3], p[0], () => frameBarn(k))
    },
    w155194948(k, { points: p }) {
      onSite(k, p[0], p[1], () => shelter(k, true))
    },
    w155194963(k, { points: p }) {
      onSite(k, p[0], p[1], () => shelter(k, false))
    },
  },
  *paint(k) {
    for (const [i, line] of divisions.entries()) {
      along(k, line, 2.52, (w, _, last) => {
        k.box(0, 0.475, 0, w, 1.321, 0.099, 'plaster:#948e80')
        k.box(0, 1.119, 0, w, 0.053, 0.116, 'aggregate:#9b927d')
        k.box(-w / 2, 0.498, 0, 0.13, 1.413, 0.165, stained)
        if (last) k.box(w / 2, 0.475, 0, 0.112, 1.39, 0.139, stained)
        if (i % 3) k.box(0, 0.578, 0, w, 0.019, 0.103, '#777564')
      })
      yield
    }
    for (const [x, z, h] of [
      [-2771.54, -2767.61, 2.28],
      [-2771.82, -2766.74, 1.69],
      [-2772.73, -2764.2, 2.17],
      [-2773.86, -2771, 2.73],
      [-2773.42, -2770.79, 1.46],
      [-2771.84, -2769.18, 0.63],
      [-2769.7, -2749.44, 1.69],
      [-2768.86, -2750.81, 2.36],
      [-2768.38, -2751.95, 2.28],
      [-2765.75, -2753.78, 1.41],
    ])
      shrub(k, x, z, h, h > 2 ? '#548538' : '#6d8035')
  },
} satisfies Place
