import type { Kit } from '../kit'
import type { BuildingDetail } from './types'
import {
  arch,
  cornice,
  gate,
  iron,
  ketton,
  pediment,
  pitch,
  ranges,
  roof,
  sides,
  stack,
  strip,
  trim,
  weathered,
  valley,
} from './clareOldCourt'

// East Range. The taller middle bay has two different crowns. The clock
// faces the court and the three niches under a pediment face Trinity Lane.
// https://www.cambridge2000.com/cambridge2000/html/0009/P9052370.html
// https://commons.wikimedia.org/wiki/File:Clare_College_-_geograph.org.uk_-_3788485.jpg
function oriel(k: Kit, y: number) {
  // Narrow side lights either side of a continuous canted bow.
  for (const s of sides) {
    k.box(1.334 * s, y, 0.057, 0.729, 1.594, 0.099, 'glass:#4c5159')
    strip(k, 1.334 * s, y, 0.12, 0.042, 1.594, '#978667')
  }
  k.box(0, y - 0.886, 0.135, 3.664, 0.132, 0.352, trim)
  k.box(0, y + 0.876, 0.136, 3.664, 0.135, 0.357, weathered)
  for (const j of [-1, 0, 1]) {
    k.at(0.572 * j, y, j === 0 ? 0.612 : 0.458, j * 0.557, () => {
      k.box(0, 0, -0.203, 0.696, 1.879, 0.423, ketton)
      k.box(0, 0, 0.021, 0.548, 1.598, 0.038, 'glass:#586271')
      strip(k, 0, 0, 0.054, 0.038, 1.598, '#af9876')
      for (let i = -2; i <= 2; i++) strip(k, 0, i * 0.274, 0.057, 0.548, 0.034, '#b9a98c')
      for (const s of sides) k.box(0, s * 0.919, 0.019, 0.79, 0.123, 0.223, trim)
    })
  }
}

function tower(k: Kit, inside: boolean) {
  gate(k, true, inside)
  for (const s of sides) {
    const x = 2.52 * s
    k.box(x, 8.141, 0.115, 0.629, 5.936, 0.341, ketton)
    k.box(x, 5.467, 0.147, 0.946, 0.636, 0.416, trim)
    k.box(x, 10.947, 0.16, 0.887, 0.341, 0.418, trim)
    if (inside) {
      // Shell niches beside the bow, with shields above.
      k.box(x, 7.302, 0.293, 0.898, 1.826, 0.08, weathered)
      arch(k, x, 8.215, 0.333, 0.449, 0.651, 0.124, weathered)
      k.box(x, 6.341, 0.298, 1.29, 0.168, 0.375, trim)
      k.cyl(x, 9.953, 0.32, 0.544, 0.544, 0.194, trim, 10, Math.PI / 2)
      k.cyl(x, 9.953, 0.441, 0.329, 0.329, 0.094, weathered, 8, Math.PI / 2)
      for (const n of sides) k.box(x + n * 0.433, 9.253, 0.401, 0.126, 0.826, 0.163, trim, 0, 0, -n * 0.506)
    } else {
      k.cyl(x, 8.195, 0.271, 0.227, 0.271, 4.797, trim, 8)
      k.box(x, 10.692, 0.275, 0.687, 0.244, 0.53, trim)
    }
  }
  k.box(0, 7.883, 0.234, 1.772, 1.64, 0.692, ketton)
  oriel(k, 6.451)
  oriel(k, 9.78)
  k.cyl(0, 5.365, 0.338, 0.68, 0.178, 0.496, trim, 8)
  k.box(0, 11.278, 0.144, 6.35, 0.41, 0.512, ketton)
  k.box(0, 11.539, 0.203, 6.486, 0.144, 0.607, trim)
  k.cyl(0, 11.245, 0.167, 1.133, 0.849, 0.551, trim, 12)
  k.box(0, 13.253, -0.328, 4.693, 3.413, 0.905, ketton)
  k.box(0, 12.743, -1.583, 3.971, 2.707, 2.257, ketton)
  k.box(0, 14.119, -1.633, 4.116, 0.107, 2.276, 'metal:#908d84')
  k.box(0, 11.894, -0.018, 5.94, 0.533, 0.424, trim)
  for (const s of sides) {
    k.box(s * 1.971, 13.579, 0.119, 0.311, 2.651, 0.294, trim)
    k.cyl(s * 1.478, 13.676, 0.181, 0.437, 0.437, 0.171, weathered, 12, Math.PI / 2)
    k.cyl(s * 1.478, 13.676, 0.269, 0.343, 0.343, 0.124, trim, 12, Math.PI / 2)
  }
  const foot = inside ? 13.485 : 12.374
  k.box(0, (14.183 + foot) / 2, 0.121, 1.094, 14.183 - foot, 0.105, weathered)
  arch(k, 0, 14.183, 0.174, 0.547, 0.515, 0.103, 'stone:#a58b69')
  if (inside) {
    k.cyl(0, 12.545, 0.292, 0.902, 0.902, 0.221, trim, 24, Math.PI / 2)
    k.cyl(0, 12.545, 0.404, 0.761, 0.761, 0.061, 'enamel:#e9e7db', 24, Math.PI / 2)
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6
      k.box(0.602 * Math.sin(a), 12.545 + 0.602 * Math.cos(a), 0.458, 0.058, 0.193, 0.035, '#30426a', 0, 0, -a)
    }
    k.box(-0.179, 12.662, 0.471, 0.092, 0.497, 0.047, iron, 0, 0, 1.021)
    k.box(0.213, 12.755, 0.492, 0.073, 0.674, 0.049, iron, 0, 0, -0.798)
    arch(k, 0, 14.935, 0.113, 2.236, 0.678, 0.149, ketton, trim, false, 0.923)
    k.box(0, 14.937, 0.183, 4.976, 0.164, 0.393, trim)
  } else {
    pediment(k, 0, 14.951, 0.215, 4.93, 0.945)
    k.cyl(0, 15.284, 0.286, 0.263, 0.263, 0.194, weathered, 8, Math.PI / 2)
    for (const s of sides) k.box(0.581 * s, 15.178, 0.237, 0.752, 0.132, 0.211, ketton, 0, 0, -s * 0.283)
  }
}

