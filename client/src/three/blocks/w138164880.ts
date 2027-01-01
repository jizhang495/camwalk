import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { collegeArms } from './darwinArms'
import { between, edge, pitch, strip, wall } from './darwinCollege'
import { casement, cast, edging, folded, grey } from './darwinWest'
import type { BuildingDetail } from './types'

// The Rayne Building, Silver Street. Historic England 1485694, Geograph 1131555
// and Cambridge's 2 April 2025 plans pack pp 8, 29, 37 (links in site record).
const parapet = 8.94
const tower = 11.73
const glass = ['glass:#68757b', 'glass:#52616b', 'glass:#889299', 'glass:#5d6a70']

function range(k: Kit, w: number, garden: boolean) {
  wall(k, w, parapet, grey)
  const spacing = (w - 0.55) / 5
  k.box(0, 0.11, 0.071, w - 0.1, 0.89, 0.25, grey)
  k.box(0, 0.57, 0.08, w - 0.09, 0.072, 0.277, cast)
  for (let i = 0; i <= 5; i++) {
    const x = (i - 2.5) * spacing
    k.box(x, 4.89, 0.078, 0.49, 8.56, 0.296, grey)
    k.box(x, parapet + 0.219, 0.026, 0.55, 0.128, 0.471, folded)
    if (i === 5) continue
    const u = x + spacing / 2
    for (let floor = 0; floor < 3; floor++) {
      const y = 1.694 + floor * 2.76
      const z = floor === 0 ? 0.154 : 0.391
      const frameWidth = spacing - 1.111
      // Two thin side lights tucked behind a deep, plain opening. The
      // folded lead head crosses the whole pier to the next window.
      strip(k, u, y, 0.015, spacing - 0.443, 2.04, 'glass:#29323a')
      k.box(u, y, z / 2, frameWidth + 0.11, 1.98, z, folded)
      casement(k, u, y, z + 0.015, frameWidth, 1.873, glass[(i + floor + (garden ? 2 : 0)) % 4])
      k.box(u, y + 1.404, 0.051, spacing, 0.49, 0.063, folded)
      strip(k, x, y + 1.404, 0.232, 0.51, 0.49, 'metal:#858b8d')
    }
    k.box(u, parapet, 0.051, spacing - 0.52, 0.1, 0.32, folded)
  }
  for (const n of [-1, 0, 1]) {
    const x = n * 4.95
    k.box(x, 9.73, -1.782, 1.79, 1.959, 1.68, folded)
    casement(k, x, 9.975, -0.905, 1.65, 1.31, glass[1 + n], 2)
    k.box(x, 10.738, -1.676, 1.917, 0.125, 1.859, folded, 0.045)
  }
}

// The 12 February 2024 College access guide looks into the lobby
// through the right half of the opening. The sliding glass stays shut.
function lobby(k: Kit) {
  const brush = 'metal:#b5b5b0'
  const tread = 'stone:#a5947c'
  k.box(0, -0.062, -1.67, 2.97, 0.21, 3.34, 'herringbone:#c0a278')
  k.box(0, 0.052, -1.56, 1.72, 0.015, 1.03, '#504a5d')
  k.box(0, 3.048, -3.35, 3.02, 0.102, 6.58, '#cec4af')
  for (const s of [-1, 1]) {
    k.box(s * 1.48, 1.47, -3.38, 0.144, 3.16, 6.56, 'stock:#ac9475')
    k.box(s * 1.391, 1.758, -2.3, 0.036, 0.729, 1.272, 'stone:#dbc7a2')
    for (const z of [-1.18, -3.67, -5.96]) k.cyl(s * 0.94, 2.973, z, 0.127, 0.127, 0.045, '#fff2ca', 8)
  }
  // The muted glass at the far end backs the landing. No route through
  // to the private garden, or past the lift and the Porters' Lodge.
  k.box(0, 1.68, -6.53, 2.97, 3.52, 0.16, grey)
  for (const x of [-0.936, 0, 0.936])
    casement(k, x, x ? 1.99 : 1.81, -6.389, 0.884, x ? 1.506 : 2.177, x ? 'glass:#93a18d' : 'glass:#6f7971')
  for (let i = 0; i < 4; i++) {
    const y = 0.196 + i * 0.15,
      z = -3.409 - i * 0.309
    k.box(0, y / 2, z, 2.82, y, 0.309, tread)
    k.box(0, y - 0.019, z + 0.146, 2.82, 0.044, 0.056, 'metal:#87745b')
  }
  k.box(0, 0.299, -5.454, 2.82, 0.694, 1.928, tread)
  for (const s of [-1, 1]) {
    const x = s * 0.075
    k.rod(x, 0.049, -3.1, x, 0.952, -3.1, 0.022, brush, 7)
    k.rod(x, 0.647, -4.58, x, 1.56, -4.58, 0.022, brush, 7)
    k.rod(x, 0.952, -3.1, x, 1.56, -4.58, 0.027, '#6d503a', 7)
  }
  k.rod(-0.075, 0.952, -3.1, 0.075, 0.952, -3.1, 0.026, brush, 7)
}

