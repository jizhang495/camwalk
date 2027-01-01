import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { pitched, sheet, type P3 } from './placeParts'
import { end, front, porch, south } from './places/plans/wildlifeTrustOffice'

export const boards = 'weatheredOak:#535458',
  roof = 'slate:#797979'
const plinth = 'brick:#bf8d74:#b09884:0.73',
  iron = 'metal:#28292b',
  trim = 'enamel:#3b3b3a'
const eaves = 3.784,
  ridge = 6.474,
  base = 0.864,
  midpoint = (end + south) / 2
const bay = [12.075, 15.955],
  other = [17.861, 21.941]

function pitch(k: Kit) {
  k.at(midpoint, 0, 0, 0, () =>
    pitched(k, {
      w: (end - south) / 2,
      d: front,
      eaves,
      ridge,
      finish: roof,
      wall: boards,
      over: 0.319,
      verge: 0.244,
      trim,
    })
  )
  // The southern end of the front pitch runs farther down over the
  // office doors. Its diagonal return is clear in the architect's view.
  const a: P3 = [south - 0.244, 3.682, 4.917],
    b: P3 = [porch, 3.682, 4.917]
  const c: P3 = [porch, 2.788, 6.477],
    d: P3 = [a[0], 2.788, 6.477]
  sheet(k, [d, c, b, a], roof)
  sheet(k, [a, b, c, d], trim)
  k.box((a[0] + porch) / 2, 2.769, 6.483, porch - a[0], 0.128, 0.117, iron)
  for (const [x, y, z] of [
    [south - 0.244, 2.772, 6.477],
    [porch, 2.772, 6.477],
  ]) {
    k.rod(x, y, z, x, 3.656, 4.917, 0.079, trim, 5)
  }
}

function casing(k: Kit, w: number) {
  k.box(0, 0.281, -0.123, w, 1.165, 0.246, plinth)
  k.box(0, (eaves + base) / 2, -0.119, w, eaves - base, 0.238, boards)
  for (let y = base + 0.144; y < eaves; y += 0.144) panel(k, 0, y, 0.0017, w, 0.016, '#222326')
}

// The 2018 colony has one, two, three and four chambers on successive
// shelves. Their entrances are small horizontal slots below the lips.
function nestBoxes(k: Kit) {
  const oak = 'weatheredOak:#99785b'
  sheet(
    k,
    [
      [-0.941, 5.641, 0.155],
      [0.941, 5.641, 0.155],
      [0, 6.186, 0.155],
    ],
    oak
  )
  for (let i = 0; i < 4; i++) {
    const h = 6.078 - 0.127 * i,
      w = 0.417 + 0.422 * i
    k.box(0, h - 0.046, 0.166, w, 0.024, 0.099, 'weatheredOak:#876d57')
    for (let j = 0; j <= i; j++) {
      const x = (j - i / 2) * 0.386 + (i % 2 ? 0.047 : -0.047)
      panel(k, x, h + 0.019, 0.163, 0.092, 0.039, '#151512')
    }
  }
  k.rod(-0.939, 5.654, 0.083, -1.483, 5.132, 0.034, 0.008, iron, 4)
  for (const x of [-4.453, 4.11]) {
    const pale = x < 0,
      y = pale ? 3.317 : 3.642
    k.box(x, y, 0.086, 0.198, 0.321, 0.172, pale ? '#d6d3ca' : oak)
    k.box(x, y + 0.174, 0.098, 0.256, 0.062, 0.226, trim)
    k.cyl(x, y + 0.052, 0.179, 0.033, 0.033, 0.024, '#171819', 8, Math.PI / 2)
  }
}

function gables(k: Kit) {
  for (const s of [-1, 1]) {
    k.at(s === 1 ? end : south, 0, 0, (s * Math.PI) / 2, () => {
      casing(k, 2 * front)
      for (let h = eaves + 0.094; h < ridge - 0.109; h += 0.144) {
        const w = (2 * front * (ridge - h)) / (ridge - eaves)
        panel(k, 0, h, 0.002, w, 0.016, '#242427')
      }
      if (s === 1) nestBoxes(k)
    })
  }
  k.at(midpoint, 0, -front, Math.PI, () => casing(k, end - south))
}

function officeDoors(k: Kit) {
  for (const x of [1.397, 3.074, 5.514, 9.821]) {
    k.box(x, 1.073, 0.043, 0.929, 2.314, 0.088, 'metal:#8d8880')
    k.box(x, 1.06, 0.093, 0.814, 2.191, 0.031, 'enamel:#b9b9b0')
    k.box(x + 0.298, 1.016, 0.152, 0.043, 0.245, 0.056, iron)
    k.box(x, 2.448, 0.112, 0.338, 0.086, 0.149, '#eee8d8')
  }
  const x = 8.589
  k.box(x, 1.676, 0.064, 1.564, 1.314, 0.136, 'weatheredOak:#b9afa0')
  panel(k, x, 1.677, 0.137, 1.427, 1.154, 'glass:#635f52')
  k.box(x - 0.159, 1.679, 0.168, 0.084, 1.184, 0.086, '#b6ada0')
  k.box(x, 1.035, 0.149, 1.673, 0.081, 0.271, 'metal:#9a9f95')
}

