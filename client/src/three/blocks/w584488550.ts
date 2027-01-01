import type { Kit } from '../kit'
import { table } from '../regional/girtonReading'
import { forecourt } from '../regional/places/plans/scienceParkNorth'
import { panel, windowGlass } from '../wallPanel'
import { doors, lounge } from './scienceParkNorthParts'
import { charcoal, clear, ribbon, silver } from './scienceParkOfficeParts'
import type { BuildingDetail } from './types'

const width = 39.802,
  depth = 33.1,
  top = 16.036
const stone = 'concreteBlock:#e0dfda',
  frame = 'metal:#434c4e',
  soffit = 'matte:#927154'

// The side windows stop short of the pale corner piers. Narrow joints
// follow the horizontal courses around to the front of the piers.
function flank(k: Kit, w: number) {
  panel(k, w / 2, top / 2, -0.044, w, top, stone)
  k.box(w / 2, -0.041, -0.013, w, 0.712, 0.135, charcoal)
  for (let j = 1; j < 32; j++) panel(k, w / 2, 0.496 * j, -0.024, w, 0.017, 'matte:#8f908e')
  for (let i = 0; i < 4; i++) {
    const lo = i * 3.844 + (i ? 0.841 : 0.414),
      hi = i * 3.844 + (i ? 2.294 : 2.655),
      l = i ? 4.956 : 6.937
    ribbon(k, l, w - 3.193, lo, hi, Math.round((w - l - 3.193) / 1.492), frame)
    k.box((w - 3.193 + l) / 2, lo, 0.021, w - 3.193 - l, 0.091, 0.138, silver)
  }
}

function lobby(k: Kit) {
  // The Savills plan places the double-height space between the two
  // central piers. The first-floor view looks out over the desk.
  const floor = 'matte:#b2afab',
    lining = 'render:#e4e0d9'
  k.box(0, -0.042, -5.53, 7.717, 0.248, 11.114, floor)
  k.box(0, 7.534, -5.53, 7.717, 0.182, 11.114, lining)
  k.box(0, 3.785, -11.065, 7.717, 7.595, 0.133, 'render:#a89a87')
  for (const x of [-3.817, 3.817]) {
    k.box(x, 3.717, -5.531, 0.127, 7.587, 11.093, lining)
    for (let j = 0; j < 2; j++) k.box(0.982 * x, 2.421 + j * 0.072, -5.531, 0.024, 0.028, 11.04, frame)
  }
  panel(k, 0, 3.788, 0, 7.51, 7.465, clear)
  for (const x of [-2.632, -1.622, 1.622, 2.632]) k.box(x, 3.72, 0, 0.049, 7.448, 0.119, frame)
  for (const y of [3.713, 6.585]) k.box(0, y, 0, 7.52, 0.152, 0.294, silver)
  for (const x of [-1.121, 1.121]) k.box(x, 5.605, 0.035, 0.057, 3.712, 0.095, frame)
  doors(k, 0, frame, 2.718)
  k.box(0, 2.857, -0.133, 2.136, 0.219, 0.377, 'metal:#878988')
  k.box(0, 0.095, -1.787, 3.514, 0.023, 3.489, 'matte:#343232')
  for (let i = 1; i < 32; i++) k.box(0, 0.108, -0.07 - i * 0.107, 3.502, 0.004, 0.012, 'matte:#616260')
  k.box(0, 0.095, -4.093, 4.865, 0.022, 1.152, 'matte:#272627')
  for (const x of [-1.918, 1.918]) k.box(x, 0.095, -5.91, 1.036, 0.021, 2.511, 'matte:#272627')
  k.box(-0.592, 0.609, -7.412, 3.736, 1.034, 1.443, lining)
  k.box(-0.592, 1.138, -7.412, 3.836, 0.077, 1.533, 'matte:#f0e9e1')
  k.box(-0.44, 1.414, -7.447, 0.447, 0.416, 0.078, frame)
  for (const z of [-2.477, -4.683]) {
    k.at(-3.268, 0.074, z, Math.PI / 2, () => {
      lounge(k, 1.956, 'matte:#d6d1c9')
      k.box(0, 0.736, -0.179, 0.83, 0.269, 0.237, 'matte:#263d61')
    })
    k.at(-2.285, 0.094, z, Math.PI / 2, () => table(k, 0.917, 0.483, 'matte:#e9e5df', silver, 0.409))
    k.cyl(3.242, 0.454, z, 0.276, 0.196, 0.725, silver, 6)
    k.cyl(3.242, 0.824, z, 0.245, 0.252, 0.047, 'aggregate:#51443b', 6)
    for (let i = 0; i < 5; i++) {
      const x = 3.242 + 0.134 * Math.sin(i * 2.399),
        v = z + 0.138 * Math.cos(i * 2.399),
        h = 1.121 + 0.102 * i
      k.rod(x, 0.824, v, x, h, v, 0.019, 'matte:#57483b', 5)
      for (let j = 0; j < 9; j++) {
        const a = 2.39 * j + i,
          dx = Math.cos(a),
          dz = Math.sin(a)
        k.tri(
          [x - 0.035 * dz, h, v + 0.035 * dx],
          [x + 0.035 * dz, h, v - 0.035 * dx],
          [x + 0.263 * dx, h + 0.137 * Math.sin(j * 3.313), v + 0.263 * dz],
          j % 2 ? '#405238' : '#314729'
        )
      }
    }
  }
  for (let i = 0; i < 4; i++) k.box(1.264 + i * 0.777, 0.596, -6.835, 0.132, 1.047, 1.517, 'metal:#575655')
  // An irregular cloud of small bulbs hanging at different heights.
  for (let i = 0; i < 39; i++) {
    const t = i * 2.391,
      r = 2.728 * Math.sqrt((i + 0.5) / 39),
      x = r * Math.sin(t),
      z = -3.353 + r * Math.cos(t),
      y = 3.185 + 1.254 * Math.sin(i * 1.79) ** 2
    k.box(x, (7.467 + y) / 2, z, 0.012, 7.467 - y, 0.013, frame)
    k.cyl(x, y, z, 0.032, 0.033, 0.093, charcoal, 5)
    k.cyl(x, y - 0.097, z, 0.057, 0.053, 0.111, 'light:#ffedc5', 6)
  }
}

