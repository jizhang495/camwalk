import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  lights,
  onEdge,
  onFront,
  opening,
  pipe,
  ridge,
  slope,
  wall,
  type Opening,
  type Site,
} from './gwydirParts'
import { coat, type Point } from './homeFinish'

// Salt Hill, D04 B800. The low brick skin and shallow hipped roof are
// later work. The south wall still has the long run of timber frames,
// quarry floor, beams and glazed doors shown by The Modern House.
// https://www.onthemarket.com/details/19367904/
// https://www.onthemarket.com/details/17976929/
const brick = coat('brick:#874933:#bc947b:0.54')
const tile = coat('mossyClay:#624333')
const oak = 'weatheredOak:#77432b'
const dark = 'weatheredOak:#492a22'
const gutter = 'metal:#392f2a'
const cream = 'paintedStock:#d8cfbc'
const hint = 'glass:#73807d'
const eave = 3.024
const pitch = 0.253
const floor = 0.396
const roofEdge: Vec2[] = [
  [0, 0],
  [14.23, 0],
  [14.23, -4],
  [25.28, -4],
  [25.28, -17.1],
  [19.1, -17.1],
  [19.1, -12.32],
  [0, -12.32],
]

// The survey picks out three distinct ridge heights. Use the same
// fall on every plane so that each valley meets the lower ridge
// exactly. The footprint is the outside of the deep eaves.
function hips(k: Kit, s: Site) {
  const point = (x: number, z: number, distance: number): Point => [x, eave + pitch * distance, z]
  const [a, b, c, d, e, f, g, h] = roofEdge.map(([x, z]) => point(x, z, 0))
  const p = point(6.16, -6.16, 6.16),
    q = point(8.07, -6.16, 6.16)
  const r = point(10.07, -8.16, 4.16),
    t = point(21.12, -8.16, 4.16)
  const u = point(22.19, -9.23, 3.09),
    v = point(22.19, -14.01, 3.09)
  for (const plane of [
    [a, b, q, p],
    [b, c, r, q],
    [c, d, t, r],
    [d, e, v, u],
    [d, u, t],
    [e, f, v],
    [f, g, u, v],
    [g, u, t, r],
    [h, g, r],
    [h, r, p],
    [p, r, q],
    [h, a, p],
  ])
    slope(k, s, plane, tile, eave)
  for (const [from, to] of [
    [p, q],
    [r, t],
    [u, v],
    [a, p],
    [b, q],
    [d, t],
    [e, v],
    [f, v],
    [h, p],
    [q, r],
    [t, u],
  ])
    ridge(k, from, to, '#584439', 0.072)
  for (const [from, to] of [
    [c, r],
    [g, u],
  ])
    ridge(k, from, to, gutter, 0.044)
  for (let i = 0; i < roofEdge.length; i++) {
    onEdge(k, roofEdge[i], roofEdge[(i + 1) % roofEdge.length], (w) => {
      k.box(w / 2, eave - 0.154, -0.477, w, 0.062, 0.956, dark)
      k.box(w / 2, eave - 0.097, -0.031, w + 0.008, 0.188, 0.073, oak)
      k.box(w / 2, eave - 0.046, 0.038, w + 0.021, 0.077, 0.095, gutter)
    })
  }
  // The brick stack sits on the shorter north pitch. Two pale vents
  // and six panels are visible on the slope above the kitchen.
  k.box(20.736, 4.024, -6.282, 1.007, 1.211, 0.733, 'brick:#955e49')
  k.box(20.736, 4.618, -6.282, 1.09, 0.091, 0.806, 'stone:#beaf9d')
  k.box(20.736, 3.653, -6.282, 1.206, 0.091, 0.921, 'metal:#676264', Math.atan(pitch))
  for (const x of [7.481, 7.902]) k.cyl(x, 4.346, -8.334, 0.064, 0.071, 0.453, 'metal:#ccc4b4', 7)
  const angle = -Math.atan(pitch)
  for (let i = 0; i < 3; i++)
    for (let j = 0; j < 2; j++) {
      const x = 9.736 + i * 0.843,
        z = -10.665 + 1.274 * j,
        y = eave + (z + 12.32) * pitch + 0.132
      k.box(x, y, z, 0.831, 0.072, 1.298, 'metal:#393937', angle)
      k.box(x, y + 0.043, z, 0.785, 0.021, 1.245, 'glass:#353846', angle)
    }
}

