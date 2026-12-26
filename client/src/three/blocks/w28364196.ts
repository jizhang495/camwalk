import type { Kit } from '../kit'
import type { BuildingDetail } from './types'
import {
  blindPanels,
  condenser,
  iron,
  labRange,
  lights,
  limestone,
  panel,
  pathBrick,
  pipe,
  quoin,
  roofLab,
} from './pathologyCourt'

const walnut = '#55372c'
const shadow = '#322723'
const steel = 'metal:#868993'
const sandstone = 'portland:#bb9263'

// A shallow pediment with a dark gutter on each rake. The entrance has
// two, one in stone on the porch and one in brick over the staircase.
function pediment(k: Kit, y: number, z: number, w: number, rise: number, paint: string) {
  k.tri([-w / 2, y, z], [w / 2, y, z], [0, y + rise, z], paint)
  k.box(0, y, z, w, 0.14, 0.24, paint)
  k.box(0, y + 0.064, z + 0.119, w + 0.09, 0.062, 0.116, iron)
  for (const s of [-1, 1]) {
    const length = Math.hypot(w / 2, rise)
    const angle = -s * Math.atan2(rise, w / 2)
    k.box((s * w) / 4, y + rise / 2, z, length + 0.14, 0.17, 0.31, paint, 0, 0, angle)
    k.box((s * w) / 4, y + rise / 2 + 0.094, z, length + 0.2, 0.066, 0.36, iron, 0, 0, angle)
  }
}

function timberPair(k: Kit, h: number, glazed: number) {
  k.box(0, h / 2, 0.025, 1.88, h, 0.087, shadow)
  for (const s of [-1, 1]) {
    const x = s * 0.379
    panel(k, x, h / 2, 0.08, 0.724, h - 0.2, walnut)
    panel(k, x, 0.375, 0.092, 0.56, 0.39, shadow)
    panel(k, x, 0.375, 0.107, 0.509, 0.339, '#644439')
    lights(k, x, 0.715 + glazed / 2, 0.087, 0.65, glazed, 2, 4, walnut, 'glass:#252c33')
  }
  k.box(0.066, 1.145, 0.171, 0.046, 0.241, 0.048, 'metal:#b89a61')
  k.box(0, -0.078, 0.076, 2.14, 0.488, 0.228, 'stone:#a8957c')
}

function porch(k: Kit) {
  timberPair(k, 3.56, 1.79)
  // The paving falls away from the raised threshold towards the street.
  k.box(0, -0.078, 0.082, 2.936, 0.473, 0.262, 'stone:#b4a184')
  k.box(0, -0.171, 0.104, 3.056, 0.338, 0.289, 'stone:#9f907a')
  for (const s of [-1, 1]) {
    panel(k, s * 0.379, 2.94, 0.089, 0.65, 0.405, walnut)
    panel(k, s * 0.379, 2.94, 0.102, 0.534, 0.267, shadow)
    k.box(s * 0.955, 1.719, 0.052, 0.244, 3.44, 0.149, sandstone)
    const x = s * 1.267
    k.cyl(x, 1.762, 0.089, 0.124, 0.156, 3.213, limestone, 10)
    for (const y of [0.25, 3.237]) k.box(x, y, 0.088, 0.347, 0.172, 0.296, sandstone)
    for (const dx of [-0.141, 0.141]) {
      k.cyl(x + dx, 3.344, 0.262, 0.089, 0.089, 0.124, limestone, 10, Math.PI / 2)
      k.cyl(x + dx, 3.344, 0.327, 0.045, 0.045, 0.023, shadow, 8, Math.PI / 2)
    }
  }
  k.box(0, 3.42, 0.129, 3.105, 0.14, 0.51, limestone)
  k.box(0, 3.66, 0.16, 3.024, 0.357, 0.51, sandstone)
  k.box(0, 3.899, 0.187, 3.27, 0.118, 0.58, limestone)
  for (let i = -8; i <= 8; i++) k.box(i * 0.18, 3.969, 0.49, 0.088, 0.115, 0.121, sandstone)
  pediment(k, 4.048, 0.462, 3.358, 0.789, limestone)
  for (const s of [-1, 1]) k.box(s * 0.841, 4.505, 0.223, 1.882, 0.068, 0.698, steel, 0, 0, -s * 0.439)
}

