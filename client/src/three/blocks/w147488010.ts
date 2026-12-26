import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import {
  arch,
  brass,
  climber,
  cream,
  freestone,
  iron,
  lead,
  pitched,
  shadow,
  sides,
  stack,
  white,
  worn,
} from './christsCourts'
import type { BuildingDetail } from './types'

// G G Scott junior's Hall. The canted window is at the Lodge end on both
// courts. The smaller oriels and the old lantern mark the screens passage.
const ashlar = 'portland:#e2cfae'
const dark = 'portland:#918069'
const glass = 'leaded:#49565d'

function tracery(k: Kit, w: number, n: number, low: number, high: number) {
  const h = high - low,
    y = low + h / 2,
    pitch = w / n
  panel(k, 0, y, 0.034, w + 0.136, h + 0.175, dark)
  panel(k, 0, y, 0.052, w, h, shadow)
  for (let i = 0; i < n; i++) {
    const x = (i - (n - 1) / 2) * pitch,
      a = pitch - 0.124
    const spring = high - a * 0.529
    panel(k, x, (spring + low) / 2, 0.074, a, spring - low, glass)
    // Paired limestone cusps above each leaded light.
    k.tri([x - a / 2, spring, 0.074], [x + a / 2, spring, 0.074], [x, high - 0.062, 0.074], glass)
    for (const s of sides) {
      k.tri([x + (s * a) / 2, spring - 0.068, 0.107], [x + (s * a) / 2, high, 0.107], [x, high, 0.107], worn)
      k.tri(
        [x + s * a * 0.43, spring, 0.109],
        [x + s * a * 0.5, spring - 0.188, 0.109],
        [x + s * a * 0.5, high - 0.097, 0.109],
        cream
      )
    }
    if (i) k.box(x - pitch / 2, y, 0.079, 0.089, h, 0.136, freestone)
  }
  for (const s of sides) k.box(s * (w / 2 - 0.018), y, 0.065, 0.101, h + 0.103, 0.152, cream)
  k.box(0, low - 0.041, 0.081, w + 0.175, 0.134, 0.252, freestone)
  k.box(0, high + 0.055, 0.073, w + 0.201, 0.131, 0.223, worn)
}

function merlon(k: Kit, x: number, w: number, y: number) {
  k.box(x, y + 0.225, 0.008, w, 0.471, 0.286, ashlar)
  k.box(x, y + 0.467, 0.035, w + 0.071, 0.105, 0.384, worn)
}

// The bay projects above a shallow corbelled base. Keep the three faces
// separate so the transoms return continuously to the wall.
function bayFace(k: Kit, w: number, lights: number) {
  k.box(0, 5.733, -0.112, w + 0.044, 7.546, 0.238, ashlar)
  for (const [bottom, top] of [
    [2.266, 4.182],
    [4.349, 6.178],
    [6.343, 8.207],
  ])
    tracery(k, w - 0.191, lights, bottom, top)
  k.box(0, 8.679, 0, w + 0.119, 0.156, 0.389, worn)
  k.box(0, 9.481, 0, w + 0.135, 0.112, 0.372, freestone)
  merlon(k, 0, w * 0.578, 9.49)
  k.box(0, 2.121, 0, w + 0.088, 0.171, 0.331, cream)
}

function oriel(k: Kit) {
  const depth = 0.878
  k.box(0, 5.769, 0.36, 1.996, 7.42, 0.865, ashlar)
  k.at(0, 0, depth, 0, () => bayFace(k, 1.993, 3))
  for (const s of sides) {
    k.at(s * 1.534, 0, (depth + 0.023) / 2, s * Math.atan2(depth - 0.023, 1.075), () => {
      bayFace(k, Math.hypot(depth - 0.023, 1.075), 2)
    })
    k.tri([s * 0.925, 9.429, depth], [s * 2.109, 9.429, 0], [s * 0.925, 9.429, 0], lead)
    k.tri([s * 0.902, 2.013, depth], [s * 2.075, 2.013, 0], [s * 0.902, 2.013, 0], worn)
  }
  k.box(0, 1.027, 0.083, 4.092, 2.078, 0.273, freestone)
  k.box(0, 1.982, 0.23, 3.343, 0.176, 0.522, worn)
  k.box(0, 1.835, 0.104, 4.222, 0.112, 0.256, cream)
}

function buttress(k: Kit, x: number) {
  for (const [low, high, d] of [
    [0, 1.92, 0.223],
    [1.92, 4.023, 0.536],
    [4.023, 5.86, 0.418],
    [5.86, 6.931, 0.293],
  ]) {
    k.box(x, (low + high) / 2, d / 2, 0.578, high - low, d + 0.023, freestone)
    k.box(x, high, d / 2, 0.655, 0.133, d + 0.078, worn, 0.233)
  }
  k.box(x, 7.132, 0.213, 0.668, 0.148, 0.666, dark, 0.673)
  k.box(x, 7.939, 0.047, 0.186, 1.276, 0.127, worn)
}