function tableChair(k: Kit, x: number, z: number, facing: number) {
  k.box(x, 0.814, z, 0.387, 0.068, 0.413, '#b18a5c')
  k.box(x, 1.138, z + facing * 0.198, 0.384, 0.161, 0.033, oak)
  for (const dx of [-0.159, 0.159])
    for (const dz of [-0.164, 0.164]) {
      const h = dz * facing > 0 ? 0.809 : 0.41
      k.box(x + dx, floor + h / 2, z + dz, 0.034, h, 0.035, oak)
    }
}

// Only the two rooms visible through the fixed garden glazing. The
// private entrance, sliding lights and internal doors remain shut.
function rooms(k: Kit) {
  const width = 14.919,
    depth = 6.489
  k.box(width / 2, floor - 0.081, -depth / 2, width, 0.162, depth, '#945b43')
  // Narrow joints run under both rooms in the same tile grid.
  for (let x = 0.227; x < width; x += 0.303) k.box(x, floor + 0.001, -depth / 2, 0.009, 0.006, depth, '#6d4c3f')
  for (let z = 0.251; z < depth; z += 0.303) k.box(width / 2, floor + 0.001, -z, width, 0.007, 0.009, '#6d4c3f')
  k.box(width / 2, 2.824, -depth / 2, width, 0.064, depth + 0.021, 'weatheredOak:#b08059')
  for (const x of [0, 2.12, 4.37, 6.81, 8.161, 10.441, 12.668, 14.841]) {
    k.box(x, 2.666, -depth / 2, 0.114, 0.269, depth, oak)
    if (x > 0 && x < 14) k.cyl(x - 0.461, 2.786, -2.632, 0.066, 0.066, 0.021, '#eee1c0', 7)
  }
  k.box(width / 2, 1.563, -depth, width, 2.636, 0.147, cream)
  for (const x of [0, width]) k.box(x, 1.568, -depth / 2, 0.145, 2.624, depth, cream)
  for (const x of [0.976, 6.345, 9.466, 13.523]) {
    k.box(x, 1.444, -depth + 0.084, 0.993, 2.123, 0.052, dark)
    k.box(x, 1.431, -depth + 0.111, 0.873, 2.068, 0.037, oak)
  }
  // The white pier leaves a view across the two rooms.
  k.box(7.503, 1.581, -3.837, 0.221, 2.601, 2.136, cream)
  k.box(7.503, 1.581, -0.752, 0.221, 2.601, 1.514, cream)
  k.box(7.503, 2.609, -2.134, 0.223, 0.441, 1.267, cream)
  // Deep window seat colours, low table, timber-backed chairs and
  // the long kitchen counter are visible outside the sliding lights.
  const leather = '#b56f48'
  k.box(3.508, 0.678, -5.576, 3.077, 0.439, 0.923, leather)
  k.box(3.508, 0.932, -5.931, 3.079, 0.587, 0.229, '#9e5b3a')
  for (const x of [2.012, 5.004]) k.box(x, 0.839, -5.545, 0.228, 0.452, 0.884, leather)
  // The long woven rug and a pair of pictures give the back wall
  // depth in the narrow view from outside the kitchen doors.
  k.box(3.493, floor + 0.011, -3.894, 3.364, 0.016, 1.679, '#57372c')
  k.box(3.493, floor + 0.021, -3.894, 3.262, 0.011, 1.567, '#b35039')
  for (const sign of [-1, 1]) k.box(3.493, floor + 0.029, -3.894 + 0.625 * sign, 3.091, 0.008, 0.079, '#d29968')
  for (const x of [2.335, 4.651]) {
    k.box(x, floor + 0.032, -3.894, 0.479, 0.009, 0.479, '#d7b077', 0, Math.PI / 4)
    k.box(x, floor + 0.039, -3.894, 0.253, 0.008, 0.253, '#4d3633', 0, Math.PI / 4)
  }
  k.box(3.251, 1.858, -depth + 0.126, 0.989, 0.826, 0.042, '#67432c')
  k.box(3.251, 1.858, -depth + 0.154, 0.937, 0.767, 0.018, '#8d8c79')
  k.box(7.372, 1.837, -3.867, 0.041, 1.076, 1.063, '#252523')
  k.box(7.341, 1.584, -3.867, 0.023, 0.429, 1.028, '#3a5554')
  k.box(7.339, 1.964, -3.891, 0.022, 0.379, 0.514, '#796550')
  k.box(3.398, 0.809, -3.657, 1.342, 0.086, 0.673, 'weatheredOak:#713426')
  k.box(3.399, 0.613, -3.657, 0.841, 0.356, 0.425, dark)
  k.box(3.584, 0.88, -3.688, 0.327, 0.053, 0.237, '#c5bfb0')
  k.box(4.978, 1.092, -1.442, 2.077, 0.083, 0.846, 'weatheredOak:#915431')
  for (const x of [4.288, 5.632]) {
    k.box(x, 0.741, -1.442, 0.103, 0.641, 0.572, dark)
    for (const sign of [-1, 1]) tableChair(k, x, -1.442 + 0.638 * sign, sign)
  }
  k.cyl(4.858, 1.176, -1.419, 0.191, 0.097, 0.088, '#544533', 8)
  k.box(10.277, 0.814, -2.281, 3.025, 0.931, 0.894, '#947052')
  k.box(10.277, 1.3, -2.281, 3.096, 0.067, 0.953, '#c7bbab')
  k.box(9.441, 1.341, -2.24, 0.629, 0.017, 0.504, gutter)
  k.cyl(9.474, 2.361, -2.267, 0.128, 0.128, 0.808, 'metal:#858789', 8)
  k.box(9.474, 1.942, -2.267, 0.717, 0.093, 0.546, 'metal:#787672')
  k.rod(13.09, 2.74, -1.33, 13.09, 1.907, -1.33, 0.012, dark, 4)
  k.cyl(13.09, 1.804, -1.33, 0.054, 0.146, 0.222, '#e4d4ad', 9)
}

