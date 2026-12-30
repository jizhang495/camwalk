import type { Vec2 } from '../../geo'
import { foundationLevel, wallProfile } from '../foundations'
import { terrain, type Kit } from '../kit'
import { pitchedCap } from '../regional/housing'
import { shopPaving } from '../regional/shopPaving'
import { length, yawOf } from '../streetPlan'
import { walkHeight } from '../walkHeight'
import { bistro, counter, lining } from './displayJoinery'
import { ironLight, wheelLight } from './ironLights'
import type { BuildingDetail, Elevation } from './types'

// Dale’s Brewery, Gwydir Street. The tall, flat section and lower gable
// share a single footprint. The 2022 surface falls away to the rear
// after the first eight metres. Keep the paired workshops behind it low.
// https://www.geograph.org.uk/photo/664222
// https://www.geograph.org.uk/photo/4454144
// https://www.geograph.org.uk/photo/5884967
const brick = 'brick:#cf8877',
  blue = '#4e4955',
  coping = 'stone:#655f61'
const iron = 'metal:#292731',
  rail = 'metal:#335051',
  slate = 'slate:#a59ea1'
const high = 11.11,
  low = 6.46
const both = [-1, 1]

function roofRail(k: Kit, w: number, side: boolean) {
  for (const s of both) {
    const x = s * (w / 2 - 0.083)
    k.box(x, high + 0.611, 0, 0.044, 1.204, 0.044, rail)
    k.cyl(x, high + 1.24, 0, 0.04, 0.04, 0.084, rail, 8)
    k.box(x - s * 0.147, high + 0.549, 0, 0.024, 0.931, 0.024, rail)
    for (const d of [0.294, 0.888, 1.052]) k.box(x - s * 0.075, high + d, 0, 0.243, 0.026, 0.034, rail)
  }
  for (const d of [0.212, 1.009]) k.box(0, high + d, 0, w - 0.109, 0.034, 0.036, rail)
  k.sign(
    0,
    high + 0.608,
    0.01,
    w - 0.53,
    1.035,
    side ? 'DALE’S BREWERY' : 'DALE’S',
    'transparent',
    '#294c4e',
    0,
    {
      font: 'Georgia,serif',
      height: 0.991,
      weight: 500,
      tracking: 0.114,
      border: false,
      pixelsPerMetre: 240,
    }
  )
}

// The suspended clock faces along the street. Two dials share a case.
// The hands are static, like the other architectural ornament.
function clock(k: Kit) {
  const y = 4.08,
    z = 0.887
  k.box(0, 5.159, 0.083, 0.205, 1.158, 0.131, iron)
  for (const d of [4.701, 5.256]) k.box(0, d, 0.742, 0.093, 0.061, 1.342, iron)
  for (const [u, v, r] of [
    [0.43, 4.981, 0.253],
    [0.902, 5.005, 0.216],
    [1.249, 4.881, 0.144],
  ]) {
    for (let i = 0; i < 12; i++) {
      const t = ((i + 0.5) * Math.PI) / 6
      k.box(0, v + r * Math.cos(t), u + r * Math.sin(t), 0.046, 0.034, 0.55 * r, iron, t)
    }
  }
  for (const d of [0.377, 0.665, 0.887, 1.106, 1.37]) k.box(0, 4.626, d, 0.048, 0.198, 0.039, iron)
  k.cyl(0, y, z, 0.536, 0.536, 0.23, iron, 24, 0, 0, Math.PI / 2)
  for (const s of both)
    k.at(s * 0.116, y, z, (s * Math.PI) / 2, () => {
      k.cyl(0, 0, 0.004, 0.475, 0.475, 0.022, '#ebdfbb', 24, Math.PI / 2)
      k.cyl(0, 0, 0.018, 0.304, 0.304, 0.018, iron, 24, Math.PI / 2)
      k.cyl(0, 0, 0.028, 0.278, 0.278, 0.016, '#f2e5ce', 24, Math.PI / 2)
      const hand = (a: number, r: number, l: number, d: number, w: number) =>
        k.box(-Math.sin(a) * r, Math.cos(a) * r, d, w, l, 0.015, iron, 0, 0, a)
      // Fixed Roman dial painted on the face. Two triangles per
      // stroke keep the lettering readable without twelve sign maps.
      const hours = ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI']
      hours.forEach((label, i) => {
        const a = (-i * Math.PI) / 6,
          c = Math.cos(a),
          s = Math.sin(a)
        const point = (x: number, y: number): [number, number, number] => [x * c - y * s, x * s + y * c, 0.021]
        const stroke = (x: number, slant = 0) => {
          const left = point(x - slant - 0.009, 0.326)
          const right = point(x - slant + 0.009, 0.326)
          const top = point(x + slant + 0.009, 0.445)
          k.tri(left, right, top, iron)
          k.tri(left, top, point(x + slant - 0.009, 0.445), iron)
        }
        const spacing = (l: string) => (l === 'I' ? 0.033 : 0.069)
        let u = -[...label].reduce((total, l) => total + spacing(l), 0) / 2
        for (const l of label) {
          const x = u + spacing(l) / 2
          if (l === 'I') stroke(x)
          else
            for (const side of both) {
              const d = side * (l === 'V' ? 0.011 : 0)
              stroke(x + d, side * 0.022 - d)
            }
          u += spacing(l)
        }
      })
      hand(1.172, 0.093, 0.268, 0.045, 0.041)
      hand(-Math.PI / 3, 0.139, 0.361, 0.059, 0.024)
      k.cyl(0, 0, 0.071, 0.049, 0.049, 0.027, iron, 8, Math.PI / 2)
    })
}

