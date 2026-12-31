import type { Vec2 } from '../../geo'
import { buildingLevel } from '../foundations'
import type { Kit } from '../kit'
import {
  along,
  blue,
  buff,
  concrete,
  cornExchange,
  iron,
  louvres,
  plinth,
  rail,
  storey,
  walk,
  zinc,
} from './cornExchangeWalk'
import { bistro, counter as repairCounter, shelves } from './displayJoinery'
import { cyclePlinth, helmets } from './cycleKingShowroom'
import type { BuildingDetail } from './types'

// The 2016 Historic Core Appraisal, Lion Yard pp2–4, describes the
// restaurant on Fisher Square and Corn Exchange Street p3 shows the
// walk passing UNDER the curved blue band at the foot of the brick drum.
const id = 'w5236376'
const parking = 'w163574957'
const frame = 'enamel:#d9dcd8'
const graphite = 'metal:#485055'
const glass = 'glass:#667d89'
const counter = '#9a6541'

function sill(k: Kit, x: number) {
  return k.scope === 'district' ? k.ground(x, 0.12) - buildingLevel(parking) : 0
}

function deli(k: Kit, w: number, floor: number, display: boolean) {
  // Stainless pendant shades over the counter, and open shelves behind
  // the outer pane, based on the restaurant's own photograph.
  k.box(0, floor + 0.409, -0.721, w - 0.789, 0.846, 0.692, counter)
  k.box(0, floor + 0.864, -0.725, w - 0.723, 0.071, 0.775, frame)
  k.box(0, floor + 0.163, -0.366, w - 0.782, 0.075, 0.027, graphite)
  for (const i of [-1, 0, 1]) k.box((i * (w - 0.9)) / 4, floor + 0.52, -0.369, 0.024, 0.624, 0.021, '#6d402a')
  for (const s of [-1, 1]) {
    const x = s * 0.786
    k.box(x, 4.037, -0.75, 0.014, 0.729, 0.014, graphite)
    k.cyl(x, 3.723, -0.75, 0.059, 0.177, 0.237, zinc, 8)
    k.cyl(x, 3.603, -0.75, 0.151, 0.151, 0.021, '!#ffdeaa', 8)
  }
  if (display) {
    const stock = ['#893625', '#ca9a4b', '#e0c290', '#345442', '#a95c35']
    for (const s of [-1, 1]) k.box(s * (w / 2 - 0.51), floor + 1.417, -1.13, 0.06, 1.079, 0.076, graphite)
    for (let j = 0; j < 3; ++j) {
      const y = floor + 0.925 + j * 0.444
      k.box(0, y, -1.005, w - 0.967, 0.047, 0.356, frame)
      for (let m = -4; m <= 4; ++m) {
        const h = 0.207 + ((j + m + 4) % 3) * 0.064
        const x = m * 0.302
        if (j === 1 && m > 0) {
          k.cyl(x, y + 0.156, -0.975, 0.079, 0.084, 0.264, '#4c5230', 8)
          k.cyl(x, y + 0.341, -0.975, 0.031, 0.039, 0.106, '#4c5230', 8)
          k.box(x, y + 0.152, -0.898, 0.119, 0.117, 0.019, '#f7dea1')
        } else {
          k.box(x, y + h / 2 + 0.024, -0.975, 0.228, h, 0.152, stock[(j * 3 + m + 4) % stock.length])
          if ((j + m) % 2) k.box(x, y + 0.146, -0.889, 0.166, 0.074, 0.022, '#f1dfbd')
        }
        if (m % 3 === 0) k.box(x, y, -0.818, 0.164, 0.065, 0.022, '#f6eccf')
      }
    }
  } else {
    k.box(0, floor + 1.117, -0.671, w - 0.827, 0.045, 0.643, zinc)
    for (const x of [-1.455, 0, 1.455]) k.box(x, floor + 0.998, -0.639, 0.059, 0.203, 0.277, zinc)
    for (let m = -3; m <= 3; ++m) {
      const wide = m % 2
      k.cyl(
        m * 0.368,
        floor + 1.189,
        -0.58,
        wide ? 0.151 : 0.127,
        0.143,
        0.102,
        wide ? '#cd8e53' : '#996033',
        8
      )
    }
  }
}