function frontage(k: Kit) {
  k.at(0, 0, front, 0, () => {
    for (const [l, r] of [
      [south, bay[0]],
      [bay[1], other[0]],
      [other[1], end],
    ])
      k.at((l + r) / 2, 0, 0, 0, () => casing(k, r - l))
    officeDoors(k)
    for (const [l, r] of [bay, other]) {
      const x = (l + r) / 2,
        w = r - l
      // Keep both bays closed to pedestrians. From the apron we
      // can still see the working equipment under the first shutter.
      const lift = l === bay[0] ? 1.562 : -0.258
      k.box(x, 3.387, -0.12, w, 0.804, 0.24, boards)
      for (let h = 3.024; h < 3.757; h += 0.144) panel(k, x, h, 0.003, w, 0.016, '#212326')
      k.box(x, (3.017 + lift) / 2, -0.216, w, 3.017 - lift, 0.086, iron)
      k.box(x, lift + 0.023, -0.162, w, 0.053, 0.057, '#1f1f20')
      for (let y = lift + 0.09; y < 2.991; y += 0.087) panel(k, x, y, -0.171, w, 0.014, '#45464a')
      for (const u of [l, r]) k.box(u, 1.396, -0.105, 0.139, 3.278, 0.221, iron)
      k.box(x, 3.011, 0.014, w + 0.191, 0.105, 0.123, trim)
    }
    for (const x of [6.814, 23.818]) {
      k.cyl(x, 1.686, 0.201, 0.052, 0.052, 3.701, 'metal:#767775', 7)
      k.rod(x, 3.329, 0.201, x, 3.559, 0.372, 0.069, 'metal:#858480', 6)
    }
    k.cyl(23.073, 2.309, 0.067, 0.148, 0.148, 0.112, '#dddccf', 10, Math.PI / 2)
  })
}

const steel = 'metal:#989991',
  red = 'enamel:#b5382e',
  green = 'enamel:#466c36',
  yellow = 'enamel:#dda938'

function axle(k: Kit, z: number, width: number, r: number, hub: string) {
  const y = r + 0.055
  k.box(0, y, z, width, 0.068, 0.076, '#494847')
  for (const s of [-1, 1]) {
    const x = (s * width) / 2
    k.cyl(x, y, z, r, r, 0.187, '#2b2928', 12, 0, 0, Math.PI / 2)
    k.cyl(x + s * 0.096, y, z, r * 0.548, r * 0.548, 0.035, hub, 9, 0, 0, Math.PI / 2)
    // Only the tyres facing the door show their tread.
    if (z > 0)
      for (let i = -3; i <= 3; i++) {
        const a = i * 0.418
        k.box(
          x,
          y - r * Math.sin(a),
          z + r * Math.cos(a),
          0.191,
          0.038,
          0.021,
          '#393837',
          a,
          0,
          i % 2 ? 0.23 : -0.23
        )
      }
  }
}

function trailer(k: Kit) {
  axle(k, 0, 1.213, 0.267, steel)
  k.box(0, 0.413, 0, 1.111, 0.167, 2.063, 'weatheredOak:#96856e')
  k.box(0, 0.528, 1.019, 1.111, 0.246, 0.052, steel)
  for (const s of [-1, 1]) {
    k.box(s * 0.549, 0.53, 0, 0.05, 0.25, 2.067, steel)
    k.rod(s * 0.475, 0.409, 0.83, 0, 0.257, 1.983, 0.039, steel, 5)
    k.box(s * 0.515, 0.836, -0.977, 0.039, 0.683, 0.041, steel)
    k.box(s * 0.61, 0.608, 0, 0.194, 0.058, 0.547, steel)
    panel(k, s * 0.421, 0.516, 1.047, 0.146, 0.061, '#e8e3cd')
    panel(k, s * 0.268, 0.516, 1.047, 0.087, 0.061, '#ab4132')
  }
  for (let i = 0; i < 4; i++) k.box(0, 0.683 + i * 0.156, -0.983, 1.064, 0.032, 0.041, iron)
  k.box(0, 0.237, 2.077, 0.095, 0.095, 0.276, steel)
  k.cyl(0.022, 0.328, 2.022, 0.044, 0.036, 0.121, steel, 7)
}