// Low aluminium cold frame against the projecting bedroom wing.
function glasshouse(k: Kit) {
  const aluminium = 'metal:#666c65'
  const base = 0.154,
    low = 1.024,
    high = 2.137
  const x = 19.972,
    z = -17.706,
    d = 1.439,
    w = 2.794
  const angle = -Math.atan2(high - low, d)
  k.box(x + w / 2, -0.061, z + d / 2, w, 0.43, d, 'stone:#7e7763')
  for (let i = 0; i <= 4; i++) {
    const u = x + (i * w) / 4
    k.box(u, (low + base) / 2, z, 0.033, low - base, 0.037, aluminium)
    k.rod(u, low, z, u, high, z + d, 0.022, aluminium, 4)
    if (i === 4) break
    const pane = i % 2 ? 'glass:#63685d' : 'glass:#575f51'
    k.box(u + w / 8, (low + base) / 2, z + 0.004, w / 4, low - base, 0.022, pane)
    k.box(u + w / 8, (low + high) / 2, z + d / 2, w / 4, 0.022, Math.hypot(d, high - low), pane, angle)
  }
  for (const y of [base, low]) k.box(x + w / 2, y, z, w + 0.032, 0.049, 0.055, aluminium)
  for (const u of [x, x + w]) {
    k.box(u, (base + low) / 2, z + d / 2, 0.021, low - base, d, 'glass:#51554e')
    k.tri([u, low, z], [u, high, z + d], [u, low, z + d], 'glass:#545d55')
    k.box(u, low, z + d / 2, 0.046, 0.049, d, aluminium)
    k.box(u, (low + base) / 2 + (high - low) / 4, z + d / 2, 0.047, (low + high) / 2 - base, 0.054, aluminium)
  }
}

