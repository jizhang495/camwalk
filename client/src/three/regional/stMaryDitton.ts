import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  archLine,
  block,
  buttress,
  decorated,
  plate,
  pointedWindow,
  ribbon,
  windowHole,
  type Arch,
  type Dressing,
} from './bodleyMasonry'
import { pitch, rect, type Point } from './magdaleneRiver'

// St Mary, Fen Ditton. The west tower was rebuilt in 1888–89 with
// two-light belfry openings reproducing its early thirteenth-century form.
// https://historicengland.org.uk/listing/the-list/list-entry/1127430
// Compensate for the dark, warm rubble scan on these pale limestone
// walls. Retain its irregular coursing in the nave and the rebuilt tower.
export const rubble = { tint: 'roughRubble:#dee4ff', gain: 2.14, scale: 1 },
  ashlar = 'stone:#e0d7c3',
  cornice = 'portland:#dad1bb',
  dark = 'metal:#45443f',
  zinc = 'metal:#a9ada9'
export const dress: Dressing = { stone: ashlar, mould: cornice, glass: 'leaded:#424646' }
const both = [-1, 1]
export const centre = -8.672,
  towerHalf = 3.346,
  base = -1.323

// The roof in John Sutton's 19 January 2024 view has several courses
// of oxidised sheets with paler repairs in between. The north slope is
// less exposed in the pictures. Panel lengths and seams are estimates.
// https://www.geograph.org.uk/photo/7692046
export const covering = 'metal:#734f39'
const sheets = [covering, 'metal:#775942', 'metal:#644836', 'metal:#866953']
export function roof(k: Kit, l: number, r: number, eave: number, ridge: number, half: number, chancel = false) {
  const n = Math.round((r - l) / (chancel ? 0.673 : 0.854)),
    w = (r - l) / n
  for (const s of both) {
    const edge = centre + s * half
    const point = (x: number, t: number): Point => [x, eave + t * (ridge - eave), edge - s * half * t]
    for (let i = 0; i < n; i++) {
      const x = l + i * w
      const count = chancel ? 3 : 1
      for (let j = 0; j < count; j++) {
        const a = j / count,
          b = (j + 1) / count
        const repaired = chancel && (i + 7 * j) % 11 === 2
        pitch(
          k,
          [point(x, a), point(x + w, a), point(x + w, b), point(x, b)],
          repaired ? 'metal:#978c77' : sheets[(i * 7 + j * 3 + (i % 3)) % sheets.length]
        )
      }
      if (chancel) k.rod(x, eave, edge, x, ridge, centre, 0.019, 'metal:#ac9891', 4)
    }
    k.box((l + r) / 2, eave - 0.065, edge, r - l, 0.137, 0.155, dark)
  }
  k.rod(l, ridge, centre, r, ridge, centre, 0.074, zinc, 7)
}

// The south clock has a pale blue face and a dark frame. Use fixed
// hands, as on the other parish dials. https://www.geograph.org.uk/photo/2452653
function clock(k: Kit) {
  const rim = '#423d32',
    ink = '#3c392e'
  k.cyl(0, 0, 0.031, 0.758, 0.758, 0.105, rim, 32, Math.PI / 2)
  k.cyl(0, 0, 0.09, 0.712, 0.712, 0.023, 'enamel:#b8c6c7', 32, Math.PI / 2)
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6,
      x = Math.sin(a),
      y = Math.cos(a)
    k.box(x * 0.571, y * 0.571, 0.104, 0.028, 0.169, 0.011, ink, 0, 0, -a)
    if (i % 3 === 0)
      for (const s of both)
        k.box(x * 0.571 + s * y * 0.054, y * 0.571 - s * x * 0.054, 0.105, 0.019, 0.169, 0.012, ink, 0, 0, -a)
    k.rod(x * 0.162, y * 0.162, 0.107, x * 0.435, y * 0.435, 0.107, 0.008, '#aa9b74', 4)
  }
  k.rod(0.064, -0.109, 0.128, -0.228, 0.391, 0.128, 0.029, rim, 5)
  k.rod(-0.112, -0.035, 0.148, 0.619, 0.201, 0.148, 0.024, rim, 5)
  k.cyl(0, 0, 0.163, 0.063, 0.063, 0.034, '#aa9058', 8, Math.PI / 2)
}

