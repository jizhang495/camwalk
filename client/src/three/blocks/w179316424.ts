import type { Kit } from '../kit'
import { glazed, pitched } from '../regional/placeParts'
import { opening, stroke } from './botolphMasonry'
import { entrance, run } from './grantchesterCottages'
import { cornice, face, iron, lights, pipe, red, rooflight, stock, surround } from './grantchesterSchool'
import type { BuildingDetail } from './types'

// The gable, arches and stacks remain visible behind the 2023 works.
// https://www.geograph.org.uk/photo/7639892. Surviving details from
// https://www.geograph.org.uk/photo/6013606 and /649117.
const tile = 'agedClay:#56342b'
const eaves = 4.914,
  ridge = 7.747
const w = 5.913,
  depth = 8.694
const trim = '#97523b'

function porch(k: Kit) {
  const door = opening(0.983, 1.016, 0.093, 2.236, 0.138)
  face(k, 2.038, 2.537, [door])
  surround(k, door, false)
  k.at(door.x, door.sill, -0.167, 0, () => entrance(k, 0, 0, 'enamel:#212322'))
  for (const side of [-1, 1]) k.box(door.x + side * 0.472, 1.174, -0.031, 0.078, 2.146, 0.087, '#eee8da')
  k.box(door.x, 2.196, -0.036, 1.027, 0.097, 0.112, '#f5ebd8')
  // Dark semi-circular fan and spokes in the upper panels.
  for (let i = 0; i <= 6; i++) {
    const a = (i * Math.PI) / 6
    const x = door.x + 0.291 * Math.cos(a),
      y = 1.775 + 0.291 * Math.sin(a)
    if (i < 6)
      k.tri(
        [door.x, 1.775, -0.048],
        [x, y, -0.048],
        [door.x + 0.291 * Math.cos(a + Math.PI / 6), 1.775 + 0.291 * Math.sin(a + Math.PI / 6), -0.048],
        'glass:#36363c'
      )
    stroke(k, door.x, 1.775, x, y, -0.043, 0.016, '#605952')
  }
  k.at(2.038, 0, 0, Math.PI / 2, () => {
    const side = opening(0.878, 0.623, 0.882, 2.026, 0.13)
    face(k, 1.606, 2.537, [side])
    lights(k, side, 1, 'masters', 4)
  })
  k.at(1.019, 0, -0.803, 0, () =>
    pitched(k, {
      w: 1.019,
      d: 0.803,
      eaves: 2.539,
      ridge: 3.252,
      hips: [0.729, 0.817],
      over: 0.104,
      wall: stock,
      finish: tile,
      trim,
    })
  )
  k.box(0.299, 1.992, 0.057, 0.092, 0.201, 0.101, iron)
  k.box(0.299, 1.909, 0.166, 0.146, 0.213, 0.174, 'glass:#b9a277')
  k.box(0.299, 2.037, 0.163, 0.206, 0.057, 0.216, iron)
  k.cyl(1.663, 1.765, 0.034, 0.113, 0.113, 0.049, 'enamel:#5b6c53', 12, Math.PI / 2)
}

function chimney(k: Kit, x: number, z: number, top: number, n: number) {
  const w = 0.343 * n + 0.089
  k.box(x, top - 1.338, z, w, 2.676, 0.613, stock)
  for (let i = 0; i < n; i++) {
    const u = x + 0.343 * (i - (n - 1) / 2)
    k.box(u, top - 0.975, z, 0.238, 1.746, 0.699, 'stock:#cbb699')
    k.cyl(u, top + 0.127, z, 0.117, 0.132, 0.308, '#b56f51', 8)
    k.cyl(u, top + 0.255, z, 0.138, 0.138, 0.053, '#a96145', 8)
    k.cyl(u, top + 0.282, z, 0.096, 0.096, 0.009, '#453831', 8)
  }
  for (const side of [-1, 1]) k.box(x + (side * w) / 2, top - 0.964, z, 0.071, 1.791, 0.692, red)
  k.box(x, top - 0.347, z, w + 0.11, 0.085, 0.781, red)
  k.box(x, top - 0.211, z, w + 0.237, 0.178, 0.864, stock)
  k.box(x, top - 0.063, z, w + 0.138, 0.142, 0.733, '#b29573')
}