function casement(k: Kit, o: Opening) {
  lights(k, o, { parts: o.w > 1.4 ? 2 : 1, frame: dark })
  k.box(o.x, o.low - 0.034, -0.033, o.w + 0.13, 0.066, 0.223, '#95614b')
  k.box(o.x, o.top + 0.046, 0.019, o.w + 0.147, 0.091, 0.052, oak)
}

function slider(k: Kit, o: Opening, parts: number) {
  const { x, low, top, w } = o
  const step = w / parts,
    left = x - w / 2,
    height = top - low
  for (let i = 0; i < parts; i++) {
    const u = left + i * step + step / 2,
      z = -0.144 + (i % 2) * 0.055
    for (const sign of [-1, 1]) {
      k.box(u, sign > 0 ? top - 0.048 : low + 0.059, z, step, sign > 0 ? 0.096 : 0.118, 0.111, oak)
      const edge = u + sign * (step / 2 - 0.031)
      k.box(edge, low + height / 2, z, 0.062, height, 0.102, oak)
      // Reflected edges of each pane recessed behind the stiles.
      k.box(edge - sign * 0.035, low + height / 2, z - 0.012, 0.012, height - 0.171, 0.015, hint)
    }
    if (low < 0.6 && i === 0) {
      k.box(u + step / 2 - 0.115, 1.458, z + 0.081, 0.034, 0.372, 0.042, 'metal:#9f8c68')
      k.box(u + step / 2 - 0.077, 1.319, z + 0.064, 0.099, 0.036, 0.064, oak)
    }
  }
}

function south(k: Kit, s: Site) {
  const glass = [
    opening(3.66, 6.949, floor, 2.661, 0.191),
    opening(9.73, 3.159, 1.319, 2.615, 0.191),
    opening(13.548, 2.411, floor, 2.651, 0.191),
  ]
  const tall = [opening(16.22, 1.064, 0.737, 2.351), opening(18.31, 1.012, 1.442, 2.349)]
  wall(
    k,
    s,
    [19.943, -11.477],
    [0.843, -11.477],
    {
      tops: eave,
      base: -0.424,
      bands: [
        [0.212, coat('brick:#6a392f')],
        [4, brick],
      ],
      ops: [...glass, ...tall],
    },
    () => {
      rooms(k)
      slider(k, glass[0], 4)
      slider(k, glass[1], 3)
      slider(k, glass[2], 2)
      for (const o of tall) casement(k, o)
      k.box(7.416, 2.694, 0.064, 14.892, 0.202, 0.171, dark)
      for (const x of [0.084, 7.245, 8.014, 11.432, 12.211, 14.919])
        k.box(x, 1.521, 0.043, 0.131, 2.294, 0.122, oak)
      pipe(k, 18.881, -0.098, 2.871, 0.113, gutter)
      // Three shallow courses of quarry brick at the sliding doors.
      for (let i = 0; i < 3; i++) {
        const top = floor - 0.014 - i * 0.124
        const span = 11.53 + 0.236 * i
        k.box(9.177, (top - 0.28) / 2, (i + 0.5) * 0.282, span, top + 0.28, 0.287, 'brick:#a46d51')
        k.box(9.177, top, 0.148 + i * 0.282, span + 0.038, 0.035, 0.303, 'stone:#bb9576')
      }
      for (const x of [4.032, 11.88]) {
        k.cyl(x, 0.647, 0.141, 0.193, 0.132, 0.509, '#9d5430', 10)
        k.cyl(x, 0.89, 0.141, 0.219, 0.221, 0.053, '#ae603c', 10)
        k.ball(x, 0.976, 0.141, 0.184, 0.203, 0.17, '#5c783e')
      }
    }
  )
}

function entrance(k: Kit, s: Site) {
  // The main door turns into the re-entrant corner of the two wings.
  const glass = opening(2.014, 3.289, 0.237, 2.653, 0.134)
  wall(
    k,
    s,
    [13.387, -0.843],
    [13.387, -4.843],
    { tops: eave, base: -0.407, bands: [[4, brick]], ops: [glass] },
    () => {
      lights(k, glass, { parts: 3, frame: dark, glass: 'glass:#334042' })
      k.box(2.014, 0.485, -0.03, 1.047, 0.474, 0.075, oak)
      k.box(2.014, 2.307, -0.026, 1.046, 0.072, 0.086, oak)
      k.box(2.488, 1.293, 0.027, 0.037, 0.374, 0.041, 'metal:#a38c61')
      k.box(1.935, 0.084, 0.203, 3.385, 0.289, 0.429, 'stone:#ac9681')
    }
  )
}

