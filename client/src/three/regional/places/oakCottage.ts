import type { Feature } from '../../../geo'
import { foundationLevel } from '../../foundations'
import { rigid, type Kit } from '../../kit'
import { climber, creeper } from '../defrevilleParts'
import { casement, paintWall, type Hole } from '../homeFronts'
import { coat, sheet as panel, type Point } from '../homeFinish'
import type { Place } from '../placePainters'
import { gravelUV, pave, pitched, sheet } from '../placeParts'
import { paintYard } from '../yardParts'
import {
  base,
  depth,
  drive,
  end,
  farSeat,
  garden,
  gate,
  hall,
  left,
  nearSeat,
  origin,
  right,
  room,
  setback,
  table,
  width,
  yard,
  yaw,
} from './plans/oakCottage'

const buff = coat('gault:#c9a269:#957854:.43')
const clay = 'slate:#956046',
  tile = coat('slate:#86543d')
const oak = 'wood:#76462a',
  weathered = 'wood:#705746',
  lead = 'metal:#463d36'
const white = '#ece5d5',
  gray = '#65696a'
const ridge = 7.696,
  apex = 3.79,
  front = 5.189,
  rear = 5.473
const fall = (ridge - front) / apex,
  angle = Math.atan(fall)
const light = (x: number, w: number, low: number, top: number, lights = 2): Hole => ({
  kind: 'window',
  x,
  w,
  low,
  top,
  lights,
  deep: 0.107,
})

function wall(k: Kit, w: number, h: number, holes: Hole[], hanging = false) {
  paintWall(k, {
    w,
    base: -0.53,
    tops: [
      [0, h],
      [w, h],
    ],
    holes,
    paint: (y) => (hanging && y > 2.85 ? tile : buff),
  })
  for (const { x, w, low, top, deep, lights } of holes) {
    if (lights) {
      casement(k, x, low, w, top - low, -deep, lights, 'bars', white, 3)
      if (low > 0.36) k.box(x, low - 0.028, -0.019, w + 0.093, 0.067, 0.246, 'stone:#b6a283')
    } else {
      panel(k, x - w / 2, x + w / 2, low, top, -0.133, 'plateGlass:#a6b5ac')
      for (const s of [-1, 1]) {
        k.box(x + (s * (w - 0.07)) / 2, (low + top) / 2, -0.097, 0.07, top - low, 0.082, white)
        k.box(x, s < 0 ? low + 0.09 : top - 0.045, -0.097, w, s < 0 ? 0.18 : 0.09, 0.082, white)
      }
      for (let i = 1; i < 4; i++)
        k.box(
          x - w * 0.5 + (i * w) / 4,
          (low + top) / 2,
          -0.101,
          i === 2 ? 0.084 : 0.023,
          top - low,
          0.052,
          white
        )
      for (let i = 1; i < 5; i++) k.box(x, low + ((top - low) * i) / 5, -0.101, w, 0.021, 0.047, white)
    }
  }
}

