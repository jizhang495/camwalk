import type { Feature } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { glazed, pitched, sheet, type P3 } from './placeParts'
import { club, yaw } from './places/plans/cambridgeRugby'
import { grandstand } from './rugbyStand'

const zinc = 'metal:#747e85'
const charcoal = 'metal:#393c41'
const pale = 'metal:#d7d5c9'
const frame = 'enamel:#e8e7df'
const timber = 'weatheredOak:#ad8661'

// Cambridge 2000 P6073529m, 7 June 2015. The two different heights in
// planning report C/03/0143/FP (9.5 m and 8.2 m) agree with the 2022 EA
// ridge profile. Tie the wall ends to the map, about 2 m north along +u.
function building(k: Kit) {
  const facade = -0.327

  // Overhanging sheet roof and deep pale fascia above the upper gallery.
  const a: P3 = [38, 7.061, 2.21],
    b: P3 = [60.713, 7.061, 2.21]
  const c: P3 = [60.713, 9.524, -6.163],
    d: P3 = [38, 9.524, -6.163]
  sheet(k, [a, b, c, d], zinc)
  // Three steps in the rear wall leave the service side of the stand clear.
  const back = (x: number, depth: number): P3 => [x, 9.524 - (depth - 6.163) * 0.285, -depth]
  for (const [x, y, depth, next] of [
    [38.25, 51.32, 14.093, 11.565],
    [51.32, 57.32, 11.565, 9.707],
    [57.32, 60.49, 9.707, 0],
  ]) {
    const l = x === 38.25 ? 38 : x,
      r = y === 60.49 ? 60.713 : y
    k.box((x + y) / 2, 3.387, (facade - depth) / 2, y - x, 7.704, depth + facade, pale)
    sheet(k, [back(l, 6.163), back(r, 6.163), back(r, depth + 0.22), back(l, depth + 0.22)], zinc)
    sheet(k, [[y, 7.19, -depth], [x, 7.19, -depth], back(x, depth), back(y, depth)], zinc)
    if (next) sheet(k, [[y, 7.19, -next], [y, 7.19, -depth], back(y, depth), back(y, next)], zinc)
  }
  k.rod(...d, ...c, 0.104, zinc, 8)
  k.rod(...a, ...b, 0.081, charcoal, 8)
  k.box(49.357, 6.79, 2.105, 22.713, 0.506, 0.117, pale)
  k.box(49.357, 6.542, 0.982, 22.689, 0.087, 2.26, 'metal:#a0988d')
  for (const [x, side] of [
    [38.23, -1],
    [60.504, 1],
  ]) {
    const depth = side > 0 ? 9.707 : 14.093
    const cut: P3[] = [
      [x, 6.521, 2.18],
      [x, 7.061, 2.18],
      [x, 9.502, -6.163],
      back(x, depth),
      [x, 6.521, -depth],
    ]
    sheet(k, side > 0 ? cut : cut.reverse(), zinc)
    k.rod(x, 7.07, 2.18, x, 9.528, -6.163, 0.08, charcoal, 7)
  }
  for (let i = 1; i < 66; i++) {
    const x = 38 + i * 0.342
    k.rod(x, 7.073, 2.19, x, 9.533, -6.163, 0.018, 'metal:#5f6568', 4)
  }
  k.at(63.62, 0, -5.014, 0, () => {
    k.box(0, 3.265, 0, 6.264, 7.206, 9.373, pale)
    pitched(k, {
      w: 3.132,
      d: 4.686,
      eaves: 6.86,
      ridge: 8.196,
      finish: zinc,
      wall: zinc,
      trim: charcoal,
      over: 0.224,
    })
  })
  // The northern gable and the entrance below it face the drive.
  k.at(66.762, 0, facade, Math.PI / 2, () => {
    glazed(k, 4.66, 4.907, 7.462, 1.19, { frame, lights: 5 })
    glazed(k, 3.05, 0.432, 4.02, 2.147, { frame, lights: 3, transom: 0.66 })
    k.box(3.05, 2.827, 0.296, 4.891, 0.277, 0.744, charcoal)
    k.sign(4.66, 4.351, 0.035, 4.65, 0.347, 'CAMBRIDGE RUGBY', '#91928b', '#a27340')
    for (const x of [0.325, 8.95]) k.rod(x, -0.16, 0.091, x, 6.79, 0.091, 0.053, charcoal)
  })
  // Service side facing the permissive path. Openings below the eaves
  // are estimates. Keep the southern end of the return clear of the path.
  k.at(50.976, 0, -14.098, Math.PI, () => {
    for (let i = 0; i < 4; i++) glazed(k, 1.81 + i * 3.008, 4.358, 2.151, 1.48, { frame: charcoal })
    for (const x of [1.95, 5.24, 11.2]) glazed(k, x, 1.748, 2.16, 0.679, { frame: charcoal })
  })
  grandstand(k)
}

