import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { block, plate, reveal, ribbon, type Pt } from '../regional/bodleyMasonry'
import type { BuildingDetail } from './types'
import { collegeWall, fired, iron, stone } from './garretWindows'
import { bath, border, gable, honey, lights, red, shadow, worn } from './lathamLawn'
import { downpipe, lead, panel, roundel } from './trinityHall'
import { cantedBay } from './trinityHallBays'

// N Chadwick, Latham Lawn, 9 April 2016, https://www.geograph.org.uk/photo/5145224
// The two canted bays here flank the projecting stair. The flat-parapet
// bay beyond the right pipe is w165737328. Keep the lane elevation below.
const sides = [-1, 1]
const joints = [0.364, 0.748, 1.138, 1.523, 1.905, 2.283, 2.653, 2.973]
type Point = [number, number, number]

function wall(k: Kit, a: Vec2, b: Vec2, paint: (w: number) => void) {
  const dx = b[0] - a[0],
    dz = b[1] - a[1]
  k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, Math.atan2(-dz, dx), () => paint(Math.hypot(dx, dz)))
}

function oriel(k: Kit, x: number, east: boolean) {
  const middle = east ? 1.752 : 1.876
  const run = east ? 0.49 : 0.562
  const depth = east ? 0.773 : 0.756
  lights(k, x, 1.476, 3.126, east ? 2.29 : 2.386, 4)
  // The projecting floor narrows to a sloping stone apron above the
  // four flush ground lights. The windows above have a single light in
  // each return, continuing around both upper floors.
  cantedBay(k, x, 3.789, 9.432, middle, run, depth, bath, (w, front) => {
    for (const y of [3.851, 4.21, 6.471, 7.178, 9.376]) {
      k.box(0, y, 0.033, w + 0.076, 0.139, 0.187, y === 4.21 ? honey : worn)
      if (y === 7.178 || y === 9.376) k.box(0, y + 0.093, 0.056, w + 0.122, 0.045, 0.212, lead)
    }
    const n = front ? 3 : 1
    lights(k, 0, 4.512, 6.207, w - 0.237, n)
    lights(k, 0, 7.431, 9.051, w - 0.237, n, false)
    const count = front ? 8 : 4
    for (let i = 0; i < count; i++) {
      const u = ((i + 0.5) / count - 0.5) * w
      const r = (w / count) * 0.5
      k.tri([u - r, 6.814, 0.018], [u, 6.724, 0.018], [u + r, 6.814, 0.018], worn)
      k.tri([u - r, 6.814, 0.018], [u + r, 6.814, 0.018], [u, 6.904, 0.018], worn)
      roundel(k, u, 6.814, 0.023, 0.038, honey)
    }
  })
  const skirt: Pt[] = [
    [-middle / 2 - run, 0],
    [-middle / 2, depth],
    [middle / 2, depth],
    [middle / 2 + run, 0],
  ]
  // The stepped corbel tapers down to the string course above the ground-floor lights.
  const layers: [number, number, number, string][] = [
    [3.414, 0.802, 0.09, shadow],
    [3.474, 0.852, 0.163, bath],
    [3.516, 0.858, 0.174, shadow],
    [3.576, 0.907, 0.388, bath],
    [3.614, 0.915, 0.423, worn],
    [3.743, 0.987, 0.93, bath],
    [3.839, 1, 1.021, worn],
  ]
  for (let j = 1; j < skirt.length; j++) {
    for (let i = 1; i < layers.length; i++) {
      const point = (p: number, row: number): Point => {
        const [u, v] = skirt[p],
          [y, scale, slope] = layers[row]
        return [x + u * scale, y, v * slope]
      }
      const a = point(j - 1, i - 1),
        b = point(j, i - 1),
        c = point(j, i),
        d = point(j - 1, i)
      k.tri(a, b, c, layers[i][3])
      k.tri(a, c, d, layers[i][3])
    }
  }
}

