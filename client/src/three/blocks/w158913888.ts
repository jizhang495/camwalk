import type { Feature } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import {
  attic,
  drain,
  gate,
  iron,
  lights,
  merlons,
  ochre,
  pale,
  red,
  russet,
  shrine,
  sides,
  slate,
  slip,
  turret,
  worn,
} from './johnsOldCourts'
import type { BuildingDetail } from './types'

// The single U-shaped footprint wraps Second Court on three sides. Its
// west range presents quite different gate fronts to Second and Third Court.
// Court sequence, January 2009 and 16 February 2011:
// https://commons.wikimedia.org/wiki/File:St_John%27s_College_Cambridge_Second_Court_Panorama.jpg
// https://commons.wikimedia.org/wiki/File:St_John%27s_College,_Cambridge,_second_court_01.JPG
// Chapel Court side, turrets, armorial panels and window descriptions:
// https://www.british-history.ac.uk/rchme/cambs/pp187-202
const eave = 10.415
type Point = [number, number, number]

// A shallow hipped roof over each arm, meeting the cross range on
// the west. A small kick above the gutter keeps the roof behind the gables.
function roof(k: Kit, length: number, depth: number, cover = slate) {
  const high = 12.97,
    low = eave - 0.05
  const r = depth / 2
  const a: Point = [r, high, 0],
    b: Point = [length - r, high, 0]
  for (const s of sides) {
    const c: Point = [0, low, r * s],
      d: Point = [length, low, r * s]
    const slope = Math.hypot(high - low, r)
    k.tri(c, d, b, cover, [
      [0, 0],
      [length, 0],
      [length - r, slope],
    ])
    k.tri(c, b, a, cover, [
      [0, 0],
      [length - r, slope],
      [r, slope],
    ])
    const x = s < 0 ? 0 : length
    k.tri([x, low, -r], [x, low, r], s < 0 ? a : b, cover, [
      [0, 0],
      [depth, 0],
      [r, slope],
    ])
  }
  k.box(length / 2, high, 0, length - depth + 0.05, 0.093, 0.167, iron)
}

// The tall stacks are on the outer, service sides of the ranges.
function stack(k: Kit, x: number, top: number) {
  k.box(x, 11.42, -0.61, 1.16, 2.2, 1.02, russet)
  for (const s of sides) {
    const p = x + s * 0.335
    k.box(p, (12 + top) / 2, -0.61, 0.47, top - 12, 0.47, red, 0, Math.PI / 4)
    k.box(p, top, -0.61, 0.598, 0.216, 0.598, russet, 0, Math.PI / 4)
    k.box(p, top + 0.172, -0.61, 0.529, 0.105, 0.529, worn, 0, Math.PI / 4)
  }
}

// The projecting oriel is over the passage in each long range. The north
// window looks out of the Combination Room. Four brackets carry the apron.
// https://www.cambridge2000.com/cambridge2000/html/0002/P2260185.html
function oriel(k: Kit, x: number) {
  k.at(x, 0, 0, 0, () => {
    for (const u of [-0.957, -0.319, 0.319, 0.957]) k.box(u, 3.601, 0.392, 0.217, 0.426, 0.983, worn, 0.304)
    k.box(0, 4.29, 0.43, 2.46, 1.06, 0.92, ochre)
    k.box(0, 6.017, 0.43, 2.46, 2.397, 0.92, worn)
    for (const turn of [0, -1, 1]) {
      const w = turn === 0 ? 2.46 : 1.039
      k.at(turn * 1.501, 0, turn === 0 ? 0.918 : 0.465, turn * 1.016, () => {
        k.box(0, 4.29, -0.055, w, 1.06, 0.177, ochre)
        k.box(0, 6.024, -0.054, w, 2.41, 0.159, worn)
        lights(k, 0, 4.977, w - 0.203, 2.065, turn === 0 ? 3 : 1)
        for (const y of [3.832, 4.737, 7.325]) k.box(0, y, 0.055, w + 0.074, 0.118, 0.193, pale)
        for (const u of turn === 0 ? [-0.597, 0.597] : [0]) {
          slip(k, u, 4.291, 0.06, w * 0.35, 0.571, worn)
          k.box(u, 4.291, 0.093, 0.292, 0.292, 0.055, pale, 0, 0, Math.PI / 4)
        }
        for (const s of sides)
          k.box(s * w * 0.237, 7.598, 0.026, w * 0.535, 0.107, 0.113, pale, 0, 0, -s * 0.366)
      })
    }
    k.box(0, 7.301, 0.467, 2.45, 0.18, 0.939, iron)
    for (const u of [-1.1, -0.554, 0, 0.554, 1.1])
      k.box(u, 7.558, 0.967, 0.117, u === 0 ? 0.806 : 0.49, 0.118, pale)
  })
}