function entrance(k: Kit) {
  const edge = 1.021,
    span = (width - 2 * edge) / 5
  k.box(width / 2, 15.479, -1.488, width, 1.114, 2.978, stone)
  k.box(width / 2, 14.886, -1.501, width, 0.084, 3.029, soffit)
  for (let i = 0; i < 2; i++) {
    const x = i ? width - edge / 2 : edge / 2
    k.box(x, 7.496, -0.818, edge, 15.036, 1.635, stone)
    for (let j = 1; j <= 30; j++) panel(k, x, 0.496 * j, 0.016, edge, 0.022, 'matte:#9d9d9a')
  }
  for (let i = 0; i < 5; i++) {
    const x = edge + span * i
    if (i) k.box(x, 7.343, -0.725, 0.317, 15.174, 1.666, 'metal:#edeadd')
    if (i === 2) k.at(width / 2, 0, -1.427, 0, () => lobby(k))
    for (let j = i === 2 ? 2 : 0; j < 3; j++) {
      const low = 0.073 + j * 3.737,
        y = low + 1.869
      for (let m = 0; m < 5; m++) {
        const u = x + ((m + 0.5) * span) / 5
        windowGlass(k, u, y, -1.419, span / 5, 3.74, i * 5 + m, j === 0, j ? 'glass:#59828a' : 'glass:#385962')
        panel(k, u, low + 3.418, -1.402, span / 5, 0.604, 'glass:#657371')
      }
      for (let n = 1; n < 5; n++) k.box(x + (n * span) / 5, y, -1.381, 0.059, 3.736, 0.096, frame)
      k.box(x + span / 2, low + 3.109, -1.393, span, 0.059, 0.112, frame)
    }
  }
  for (const y of [0.074, 3.81, 7.546, 11.284])
    k.box(width / 2, y, -1.396, width - 2 * edge, 0.11, 0.148, frame)
  // Glazed upper level behind the recessed canteen terrace.
  k.box(width / 2, 11.406, -2.26, width - 1.89, 0.213, 1.831, 'castConcrete:#96918b')
  k.at(edge, 0, -3.074, 0, () => ribbon(k, 0, width - 2 * edge, 11.45, 14.903, 24, frame))
  k.box(width / 2, 12.613, -1.559, width - 2 * edge, 0.091, 0.08, silver)
}

export default {
  id: 'w584488550',
  name: '270A Cambridge Science Park',
  aliases: ['270 Cambridge Science Park, Building A'],
  view: [1710.07, -3656.57, 1699.68, -3682.41, 5.372],
  wall: stone,
  roof: '#9a9c9d',
  eaves: top,
  roofRise: 0,
  mass(k) {
    k.at(...forecourt, () => {
      k.box(width / 2, top - 0.144, -depth / 2, width, 0.286, depth, 'metal:#b6b7b7')
      k.box(width / 2, 17.996, -15.2, 25.233, 4.198, 13.919, 'ribbedMetal:#7b8486')
      k.at(0, 0, -depth, -Math.PI / 2, () => flank(k, depth))
      k.at(width, 0, -depth, Math.PI, () => flank(k, width))
      k.at(width, 0, 0, Math.PI / 2, () => flank(k, depth))
      entrance(k)
    })
    return true
  },
} satisfies BuildingDetail