// 2018 changing rooms. Two dark glazed sliders, external bulkheads and
// vertical boarded walls above a blue brick plinth. EA last returns give
// the landing at +0.8 m and the foot of its ramp near u = 16 m.
function changing(k: Kit) {
  const glass = 'glass:#5c636c'
  k.box(10.116, 0.185, -7.042, 20.218, 1.223, 14.092, 'brick:#504f53')
  k.box(10.116, 2.238, -7.092, 20.218, 2.921, 13.952, timber)
  for (let i = 0; i < 119; i++) {
    const x = 0.084 + i * 0.17
    if ((x > 3.508 && x < 6.609) || (x > 10.678 && x < 13.847)) continue
    k.box(x, 2.214, -0.046, 0.162, 2.803, 0.132, i % 3 ? 'weatheredOak:#b5906c' : 'weatheredOak:#bd9877')
    k.box(x + 0.061, 2.214, 0.032, 0.031, 2.803, 0.039, 'weatheredOak:#aa835d')
  }
  for (const x of [5.07, 12.27]) {
    k.at(x, 0, -0.032, 0, () =>
      glazed(k, 0, 0.817, 3.137, 2.377, { lights: 2, frame: charcoal, glass, sill: '' })
    )
    for (const s of [-1, 1]) {
      k.box(x + 1.612 * s, 2.042, 0, 0.106, 2.512, 0.143, charcoal)
      k.box(x, 2.02 + s * 1.228, 0, 3.237, 0.075, 0.139, charcoal)
    }
  }
  for (const x of [1.24, 8.48, 15.55]) {
    k.cyl(x, 3.046, 0.103, 0.153, 0.155, 0.091, charcoal, 12, Math.PI / 2)
    k.cyl(x, 3.046, 0.154, 0.129, 0.131, 0.03, 'enamel:#d3d9d3', 12, Math.PI / 2)
  }
  k.at(10.116, 0, -7.042, 0, () =>
    pitched(k, {
      w: 10.109,
      d: 7.041,
      eaves: 3.685,
      ridge: 5.345,
      finish: 'metal:#945548',
      wall: timber,
      trim: charcoal,
      over: 0.201,
    })
  )
  for (const x of [0.054, 20.147]) k.rod(x, -0.067, 0.091, x, 3.635, 0.091, 0.051, charcoal, 7)
  const floor = 'flags:#b8b2ab'
  k.box(5.016, 0.153, 1.472, 10.04, 1.263, 2.824, floor)
  const slope = Math.atan2(0.712, 5.806)
  k.box(12.945, 0.067, 1.473, 5.852, 0.742, 2.82, floor, 0, 0, -slope)
  for (const [a, b, ya, yb] of [
    [0.153, 10.04, 0.785, 0.785],
    [10.04, 15.805, 0.785, 0.076],
  ]) {
    const n = Math.ceil((b - a) / 1.55)
    for (let i = 0; i <= n; i++) {
      if (a > 10 && !i) continue
      const t = i / n,
        x = a + (b - a) * t,
        y = ya + (yb - ya) * t
      k.rod(x, y - 0.18, 2.763, x, y + 1.041, 2.763, 0.029, zinc)
    }
    for (const y of [0.563, 1.041]) k.rod(a, ya + y, 2.763, b, yb + y, 2.763, 0.033, zinc)
  }
  // The short link between the new rooms and the earlier clubhouse.
  k.box(21.314, 1.647, -7.974, 2.245, 3.92, 12.02, 'render:#aba693')
  k.box(21.314, 3.681, -7.956, 2.265, 0.151, 12.294, zinc)
  k.box(21.314, 1.257, -1.932, 1.58, 2.453, 0.088, charcoal)
  k.at(30.36, 0, -7.043, 0, () => {
    const wall = 'render:#e5d9c9'
    k.box(0, 1.519, 0, 15.849, 4.053, 14.086, wall)
    pitched(k, { w: 7.924, d: 7.043, eaves: 3.506, ridge: 4.73, finish: 'metal:#743f36', wall, trim: charcoal })
    for (const s of [-5.88, -2.52, 0.84, 4.2])
      k.at(s, 0, 7.047, 0, () => glazed(k, 0, 1.678, 2.87, 1.132, { frame: charcoal, lights: 2 }))
  })
}

export function clubhouse(k: Kit, site: Feature) {
  const spread = k.scope === 'district' ? foundationLevel(site) : 0
  const put = (u: number, paint: (k: Kit) => void) => {
    const base = k.scope === 'district' ? k.ground(...club(u, 0)) - spread : 0
    const [x, z] = club(0, 0)
    k.at(x, base, z, yaw, () => paint(k))
  }
  put(10.7, changing)
  put(51, building)
}

// Mapped fitness centre w1429233323, not in the 2022 EA surface.
// 25/00607/FUL describes an aluminium frame. The proportions above
// the footprint, openings and cladding remain estimates.
export function fitness(k: Kit, site: Feature) {
  const [x, z] = club(-8.018, -7.071)
  const grade = k.scope === 'district' ? k.ground(...club(-8, 0)) - foundationLevel(site) : 0
  k.at(x, grade, z, yaw, () => {
    const wall = 'metal:#878988'
    k.box(0, 1.795, 0, 13.13, 4.312, 14.049, wall)
    pitched(k, {
      w: 6.565,
      d: 7.025,
      eaves: 3.95,
      ridge: 5.167,
      finish: 'metal:#707579',
      wall,
      trim: charcoal,
      over: 0.137,
      verge: 0.089,
    })
    for (const side of [-1, 1]) {
      k.at(0, 0, 7.033 * side, side > 0 ? 0 : Math.PI, () => {
        for (let j = 0; j < 6; j++) k.box((j - 2.5) * 2.59, 1.855, 0.017, 0.116, 4.109, 0.106, 'metal:#a1a7a6')
        k.box(0, 0.219, 0.023, 13.112, 0.414, 0.049, 'aggregate:#73716b')
        for (const x of [-3.9, 0, 3.9])
          glazed(k, x, 2.569, 1.738, 0.751, { frame: charcoal, lights: 2, sill: '' })
      })
    }
    k.box(7.235, 1.413, 0.721, 1.396, 3.363, 2.504, 'metal:#696b6c')
    k.box(7.235, 3.121, 0.721, 1.431, 0.119, 2.661, charcoal)
  })
}