function shield(k: Kit) {
  k.box(0, 12.028, 0.163, 0.766, 0.814, 0.249, sandstone)
  panel(k, 0, 12.063, 0.303, 0.601, 0.691, '#ab3540')
  panel(k, 0, 12.063, 0.32, 0.119, 0.691, '#eee3ce')
  panel(k, 0, 12.063, 0.329, 0.601, 0.146, '#eee3ce')
  k.tri([-0.303, 11.731, 0.305], [0, 11.486, 0.305], [0.303, 11.731, 0.305], '#a1333d')
  for (const s of [-1, 1]) {
    for (const y of [11.899, 12.237]) panel(k, s * 0.181, y, 0.331, 0.098, 0.123, '#dbc28d')
    k.rod(s * 0.414, 12.079, 0.179, s * 0.687, 11.657, 0.179, 0.108, limestone)
    for (const [x, y, r] of [
      [0.456, 12.053, 0.088],
      [0.699, 11.645, 0.15],
    ]) {
      k.cyl(s * x, y, 0.172, r, r, 0.272, limestone, 10, Math.PI / 2)
      k.cyl(s * x, y, 0.32, r * 0.53, r * 0.53, 0.037, sandstone, 8, Math.PI / 2)
    }
  }
}

function entryTower(k: Kit, w: number) {
  for (const s of [-1, 1]) quoin(k, s * (w / 2 - 0.265), 11.71, 0)
  k.box(0, 15.339, -2.79, w, 0.953, 5.534, pathBrick)
  k.box(0, 15.886, -2.79, w + 0.09, 0.152, 5.624, 'stone:#a28c76')
  blindPanels(k, 0, 15.362, 0, w)
  k.box(0, 12.308, 0.071, w, 0.139, 0.18, 'brick:#b79b88')
  pediment(k, 12.532, 0.147, w + 0.29, 1.667, pathBrick)
  k.cyl(0, 13.106, 0.202, 0.361, 0.361, 0.143, limestone, 16, Math.PI / 2)
  k.cyl(0, 13.106, 0.288, 0.292, 0.292, 0.056, 'glass:#33414d', 16, Math.PI / 2)
  for (let i = 0; i < 6; i++) k.box(0, 13.106, 0.333, 0.022, 0.581, 0.019, '#e9e4dc', 0, 0, (i * Math.PI) / 6)
  k.cyl(0, 13.106, 0.35, 0.112, 0.112, 0.052, steel, 10, Math.PI / 2)
  shield(k)
  k.box(0, 11.389, 0.117, 2.725, 0.159, 0.324, sandstone)
  k.box(0, 11.527, 0.147, 2.982, 0.114, 0.422, limestone)
  k.box(0, 11.615, 0.173, 3.074, 0.057, 0.448, iron)
  k.box(0, 7.916, 0.049, 2.448, 6.717, 0.147, limestone)
  for (const s of [-1, 1]) {
    k.box(s * 1.084, 7.847, 0.137, 0.223, 5.15, 0.125, sandstone)
    for (const y of [5.295, 10.222]) k.box(s * 1.164, y, 0.162, 0.364, 0.59, 0.165, limestone)
  }
  k.box(0, 5.289, 0.146, 1.81, 0.513, 0.084, sandstone)
  k.sign(0, 5.289, 0.197, 1.265, 0.315, 'AD 1927', 'transparent', '#6a4835', 0, {
    border: false,
    weight: 500,
    tracking: 0.115,
  })
  lights(k, 0, 7.85, 0.13, 1.803, 4.483, 6, 10)
  for (const x of [-0.31, 0.31]) k.box(x, 7.857, 0.218, 0.049, 4.431, 0.047, '#f2f1ee')
  for (const y of [6.977, 8.347]) k.box(0, y, 0.218, 1.807, 0.07, 0.074, '#f2f1ee')
  // Set the fan of the stair-light below the projecting key.
  for (let i = -3; i < 3; i++) {
    const a = i * 0.31,
      b = a + 0.31
    const ya = 10.438 - 0.429 * a * a,
      yb = 10.438 - 0.429 * b * b
    k.tri([a, 10.05, 0.23], [b, 10.05, 0.23], [b, yb, 0.23], 'glass:#4b5969')
    k.tri([a, 10.05, 0.23], [b, yb, 0.23], [a, ya, 0.23], 'glass:#4b5969')
    k.rod(a, ya, 0.265, b, yb, 0.265, 0.054, '#f5f2e9', 6)
    k.rod(a, ya + 0.129, 0.218, b, yb + 0.129, 0.218, 0.095, sandstone, 6)
    if (i > -3) k.box(a, (ya + 10.018) / 2, 0.251, 0.033, ya - 10.018, 0.034, '#efece2')
  }
  k.box(0, 10.795, 0.266, 0.236, 0.586, 0.19, sandstone)
  k.box(0, 11.089, 0.221, 0.42, 0.114, 0.256, limestone)
  porch(k)
}