function restaurant(k: Kit, w: number, bay: number, floor: number) {
  const door = bay === 19
  const foot = sill(k, w / 2)
  const threshold = foot + (door ? 0.014 : 0.09)
  k.box(w / 2, (threshold - 0.67) / 2, -0.379, w, threshold + 0.67, 0.694, concrete)
  k.box(w / 2, 4.614, -0.383, w + 0.032, 0.423, 0.791, graphite)
  k.box(w / 2, 6.411, -0.119, w, 3.289, 0.119, glass)
  k.box(w / 2, 8.116, -0.019, w + 0.047, 0.254, 0.296, zinc)
  for (const h of [4.328, 4.857, 7.452]) k.box(w / 2, h, 0.027, w + 0.019, 0.089, 0.162, frame)
  if (door) {
    // AccessAble records a level threshold and a 1.80 m clear opening.
    k.box(w / 2, (4.338 + foot) / 2, -0.038, w, 4.338 - foot, 0.022, 'plateGlass:#aac2c7')
    k.box(w / 2, foot + 2.297, 0.049, w - 0.26, 0.107, 0.171, frame)
    k.box(w / 2, 4.6, 0.103, 3.521, 0.659, 0.155, blue)
    k.sign(w / 2, 4.607, 0.191, 3.463, 0.597, "Carluccio's", '#20396a', '#f9f6eb', 0, {
      height: 0.82,
      weight: 500,
      border: false,
    })
    for (const s of [-1, 1]) {
      k.box(w / 2 + s * 1.822, foot + 0.135, 0.027, 1.694, 0.089, 0.162, frame)
      k.box(w / 2 + s * 0.167, foot + 1.04, 0.176, 0.032, 0.895, 0.047, zinc)
      for (const h of [0.636, 1.454]) k.box(w / 2 + s * 0.167, foot + h, 0.067, 0.034, 0.041, 0.198, zinc)
      k.box(w / 2 + s * 1.738, foot + 0.957, 0.039, 1.273, 0.068, 0.119, frame)
    }
  } else {
    k.at(w / 2, 0, 0, 0, () => deli(k, w, floor, bay === 18))
    k.box(w / 2, (4.32 + foot) / 2, -0.049, w, 4.32 - foot, 0.026, 'plateGlass:#aac2c7')
    k.box(w / 2, foot + 0.135, 0.027, w + 0.019, 0.089, 0.162, frame)
  }
  const bars = door ? [0.08, w / 2 - 0.94, w / 2, w / 2 + 0.94] : [0.08, w / 3, (w * 2) / 3]
  for (const x of bars) k.box(x, (8.03 + foot) / 2, 0.025, 0.079, 8.053 - foot, 0.137, frame)
  k.cyl(w - 0.017, (8.116 + foot) / 2, -0.065, 0.152, 0.152, 8.116 - foot, frame, 10)
}

function stairs(k: Kit, w: number) {
  const foot = sill(k, 0)
  const rise = walk - foot
  const treads = 16
  for (let i = 0; i < treads; ++i) {
    const y = foot + (rise * (i + 1)) / treads
    k.box(((i + 0.5) * w) / treads, (y - 0.35) / 2, -1.166, w / treads, y + 0.35, 2.33, plinth)
  }
  rail(k, w, foot, rise)
  k.at(0, 0, -2.19, 0, () => rail(k, w, foot, rise))
}