export default {
  id: 'w139308028',
  name: 'East gatehouse of Clare Old Court',
  // Sight along the passage, leaving the outer doorway pin for the college entrance.
  view: [-107.805, -125.7, -132.2, -122.336, 8.506],
  wall: ketton,
  roof,
  eaves: cornice - 0.412,
  roofRise: 0,
  facade(k, { x, z, w, h, yaw }) {
    k.at(0, h - cornice, 0, 0, () => {
      const east = Math.sin(yaw) > 0.92
      if (Math.abs(Math.sin(yaw)) < 0.92) {
        if (z > -101) ranges(k, 0, w, 2, 3)
      } else if (z < -118 && z > -125) tower(k, !east)
      else if (!east && z > -115) {
        // The last 6.8 m back onto the south range.
        ranges(k, -3.402, w - 6.804, 5, 2, 'right')
      } else if (east && x > -124) ranges(k, 0, w, 5)
      else if (east) ranges(k, 0, w, w < 6 ? 2 : 4, 3)
      else ranges(k, 0, w, 5)
    })
    return true
  },
  extra(k, { points: p }, h) {
    k.at(0, h - cornice, 0, 0, () => {
      const south: [number, number] = [-127.63, -101.82]
      const seam: [number, number] = [-131.825, -101.33]
      const north: [number, number] = [-131.92, -139.1]
      pitch(k, p[11], p[9], seam, south, 2.54)
      pitch(k, p[9], p[0], south, north, 2.54)
      pitch(k, p[22], p[12], north, south, 2.54)
      valley(k, p[12], seam, south)
      // End hips lie behind the taller ante-chapel at the north end.
      pitch(k, p[0], p[22], north, north, 2.54)
      stack(k, -131.64, -131.31, 17.46)
      stack(k, -129.28, -112.83, 17.62)
      stack(k, -128.14, -103.29, 17.05)
    })
  },
} satisfies BuildingDetail