function serviceDoor(k: Kit, fan = false) {
  timberPair(k, 2.598, 1.71)
  if (!fan) {
    k.box(0, 2.649, 0.122, 2.128, 0.155, 0.301, 'brick:#a48e87')
    return
  }
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 12,
      b = ((i + 1) * Math.PI) / 12
    const x = 0.925 * Math.cos(a),
      y = 2.589 + 0.925 * Math.sin(a)
    const X = 0.925 * Math.cos(b),
      Y = 2.589 + 0.925 * Math.sin(b)
    k.tri([0, 2.589, 0.081], [x, y, 0.081], [X, Y, 0.081], 'glass:#334149')
    k.rod(x, y, 0.123, X, Y, 0.123, 0.048, '#ebeada', 6)
    if (i % 2 === 0) k.rod(0, 2.589, 0.117, x, y, 0.117, 0.026, '#efeada', 5)
  }
  k.box(0, 2.579, 0.106, 1.873, 0.068, 0.15, '#ede9dc')
}

export default {
  id: 'w28364196',
  name: 'Pathology entrance tower on Tennis Court Road',
  // Leave the original Pathology stop at the foot of the tower.
  view: [273.78, 310.297, 289.731, 303.599, 8.733],
  wall: pathBrick,
  roof: 'metal:#73787d',
  eaves: 14.9,
  roofRise: 0,
  facade(k, { x, z, w }) {
    if (z < 290 && x < 300) return true // party wall to D038
    if (x < 284) {
      entryTower(k, w)
      return true
    }
    if (x < 290) {
      // The northern recess is short on the map. Continue the laboratory
      // lights around both returns, including the facing wall on D038.
      labRange(k, w, w > 7 ? 3 : 2)
      if (w > 7) pipe(k, -w / 2 + 0.222, 11.56)
    } else if (x < 300) {
      const end = 13.89
      k.at(-end / 2, 0, 0, 0, () => labRange(k, w - end, 7))
      k.at((w - end) / 2, 0, 0, 0, () => labRange(k, end, 5, [], 3))
      for (const p of [-w / 2 + 2.655, w / 2 - end, w / 2 - 0.31]) pipe(k, p, 11.62)
    } else if (z > 330) {
      labRange(k, w, 5, [-0.347], 3)
      k.at(-0.347, 0, 0.065, 0, () => serviceDoor(k))
      for (const s of [-1, 1]) pipe(k, s * 6.59, 11.5)
    } else if (z < 290) {
      labRange(k, w, 1)
    } else {
      const doors = z > 323 ? [-1.168] : z > 317 ? [-2.458, 2.939] : x > 325 ? [] : x > 315 ? [4.454] : [-8.372]
      const n = z > 323 ? 2 : z > 317 ? 3 : x > 315 ? 5 : 8
      labRange(k, w, n, doors, n === 8 ? 3 : 0)
      for (const d of doors) k.at(d, 0, 0, 0, () => serviceDoor(k, d === 4.454))
      pipe(k, w / 2 - 0.259, 11.64)
      // Equipment on the service court, clear of the paths below it.
      if (n > 3) {
        const p = -w / 2 + w / n
        for (const y of [3.71, 5.72]) condenser(k, p, y)
        k.cyl(p + 0.329, 10.52, 0.199, 0.137, 0.137, 9.636, 'metal:#a4aaad', 8)
        k.cyl(p + 0.329, 15.35, 0.199, 0.19, 0.19, 0.125, 'metal:#838994', 8)
      }
    }
    return true
  },
  extra(k) {
    k.at(283.74, 14.9, 306.01, -1.154, () => {
      k.at(2.61, 0, -7.28, 0, () => roofLab(k, 25.56, 10.21, 4.3))
      k.at(26.58, 0, -7.06, 0, () => roofLab(k, 16.38, 8.25, 4.13))
      k.box(28.71, 0.722, -23.4, 4.65, 1.46, 3.01, 'metal:#8e999d')
    })
  },
} satisfies BuildingDetail