// A dark recessed door and the banded Bath stone on the two returns.
// The shield, rolled leaves and cap are the pale relief seen against
// the brick. The charges and the small date panel are indistinct.
function porch(k: Kit, w: number) {
  const arch = (r: number, low: number): Pt[] => [
    [-r, low],
    [r, low],
    ...Array.from(
      { length: 17 },
      (_, i): Pt => [r * Math.cos((i * Math.PI) / 16), 2.085 + r * Math.sin((i * Math.PI) / 16)]
    ),
  ]
  const face = arch(0.689, 0.207),
    back = arch(0.616, 0.204)
  plate(
    k,
    [
      [-w / 2, -0.15],
      [w / 2, -0.15],
      [w / 2, 3.32],
      [-w / 2, 3.32],
    ],
    [face],
    0.01,
    worn
  )
  reveal(k, face, back, 0.011, 0.241, bath)
  plate(k, back, [], -0.23, '#35211b')
  for (let j = -5; j <= 5; j++) {
    const x = j * 0.109
    const high = 2.076 + Math.sqrt(0.61 ** 2 - (Math.abs(x) + 0.051) ** 2)
    block(k, x, 0.204, high, 0.104, -0.229, -0.191, j % 2 ? '#613923' : '#57311f')
  }
  k.cyl(0.343, 1.137, -0.159, 0.041, 0.047, 0.076, 'metal:#b19864', 7, Math.PI / 2)
  ribbon(k, arch(0.748, 0.217).slice(2), 0.108, -0.027, 0.134, honey)
  k.box(0, 0.086, -0.041, 1.413, 0.246, 0.784, stone)
  k.box(0, 0.011, 0.373, 1.618, 0.187, 0.44, 'stone:#ac9f8e')
  for (const s of sides) {
    for (const y of joints) {
      const strip = w / 2 - 1.221
      panel(k, s * (w / 2 - strip / 2), y, 0.016, strip, 0.018, shadow)
    }
    const u = 1.014 * s
    block(k, 0.752 * s, 0.084, 2.084, 0.133, -0.006, 0.136, honey)
    block(k, u, -0.163, 0.769, 0.456, -0.034, 0.273, bath, true)
    k.cyl(u, 1.504, 0.133, 0.147, 0.18, 1.474, bath, 9)
    for (const y of [0.745, 0.866, 2.162, 2.285]) k.box(u, y, 0.129, 0.457, 0.102, 0.469, y < 1 ? worn : honey)
    k.box(u, 2.629, 0.157, 0.331, 0.643, 0.269, bath)
    for (let i = -1; i <= 1; i++) block(k, u + i * 0.089, 2.393, 2.886, 0.037, 0.252, 0.318, worn)
    k.box(u, 2.986, 0.135, 0.521, 0.178, 0.466, honey)
    k.box(s * 1.181, 3.589, 0.099, 1.397, 0.145, 0.334, bath, 0, 0, -s * 0.401)
    k.box(s * 1.181, 3.694, 0.148, 1.436, 0.061, 0.351, honey, 0, 0, -s * 0.401)
    k.box(s * 0.546, 2.926, 0.198, 0.051, 0.425, 0.294, iron)
    k.cyl(s * 0.546, 2.753, 0.327, 0.112, 0.075, 0.283, 'glass:#ac9d75', 6)
    k.cyl(s * 0.546, 2.941, 0.327, 0.023, 0.159, 0.104, iron, 6)
  }
  for (const y of [3.081, 3.203, 3.334])
    k.box(0, y, 0.112, w + 0.045, 0.141, y === 3.203 ? 0.306 : 0.436, y === 3.203 ? worn : bath)
  k.box(0, 3.125, 0.336, 1.067, 0.31, 0.071, worn)
  panel(k, 0, 3.125, 0.374, 0.973, 0.242, shadow)
  const crest: Pt[] = [
    [-0.304, 4.252],
    [-0.275, 3.838],
    [0, 3.682],
    [0.275, 3.838],
    [0.304, 4.252],
  ]
  plate(k, crest, [], 0.358, worn)
  reveal(k, crest, crest, 0.035, -0.323, worn)
  roundel(k, 0, 3.976, 0.381, 0.134, shadow)
  roundel(k, 0.036, 4.005, 0.39, 0.104, worn)
  for (const s of sides) {
    const p = (u: number, y: number): Pt => [u * s, y]
    ribbon(
      k,
      [p(0, 3.477), p(0.373, 3.648), p(0.491, 3.95), p(0.362, 4.223), p(0.091, 4.322)],
      0.137,
      0.015,
      0.278,
      worn
    )
    for (let i = 0; i < 4; i++) {
      const y = 3.632 + i * 0.21
      ribbon(
        k,
        [p(0.285, y), p(0.451, y + 0.045), p(0.581, y - 0.081), p(0.53, y - 0.119)],
        0.066,
        0.2,
        0.336,
        bath
      )
    }
    ribbon(k, [p(0.319, 4.203), p(0.211, 4.443), p(0, 4.569)], 0.101, 0.041, 0.235, bath)
  }
  k.cyl(0, 4.339, 0.243, 0.089, 0.151, 0.242, bath, 7)
}

function stair(k: Kit, p: Vec2[]) {
  wall(k, p[4], p[2], (w) => {
    porch(k, w)
    for (const s of sides) border(k, s * (w / 2 - 0.294), s * 0.012, 0.578)
    k.box(0, 4.728, 0.024, w + 0.037, 0.108, 0.148, bath)
    k.box(0, 5.169, -0.083, w, 4.002, 0.212, red)
    lights(k, 0, 5.435, 6.52, 2.158, 3, false, false)
    gable(k, 0, w + 0.017, 7.166, 8.981, 1.788)
    block(k, 0, 7.315, 7.946, 0.928, 0.04, 0.134, bath, true)
    panel(k, 0, 7.638, 0.14, 0.756, 0.483, worn)
    for (const s of sides) {
      k.box(s * (w / 2 - 0.147), 7.032, 0.037, 0.386, 0.135, 0.214, honey)
      k.box(s * (w / 2 - 0.098), 7.223, 0.037, 0.274, 0.102, 0.212, honey)
    }
  })
  for (const [a, b] of [
    [p[5], p[4]],
    [p[2], p[1]],
  ]) {
    wall(k, a, b, (w) => {
      border(k, 0, a === p[2] ? 0.046 : -0.018, w - 0.029)
      k.box(0, 1.5, -0.084, w + 0.022, 3.366, 0.168, worn)
      k.box(0, 5.193, -0.082, w + 0.018, 3.995, 0.164, red)
      for (const y of joints) {
        panel(k, 0, y, 0.007, w, 0.022, shadow)
      }
      for (const y of [3.108, 3.336, 4.738])
        k.box(0, y, 0.018, w + 0.056, 0.122, y === 4.738 ? 0.099 : 0.266, bath)
      lights(k, 0, 3.678, 4.512, 0.693, 1, false, false)
      k.box(0, 7.084, 0.021, w + 0.115, 0.115, 0.207, lead)
    })
  }
}