function entrance(k: Kit) {
  // The front of the hall sits well beyond the eaves. Only the open
  // oak frame and brick plinths carry the little secondary gable.
  const low = front - fall * hall,
    door = 6.188
  k.at(left, 0, hall, 0, () => {
    wall(k, right - left, low, [light(3.917 - left, 0.637, 1.513, 2.212, 1)])
  })
  for (const s of [-1, 1]) {
    const x = s < 0 ? left : right
    const corners: Point[] = [
      [x, -0.53, hall],
      [x, -0.53, 0],
      [x, front, 0],
      [x, low, hall],
    ]
    sheet(k, s > 0 ? corners : corners.reverse(), buff.tint)
    k.rod(x, low - 0.04, hall + 0.142, x, front, 0, 0.069, lead, 6)
  }
  k.at(door, 0, hall, 0, () => {
    k.box(0, 1.189, 0.03, 1.156, 2.273, 0.092, weathered)
    k.box(0, 1.143, 0.089, 0.983, 2.061, 0.058, oak)
    for (const y of [0.613, 1.641]) {
      for (const s of [-1, 1]) k.box(s * 0.206, y, 0.118, 0.362, 0.805, 0.043, 'wood:#895637')
      k.box(0, y - 0.379, 0.142, 0.782, 0.047, 0.035, 'wood:#9e6a44')
    }
    k.box(0, 1.128, 0.129, 0.38, 0.116, 0.058, lead)
    k.box(0, 1.586, 0.137, 0.12, 0.128, 0.068, lead)
    k.box(0, 2.676, 0.116, 0.17, 0.294, 0.202, lead)
    k.box(0, 2.663, 0.141, 0.127, 0.196, 0.208, '#d9c596')
    k.box(0, 0.067, 0.21, 1.251, 0.158, 0.485, 'stone:#9f8f74')
  })
  const u = 5.91
  for (const x of [5.044, 6.809]) {
    k.box(x, 0.032, 3.873, 0.421, 0.615, 0.421, buff.tint)
    k.box(x, 0.369, 3.873, 0.452, 0.085, 0.458, 'stone:#95856e')
    k.box(x, 0.492, 3.873, 0.294, 0.161, 0.286, lead)
    k.box(x, 1.782, 3.873, 0.184, 2.476, 0.189, weathered)
    k.box(x, 2.946, 3.365, 0.196, 0.187, 1.503, weathered)
  }
  k.box(u, 3.007, 3.874, 2.478, 0.182, 0.166, weathered)
  k.at(u, 0, 3.206, Math.PI / 2, () =>
    pitched(k, {
      w: 0.773,
      d: 1.276,
      ridge: 3.983,
      eaves: 3.331,
      over: 0.054,
      verge: 0.089,
      finish: clay,
      wall: 'wood:#3f3026',
      trim: '#765340',
    })
  )
  for (const s of [-1, 1]) {
    k.box(u + s * 0.68, 3.56, 4.043, 1.559, 0.173, 0.181, weathered, 0, 0, -s * 0.471)
    // Bent oak brace meets the underside of both rafters.
    for (let i = 0; i < 5; i++) {
      const a = i * 0.143,
        b = a + 0.143
      const bottom = 3.068 + a * a * 0.925,
        rise = (b * b - a * a) * 0.925
      k.box(
        u + (s * (a + b)) / 2,
        bottom + rise / 2,
        3.973,
        Math.hypot(0.143, rise) + 0.011,
        0.097,
        0.143,
        weathered,
        0,
        0,
        s * Math.atan2(rise, 0.143)
      )
    }
  }
  k.box(u, 3.967, 4.089, 0.156, 0.831, 0.18, weathered)
  k.cyl(u, 4.415, 4.089, 0.044, 0.129, 0.149, lead, 8)
  const green = ['#536538', '#3b5526', '#647336']
  climber(
    k,
    [
      [4.761, 0.283],
      [4.923, 0.872],
      [5.071, 1.457],
      [4.888, 2.074],
      [4.921, 2.784],
    ],
    0.356,
    53,
    green,
    0.323,
    3.989
  )
  creeper(
    k,
    [
      [4.794, 2.899],
      [5.164, 2.943],
      [5.627, 2.951],
      [6.107, 2.984],
    ],
    0.163,
    44,
    green,
    0.28,
    3.951
  )
}

function roof(k: Kit) {
  const stop = hall + 0.246
  for (const [x, X, z] of [
    [-0.157, left - 0.151, 0.265],
    [left - 0.151, right + 0.148, stop],
    [right + 0.148, width + 0.142, 0.26],
  ]) {
    const y = front - fall * z
    sheet(
      k,
      [
        [x, y, z],
        [X, y, z],
        [X, ridge, -apex],
        [x, ridge, -apex],
      ],
      clay
    )
    k.box((x + X) / 2, y - 0.077, z - 0.044, X - x, 0.133, 0.146, weathered)
    k.box((x + X) / 2, y - 0.069, z + 0.064, X - x, 0.097, 0.102, lead)
  }
  const rearZ = -depth - 0.151
  sheet(
    k,
    [
      [width + 0.142, rear - 0.085, rearZ],
      [-0.157, rear - 0.085, rearZ],
      [-0.157, ridge, -apex],
      [width + 0.142, ridge, -apex],
    ],
    clay
  )
  k.box(width / 2, ridge + 0.025, -apex, width + 0.353, 0.077, 0.222, clay)
  k.box(width / 2, rear - 0.147, rearZ, width + 0.3, 0.121, 0.161, lead)
  for (const x of [0, width]) {
    const profile: Point[] = [
      [x, -0.53, 0],
      [x, -0.53, -depth],
      [x, rear, -depth],
      [x, ridge, -apex],
      [x, front, 0],
    ]
    sheet(k, x > 0 ? profile : profile.reverse(), buff.tint)
    k.rod(x, front, 0, x, ridge, -apex, 0.072, weathered, 6)
    k.rod(x, rear, -depth, x, ridge, -apex, 0.072, weathered, 6)
    const u = x > 0 ? x - 0.357 : x + 0.328
    k.box(u, 7.387, -apex, 0.62, 1.217, 0.618, buff.tint)
    k.box(u, 7.955, -apex, 0.698, 0.111, 0.702, 'stone:#b8a181')
    k.cyl(u, 8.181, -apex, 0.117, 0.132, 0.39, '#a34f34', 8)
    k.cyl(u, 8.377, -apex, 0.157, 0.152, 0.072, '#b9693e', 8)
  }
  for (const [x, z, w, d] of [
    [5.937, 0.869, 1.031, 0.94],
    [9.534, -2.551, 0.631, 0.794],
  ]) {
    const y = front - fall * z
    k.box(x, y + 0.043, z, w, 0.123, d, gray, angle)
    k.box(x, y + 0.114, z + 0.041, w - 0.118, 0.057, d - 0.163, '#94afb6', angle)
    k.box(
      x,
      y + 0.115 + Math.sin(angle) * d * 0.379,
      z - Math.cos(angle) * d * 0.379,
      w,
      0.068,
      0.096,
      lead,
      angle
    )
  }
  k.cyl(5.289, 6.252, -1.451, 0.193, 0.23, 0.225, lead, 8)
  k.cyl(5.289, 6.408, -1.451, 0.127, 0.198, 0.122, '#a3b0a5', 9)
  for (const [x, z, h] of [
    [0.047, 0.072, 5.01],
    [right - 0.046, hall + 0.064, 3.112],
    [10.279, 0.087, 4.927],
    [3.198, -depth - 0.071, 5.334],
    [7.21, -depth - 0.071, 5.334],
  ])
    k.cyl(x, h / 2, z, 0.049, 0.05, h, lead, 7)
}