// Wide rear tyres, twin mudguards, silencer and a tubular load rack.
function quad(k: Kit) {
  for (const s of [-1, 1]) {
    axle(k, 0.552 * s, 0.794, 0.284, steel)
    k.box(s * 0.324, 0.687, 0.553, 0.382, 0.131, 0.528, red, 0.083, 0, -s * 0.061)
    k.box(s * 0.343, 0.651, -0.518, 0.358, 0.171, 0.524, red, -0.114)
    k.box(s * 0.321, 0.792, 0.536, 0.029, 0.049, 0.518, iron)
    k.rod(0, 0.996, -0.205, s * 0.364, 1.087, -0.103, 0.023, iron, 6)
    k.box(s * 0.39, 1.093, -0.09, 0.148, 0.046, 0.053, iron)
    k.rod(s * 0.084, 0.357, 0.608, s * 0.336, 0.306, 0.575, 0.047, steel, 5)
  }
  k.box(0, 0.456, 0, 0.39, 0.228, 1.365, iron)
  k.box(0, 0.745, 0.068, 0.419, 0.171, 0.856, iron, -0.048)
  k.box(0, 0.728, -0.283, 0.482, 0.225, 0.318, red, 0.12)
  k.box(0, 0.594, 0.702, 0.326, 0.137, 0.162, iron)
  panel(k, 0, 0.599, 0.787, 0.244, 0.098, '#e04435')
  k.cyl(-0.301, 0.551, 0.758, 0.074, 0.074, 0.159, steel, 9, Math.PI / 2)
  k.cyl(-0.301, 0.551, 0.841, 0.046, 0.046, 0.019, '#111717', 8, Math.PI / 2)
  for (let i = 0; i < 4; i++) k.box(0, 0.829, 0.293 + i * 0.16, 0.937, 0.036, 0.029, iron)
  k.rod(0, 0.714, -0.208, 0, 1.015, -0.2, 0.039, steel, 5)
  k.rod(0, 0.347, 0.607, 0, 0.276, 0.884, 0.044, steel, 6)
}

function mower(k: Kit) {
  axle(k, -0.493, 0.735, 0.223, yellow)
  axle(k, 0.594, 0.686, 0.183, yellow)
  k.box(0, 0.361, 0, 0.684, 0.17, 1.579, green)
  k.box(0, 0.197, -0.046, 1.016, 0.124, 0.572, yellow)
  k.box(0, 0.573, 0.439, 0.545, 0.35, 0.738, green, 0.052)
  k.box(0, 0.747, 0.411, 0.516, 0.067, 0.78, green, 0.075)
  k.box(0, 0.537, 0.827, 0.426, 0.229, 0.044, iron)
  for (let i = 0; i < 4; i++) panel(k, 0, 0.462 + i * 0.051, 0.852, 0.347, 0.017, '#5d5e59')
  for (const s of [-1, 1]) {
    panel(k, s * 0.171, 0.699, 0.821, 0.138, 0.067, '#efede3')
    k.box(s * 0.363, 0.493, -0.431, 0.269, 0.052, 0.538, green)
  }
  k.box(0, 0.627, -0.335, 0.502, 0.165, 0.44, yellow)
  k.box(0, 0.743, -0.586, 0.478, 0.428, 0.106, yellow, -0.116)
  k.rod(0, 0.497, 0.176, 0, 0.89, -0.063, 0.022, iron, 5)
  k.cyl(0, 0.896, -0.067, 0.127, 0.127, 0.041, iron, 8, 0.399)
}

function store(k: Kit) {
  // The architect photographed three implements facing the apron,
  // in front of a row of long tools against the blockwork.
  k.box(14.481, -0.08, 0.872, 6.431, 0.273, 7.527, 'castConcrete:#877f74')
  k.box(14.481, 1.87, -2.797, 6.531, 3.86, 0.167, 'concreteBlock:#d9d0bb')
  for (const x of [11.441, 17.377]) k.box(x, 1.839, 0.784, 0.178, 3.908, 7.622, 'concreteBlock:#d6d0c4')
  k.box(14.459, 3.4, 0.817, 6.137, 0.236, 7.451, '#9d9685')
  k.box(14.681, 0.919, -2.62, 2.871, 0.078, 0.126, 'wood:#887a53')
  for (let i = 0; i < 6; i++)
    k.box(13.432 + i * 0.448, 0.892, -2.538, 0.024, 1.658 + i * 0.041, 0.026, 'wood:#978861')
  for (let i = 0; i < 3; i++) {
    const z = 1.492 + i * 0.477
    k.ball(11.845, 0.341, z, 0.19, 0.317, 0.219, '#d5d2c6')
    k.cyl(11.845, 0.617, z, 0.076, 0.039, 0.109, '#ded6c3', 6)
  }
  k.at(13.05, 0, 0.491, -0.062, () => trailer(k))
  k.at(14.414, 0, 1.567, 0.094, () => quad(k))
  k.at(15.668, 0, 0.973, -0.082, () => mower(k))
}

export function office(k: Kit) {
  pitch(k)
  gables(k)
  frontage(k)
  store(k)
}