function doors(k: Kit, x: number, floor: number, w: number) {
  ironLight(k, x, floor, 2.512, w, 0.418, true, true, brick)
  k.box(x, floor + 0.047, 0.105, w + 0.072, 0.132, 0.42, 'stone:#a29b90')
  const h = 2.204 - floor
  k.box(x, 2.314, 0.051, w, 0.03, 0.044, iron)
  for (const s of both) {
    const u = x + s * w * 0.221
    for (const side of both)
      k.box(u + side * w * 0.197, floor + h / 2 + 0.095, 0.056, w * 0.045, h, 0.044, '#613033')
    k.box(u, floor + 0.23, 0.056, w * 0.35, 0.27, 0.044, '#613033')
    k.box(u, 2.255, 0.056, w * 0.35, 0.088, 0.044, '#613033')
    k.box(x + s * 0.102, 1.081, 0.114, 0.03, 0.435, 0.063, '#be986a')
  }
}

function front(k: Kit, w: number, tower: boolean, floor: number) {
  for (const s of both) {
    const x = s * w * 0.244
    ironLight(k, x, 3.926, 5.46, 1.461, 0.709)
    if (tower) {
      ironLight(k, x, 7.07, 8.872, 1.583, 0.761)
      // Blind relieving arches below the tower's brick parapet.
      for (let i = -4; i <= 4; i++) {
        const t = i * 0.218
        k.box(x + 1.217 * Math.sin(t), 9.04 + 1.178 * Math.cos(t), 0.047, 0.279, 0.211, 0.133, blue, 0, 0, -t)
      }
    }
  }
  ironLight(k, -w * 0.244, 0.793, 2.488, 2.113, 0.422, false, true, brick)
  doors(k, w * 0.244, floor, 1.918)
  if (!tower) {
    // Jim Osley's 2015 view shows the red square above the right window
    // and a narrow chalkboard on the last pier. Simplify the roundel and type.
    const signX = -w * 0.244
    k.box(signX, 3.478, 0.126, 0.77, 0.77, 0.065, '#bc392f')
    k.cyl(signX, 3.478, 0.171, 0.349, 0.349, 0.023, '#eadbc6', 20, Math.PI / 2)
    k.cyl(signX, 3.478, 0.188, 0.297, 0.297, 0.019, iron, 20, Math.PI / 2)
    k.sign(signX, 3.532, 0.203, 0.51, 0.096, 'HOT NUMBERS', 'transparent', '#f5e7d1', 0, {
      border: false,
      weight: 700,
    })
    k.sign(signX, 3.411, 0.203, 0.36, 0.085, 'COFFEE', 'transparent', '#f5e7d1', 0, {
      border: false,
      tracking: 0.06,
    })
    const menu = w / 2 - 0.296
    k.box(menu, 1.765, 0.051, 0.462, 1.38, 0.064, '#71503e')
    k.box(menu, 1.765, 0.092, 0.424, 1.346, 0.022, '#333237')
    for (let i = 0; i < 3; i++) {
      k.box(menu, 2.315 - i * 0.418, 0.11, 0.338, 0.043, 0.012, '#d0c194')
      for (let j = 0; j < 4; j++)
        k.box(menu, 2.22 - i * 0.418 - j * 0.064, 0.11, 0.19 + (j % 3) * 0.048, 0.014, 0.012, '#d1d2c9')
    }
    wheelLight(k, 0, 7.086, 0.405)
    const angle = Math.atan2(2.26, w / 2)
    for (const s of both)
      k.box(
        (s * w) / 4,
        low + 1.13,
        0.021,
        Math.hypot(w / 2, 2.26) + 0.1,
        0.114,
        0.214,
        coping,
        0,
        0,
        -s * angle
      )
  }
}