export default {
  id: 'w165737340',
  name: 'Trinity Hall · Latham range',
  view: [-192.29, -237.89, -185.31, -235.01, 3.262],
  wall: fired,
  // Only the first storeys project to vertices 2–4. Leave the measured
  // eave and ridge on the complete lane range. Rebuild the stair on its
  // original plan below and leave the existing collision ring in place.
  shell(b) {
    return { ...b, points: [...b.points.slice(0, 2), ...b.points.slice(5)] }
  },
  extra(k, { points: p }, h) {
    stair(k, p)
    for (const [a, b] of [
      [p[6], p[5]],
      [p[5], p[1]],
      [p[1], p[0]],
    ]) {
      wall(k, a, b, (w) => {
        panel(k, 0, (h - 0.216) / 2, 0.014, w, h + 0.216, red)
        for (const y of [0.763, 3.456, 6.917, 9.681])
          k.box(0, y, 0.059, w + 0.016, 0.114, 0.141, y === 0.763 ? bath : worn)
        k.box(0, h - 0.012, -0.068, w + 0.033, 0.092, 0.196, lead)
      })
    }
    wall(k, p[6], p[5], (w) => {
      const west = -1.109
      border(k, -1.196, -0.031, 3.055)
      border(k, 2.137, -0.013, 3.58)
      oriel(k, west, false)
      const right = w / 2 - 2.149
      lights(k, right, 1.484, 3.119, 1.548, 3)
      // The two rows between stair and canted oriel project over the
      // flush ground light. Their depth is estimated from the strip of
      // glass and the jutting stone apron seen past the porch.
      k.at(right, 0, 0.674, 0, () => {
        k.box(0, 6.711, -0.346, 2.202, 5.586, 0.692, worn)
        lights(k, 0, 4.264, 6.123, 1.753, 3)
        lights(k, 0, 7.268, 9.051, 1.753, 3, false)
        for (const y of [4.003, 6.596, 7.029, 9.319]) k.box(0, y, 0.056, 2.281, 0.167, 0.214, bath)
        k.box(0, 9.496, -0.276, 2.316, 0.079, 0.889, lead)
        k.box(0, 3.866, -0.29, 2.109, 0.334, 0.846, bath, -0.483)
      })
      for (const [x, width] of [
        [-0.826, 3.626],
        [2.579, 3.184],
      ]) {
        gable(k, x, width, 10.467, 12.72, 1.833)
        lights(k, x, 10.073, 11.537, 1.989, 3, false, false)
      }
      downpipe(k, 0.873, 10.447)
      downpipe(k, -w / 2 + 0.139, 11.985)
    })
    wall(k, p[1], p[0], (w) => {
      border(k, -w / 4, 0.065, w / 2)
      border(k, w / 4, 0.098, w / 2)
      oriel(k, -0.076, true)
      // Thin bare stems cross the brick and the foot of these four lights.
      for (const [u, turn] of [
        [-0.603, 1],
        [0.779, -1],
      ]) {
        const bark = '#655145'
        const fork: Point = [u + 0.113 * turn, 0.781, 0.268]
        k.tri([u - 0.026, 0.083, 0.328], [u + 0.027, 0.083, 0.328], fork, bark)
        for (const [dx, h] of [
          [-0.479, 2.414],
          [0.375, 1.865],
          [-0.024, 3.262],
        ]) {
          k.tri(
            [fork[0] - 0.018, 0.759, 0.269],
            [fork[0] + 0.018, 0.759, 0.269],
            [u + dx * turn, h, 0.353],
            bark
          )
        }
      }
      downpipe(k, -w / 2 + 0.058, 10.192)
      lights(k, 0, 10.072, 11.479, 1.944, 3, false, false)
    })
  },
  facade(k, { w, h, x, z, yaw }) {
    if (x > -183.43 && Math.cos(yaw + 0.646) > 0.988) return true
    if (x > -180 || z > -231) return false
    collegeWall(k, w, h, Math.max(1, Math.round(w / 3)), false, 4)
    k.box(0, 3.082, 0.121, w, 0.141, 0.299, stone)
    return true
  },
} satisfies BuildingDetail