function bays(k: Kit, level: number, w: number, xs: number[], doors: number[], bay?: number) {
  function string(y: number, centres: number[], gap: number, mat: string) {
    let start = 0
    for (const stop of [...centres, w + gap]) {
      const end = stop - gap
      if (end > start) k.box((start + end) / 2, y, 0.046, end - start, 0.113, 0.164, mat)
      start = stop + gap
    }
  }
  string(1.254, doors, 0.926, worn)
  string(9.633, xs, 1.118, ochre)
  for (const [i, x] of xs.entries()) {
    attic(k, x)
    if (x === bay) oriel(k, x)
    else {
      if (!doors.includes(x)) lights(k, x, 1.556, 2.088, 1.785)
      lights(k, x, 5.176, 2.066, 1.868)
    }
    if (i) {
      const mid = (x + xs[i - 1]) / 2
      // A small notch in the parapet between successive gables.
      for (const s of sides) k.box(mid + s * 0.847, 10.558, -0.077, 0.708, 0.43, 0.257, red)
      if (!doors.some((d) => Math.abs(d - mid) < 1.01)) drain(k, mid)
    }
  }
  for (const x of doors) {
    const y = k.scope === 'district' ? k.ground(x, 0.18) - level : 0
    gate(k, x, y, 1.556, 2.936)
    if (x === bay)
      for (const s of sides) {
        k.box(x + s * 1.369, 3.317, 0.119, 0.13, 0.348, 0.217, iron)
        k.box(x + s * 1.369, 3.386, 0.211, 0.142, 0.242, 0.097, '#f2dbb2')
      }
  }
}

// Aperture and coats of arms read from opposite ends of the college walk.
// https://www.cambridge2000.com/cambridge2000/html/0007/P7281900.html
// https://www.cambridge2000.com/cambridge2000/html/0007/P7261870.html
function shrewsbury(k: Kit, east: boolean, level: number) {
  const y = k.scope === 'district' ? k.ground(0, 0.186) - level : 0
  gate(k, 0, y, 3.887, 4.931)
  // These uprights follow the four measured projections of the footprint.
  for (const s of sides) {
    const [x, z] = east ? [s * 3.941, 0.176] : s < 0 ? [-3.916, 0.386] : [4.016, 0.634]
    k.at(x, 0, z, 0, () => turret(k, 1.562, 16.913))
    k.box(s * 2.223, 3.083, 0.154, 0.063, 0.507, 0.131, iron)
    k.box(s * 2.223, 3.371, 0.228, 0.137, 0.255, 0.139, pale)
  }
  k.box(0, 13.504, 0.056, 5.314, 0.119, 0.256, worn)
  merlons(k, 4.862, 14.207, 4)
  if (east) {
    k.box(0, 5.264, 0.08, 5.001, 0.168, 0.294, ochre)
    for (const s of sides) {
      lights(k, s * 1.621, 6.871, 1.252, 1.985, 2)
      k.box(s * 1.621, 6.044, 0.098, 1.413, 1.076, 0.163, ochre)
      slip(k, s * 1.621, 6.044, 0.195, 1.107, 0.828, worn)
      if (s < 0) k.cyl(-1.621, 6.044, 0.231, 0.253, 0.253, 0.078, '#9c4033', 8, Math.PI / 2)
      else
        for (let i = -2; i <= 2; i++) {
          k.box(1.621 + i * 0.188, 6.044, 0.232, 0.048, 0.764, 0.054, pale)
          k.box(1.621, 6.044 + i * 0.159, 0.256, 0.913, 0.046, 0.055, pale)
        }
    }
    shrine(k, 0, 6.837)
    lights(k, 0, 10.94, 2.474, 1.826, 4)
  } else {
    lights(k, 0, 6.755, 1.96, 2.038)
    lights(k, 0, 10.882, 1.96, 1.867)
    k.box(0, 9.458, 0.084, 5.1, 0.136, 0.26, worn)
  }
  k.box(0, 5.968, 0.11, 1.515, 1.236, 0.19, ochre)
  slip(k, 0, 5.976, 0.216, 1.252, 1.011, worn)
  k.box(0, 5.976, 0.239, 0.688, 0.688, 0.054, pale, 0, 0, Math.PI / 4)
  k.box(0, 5.976, 0.274, 0.431, 0.431, 0.036, '#824230', 0, 0, Math.PI / 4)
}