export default {
  id: 'w179316424',
  name: 'Old Master’s House, 17 High Street',
  view: [-1575.079, 2660.922, -1586.992, 2629.061, 3.818],
  wall: stock,
  roof: tile,
  eaves,
  roofRise: ridge - eaves,
  mass(k, b) {
    run(k, b.points[5], b.points[0], () => {
      const lower = opening(w / 2, 2.034, 0.581, 2.126, 0.155)
      const upper = opening(w / 2, 1.369, 3.265, 4.775, 0.155)
      face(k, w, eaves, [lower, upper])
      lights(k, lower, 3, 'masters', 17)
      lights(k, upper, 2, 'masters', 2)
      k.box(w / 2, 2.603, 0.016, w, 0.084, 0.055, 'stock:#c4ad87')
      // The projecting gable has no gutter across its face.
      for (const side of [-1, 1]) {
        const x = side < 0 ? 0 : w
        k.box(x + side * 0.025, 4.756, 0.082, 0.275, 0.193, 0.21, red)
        k.box(x + side * 0.025, 4.913, 0.12, 0.363, 0.123, 0.262, stock)
        k.at(x, 0, side < 0 ? -depth : 0, (side * Math.PI) / 2, () => {
          const span = side < 0 ? depth : 2.66
          face(k, span, eaves)
          cornice(k, span, eaves - 0.079)
          if (side < 0) for (const x of [2.345, 5.736]) glazed(k, x, 1.01, 0.83, 1.112, { transom: 0.692 })
        })
        const angle = -side * Math.atan2(ridge - eaves, w / 2)
        const len = Math.hypot(w / 2, ridge - eaves)
        k.box(
          w / 2 + (side * w) / 4,
          (ridge + eaves) / 2 - 0.192,
          0.053,
          len,
          0.118,
          0.092,
          'brick:#bc7757',
          0,
          0,
          angle
        )
        for (let j = 0; j < 19; j++) {
          const t = (j + 0.5) / 19
          k.box(
            w / 2 + ((side * w) / 2) * t,
            ridge + (eaves - ridge) * t - 0.259,
            0.085,
            0.115,
            0.114,
            0.073,
            red,
            0,
            0,
            angle
          )
        }
      }
      k.at(w / 2, 0, -depth / 2, Math.PI / 2, () =>
        pitched(k, {
          w: depth / 2,
          d: w / 2,
          eaves,
          ridge,
          finish: tile,
          wall: stock,
          over: 0.121,
          verge: 0.12,
          trim,
        })
      )
      const corner = 10.425
      k.at(corner, 0, -depth, Math.PI, () => {
        face(k, corner, eaves)
        for (const x of [2.07, 5.43, 8.379])
          for (const y of [0.92, 3.37]) glazed(k, x, y, 1.092, 1.118, { transom: 0.697 })
      })
      k.at(w, 0, -2.66, 0, () => {
        const low = opening(3.427, 0.714, 0.578, 2.048, 0.112),
          high = opening(3.427, 0.716, 3.327, 4.133, 0.112)
        face(k, corner - w, eaves, [low, high])
        lights(k, low, 1, 'masters', 5)
        lights(k, high, 1, 'masters', 7)
        cornice(k, corner - w, eaves - 0.077)
        pipe(k, 2.63, eaves - 0.113)
      })
      k.at(corner, 0, -2.66, Math.PI / 2, () => {
        const a = opening(3.015, 1.466, 0.633, 2.141),
          b = opening(3.015, 1.413, 3.185, 4.67)
        face(k, depth - 2.66, eaves, [a, b])
        lights(k, a, 2, 'masters', 8)
        lights(k, b, 2, 'masters', 3)
      })
      k.at((corner + w / 2) / 2, 0, -(depth + 2.66) / 2, 0, () =>
        pitched(k, {
          w: (corner - w / 2) / 2,
          d: (depth - 2.66) / 2,
          eaves,
          ridge: 7.596,
          finish: tile,
          wall: stock,
          over: 0.122,
          verge: 0.117,
          trim,
        })
      )
      chimney(k, 2.972, -4.905, 8.559, 3)
      chimney(k, 7.292, -5.569, 8.821, 2)
      rooflight(k, 7.993, 6.842, -4.77, 0.726, 0.611, 0.943, 1)
      k.at(w, 0, -1.054, 0, () => porch(k))
    })
    return true
  },
} satisfies BuildingDetail