// Draw the restaurant as a fan within the drum. The stair-head at the
// western jamb and both ends of the service wall remain where surveyed.
function diningRoom(k: Kit, p: Vec2[], core: Vec2[]) {
  const inset: Vec2[] = [core[0], [-29.34, -18.27], [-29.34, -11.14], core[3]]
  const room = [p[19], p[18], p[17], p[15], ...inset.slice().reverse()]
  const floor = k.scope === 'district' ? k.ground(-34.07, -17.12) - buildingLevel(parking) + 0.022 : 0.022
  storey(k, [...inset, ...core.slice(4)], -0.692, 4.391, buff)
  storey(k, core, 4.391, 8.209, buff)
  storey(k, room, floor - 0.092, floor, '#8b7762', '#aa987e')
  storey(k, room, 4.37, 4.407, '#ede3c9')
  along(k, p[15], core[3], (w) => k.box(w / 2, 2.131, 0, w, 4.55, 0.129, 'plaster:#d1b994'))
  // A blue banquette and marble-topped tables behind the door. The
  // original shelf of packets and pastry counter remain on the curve.
  k.at(-29.34, floor, -14.705, -Math.PI / 2, () => {
    k.box(0, 1.783, 0.09, 7.13, 3.996, 0.153, 'plaster:#e2c99c')
    k.box(0, 2.604, 0.211, 6.931, 0.095, 0.133, counter)
    k.at(1.983, 0, 0.382, 0, () => shelves(k, 2.799, counter, ['#dcad65', '#863e30', '#aca85b', '#5d7047']))
    k.box(-1.62, 0.329, 0.534, 3.483, 0.658, 0.654, blue)
    k.box(-1.62, 0.951, 0.322, 3.483, 0.641, 0.248, blue)
    for (const x of [-2.49, -0.74]) {
      k.box(x, 1.949, 0.208, 0.896, 0.943, 0.071, frame)
      k.box(x, 1.949, 0.254, 0.727, 0.774, 0.035, x < -1 ? '#719c9c' : '#c78148')
      // Small landscape prints above the tables.
      k.cyl(x - 0.154, 2.089, 0.278, 0.114, 0.114, 0.012, '#f7d78a', 12, Math.PI / 2)
      k.tri([x - 0.36, 1.563, 0.288], [x + 0.36, 1.563, 0.288], [x + 0.36, 2.061, 0.288], blue)
      k.tri([x - 0.36, 1.563, 0.297], [x + 0.36, 1.563, 0.297], [x - 0.36, 1.897, 0.297], '#547558')
      k.cyl(x, 0.419, 1.279, 0.052, 0.083, 0.836, graphite, 8)
      k.box(x, 0.844, 1.279, 1.22, 0.074, 0.736, frame)
      k.cyl(x, 1.001, 1.149, 0.049, 0.054, 0.24, '#4c5230', 8)
      k.cyl(x, 1.163, 1.149, 0.023, 0.03, 0.084, '#4c5230', 8)
      k.box(x + 0.084, 1.012, 1.043, 0.196, 0.264, 0.049, blue, 0, 0.31)
      for (const s of [-1, 1]) k.cyl(x + s * 0.32, 0.895, 1.279, 0.138, 0.119, 0.028, '#f5f1e5', 10)
    }
    for (const x of [-2.48, -0.72, 1.055, 2.8]) {
      k.box(x, (4.37 - floor + 2.138) / 2, 1.288, 0.015, 4.37 - floor - 2.138, 0.015, graphite)
      k.cyl(x, 2.171, 1.288, 0.08, 0.223, 0.243, zinc, 10)
      k.cyl(x, 2.048, 1.288, 0.203, 0.203, 0.018, '!#ffdfad', 10)
    }
    for (const x of [0.68, 2.79]) k.at(x, 0, 2.764, 0.1, () => bistro(k, frame, blue))
  })
  return floor
}