// Measured faces of Third Court and Chapel Court. The far ends are party
// walls with the Old Library, the Working Library and the south range.
function backs(k: Kit, site: Feature, level: number) {
  const p = site.points
  function face(i: number, j: number, paint: () => void) {
    const [x, z] = p[i],
      [u, v] = p[j]
    k.at(x, 0, z, Math.atan2(z - v, u - x), paint)
  }
  function rear(x: number) {
    lights(k, x, 1.137, 1.365, 1.716, 2)
    lights(k, x, 5.129, 1.378, 1.891, 2)
    attic(k, x, russet, 2)
  }
  face(50, 49, () => {
    for (const x of [1.72, 5.19, 8.72, 12.02]) rear(x)
    stack(k, 3.51, 14.793)
    drain(k, 7.04, 9.46, -0.7)
    k.box(9.812, 3.687, 0.1, 0.589, 8.23, 0.295, worn)
  })
  face(37, 35, () => {
    for (const x of [1.588, 4.622, 7.677, 10.717]) rear(x)
    stack(k, 9.192, 14.795)
    drain(k, 6.155, 9.46, -0.7)
    k.box(3.123, 3.687, 0.1, 0.577, 8.23, 0.295, worn)
  })
  face(54, 51, () => {
    for (const x of [2.15, 6.372, 10.638, 14.878]) rear(x)
    for (const x of [4.253, 12.7]) stack(k, x, 14.662)
    drain(k, 8.441)
  })
  face(63, 62, () => {
    rear(2.201)
    rear(6.572)
    stack(k, 4.366, 14.783)
  })
  face(60, 56, () => {
    gate(k, 2.491, k.scope === 'district' ? k.ground(2.491, 0.21) - level : 0, 1.8, 3.078)
    lights(k, 5.753, 1.3, 1.465, 1.685, 2)
    lights(k, 2.491, 5.206, 1.942, 1.986, 3)
    lights(k, 5.753, 5.206, 1.465, 1.986, 2)
    attic(k, 2.491)
    attic(k, 5.753, red, 2)
  })
  // The long back of the south range stands above the 2023 dining room.
  // The kitchen roof hides most of the middle storey at the eastern end.
  face(34, 31, () => {
    // The weathered outer face is considerably paler than the red brick
    // on the court side in the 26 January 2023 aerial photographs.
    slip(k, 33.83, 4.95, 0.028, 67.625, 10.91, 'stock:#dbbbac')
    lights(k, 1.844, 1.316, 1.272, 1.658, 2)
    for (const x of [
      3.575, 8.282, 13.115, 18.473, 24.03, 29.32, 34.566, 39.612, 44.717, 49.719, 54.609, 60.75, 65.05,
    ]) {
      if (x < 49) lights(k, x, 5.456, 1.281, 1.685, 2)
      attic(k, x, russet, 2)
    }
    for (const x of [6.019, 15.806, 26.821, 37.162, 47.206, 57.013]) {
      stack(k, x, 15.504)
      k.box(x, 9.651, 0.057, 1.134, 5.132, 0.358, russet)
      k.box(x, 11.49, 0.021, 1.261, 0.15, 0.534, worn)
    }
    for (const x of [11.028, 21.148, 31.967, 42.061]) drain(k, x, 9.414, 3.13)
  })
}

export default {
  id: 'w158913888',
  name: 'Shrewsbury Tower and Second Court, St John’s College',
  view: [-100.1, -483.35, -81.085, -474.315, 6.4],
  wall: red,
  roof: slate,
  roofRise: 0,
  eaves: eave,
  // The drums replace just these semi-octagons. The original outlined
  // stone bases are still used for collision, and the tower is closed.
  shell: (b) => ({
    ...b,
    points: b.points.filter(
      (_, i) =>
        ![
          [10, 13],
          [17, 20],
          [37, 41],
          [45, 48],
        ].some(([a, b]) => i >= a && i <= b)
    ),
  }),
  facade: () => true,
  extra(k, b) {
    const level = foundationLevel(b)
    k.at(-64.11, 0, -490.07, -0.48, () => {
      k.at(-7.68, 0, -3.612, 0, () => roof(k, 57.629, 7.105))
      k.at(-7.78, 0, 45.942, 0, () => roof(k, 67.425, 7.912, 'slate:#ab9887'))
      k.at(-3.864, 0, -7.165, -Math.PI / 2, () => roof(k, 57.086, 7.711))
      k.at(0, 0, 0.018, 0, () =>
        bays(
          k,
          level,
          46.962,
          [1.544, 5.932, 10.762, 15.927, 21.399, 26.95, 31.67, 36.292, 41.084, 45.224],
          [1.544, 13.33, 26.95, 38.676],
          26.95
        )
      )
      k.at(47.86, 0, 41.898, Math.PI, () =>
        bays(
          k,
          level,
          47.806,
          [2.269, 6.862, 11.583, 16.499, 21.3, 26.044, 30.797, 36.119, 41.527, 46.66],
          [9.26, 21.3, 33.64, 46.66],
          21.3
        )
      )
      k.at(48.412, 0, 1.512, -Math.PI / 2, () => turret(k, 1.54, 14.963, true))
      k.at(48.211, 0, 4.55, -Math.PI / 2, () => {
        for (const y of [1.5, 5.371, 9.065]) lights(k, 0, y, 0.505, 1.023, 1)
        merlons(k, 3.218, eave, 3)
      })
      k.at(0.04, 0, 41.903, Math.PI / 2, () => bays(k, level, 14.691, [1.748, 5.303, 10.149, 13.362], [7.723]))
      k.at(0.015, 0, 16.221, Math.PI / 2, () => bays(k, level, 16.187, [1.614, 5.281, 10.735, 14.392], [7.964]))
      k.box(-3.892, 12.286, 21.653, 7.862, 3.842, 7.921, red)
    })
    k.at(-74.115, 0, -470.805, 1.09, () => shrewsbury(k, true, level))
    k.at(-81.085, 0, -474.315, 1.09 - Math.PI, () => shrewsbury(k, false, level))
    backs(k, b, level)
  },
} satisfies BuildingDetail