// The metal vane shows an eight with its cox facing the crew. The cover
// of REACH Ely's 2019 study shows the profile and compass letters.
// https://www.jbs.cam.ac.uk/wp-content/uploads/2020/08/2019-ccsi-reachely-casestudy-fenditton.pdf
function vane(k: Kit) {
  const iron = 'metal:#252b32',
    gilt = 'metal:#e5be58'
  k.cyl(0, 17.128, 0, 0.304, 0.617, 0.968, zinc, 8)
  k.cyl(0, 18.004, 0, 0.195, 0.307, 0.799, zinc, 8)
  k.cyl(0, 17.648, 0, 0.337, 0.337, 0.066, dark, 8)
  k.cyl(0, 19.633, 0, 0.028, 0.044, 2.872, iron, 7)
  k.cyl(0, 20.306, 0, 0.108, 0.108, 0.135, gilt, 7)
  const compass: Vec2[][] = [
    [
      [0.08, 0.155],
      [-0.072, 0.155],
      [-0.081, 0.039],
      [0.079, -0.042],
      [0.072, -0.139],
      [-0.082, -0.145],
    ],
    [
      [0.094, 0.154],
      [-0.081, 0.154],
      [-0.081, -0.158],
      [0.094, -0.158],
    ],
    [
      [-0.092, -0.155],
      [-0.092, 0.155],
      [0.092, -0.155],
      [0.092, 0.155],
    ],
    [
      [-0.127, 0.155],
      [-0.057, -0.155],
      [0, 0.051],
      [0.057, -0.155],
      [0.127, 0.155],
    ],
  ]
  for (const [i, path] of compass.entries())
    k.at(0, 20.306, 0, (i * Math.PI) / 2 - Math.atan2(5.1, 23.2), () => {
      k.rod(0, 0, 0, 0, 0, 1.158, 0.012, iron, 4)
      k.at(0, 0, 1.115, Math.PI / 2, () => {
        ribbon(k, path, 0.036, -0.015, 0.015, gilt)
        if (i === 1) k.box(-0.011, 0, 0, 0.126, 0.036, 0.032, gilt)
      })
    })
  k.at(0, 21.058, 0, -0.217, () => {
    const hull: Vec2[] = [
      [-1.294, 0.068],
      [1.294, 0.068],
      [1.12, -0.04],
      [0.695, -0.116],
      [-0.894, -0.046],
    ]
    for (const angle of [0, Math.PI]) k.at(0, 0, 0, angle, () => plate(k, hull, [], 0.024, 'enamel:#233653'))
    for (let i = 0; i <= 8; i++) {
      const x = (i - 4) * 0.179,
        lean = i === 8 ? -0.055 : 0.047
      k.rod(x - lean, 0.065, 0, x, 0.176, 0, 0.035, iron, 5)
      k.rod(x, 0.176, 0, x + lean * 1.83, 0.106, 0, 0.014, iron, 4)
      k.cyl(x, 0.197, 0, 0.026, 0.034, 0.055, iron, 6)
    }
  })
}

export function tower(k: Kit) {
  const half = towerHalf
  const arch: Arch = { x: 0, w: 1.912, sill: 12.156, spring: 13.996, apex: 15.495 }
  const west: Arch = { x: 0, w: 2.15, sill: 1.363, spring: 4.847, apex: 6.64 }
  const stone = { ...rubble, gain: 1.97 }
  k.at(half, 0, centre, 0, () => {
    for (let i = 0; i < 4; i++)
      k.at(0, 0, 0, (i * Math.PI) / 2, () =>
        k.at(0, 0, half, 0, () => {
          const holes = [windowHole(arch, 0.179)]
          if (i === 3) holes.push(windowHole(west, 0.359))
          plate(k, rect(-half, base, half, 16.761), holes, 0, stone)
          if (i === 3) pointedWindow(k, west, decorated(west, 3), dress, { drop: 0.359 })
          pointedWindow(
            k,
            arch,
            decorated(arch, 2),
            { ...dress, glass: '#232529' },
            { drop: 0.179, depth: 0.254, hood: false }
          )
          ribbon(k, archLine(arch, 0.206), 0.117, -0.038, 0.073, cornice)
          for (const s of both) {
            for (let j = 0; j < 4; j++)
              k.box(s * 0.476, 12.411 + 0.446 * j, -0.269, 0.827, 0.225, 0.249, 'weatheredOak:#807b70', -0.397)
            if (i !== 1)
              buttress(
                k,
                s * (half - 0.376),
                0.741,
                base,
                [
                  [6.953, 0.436],
                  [9.188, 0.288],
                  [11.283, 0.169],
                ],
                ashlar,
                cornice
              )
          }
          block(k, 0, 11.726, 11.881, 6.76, -0.064, 0.145, ashlar, true)
          block(k, 0, 16.024, 16.186, 6.931, -0.18, 0.166, cornice, true)
          block(k, 0, 16.182, 16.776, 6.78, -0.116, 0.063, ashlar, true)
          block(k, 0, 16.747, 16.842, 6.911, -0.381, 0.11, cornice, true)
          if (i === 0) k.at(0, 10.028, 0, 0, () => clock(k))
          if (i === 1)
            ribbon(
              k,
              [
                [-1.963, 9.019],
                [0, 11.641],
                [1.963, 9.019],
              ],
              0.159,
              -0.043,
              0.127,
              ashlar
            )
        })
      )
    k.box(0, 16.513, 0, 6.68, 0.185, 6.68, zinc)
    vane(k)
    // The separate white flagstaff sits near the front of the tower.
    k.cyl(-1.634, 19.932, 2.784, 0.038, 0.062, 6.837, 'enamel:#f4f3eb', 7)
    k.cyl(-1.634, 23.344, 2.784, 0.062, 0.062, 0.075, dark, 7)
  })
}