function silverStreet(k: Kit, w: number) {
  // Three courses meet the back of the Silver Street flags (w4604369).
  // The wall and the footway diverge slightly across this entrance.
  const back = (x: number): Vec2 => [x, 2.772 + 0.061 * x]
  for (const [a, b] of [
    [-w / 2, -1.02],
    [-1.02, 1.02],
    [1.02, w / 2],
  ]) {
    const finish = a < 0 && b > 0 ? 'flags:#acacaa' : 'setts:#988d7e'
    pitch(k, back(a), back(b), 0.036, [a, 0], [b, 0], 0.019, finish)
  }
  const pewter = 'metal:#bcbec2'
  const shade = 'metal:#525562'
  for (const s of [-1, 1]) {
    k.box((s * (w + 1.946)) / 4, 1.198, -0.121, (w - 1.946) / 2, 3.193, 0.242, grey)
    // A dark glazed slit between the two projecting brick fins.
    for (const x of [1.157, 1.992]) k.box(s * x, 5.815, 0.077, 0.37, 11.929, 0.356, grey)
    slot(k, s * 1.573, 0.021, 0.452)
    k.box(s * 1.573, 0.417, 0.119, 0.454, 1.1, 0.251, 'stock:#938e77')
    k.box(s * 1.573, 0.975, 0.102, 0.468, 0.077, 0.285, cast)
    k.cyl(s * 0.367, 2.976, 0.237, 0.102, 0.102, 0.307, pewter, 10)
    k.cyl(s * 0.367, 2.827, 0.237, 0.088, 0.088, 0.027, '#f5f0dd', 10)
    k.box(s * 0.953, 1.407, -0.088, 0.078, 2.786, 0.32, edging)
  }
  k.box(0, 2.95, 0.052, 1.966, 0.282, 0.273, shade)
  k.box(0, 0.011, -0.162, 2.054, 0.079, 0.838, cast)
  k.at(0, 4.954, 0.063, 0, () => collegeArms(k, 'rayne'))
  // Outer lead leaf and return. The door behind them meets the original
  // collision line, with a wider vestibule beyond the reveal.
  k.box(-0.459, 1.411, -0.14, 0.92, 2.696, 0.102, 'metal:#69778a')
  k.box(0.886, 1.411, -0.523, 0.078, 2.696, 0.817, folded)
  strip(k, 0.433, 1.405, -0.283, 0.875, 2.68, 'plateGlass:#acbbb6')
  k.box(0.017, 1.405, -0.272, 0.03, 2.72, 0.069, shade)
  for (const y of [0.103, 2.715]) k.box(0.434, y, -0.281, 0.873, 0.078, 0.086, shade)
  k.box(0.748, 1.265, -0.17, 0.031, 0.467, 0.031, pewter)
  for (const y of [1.052, 1.477]) k.box(0.748, y, -0.208, 0.032, 0.032, 0.114, pewter)
  lobby(k)
}