function corner(k: Kit, p: Vec2[]) {
  // The public front is 19 → 7. Everything from 7 back to 0 coincides
  // with w163574957, including the car ramps and the Hilton return.
  const back: Vec2[] = [[-0.28, -11.251], [-14.594, -11.801], p[22], p[21], p[20]]
  const front = [p[19], p[18], p[17], p[15], p[14], p[13], p[12], p[11], p[10]]
  const core: Vec2[] = [
    [-31.446, -19.927],
    [-33.851, -14.375],
    [-33.836, -10.509],
    [-32.096, -7.981],
    [-29.22, -5.138],
    [-26.725, -4.317],
    [-23.751, -4.356],
    [-20.421, -5.286],
    [-17.329, -6.306],
    [-11.355, -7.328],
    [-0.169, -6.81],
    ...back,
  ]
  const floor = diningRoom(k, p, core)
  along(k, p[19], core[0], (w) => k.box(w / 2, 4.016, 0, w + 0.03, 8.387, 0.136, buff))
  for (const [a, b] of [
    [19, 18],
    [18, 17],
    [17, 15],
  ])
    along(k, p[a], p[b], (w) => restaurant(k, w, a, floor))
  const upper: Vec2[] = [...front, [-12.047, -4.674], [-0.086, -3.074], ...back]
  storey(k, upper, 8.203, 17.167, buff, 'metal:#8e8d88')
  for (let i = 0; i < front.length - 1; ++i) {
    along(k, front[i], front[i + 1], (w) => {
      const street = i >= 3
      if (street) {
        louvres(k, w, 7.041, 9.747, 0.035, 'enamel:#647d92', 'metal:#bbc2c5')
        k.box(w / 2, 7.075, -0.671, w, 0.123, 1.551, graphite)
      }
      const base = street ? 9.928 : 8.241
      k.box(w / 2, base, 0.068, w + 0.069, 0.384, 0.198, zinc)
      if (i !== 7) {
        const x = w * 0.47
        const foot = 10.284,
          h = 4.312
        k.box(x, foot + h / 2, 0.017, 0.631, h, 0.057, graphite)
        k.box(x, foot + h / 2, 0.063, 0.419, h - 0.144, 0.049, glass)
        k.box(x, foot, 0.128, 0.719, 0.072, 0.267, zinc)
        for (const s of [-1, 1]) k.box(x + s * 0.331, foot + h / 2, 0.082, 0.118, h + 0.052, 0.183, buff)
      }
      k.box(w / 2, 17.149, 0.016, w + 0.056, 0.162, 0.224, zinc)
    })
  }
  // The narrow glazed band is cantilevered over the upper pavement.
  storey(k, [...front.slice(3), [-16.91, -6.83], [-28.51, -5.742], [-31.68, -7.867]], 7.109, 8.228, graphite)
  storey(
    k,
    [p[14], p[13], p[12], p[11], p[10], p[9], [-11.218, -7.73], [-23.76, -6.246], [-29.344, -4.809]],
    -0.698,
    3.513,
    plinth
  )
  storey(
    k,
    [p[14], p[13], p[12], p[11], p[10], p[9], p[8], p[7], [-0.196, -7.84], [-23.76, -6.246], [-29.344, -4.809]],
    3.511,
    walk,
    concrete,
    'flags:#9f9a90'
  )
  along(k, p[15], p[14], (w) => stairs(k, w))
  for (let i = 14; i > 7; --i) along(k, p[i], p[i - 1], (w) => rail(k, w))
  for (let i = 4; i < 8; ++i)
    along(k, core[i], core[i + 1], (w) => {
      k.box(w / 2, 5.356, 0.049, w - 0.175, 3.034, 0.133, 'glass:#536368')
      k.box(w / 2, 5.356, 0.138, 0.079, 3.034, 0.104, zinc)
      k.box(w / 2, 6.307, 0.139, w - 0.123, 0.071, 0.101, zinc)
    })
  storey(
    k,
    [
      [-29.687, -12.108],
      [-21.717, -8.62],
      [-4.924, -9.941],
      [-5.427, -11.283],
      [-14.681, -11.927],
      [-14.566, -23.147],
      [-26.312, -24.712],
      [-29.61, -20.01],
    ],
    17.137,
    19.338,
    'metal:#888c89'
  )
}

function bicycle(k: Kit, tint: string) {
  function line(x: number, y: number, u: number, v: number, d: number, colour: string) {
    k.box(
      (x + u) / 2,
      (y + v) / 2,
      0,
      Math.hypot(u - x, v - y) + 0.014,
      d,
      d,
      colour,
      0,
      0,
      Math.atan2(v - y, u - x)
    )
  }
  for (const centre of [-0.533, 0.533]) {
    for (let j = 0; j < 12; ++j) {
      const a = (j * Math.PI) / 6,
        b = a + Math.PI / 6
      line(
        centre + 0.327 * Math.cos(a),
        0.347 + 0.327 * Math.sin(a),
        centre + 0.327 * Math.cos(b),
        0.347 + 0.327 * Math.sin(b),
        0.042,
        iron
      )
    }
  }
  line(-0.533, 0.347, -0.152, 0.858, 0.036, tint)
  line(-0.533, 0.347, 0.012, 0.294, 0.036, tint)
  line(-0.214, 0.961, 0.012, 0.294, 0.04, tint)
  line(0.012, 0.294, 0.366, 0.751, 0.044, tint)
  line(-0.152, 0.819, 0.344, 0.839, 0.043, tint)
  line(0.533, 0.347, 0.294, 1.012, 0.036, tint)
  line(-0.307, 0.97, -0.086, 0.97, 0.062, iron)
  line(0.218, 1.018, 0.411, 1.018, 0.042, iron)
}