function screens(k: Kit, court: boolean) {
  // Painted spandrels on the First Court side. A closed pair of heavy
  // timber leaves backs the opening where the map still has solid wall.
  k.box(0, 1.435, 0.031, 2.287, 2.915, 0.148, worn)
  panel(k, 0, 1.362, 0.12, 1.957, 2.769, court ? '#30463d' : dark)
  panel(k, 0, 1.013, 0.143, 1.739, 2.063, shadow)
  arch(k, 0, 2.036, 0.148, 0.877, 0.532, 0.107, shadow, dark, true)
  for (const s of sides) {
    const x = s * 0.386
    panel(k, x, 0.999, 0.158, 0.75, 2.003, '#463426')
    for (let i = -2; i <= 2; i++) panel(k, x + i * 0.137, 1.009, 0.168, 0.019, 2.012, '#2f211a')
    for (const y of [0.504, 1.554]) k.box(x, y, 0.185, 0.753, 0.071, 0.041, iron)
    k.box(s * 0.132, 1.072, 0.208, 0.069, 0.204, 0.052, brass)
    k.box(s * 1.065, 1.436, 0.117, 0.109, 2.881, 0.192, freestone)
    k.box(s * 1.182, 2.151, 0.166, 0.142, 0.317, 0.142, cream)
    if (court) {
      const u = s * 0.762
      k.cyl(u, 2.519, 0.162, 0.154, 0.154, 0.049, s > 0 ? brass : '#83323d', 8, Math.PI / 2)
      k.box(u, 2.519, 0.195, 0.128, 0.128, 0.04, s > 0 ? '#284038' : brass, 0, 0, Math.PI / 4)
    }
  }
  k.box(0, 2.897, 0.126, 2.508, 0.139, 0.329, dark)
  k.box(0, 3.131, 0.14, 1.583, 0.341, 0.387, worn)
  k.box(0, 3.538, 0.238, 1.894, 0.537, 0.568, freestone)
  k.box(0, 3.884, 0.278, 2.135, 0.172, 0.703, cream)
  k.box(0, 4.982, 0.234, 1.99, 2.108, 0.613, ashlar)
  k.at(0, 0, 0.536, 0, () => tracery(k, 1.708, 3, 4.197, 5.717))
  k.box(0, 6.076, 0.285, 2.055, 0.127, 0.714, worn)
  for (const s of sides) k.box(s * 0.621, 6.294, 0.364, 0.598, 0.317, 0.406, ashlar)
}

function dial(k: Kit) {
  k.box(0, 7.931, 0.099, 1.454, 1.247, 0.163, cream)
  panel(k, 0, 7.919, 0.193, 1.17, 0.963, '#719897')
  for (let i = -2; i <= 2; i++) {
    const x = i * 0.255
    k.tri([0, 8.366, 0.207], [x - 0.019, 7.478, 0.207], [x + 0.019, 7.478, 0.207], cream)
  }
  k.rod(0, 8.368, 0.219, 0, 8.028, 0.669, 0.024, iron, 5)
}

function elevation(k: Kit, w: number, court: boolean) {
  k.box(0, 0.262, 0.025, w, 0.564, 0.144, worn)
  k.box(0, 0.57, 0.043, w, 0.127, 0.216, freestone)
  k.box(0, 8.629, 0.032, w + 0.094, 0.168, 0.388, worn)
  k.box(0, 8.773, 0.052, w + 0.104, 0.117, 0.436, cream)
  k.box(0, 9.47, 0, w + 0.158, 0.151, 0.352, worn)
  const count = court ? 10 : 9
  for (let i = 0; i < count; i++) merlon(k, ((i + 0.5) / count - 0.5) * w, 0.934, 9.478)
  const s = court ? 1 : -1,
    offset = court ? 0 : 0.769
  for (const x of [0.041, 3.172]) {
    k.at(offset + x * s, 0, 0, 0, () => {
      tracery(k, 2.23, 3, 3.209, 7.052)
      k.box(0, 3.079, 0.124, 2.532, 0.127, 0.246, cream)
      k.box(0, 7.255, 0.083, 2.584, 0.154, 0.248, freestone)
    })
    buttress(k, offset + (x + 1.54) * s)
  }
  k.at(offset - 5.147 * s, 0, 0, 0, () => oriel(k))
  k.at(offset + 6.631 * s, 0, 0, 0, () => screens(k, court))
  k.box(offset - 2.276 * s, 4.522, 0.115, 0.119, 8.142, 0.136, iron)
  if (court) {
    k.at(-7.859, 0, 0, 0, () => dial(k))
    // The clipped planting follows the canted bay immediately under the sill.
    k.box(-5.147, 0.756, 0.205, 3.954, 1.521, 0.054, 'foliage:#44612f')
    climber(k, [
      [-7.067, 0.356],
      [-3.228, 0.591],
      [-3.438, 1.32],
      [-6.853, 1.197],
    ])
    climber(k, [
      [-1.802, 0.235],
      [-1.591, 1.546],
      [-1.681, 2.986],
      [-1.286, 3.511],
    ])
    climber(k, [
      [-1.668, 1.057],
      [-0.516, 1.629],
      [0.638, 2.813],
      [1.042, 3.255],
    ])
    climber(k, [
      [2.372, 0.354],
      [2.605, 1.783],
      [3.016, 2.241],
      [3.614, 3.229],
    ])
    climber(k, [
      [4.121, 0.46],
      [3.731, 1.034],
      [3.227, 1.812],
      [4.095, 2.761],
    ])
  }
}