// Coffee bar in the tower bay, piano and tables on either side of the reopened arch.
// Layout and equipment estimated from the 2016 visit, foreshortened for the window view.
// https://www.brian-coffee-spot.com/2016/12/21/hot-numbers-gwydir-street-update/
function coffeeRooms(k: Kit, w: number, split: number) {
  const wood = '#98623e'
  const oak = '#5b3829'
  const mid = (split - 0.5) * w
  k.at(0, 0.08, -0.01, 0, () => {
    lining(k, w - 0.55, 3.22, 7.21, 'brick:#a26349', '#786051')
    k.box(mid, 1.61, -0.95, 0.42, 3.22, 1.55, brick)
    k.box(mid, 1.61, -5.82, 0.42, 3.22, 2.65, brick)
    for (let i = 0; i < 13; i++) {
      const a = ((i + 0.5) * Math.PI) / 13
      k.box(mid, 1.71 + 1.39 * Math.sin(a), -3.11 + 1.39 * Math.cos(a), 0.45, 0.35, 0.24, brick, -a)
    }
    for (const x of [-4.32, -2.14, 1.7, 4.26]) {
      k.box(x, 2.755, -2.14, 0.015, 0.93, 0.015, iron)
      k.cyl(x, 2.28, -2.14, 0.06, 0.24, 0.21, '#774835', 10)
      k.cyl(x, 2.17, -2.14, 0.196, 0.19, 0.02, 'light:#ffe2aa', 10)
    }
    k.at(-3.27, 0, -4.45, 0, () => counter(k, 3.79, oak, wood))
    // Espresso machine with cup warmer, two groups and a grinder.
    k.box(-3.99, 1.14, -4.48, 1.23, 0.4, 0.56, 'metal:#a3aaa8')
    k.box(-3.99, 1.215, -4.16, 1.27, 0.21, 0.14, '#953d31')
    for (const x of [-4.3, -3.75]) {
      k.cyl(x, 1.08, -4.125, 0.075, 0.056, 0.08, iron, 8)
      k.rod(x, 1.061, -4.08, x + 0.16, 1.063, -3.98, 0.019, iron, 6)
      for (let i = 0; i < 3; i++) k.cyl(x + i * 0.128, 1.39, -4.35, 0.042, 0.059, 0.1, '#f6efe2', 8)
    }
    k.cyl(-3.09, 1.175, -4.45, 0.13, 0.14, 0.47, iron, 8)
    k.cyl(-3.09, 1.55, -4.45, 0.185, 0.087, 0.28, '#563c2c', 10)
    k.cyl(-3.09, 1.71, -4.45, 0.19, 0.19, 0.04, iron, 10)
    k.box(-3.16, 1.84, -7.092, 3.66, 1.12, 0.092, '#302e2c')
    k.sign(-3.16, 2.13, -7.033, 2.94, 0.29, 'HOT NUMBERS', 'transparent', '#eadcb2', 0, { border: false })
    for (const x of [-4.21, -3.16, -2.11])
      for (let i = 0; i < 5; i++)
        k.box(x, 1.434 + i * 0.107, -7.034, 0.66 + (i % 3) * 0.08, 0.022, 0.02, '#d8c8b4')
    // A rack of folded coffee bags along the wall visible from the right entrance.
    k.at(w / 2 - 0.349, 0, -3.25, -Math.PI / 2, () => {
      for (const u of [-1.24, 1.24]) k.box(u, 1.49, 0, 0.058, 1.52, 0.054, iron)
      for (let row = 0; row < 3; row++) {
        const y = 0.821 + row * 0.482
        k.box(0, y, 0.156, 2.64, 0.048, 0.322, wood)
        for (let i = 0; i < 9; i++) {
          const u = (i - 4) * 0.256
          const tint = ['#b78954', '#a45538', '#506958'][(row + Math.floor(i / 3)) % 3]
          k.box(u, y + 0.168, 0.153, 0.184, 0.288, 0.136, tint)
          k.box(u, y + 0.327, 0.153, 0.186, 0.03, 0.072, oak)
          k.box(u, y + 0.184, 0.225, 0.11, 0.123, 0.009, '#e5d4af')
        }
      }
    })
    k.at(-4.31, 0, -1.63, 0.21, () => bistro(k, wood, '#994d3b'))
    k.at(-1.04, 0, -2.98, -Math.PI / 2, () => {
      k.box(0, 0.62, 0, 1.46, 1.24, 0.39, oak)
      k.box(0, 0.765, 0.32, 1.49, 0.12, 0.34, oak)
      k.box(0, 0.84, 0.35, 1.38, 0.04, 0.25, '#f2e6d0')
      for (let i = 0; i < 23; i++) k.box((i - 11) * 0.059, 0.877, 0.301, 0.026, 0.036, 0.136, iron)
    })
    for (const [x, z, angle] of [
      [1.74, -1.22, 0],
      [4.46, -2.92, 1.3],
      [2.2, -4.57, 0.23],
      [4.21, -5.76, -0.14],
    ])
      k.at(x, 0, z, angle, () => bistro(k, wood, '#435653'))
    k.box(3.14, 0.31, -6.71, 4.83, 0.62, 0.69, '#7e4638')
    k.box(3.14, 0.82, -6.96, 4.83, 0.56, 0.19, '#915642')
    for (const x of [1.48, 3.14, 4.8]) {
      k.box(x, 1.93, -7.1, 1.26, 1.14, 0.08, iron)
      k.box(x, 1.93, -7.05, 1.17, 1.04, 0.03, '#dfa465')
      k.cyl(x, 1.93, -7.02, 0.42, 0.42, 0.04, '#29252a', 16, Math.PI / 2)
      k.cyl(x, 1.93, -6.99, 0.13, 0.13, 0.03, '#984132', 10, Math.PI / 2)
    }
  })
}