function frontages(k: Kit) {
  wall(k, left, front, [light(1.121, 1.47, 0.21, 2.207), light(1.502, 1.604, 3.639, 4.749, 3)])
  k.at(right, 0, 0, 0, () => {
    wall(k, width - right, front, [])
    const x = 8.83 - right
    casement(k, x, 1.176, 1.576, 1.013, 0.024, 3, 'bars', '#967150', 6)
    k.box(x, 1.122, 0.064, 1.681, 0.116, 0.159, buff.tint)
    // Pyracantha trained along the wall beneath the bathroom.
    const greens = ['#506329', '#4d632b', '#5c7530']
    const line: [number, number][] = [
      [3.023, 0.053],
      [2.847, 0.637],
      [2.403, 1.095],
      [1.534, 1.326],
      [0.886, 1.393],
    ]
    for (let i = 1; i < line.length; i++) {
      const a = line[i - 1],
        b = line[i]
      k.rod(a[0], a[1], 0.125, b[0], b[1], 0.125, 0.021, weathered, 5)
    }
    climber(k, line, 0.326, 65, greens, 0.291, 0.123)
    creeper(
      k,
      [
        [1.794, 1.274],
        [2.509, 1.422],
        [3.308, 2.102],
      ],
      0.317,
      54,
      greens,
      0.267,
      0.174
    )
    for (let j = 0; j < 31; j++) {
      const x = 0.911 + 0.075 * j
      const y = x < 2.284 ? 1.409 - 0.183 * (x - 0.886) : 1.113 + (x - 2.284) * 0.793
      k.cyl(x, y + 0.108 * Math.sin(j * 13.84), 0.303, 0.013, 0.023, 0.044, '#bb5521', 6, 0.431)
    }
  })
  const c = 9.021
  panel(k, 8.012, width - 0.064, 2.818, 5.295, 0.132, tile.tint)
  k.box((8.012 + width) / 2, 5.281, 0.139, width - 7.985, 0.153, 0.233, gray)
  k.box((8.012 + width) / 2, 2.824, 0.146, width - 7.985, 0.118, 0.237, lead)
  casement(k, c, 3.214, 0.814, 1.397, 0.143, 1, 'plain', gray, 5, undefined, '#7c8e9a')
  k.box(c, 3.164, 0.184, 0.951, 0.098, 0.205, gray)
  k.at(width, 0, -depth, Math.PI, () =>
    wall(
      k,
      width,
      rear,
      [
        light(width - 9.548, 1.644, 0.194, 2.335, 0),
        light(width - 7.96, 0.433, 0.812, 2.144, 1),
        light(width - 5.201, 1.837, 0.866, 2.238, 3),
        light(width - 1.436, 0.838, 1.002, 2.213, 1),
        ...[8.61, 5.46, 1.77].map((u) => light(width - u, 1.865, 3.672, 4.942, 3)),
      ],
      true
    )
  )
}