// The shop fronts the street and turns into the park. Its door is on the
// return, centred 4.32 m back from Corn Exchange Street. The blue frames
// follow the old cycle park photograph. The repair fittings are estimated.
// https://www.primocycles.co.uk/primo-cycles-grand-arcade-store/
function primo(k: Kit, floor: number) {
  const height = 3.138 - floor
  const wall = 'plaster:#dbd8cf'
  k.box(8.526, floor - 0.042, -3, 4.696, 0.084, 6, '#756f67')
  k.box(8.526, floor + height / 2, -6, 4.696, height, 0.117, wall)
  k.box(10.867, floor + height / 2, -3.052, 0.116, height, 5.894, wall)
  k.box(6.19, floor + height / 2, -5.592, 0.112, height, 0.825, wall)
  k.at(6.18, floor, -4.32, -Math.PI / 2, () => {
    k.box(0, (height + 2.224) / 2, 0, 1.767, height - 2.224, 0.102, blue)
    k.box(0, 1.112, 0, 1.72, 2.224, 0.014, 'plateGlass:#a7b6ba')
    for (const x of [-0.86, 0, 0.86]) k.box(x, 1.112, 0, 0.071, 2.224, 0.089, blue)
    for (const y of [0.085, 1.024]) k.box(0, y, 0, 1.727, 0.101, 0.092, blue)
    for (const x of [-0.11, 0.11]) k.box(x, 1.091, 0.071, 0.031, 0.406, 0.067, zinc)
  })
  k.box(6.188, floor + height / 2, -3.242, 0.105, height, 0.397, wall)
  for (const x of [7.683, 9.868]) {
    k.box(x, 3.097, -3.11, 0.155, 0.088, 4.642, zinc)
    k.box(x, 3.047, -3.11, 0.126, 0.02, 4.603, 'light:#fff6d9')
  }
  k.at(0, floor, 0, 0, () => {
    cyclePlinth(k, 8.08, -1.031, 0.416, 2, 0.138)
    cyclePlinth(k, 9.991, -1.82, 1.037, 4, 0.122)
    k.at(7.247, 0, -5.804, 0, () => helmets(k))
    k.at(9.52, 0, -4.295, 0, () => repairCounter(k, 2.181, graphite, zinc))
    k.box(9.48, 1.379, -5.835, 2.413, 2.032, 0.089, '#464b50')
    for (const x of [8.954, 10.02]) k.box(x, 1.368, -5.603, 0.075, 0.084, 0.384, zinc)
    k.at(9.487, 1.401, -5.469, 0, () => bicycle(k, 'enamel:#e99c46'))
    k.sign(9.52, 0.529, -3.976, 1.552, 0.236, 'WORKSHOP', '#485055', '#f9f5ea', 0, { border: false })
  })
  k.sign(9.018, 2.944, 0.178, 3.344, 0.308, 'PRIMO CYCLES', '#20396a', '#fafafa', 0, {
    tracking: 0.105,
    border: false,
  })
}