function face(a: Vec2, b: Vec2, h: number): Elevation {
  return { a, b, h, x: (a[0] + b[0]) / 2, z: (a[1] + b[1]) / 2, w: length(a, b), yaw: yawOf(a, b) }
}

function between(a: Vec2, b: Vec2, t: number): Vec2 {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
}

const model: BuildingDetail = {
  id: 'w134415820',
  name: 'Dale’s Brewery',
  view: [1447.45, 424.32, 1434.95, 434.8, 5.47],
  wall: brick,
  roof: slate,
  eaves: high,
  roofRise: 0,
  mass(k, site) {
    const [a, b, c, d] = site.points
    const split = 0.49
    const e = between(a, b, split),
      f = between(d, c, split)
    const p = between(a, d, 0.34),
      q = between(b, c, 0.34),
      r = between(p, q, split)
    const tower = [a, e, r, p]
    // Both ranges at the back keep their own pitches. Use the same
    // eave height so the valley meets the foot of the taller gable.
    for (const [points, rise] of [
      [[e, b, q, r], 2.26],
      [[r, q, c, f], 1.62],
      [[p, r, f, d], 1.62],
    ] as const) {
      pitchedCap(k, { ...site, points: [...points] }, 1, low, rise, brick, slate, true)
    }
    const [A, B, C, D] = tower.map(([x, z]): [number, number, number] => [x, high, z])
    k.tri(A, B, C, 'metal:#817a77')
    k.tri(A, C, D, 'metal:#817a77')
    const level = foundationLevel(site)
    function wall(
      s: Vec2,
      t: Vec2,
      h: number,
      decorate?: (w: number, floor: (u: number) => number) => void,
      inside = false
    ) {
      const { x, z, w, yaw } = face(s, t, h)
      const bottom = inside ? low - 0.03 : k.scope === 'building' ? -0.12 : wallProfile(s, t, level, -0.12).base
      const floor = (u: number) =>
        k.scope === 'building'
          ? 0
          : walkHeight(
              x + u * Math.cos(yaw) + 0.22 * Math.sin(yaw),
              z - u * Math.sin(yaw) + 0.22 * Math.cos(yaw)
            ) - level
      k.at(x, 0, z, yaw, () => {
        const wallPiece = (l: number, r: number, from: number, to: number) => {
          if (to > from) k.box((l + r) / 2, (to + from) / 2, -0.091, r - l, to - from, 0.182, brick)
        }
        const plinth = (l: number, r: number) =>
          k.box((l + r) / 2, (0.243 + bottom) / 2, 0.007, r - l, 0.243 - bottom, 0.038, 'brick:#544f57')
        const edge = w / 2 + 0.006
        if ((s === a && t === e) || (s === e && t === b)) {
          const axis = w * 0.244,
            left = -axis - 2.113 / 2,
            right = -axis + 2.113 / 2
          const jamb = axis - 1.918 / 2,
            end = axis + 1.918 / 2
          wallPiece(-edge, edge, 2.93, h)
          wallPiece(-edge, left, bottom, 2.93)
          wallPiece(left, right, bottom, 0.793)
          wallPiece(left, right, 2.91, 2.93)
          wallPiece(right, jamb, bottom, 2.93)
          wallPiece(jamb, end, bottom, floor(axis))
          wallPiece(end, edge, bottom, 2.93)
          plinth(-w / 2, jamb)
          plinth(end, w / 2)
        } else {
          wallPiece(-edge, edge, bottom, h)
          if (!inside) plinth(-w / 2, w / 2)
        }
        if (!inside) {
          k.box(0, 3.476, 0.019, w, 0.071, 0.074, 'brick:#955c50')
        }
        if (h === high) {
          k.box(0, high - 1.04, 0.004, w, 0.147, 0.047, 'brick:#5d5462')
          k.box(0, high - 0.017, -0.055, w + 0.096, 0.118, 0.244, coping)
        }
        decorate?.(w, floor)
      })
    }
    wall(a, e, high, (w, floor) => {
      front(k, w, true, floor(w * 0.244))
      roofRail(k, w, false)
      k.box(w / 2, 3.321, 0.062, 0.098, 6.628, 0.114, iron)
      k.at(w / 2, 0, 0, 0, () => clock(k))
    })
    wall(e, b, low, (w, floor) => front(k, w, false, floor(w * 0.244)))
    wall(p, a, high, (w) => {
      wheelLight(k, w / 2 - 1.279, 9.308, 0.471)
      roofRail(k, w, true)
    })
    wall(
      e,
      r,
      high,
      (w) => {
        wheelLight(k, -w / 2 + 1.301, 9.308, 0.471)
        roofRail(k, w, true)
      },
      true
    )
    wall(r, p, high, undefined, true)
    wall(d, p, low)
    wall(c, d, low)
    // The north service lane climbs past a row of blocked windows.
    // Keep their shallow heads and sills under a stepped coping.
    wall(b, c, low, (w, floor) => {
      k.at(-w / 2, 0, 0, 0, () => {
        wheelLight(k, 1.028, 5.084, 0.444)
        k.box(1.692, 3.312, 0.077, 0.134, 6.59, 0.154, iron)
        for (const [u, v, y] of [
          [0, 2.071, 6.673],
          [2.071, 9.232, 7.008],
          [9.232, 16.344, 7.417],
          [16.344, w, 7.795],
        ]) {
          k.box((u + v) / 2, (low + y) / 2, -0.085, v - u, y - low, 0.17, brick)
          k.box((u + v) / 2, y, -0.075, v - u, 0.079, 0.216, coping)
        }
        for (const x of [5.99, 10.178, 14.432, 18.624, 22.581]) {
          k.box(x, 4.798, 0.02, 1.049, 1.767, 0.051, 'brick:#b47062')
          k.box(x, 3.896, 0.021, 1.141, 0.081, 0.089, blue)
          k.box(x, 5.698, 0.019, 1.125, 0.105, 0.097, 'brick:#995f54')
        }
        for (const x of [10.725, 12.138, 15.442]) {
          const y = floor(x - w / 2)
          k.box(x, 1.253 + y, 0.014, 1.207, 2.556, 0.073, iron)
          k.box(x, 1.184 + y, 0.059, 1.094, 2.37, 0.044, '#69342f')
          k.box(x + 0.38, 1.098 + y, 0.096, 0.103, 0.037, 0.053, '#d5b081')
        }
        k.sign(8.94, 2.804, 0.079, 2.194, 0.218, 'DALE’S BREWERY', 'transparent', '#382829', 0, {
          height: 0.847,
          raised: true,
        })
        if (k.scope !== 'building')
          terrain(k, () => {
            // Carry the narrow margin around the corner to the public
            // flags. Tuck both ends below the service road and apron.
            k.tri([-1.41, -0.043, -0.049], [-1.41, -0.043, 0.643], [w, -0.043, 0.321], 'flags:#b2ada4')
            k.tri([-1.41, -0.043, -0.049], [w, -0.043, 0.321], [w, -0.043, 0], 'flags:#b2ada4')
          })
      })
    })
    const street = face(a, b, low)
    k.at(street.x, 0, street.z, street.yaw, () => {
      coffeeRooms(k, street.w, split)
      if (k.scope !== 'building') terrain(k, () => shopPaving(k, site.id, street))
    })
    return true
  },
}
export default model