// The garden room is the only place from which the lounge is visible.
// Its glazed gable faces south. No new route leads through either room.
function gardenRoom(k: Kit) {
  const span = width - room,
    d = garden - depth
  const eave = 2.651,
    peak = 3.629
  const timber = 'wood:#a36a35',
    glass = 'plateGlass:#9db9b7'
  k.at(width, 0, -garden, Math.PI, () => {
    k.box(span / 2, 0.013, -d / 2, span, 0.273, d, 'stone:#c8b99d')
    k.box(0.115, 1.196, -d / 2, 0.226, 2.912, d, buff.tint)
    k.box(span - 0.081, 0.137, -d / 2, 0.161, 0.774, d, buff.tint)
    k.box(span - 0.369, 0.548, -d / 2, 0.678, 0.121, d, timber)
    sheet(
      k,
      [
        [0, eave, -d],
        [0, eave, 0],
        [0, peak, -d / 2],
      ],
      buff.tint
    )
    sheet(
      k,
      [
        [span, eave, 0],
        [span, eave, -d],
        [span, peak, -d / 2],
      ],
      glass
    )
    for (let i = 0; i < 2; i++) {
      const z = i ? -d : 0
      sheet(
        k,
        i
          ? [
              [span, eave, z],
              [0, eave, z],
              [0, peak, -d / 2],
              [span, peak, -d / 2],
            ]
          : [
              [span, peak, -d / 2],
              [0, peak, -d / 2],
              [0, eave, z],
              [span, eave, z],
            ],
        glass
      )
      k.rod(span, eave, z, span, peak, -d / 2, 0.074, timber, 6)
      for (let j = 0; j < 6; j++) {
        const u = 0.189 + ((span - 0.189) * j) / 5
        k.rod(u, eave, z, u, peak, -d / 2, 0.044, timber, 5)
      }
    }
    k.box(span / 2, peak, -d / 2, span + 0.199, 0.142, 0.181, lead)
    panel(k, 0.201, span, 0.129, eave, 0.004, glass)
    for (let i = 0; i <= 7; i++) {
      const x = 0.2 + (i * (span - 0.2)) / 7
      k.box(x, 1.39, 0.019, i % 2 ? 0.043 : 0.081, 2.526, 0.088, timber)
    }
    k.at(span, 0, 0, Math.PI / 2, () => {
      panel(k, 0, d, 0.509, eave, 0.009, glass)
      for (let i = 0; i <= 6; i++) {
        const top = eave + (1 - Math.abs(i - 3) / 3) * (peak - eave)
        k.box((i * d) / 6, (top + 0.514) / 2, 0, i % 3 ? 0.046 : 0.106, top - 0.514, 0.084, timber)
      }
      for (let y of [0.56, 1.073, 1.574, 2.079, eave]) k.box(d / 2, y, 0, d, 0.057, 0.094, timber)
    })
    for (const y of [0.283, 0.591, 1.073, 1.574, 2.079, eave])
      k.box((span + 0.181) / 2, y, 0, span - 0.179, y === 0.283 ? 0.29 : 0.069, 0.112, timber)
  })
  const hearth = 'stock:#bf9a70',
    plaster = '#dfd4bb'
  k.box(9.05, 0.112, -5.452, 3.511, 0.147, 4.47, '#bfa884')
  k.box(9.05, 2.534, -5.452, 3.681, 0.213, 4.52, plaster)
  k.box(9.05, 1.283, -3.275, 3.612, 2.515, 0.139, plaster)
  for (const x of [7.31, width - 0.09]) k.box(x, 1.323, -5.469, 0.124, 2.6, 4.517, plaster)
  k.box(10.554, 0.84, -5.465, 0.514, 1.338, 1.521, hearth)
  k.box(10.28, 0.604, -5.465, 0.058, 0.841, 0.721, '#302721')
  k.box(10.337, 1.551, -5.465, 0.63, 0.106, 1.627, oak)
  k.box(10.553, 2.023, -5.465, 0.502, 0.867, 1.52, plaster)
}