export function saltHill(k: Kit, site: Feature) {
  onFront(k, site, 3, (s) => {
    const panel = (p: Vec2, q: Vec2, ops: Opening[]) =>
      wall(k, s, p, q, { tops: eave, base: -0.441, bands: [[4, brick]], ops }, () => {
        for (const o of ops) casement(k, o)
        pipe(k, 0.196, -0.096, eave - 0.186, 0.123, gutter)
      })
    panel(
      [0.843, -0.843],
      [13.387, -0.843],
      [
        opening(2.216, 1.339, 1.163, 2.353),
        opening(6.483, 1.303, 1.128, 2.371),
        opening(10.614, 1.245, 1.094, 2.385),
      ]
    )
    entrance(k, s)
    panel([13.387, -4.843], [24.437, -4.843], [opening(8.826, 1.423, 1.176, 2.366)])
    panel([24.437, -4.843], [24.437, -16.257], [opening(4.287, 0.386, 0.721, 2.373)])
    panel([24.437, -16.257], [19.943, -16.257], [])
    panel([19.943, -16.257], [19.943, -11.477], [opening(1.125, 1.219, 0.647, 2.364)])
    south(k, s)
    panel([0.843, -11.477], [0.843, -0.843], [opening(5.923, 1.011, 1.473, 2.247)])
    // Wall-mounted condenser glimpsed around the garden corner.
    k.box(0.614, 1.537, -10.395, 0.417, 0.604, 0.884, '#c0b5a4')
    k.rod(0.411, 1.537, -10.452, 0.371, 1.537, -10.452, 0.218, gutter, 10)
    glasshouse(k)
    hips(k, s)
  })
}

// Store east of the house. The canopy masks its far end, so retain
// the surveyed outline and keep the low side walls plain there.
export function saltStore(k: Kit, site: Feature) {
  onFront(k, site, 1, (s) => {
    const lo = 0.628,
      hi = 6.028,
      mid = (lo + hi) / 2
    const eaves = 2.235,
      top = 2.831,
      d = 10.614
    const cladding = coat('plank:#695749')
    for (const z of [-0.061, -d]) {
      const peaks: Vec2[] = [
        [0, eaves],
        [(hi - lo) / 2, top],
        [hi - lo, eaves],
      ]
      wall(
        k,
        s,
        [z === -d ? hi : lo, z],
        [z === -d ? lo : hi, z],
        { tops: peaks, base: -0.34, bands: [[4, cladding]], ops: [] },
        () => {}
      )
    }
    for (const x of [lo, hi]) k.box(x, 0.941, -d / 2, 0.181, 2.59, d, 'weatheredOak:#695749')
    const a: Point = [mid, top, 0.116],
      b: Point = [mid, top, -d - 0.046]
    for (const x of [lo - 0.133, hi + 0.117]) {
      slope(k, s, [a, b, [x, eaves, -d - 0.046], [x, eaves, 0.116]], coat('mossyClay:#63574d'), eaves)
      k.box(x, eaves - 0.046, -d / 2, 0.102, 0.117, d + 0.231, dark)
      k.rod(x, eaves, 0.14, mid, top, 0.14, 0.064, dark, 4)
    }
    ridge(k, a, b, '#5a4c3d', 0.058)
    for (const sign of [-1, 1]) {
      k.box(mid + sign * 0.596, 1.082, -0.017, 1.174, 2.126, 0.157, dark)
      k.box(mid + sign * 0.596, 1.067, 0.069, 1.065, 2.021, 0.046, oak)
      for (const y of [0.315, 1.758]) k.box(mid + sign * 0.927, y, 0.104, 0.519, 0.055, 0.031, gutter)
      k.box(mid + sign * 0.106, 1.079, 0.118, 0.039, 0.167, 0.038, gutter)
    }
  })
}