function gate(k: Kit, w: number, base: number, garden: boolean) {
  wall(k, w, tower, grey, base + 2.79)
  if (garden) {
    const width = 2.014
    k.box(0, base + 1.37, -0.238, width, 2.748, 0.021, edging)
    for (const s of [-1, 1]) {
      k.box((s * (w + width)) / 4, (base + 2.49) / 2, -0.121, (w - width) / 2, base + 3.091, 0.242, grey)
      k.box((s * width) / 4, base + 1.351, -0.167, width / 2 - 0.008, 2.632, 0.118, folded)
      for (const x of [0.125, 0.478, 0.874])
        for (let j = 0; j < 6; j++)
          strip(k, s * x, base + 0.206 + j * 0.445, -0.095, 0.042, 0.042, 'metal:#bfc2bd')
      k.box(s * 0.116, base + 1.191, -0.07, 0.05, 0.48, 0.099, edging)
      k.box(s * 1.025, base + 1.373, -0.056, 0.092, 2.731, 0.316, edging)
    }
    k.box(0, base + 2.746, -0.024, width + 0.077, 0.17, 0.36, cast)
    k.box(0, base + 0.019, 0.002, width + 0.077, 0.108, 0.411, cast)
  } else silverStreet(k, w)
  k.box(0, tower, 0, w + 0.029, 0.087, 0.38, folded)
}

function slot(k: Kit, x: number, z: number, w: number) {
  for (let i = 0; i < 4; i++) {
    const y = 1.794 + i * 2.715
    casement(k, x, y, z, w, 1.968, glass[i])
    k.box(x, y + 1.254, z - 0.02, w + 0.497, 0.499, 0.115, folded)
  }
}

// Fold the mansard just behind each parapet. Carry the lead across the
// shallow top between the two attic slopes, sealing the party ends.
function roof(k: Kit, p: Vec2[]) {
  const section = (a: Vec2, b: Vec2) => [
    a,
    between(a, b, 0.064),
    between(a, b, 0.196),
    between(a, b, 0.804),
    between(a, b, 0.936),
    b,
  ]
  const left = section(p[6], p[5]),
    right = section(p[7], p[4])
  const y = [parapet, 8.982, 11.3, 11.3, 8.982, parapet]
  for (let i = 0; i < 5; i++) {
    pitch(k, left[i], right[i], y[i], left[i + 1], right[i + 1], y[i + 1], folded)
    // East end towards Newnham Grange. The gatehouse itself closes the west.
    edge(k, left[i + 1], left[i], (w) => {
      const u = -w / 2,
        v = w / 2
      if (y[i] > parapet) k.tri([u, parapet, 0], [v, parapet, 0], [v, y[i], 0], grey)
      if (y[i + 1] > parapet) k.tri([u, parapet, 0], [v, y[i], 0], [u, y[i + 1], 0], grey)
    })
  }
}

export default {
  id: 'w138164880',
  name: 'Rayne Building on Silver Street',
  aliases: ['The Rayne Building', 'Darwin College Dining Hall', 'The Hermitage, Darwin College'],
  view: [-266.639, 340.58, -258.89, 354.12, 5.12],
  wall: grey,
  roof: folded,
  eaves: parapet,
  roofRise: 11.3 - parapet,
  mass(k, { points: p }) {
    edge(k, p[6], p[7], (w) => range(k, w, false))
    edge(k, p[4], p[5], (w) => range(k, w, true))
    edge(k, p[5], p[6], (w) => wall(k, w, parapet, grey))
    roof(k, p)
    edge(k, p[8], p[9], (w) => gate(k, w, -0.01, false))
    edge(k, p[1], p[2], (w) => gate(k, w, 0.083, true))
    for (const i of [0, 2, 3, 7, 9]) {
      edge(k, p[i], p[(i + 1) % p.length], (w) => {
        wall(k, w, tower, grey)
        k.box(0, tower, -0.068, w + 0.053, 0.088, 0.336, folded)
        if (i === 0 || i === 2) slot(k, 0, 0.063, 0.662)
        if (i === 9)
          for (const x of [-4.218, -3.206, -0.118, 1.12, 3.025, 4.468])
            casement(k, x, 10.284, 0.026, 0.34, 0.869, glass[0])
      })
    }
    const centre = between(p[0], p[8])
    for (const i of [7, 8, 9, 0, 1, 2, 3, 4]) {
      const end = i === 4 ? p[7] : p[(i + 1) % p.length]
      pitch(k, p[i], end, tower, centre, centre, tower + 0.038, folded)
    }
    edge(k, p[4], p[7], (w) => wall(k, w, tower, grey, parapet - 0.02))
    return true
  },
} satisfies BuildingDetail