function garage(k: Kit) {
  const h = 2.569,
    hi = 3.841,
    span = end - width
  k.at(width, 0, -setback, 0, () => {
    const d = 7.124 - setback
    k.box(span / 2, (h - 0.423) / 2, -d / 2, span, h + 0.423, d, buff.tint)
    for (const z of [0.004, -d]) {
      const a: Point = [0, h, z],
        b: Point = [span, h, z],
        c: Point = [0, hi, z]
      sheet(k, z > 0 ? [a, b, c] : [b, a, c], weathered)
      k.rod(0, hi, z, span, h, z, 0.07, weathered, 6)
    }
    sheet(
      k,
      [
        [-0.035, hi + 0.065, 0.096],
        [span + 0.146, h - 0.012, 0.096],
        [span + 0.146, h - 0.012, -d - 0.051],
        [-0.035, hi + 0.065, -d - 0.051],
      ],
      clay
    )
    for (let i = 0; i < 7; i++) {
      const w = Math.min(span, (span * (hi - 2.13 - i * 0.238)) / (hi - h))
      k.box(w / 2, 2.219 + i * 0.238, 0.061, w, 0.22, 0.066, weathered)
    }
    k.box(span / 2, 1.01, 0.067, 2.775, 2.204, 0.123, '#352b25')
    k.box(span / 2, 1.022, 0.146, 2.652, 2.091, 0.069, 'wood:#214a3d')
    for (let i = -5; i <= 5; i++) k.box(span / 2 + i * 0.211, 1.022, 0.186, 0.024, 2.061, 0.031, '#183d34')
    k.box(span / 2, 2.257, 0.164, 0.315, 0.15, 0.131, '#e7c78f')
  })
}

function house(k: Kit, site: Feature) {
  k.at(origin[0], k.scope === 'building' ? 0 : base - foundationLevel(site), origin[1], yaw, () => {
    frontages(k)
    roof(k)
    entrance(k)
    gardenRoom(k)
    garage(k)
  })
}

function gates(k: Kit) {
  const [[x, z], [u, v]] = gate
  const run = Math.hypot(u - x, v - z),
    wicket = 0.994,
    plank = 'wood:#ab8256'
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, Math.atan2(z - v, u - x), () => {
      for (const a of [0, wicket, run]) {
        k.box(a, 0.663, 0, 0.148, 1.54, 0.148, plank)
        k.cyl(a, 1.455, 0, 0.035, 0.103, 0.084, plank, 4)
      }
      for (const y of [0.142, 0.39, 0.654, 0.904, 1.161]) {
        k.box(run / 2, y, 0, run, 0.064, 0.053, plank)
        for (const x of [0.214, run - 0.214]) {
          if (y < 0.2 || y > 1) k.box(x, y, 0.041, 0.421, 0.049, 0.022, gray)
        }
      }
      const join = (wicket + run) / 2
      for (const [a, b] of [
        [0, wicket],
        [wicket, join],
        [join, wicket],
        [join, run],
        [run, join],
      ]) {
        k.box(
          (a + b) / 2,
          0.652,
          b > a ? 0.045 : -0.045,
          Math.hypot(1.022, b - a),
          0.067,
          0.044,
          plank,
          0,
          0,
          Math.atan2(1.022, b - a)
        )
      }
      for (const s of [-1, 1]) {
        const x = s < 0 ? -0.973 : run + 0.914
        for (const y of [1.513, 1.716]) k.box(x, y, 0, 1.88, 0.051, 0.069, weathered)
        for (let j = -4; j <= 4; j++) k.box(x + j * 0.224, 1.593, 0, 0.052, 0.348, 0.081, weathered)
      }
    })
  )
}

function terrace(k: Kit) {
  const [x, z] = table,
    board = 'wood:#957858'
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, yaw, () => {
      for (const t of [-1, 1])
        for (const s of [-1, 1]) k.box(0.694 * t, 0.37, 0.371 * s, 0.081, 0.757, 0.08, board)
      for (let i = -3; i <= 3; i++) k.box(0, 0.783, i * 0.123, 1.555, 0.054, 0.112, board)
    })
  )
  for (const [x, z, angle] of [
    [...nearSeat, yaw + 0.08],
    [...farSeat, yaw + Math.PI - 0.08],
  ]) {
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, angle, () => {
        k.box(0, 0.446, 0, 1.617, 0.076, 0.53, board)
        k.box(0, 0.917, -0.29, 1.632, 0.121, 0.07, board)
        for (let i = -5; i <= 5; i++) k.box(i * 0.141, 0.665, -0.29, 0.065, 0.447, 0.051, board)
        for (const s of [-1, 1]) {
          k.box(0.784 * s, 0.474, -0.29, 0.071, 0.97, 0.072, board)
          k.box(0.784 * s, 0.304, 0.251, 0.08, 0.667, 0.08, board)
          k.box(0.784 * s, 0.647, 0, 0.092, 0.067, 0.654, board)
        }
      })
    )
  }
}

export default {
  homes: { w179424810: house },
  *paint(k) {
    yield* paintYard(k, yard)
    pave(k, drive, 0.018, 'looseGravel:#be9e74', gravelUV)
    gates(k)
    yield
    terrace(k)
  },
} satisfies Place