function lantern(k: Kit) {
  k.box(0, 12.967, 0, 1.652, 2.587, 1.652, 'metal:#878584')
  k.box(0, 14.301, 0, 1.969, 0.138, 1.969, iron)
  k.box(0, 14.974, 0, 1.786, 1.299, 1.786, white)
  for (let i = 0; i < 4; i++)
    k.at(0, 0, 0, (i * Math.PI) / 2, () => {
      for (const s of sides) {
        panel(k, s * 0.375, 14.943, 0.91, 0.621, 0.804, 'glass:#38404a')
        panel(k, s * 0.375, 14.943, 0.925, 0.044, 0.827, white)
      }
      panel(k, 0, 14.932, 0.942, 1.417, 0.059, white)
      k.box(0, 12.927, 0.835, 0.062, 2.537, 0.091, iron)
    })
  k.box(0, 15.579, 0, 1.932, 0.18, 1.932, cream)
  k.box(0, 15.698, 0, 2.095, 0.105, 2.095, lead)
  for (const [y, a, b, h] of [
    [15.865, 1.368, 1.452, 0.249],
    [16.093, 1.148, 1.368, 0.214],
    [16.389, 0.229, 1.148, 0.379],
  ])
    k.cyl(0, y, 0, a, b, h, lead, 4, 0, Math.PI / 4)
  k.cyl(0, 16.741, 0, 0.079, 0.132, 0.412, cream, 8)
  k.ball(0, 17.024, 0, 0.139, 0.153, 0.139, brass)
  k.cyl(0, 17.244, 0, 0.008, 0.032, 0.263, brass, 6)
}

export default {
  id: 'w147488010',
  name: "Christ's College Hall and cupola",
  view: [331.21, -151.34, 343.003, -165.506, 6.46],
  wall: ashlar,
  roofRise: 0,
  roof: 'slate:#a98c74',
  facade(k, { w, z }) {
    if (w < 12) return true
    const court = z > -169
    elevation(k, w, court)
    if (court) {
      k.at(0.096, 0, 0.015, 0, () => pitched(k, 17.474, 9.816, 9.168, 4.025, 'slate:#987660', ashlar))
      for (const x of [-8.509, 8.724])
        for (const edge of [0, -9.816]) k.rod(x, 9.242, edge, x, 13.273, -4.908, 0.155, freestone, 6)
      stack(k, -8.363, -4.876, 12.197, 2.289, 0.737, freestone)
      k.at(7.18, 0, -4.844, 0, () => lantern(k))
    }
    return true
  },
  extra(k, b) {
    // The narrow facets of the polygonal stair are below the usual
    // facade cutoff. Follow the survey rather than adding a round tower.
    for (let i = 6; i < 12; i++) {
      const [x, z] = b.points[i],
        [u, v] = b.points[i + 1]
      const w = Math.hypot(u - x, v - z)
      k.at((x + u) / 2, 0, (z + v) / 2, Math.atan2(v - z, x - u), () => {
        k.box(0, 4.589, -0.038, w + 0.035, 9.298, 0.202, 'brick:#b88467')
        k.box(0, 3.387, -0.016, w + 0.075, 0.173, 0.313, worn)
        k.box(0, 9.166, 0, w + 0.094, 0.144, 0.297, worn)
        k.box(0, 9.731, -0.048, w + 0.059, 1.146, 0.282, freestone)
        merlon(k, 0, 0.668, 10.291)
        if (i === 8 || i === 10)
          for (const y of [2.323, 5.372, 8.138]) {
            panel(k, 0, y, 0.086, 0.608, 0.847, freestone)
            panel(k, 0, y, 0.097, 0.402, 0.571, 'leaded:#373c42')
            k.box(0, y - 0.381, 0.109, 0.642, 0.105, 0.152, worn)
          }
      })
    }
    k.cyl(342.921, 10.189, -178.691, 1.497, 1.497, 0.125, lead, 8)
  },
} satisfies BuildingDetail