function cyclePark(k: Kit, w: number) {
  // The red cycle track meets the outline at the left half of this bay.
  // The blue-framed shop is visible beyond the parking stands in the
  // June–July 2008 Cambridge Cycling Campaign newsletter.
  const foot = sill(k, 4.281)
  k.box(3.09, 1.511, -5.63, 6.18, 4.026, 0.122, 'plaster:#817c6c')
  k.box(0.517, 1.37, -4.314, 0.929, 3.94, 2.629, plinth)
  k.box(w / 2, 3.345, -3.014, w, 0.413, 5.954, concrete)
  for (const x of [0.552, 6.648, w - 0.452]) k.box(x, 1.37, -1.55, 0.943, 3.94, 3.02, plinth)
  k.box(3.85, 2.908, -0.128, 5.733, 0.46, 0.212, blue)
  k.sign(3.85, 2.911, -0.008, 4.51, 0.386, 'Cycle Park', '#20396a', '#ffffff', 0, {
    font: 'Arial,sans-serif',
    weight: 500,
    border: false,
    height: 0.844,
  })
  // Face the front row of Sheffield stands onto the cycle lane so they
  // mark the existing solid edge. The shop display stays behind them.
  for (const x of [1.683, 2.963, 4.243, 5.523]) {
    k.box(x, foot + 0.806, -0.226, 1.112, 0.054, 0.055, zinc)
    for (const u of [-0.532, 0.532]) k.box(x + u, foot + 0.327, -0.226, 0.055, 0.958, 0.055, zinc)
    k.box(x, 3.113, -1.67, 0.18, 0.058, 1.708, '!#fff8d1')
  }
  k.at(2.743, foot + 0.026, -0.469, 0.236, () => bicycle(k, 'enamel:#315969'))
  k.box(3.587, foot - 0.031, -2.856, 5.206, 0.071, 5.449, '#76787a')
  for (const x of [1.682, 3.077, 4.472]) {
    k.box(x, foot + 0.803, -4.645, 1.117, 0.054, 0.055, zinc)
    for (const u of [-0.532, 0.532]) k.box(x + u, foot + 0.401, -4.645, 0.055, 0.805, 0.055, zinc)
  }
  k.at(3.203, foot + 0.02, -4.37, -0.195, () => bicycle(k, 'enamel:#b53529'))
  primo(k, foot + 0.051)
  const x = 9.018
  k.box(x, foot - 0.097, -0.076, 4.23, 0.694, 0.183, blue)
  const light = 2.48 - foot
  k.box(x, 2.731 - light / 2, 0.008, 4.06, light, 0.013, 'plateGlass:#a1bbc1')
  for (const p of [-1.951, -0.832, 0.853, 1.951])
    k.box(x + p, 2.756 - light / 2, 0.052, 0.105, light + 0.08, 0.102, blue)
  k.box(x, 2.944, 0.079, 4.198, 0.425, 0.188, blue)
  k.box(x, foot + 0.193, 0.041, 4.201, 0.138, 0.172, blue)
}

function link(k: Kit, p: Vec2[]) {
  along(k, p[9], p[7], (w) => cyclePark(k, w))
  const pier: Vec2 = [-12.047, -4.674]
  const join: Vec2 = [-0.086, -3.074]
  storey(k, [p[10], pier, join, [-0.175, -7.92], [-16.937, -7.62]], 7.076, 8.216, buff)
  along(k, p[10], pier, (w) => {
    k.box(w / 2, 5.533, -1.138, w, 3.482, 2.297, buff)
    k.box(w / 2, 17.158, 0, w + 0.144, 0.147, 0.188, zinc)
  })
  along(k, pier, join, (w) => {
    const pitch = w / 2
    for (let i = 0; i < 2; ++i) {
      const x = pitch * i
      k.box(x + 0.613, 9.607, -1.471, 1.248, 11.652, 3.166, buff)
      k.at(x + 1.231, 0, 0, 0, () => {
        louvres(k, pitch - 1.23, 7.438, 15.387, 0.028, 'enamel:#9dbdc2', 'metal:#89a3ac')
        for (const y of [7.53, 12.094, 15.395])
          k.box((pitch - 1.23) / 2, y, 0.125, pitch - 1.23, 0.103, 0.248, graphite)
        k.box((pitch - 1.23) / 2, 5.469, -1.187, pitch - 1.23, 3.289, 0.176, glass)
      })
    }
    k.box(w / 2, 17.158, 0, w + 0.091, 0.154, 0.196, zinc)
  })
  storey(k, [p[9], p[8], p[7], [-0.16, -6.98], [-11.01, -7.42]], 7.111, 7.513, zinc)
}

export default {
  id,
  name: 'Fisher Square rotunda and cycle park',
  view: [178.501, -41.054, 186.914, -35.216, 5.854],
  mass(k, b) {
    // One structural level for the 100 m gallery. The two footprint
    // medians differ by 38 cm where the ground rises into Fisher Square.
    const delta = k.scope === 'district' ? buildingLevel(parking) - buildingLevel(id) : 0
    k.at(0, delta, 0, 0, () =>
      cornExchange(k, b.points, 7, 5, (p) => {
        corner(k, p)
        link(k, p)
      })
    )
    return true
  },
} satisfies BuildingDetail
