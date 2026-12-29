import type { Kit } from '../kit'
import { face, flat, type Point } from '../regional/homeFinish'
import type { BuildingDetail } from './types'
import {
  blindPanels,
  condenser,
  iron,
  labRange,
  lights,
  limestone,
  panel,
  pathBrick,
  pipe,
  quoin,
  roofLab,
} from './pathologyCourt'
import { porchPost } from './pathologyPorchPlan'

const walnut = '#55372c'
const shadow = '#322723'
const steel = 'metal:#868993'
const sandstone = 'portland:#bb9263'
const carved = 'honedStone:#c6a374'
const recess = 'honedStone:#896740'
const lip = 'honedStone:#d4b786'
const sheltered = 'honedStone:#a18461'

// A shallow pediment with a dark gutter on each rake. The entrance has
// two, one in stone on the porch and one in brick over the staircase.
function pediment(k: Kit, y: number, z: number, w: number, rise: number, paint: string) {
  k.tri([-w / 2, y, z], [w / 2, y, z], [0, y + rise, z], paint)
  k.box(0, y, z, w, 0.14, 0.24, paint)
  k.box(0, y + 0.064, z + 0.119, w + 0.09, 0.062, 0.116, iron)
  // Fold each course over one crest. The two sloping caps previously
  // crossed at the peak and left a spur against the sill at zoom.
  function fold(overhang: number, low: number, high: number, back: number, front: number, tint: string) {
    const section = (x: number): Point[] => {
      const at = y + rise * (1 - (2 * Math.abs(x)) / w)
      return [
        [x, at + low, front],
        [x, at + high, front],
        [x, at + high, back],
        [x, at + low, back],
      ]
    }
    const left = section(-w / 2 - overhang),
      top = section(0),
      right = section(w / 2 + overhang)
    for (const [a, b] of [
      [left, top],
      [top, right],
    ]) {
      for (let i = 0; i < 4; i++) {
        const next = (i + 1) % 4
        k.tri(a[i], b[i], b[next], tint)
        k.tri(a[i], b[next], a[next], tint)
      }
    }
    for (const end of [left, right.reverse()])
      face(
        k,
        end,
        flat(tint),
        end.map(([, y, z]) => [z, y])
      )
  }
  fold(0.038, -0.087, 0.075, z - 0.155, z + 0.155, paint)
  fold(0.067, 0.072, 0.135, -0.025, z + 0.18, iron)
}

function timberPair(k: Kit, h: number, glazed: number, entrance = false) {
  k.box(0, h / 2, 0.025, 1.88, h, 0.087, shadow)
  for (const s of [-1, 1]) {
    const x = s * 0.379
    panel(k, x, h / 2, 0.08, 0.724, h - 0.2, walnut)
    panel(k, x, 0.375, 0.092, 0.56, 0.39, shadow)
    panel(k, x, 0.375, 0.107, 0.509, 0.339, entrance ? '#373732' : '#644439')
    lights(
      k,
      x,
      0.715 + glazed / 2,
      0.087,
      0.65,
      glazed,
      2,
      4,
      walnut,
      entrance ? 'glass:#485451' : 'glass:#252c33'
    )
  }
  if (!entrance) k.box(0.066, 1.145, 0.171, 0.046, 0.241, 0.048, 'metal:#b89a61')
  k.box(0, -0.078, 0.076, 2.14, 0.488, 0.228, 'stone:#a8957c')
}

// Ben Harris, 7 November 2008. The oblique view separates both columns
// from the jambs and shows the lantern against the glazed doors.
// https://commons.wikimedia.org/wiki/File:Entrance_to_the_Department_of_Pathology_-_geograph.org.uk_-_1037550.jpg
function pendant(k: Kit) {
  const z = 0.485
  k.cyl(0, 3.2, z, 0.012, 0.012, 0.33, iron, 6)
  k.cyl(0, 3.036, z, 0.026, 0.141, 0.085, iron, 6)
  k.cyl(0, 2.861, z, 0.116, 0.097, 0.274, 'glass:#75818a', 6)
  for (let i = 0; i < 6; i++) {
    const x = Math.sin((i * Math.PI) / 3),
      v = Math.cos((i * Math.PI) / 3)
    k.rod(x * 0.1, 2.72, z + v * 0.1, x * 0.12, 3, z + v * 0.12, 0.012, iron, 5)
  }
  k.cyl(0, 2.708, z, 0.114, 0.066, 0.047, iron, 6)
  k.cyl(0, 2.667, z, 0.032, 0.012, 0.046, iron, 6)
}

// One raised ribbon, wound in opposite directions on the two sides.
function scroll(k: Kit, x: number, y: number, z: number, side: number, radius: number) {
  const at = (i: number, inset: number): [number, number, number] => {
    const t = (i * Math.PI) / 6
    const r = radius * (1 - 0.05 * i - inset)
    return [x - side * r * Math.cos(t), y + r * Math.sin(t), z]
  }
  for (let i = 0; i < 16; i++) {
    const a = side < 0 ? i : i + 1,
      b = side < 0 ? i + 1 : i
    k.tri(at(a, 0), at(b, 0), at(b, 0.15), lip)
    k.tri(at(a, 0), at(b, 0.15), at(a, 0.15), lip)
  }
}

function column(k: Kit, side: number) {
  const { z, foot } = porchPost
  const x = side * porchPost.x
  k.box(x, -0.153, z, foot, 0.58, foot, sandstone)
  k.box(x, 0.167, z, foot - 0.023, 0.081, foot - 0.023, recess)
  k.box(x, 0.204, z, foot, 0.038, foot, carved)
  k.cyl(x, 0.25, z, 0.155, 0.18, 0.077, carved, 12)
  // Two fine bed joints break up the long taper. The bases and the
  // necks below the capitals are darker than the exposed shafts.
  k.cyl(x, 0.727, z, 0.145, 0.154, 0.9, 'honedStone:#a48664', 12)
  k.cyl(x, 1.657, z, 0.136, 0.145, 0.97, 'honedStone:#b99b72', 12)
  k.cyl(x, 2.658, z, 0.126, 0.136, 1.04, 'honedStone:#b3936b', 12)
  k.cyl(x, 1.175, z, 0.146, 0.146, 0.012, recess, 12)
  k.cyl(x, 2.14, z, 0.137, 0.137, 0.012, recess, 12)
  k.cyl(x, 3.184, z, 0.166, 0.129, 0.081, sheltered, 12)
  k.box(x, 3.286, z, 0.396, 0.137, 0.305, carved)
  k.box(x, 3.345, z, 0.457, 0.052, 0.403, lip)
  // Paired rolled ends of the capital.
  for (const dx of [-0.144, 0.144]) {
    k.cyl(x + dx, 3.251, z, 0.084, 0.084, 0.348, carved, 10, Math.PI / 2)
    k.cyl(x + dx, 3.251, z + 0.176, 0.071, 0.071, 0.012, recess, 10, Math.PI / 2)
    scroll(k, x + dx, 3.251, z + 0.188, Math.sign(dx), 0.071)
  }
}

function porch(k: Kit) {
  timberPair(k, 3.56, 1.79, true)
  // The March 2022 view shows a bright pull on the right leaf and a pair
  // of horizontal brass plates across the rails below the glazed panels.
  const brass = 'metal:#f0d394'
  k.box(0.066, 1.2, 0.184, 0.061, 0.297, 0.023, 'metal:#b1925e')
  for (const y of [1.086, 1.314]) k.cyl(0.066, y, 0.218, 0.019, 0.019, 0.06, brass, 6, Math.PI / 2)
  k.cyl(0.066, 1.2, 0.247, 0.02, 0.02, 0.264, brass, 8)
  // A deep timber lining with narrow stops, paired meeting stiles and
  // a moulded transom. Keep the brass pull clear of the meeting edge.
  const edge = '#865d42'
  k.box(0, 2.601, 0.131, 1.509, 0.165, 0.106, walnut)
  k.box(0, 2.681, 0.174, 1.519, 0.031, 0.056, edge)
  k.box(0, 3.244, 0.118, 1.51, 0.17, 0.121, walnut)
  // The paving falls away from the raised threshold towards the street.
  k.box(0, -0.078, 0.082, 2.936, 0.473, 0.262, 'stone:#b4a184')
  k.box(0, -0.171, 0.104, 3.056, 0.338, 0.289, 'stone:#9f907a')
  for (const s of [-1, 1]) {
    k.box(s * 0.789, 1.74, 0.126, 0.092, 3.173, 0.128, walnut)
    k.box(s * 0.752, 1.74, 0.185, 0.032, 3.173, 0.052, edge)
    k.box(s * 0.023, 1.343, 0.124, 0.036, 2.359, 0.113, '#68402e')
    k.box(s * 0.379, 0.643, 0.124, 0.666, 0.135, 0.081, walnut)
    k.box(s * 0.379, 0.643, 0.172, 0.365, 0.089, 0.018, brass)
    panel(k, s * 0.379, 0.649, 0.183, 0.309, 0.022, '#7b5a36')
    k.box(s * 0.379, 2.927, 0.117, 0.719, 0.453, 0.091, walnut)
    panel(k, s * 0.379, 2.927, 0.166, 0.566, 0.313, edge)
    panel(k, s * 0.379, 2.927, 0.17, 0.525, 0.272, shadow)
    k.box(s * 0.379, 2.927, 0.167, 0.475, 0.222, 0.038, '#48372f')
    k.box(s * 0.955, 1.719, 0.052, 0.244, 3.44, 0.149, sandstone)
    k.box(s * 0.84, 1.719, 0.116, 0.052, 3.45, 0.104, carved)
    k.box(s * porchPost.x, 1.68, 0.071, 0.324, 3.38, 0.209, limestone)
    k.box(s * porchPost.x, 3.253, 0.089, 0.422, 0.206, 0.255, lip)
    column(k, s)
  }
  // Narrow metal call plate on the north stone jamb.
  k.box(-0.967, 1.54, 0.151, 0.115, 0.42, 0.062, 'metal:#867d6e')
  panel(k, -0.967, 1.463, 0.185, 0.078, 0.196, iron)
  k.cyl(-0.967, 1.493, 0.196, 0.019, 0.019, 0.022, steel, 8, Math.PI / 2)
  // Return the mouldings and the dentil course to the wall. The top of
  // the portico drains down each side of the triangular stone front.
  const front = porchPost.z + 0.212
  const width = 3.248,
    rise = 0.608,
    slope = (2 * rise) / width
  const course = (y: number, w: number, h: number, out: number, tint: string) =>
    k.box(0, y, (out - 0.03) / 2, w, h, out + 0.03, tint)
  course(3.42, 3.105, 0.14, front - 0.038, carved)
  k.box(0, 3.349, 0.424, 2.642, 0.031, 0.832, 'honedStone:#68563e')
  course(3.507, 3.135, 0.044, front - 0.016, lip)
  course(3.66, 3.024, 0.274, front - 0.064, sandstone)
  course(3.828, 3.174, 0.075, front - 0.02, carved)
  course(3.924, 3.186, 0.124, front + 0.043, 'honedStone:#6e543c')
  pendant(k)
  for (let i = -8; i <= 8; i++) k.box(i * 0.18, 3.95, front + 0.069, 0.093, 0.078, 0.091, sheltered)
  pediment(k, 4.048, front, width, rise, sheltered)
  for (const s of [-1, 1]) {
    const turn = -s * Math.atan(slope)
    k.box(s * 1.597, 4.043, front / 2, 0.109, 0.134, front, sheltered)
    for (let i = 0; i < 6; i++) k.box(s * 1.621, 3.95, 0.086 + i * 0.165, 0.081, 0.078, 0.089, sheltered)
    for (let i = 0; i < 8; i++) {
      const u = 0.085 + i * 0.158
      k.box(s * u, 3.928 + rise - u * slope, front + 0.038, 0.088, 0.082, 0.094, sheltered, 0, 0, turn)
    }
  }
}

// The round light has a white radial frame inside a stone bead.
function oculus(k: Kit) {
  const y = 13.106
  k.cyl(0, y, 0.198, 0.366, 0.366, 0.132, limestone, 20, Math.PI / 2)
  k.cyl(0, y, 0.268, 0.328, 0.328, 0.041, '#f3eee1', 20, Math.PI / 2)
  k.cyl(0, y, 0.289, 0.281, 0.281, 0.023, 'glass:#212831', 20, Math.PI / 2)
  for (let i = 0; i < 6; i++) k.box(0, y, 0.31, 0.019, 0.571, 0.026, '#f3eee1', 0, 0, (i * Math.PI) / 6)
  k.cyl(0, y, 0.321, 0.065, 0.065, 0.048, '#e0d9c8', 12, Math.PI / 2)
}

function shield(k: Kit) {
  k.box(0, 12.028, 0.163, 0.766, 0.814, 0.249, sandstone)
  k.box(0, 12.474, 0.222, 0.949, 0.082, 0.405, carved)
  k.box(0, 12.521, 0.222, 1.037, 0.034, 0.451, iron)
  panel(k, 0, 12.063, 0.295, 0.646, 0.735, '#c1a36b')
  panel(k, 0, 12.063, 0.303, 0.601, 0.691, '#ab3540')
  panel(k, 0, 12.063, 0.32, 0.119, 0.691, '#eee3ce')
  panel(k, 0, 12.063, 0.329, 0.601, 0.146, '#eee3ce')
  k.tri([-0.303, 11.731, 0.305], [0, 11.486, 0.305], [0.303, 11.731, 0.305], '#a1333d')
  k.tri([-0.059, 11.728, 0.317], [0, 11.49, 0.317], [0.059, 11.728, 0.317], '#eee3ce')
  for (const s of [-1, 1]) {
    for (const y of [11.899, 12.237]) panel(k, s * 0.181, y, 0.331, 0.098, 0.123, '#dbc28d')
    k.rod(s * 0.414, 12.079, 0.179, s * 0.687, 11.657, 0.179, 0.108, limestone)
    for (const [x, y, r] of [
      [0.456, 12.053, 0.088],
      [0.699, 11.645, 0.15],
    ]) {
      k.cyl(s * x, y, 0.172, r, r, 0.272, limestone, 10, Math.PI / 2)
      k.cyl(s * x, y, 0.32, r * 0.53, r * 0.53, 0.037, sandstone, 8, Math.PI / 2)
    }
  }
}

// Three tiers of paired sashes. Continue the same bars through the
// curved head, with a single skin of glazing over the shadowed reveal.
function stairLight(k: Kit) {
  const crown = (x: number) => 10.438 - 0.429 * x * x
  const frame = '#f5f2eb'
  const sill = 5.615,
    spring = 10.05,
    row = (spring - sill) / 9
  for (const [z, finish] of [
    [0.136, '#455765'],
    [0.192, 'plateGlass:#8a9ea8'],
  ] as const) {
    panel(k, 0, (sill + spring) / 2, z, 1.86, spring - sill, finish)
    for (let i = -3; i < 3; i++) {
      const a = i * 0.31,
        b = a + 0.31
      k.tri([a, spring, z], [b, spring, z], [b, crown(b), z], finish)
      k.tri([a, spring, z], [b, crown(b), z], [a, crown(a), z], finish)
    }
  }
  // From across the road a pale band behind the lower gallery stops one
  // row above the sill. Leave the upper tiers dark behind the reflections
  // seen on the oblique view. Keep one continuous outer pane.
  for (const x of [-0.62, 0, 0.62]) {
    panel(k, x, sill + 2.5 * row, 0.159, 0.612, 3 * row, '#a7b5bd')
    panel(k, x, sill + row + 0.031, 0.169, 0.612, 0.061, '#8c989e')
  }
  for (const s of [-1, 1]) {
    k.box(s * 0.94, 7.84, 0.19, 0.074, 4.501, 0.145, frame)
    k.box(s * 0.96, 7.84, 0.246, 0.032, 4.501, 0.087, carved)
  }
  for (let i = -2; i <= 2; i++) {
    const x = i * 0.31,
      top = crown(x)
    const stile = Math.abs(i) === 1
    k.box(x, (sill + top) / 2, 0.207, stile ? 0.066 : 0.028, top - sill, stile ? 0.077 : 0.034, frame)
  }
  for (let i = 0; i <= 9; i++) {
    const rail = i % 3 === 0
    k.box(0, sill + row * i, 0.212, 1.842, rail ? 0.068 : 0.026, rail ? 0.089 : 0.033, frame)
  }
  // Height from the spring line and projection from the brick face.
  // Sweep one section across the six panes so the mouldings meet.
  const section = [
    [-0.037, 0.112, '#f5f2e9'],
    [-0.037, 0.296, '#f5f2e9'],
    [0.036, 0.296, '#f5f2e9'],
    [0.036, 0.263, '#f5f2e9'],
    [0.203, 0.263, carved],
    [0.227, 0.301, recess],
    [0.253, 0.301, carved],
    [0.253, 0.333, recess],
    [0.311, 0.333, lip],
    [0.311, 0.112, carved],
  ] as const
  for (let i = -3; i < 3; i++) {
    const a = i * 0.31,
      b = a + 0.31
    const ya = crown(a),
      yb = crown(b)
    for (let j = 1; j < section.length; j++) {
      const [y, z] = section[j - 1]
      const [v, d, tint] = section[j]
      k.tri([a, ya + y, z], [b, yb + y, z], [b, yb + v, d], tint)
      k.tri([a, ya + y, z], [b, yb + v, d], [a, ya + v, d], tint)
    }
  }
  // The key flares beneath the upper cornice.
  k.box(0, 10.782, 0.254, 0.225, 0.601, 0.2, carved)
  for (const s of [-1, 1]) {
    k.box(s * 0.141, 10.786, 0.263, 0.061, 0.595, 0.21, sandstone, 0, 0, -s * 0.131)
    k.box(s * 1.084, 10.321, 0.211, 0.333, 0.065, 0.202, lip)
    k.box(s * 1.084, 10.248, 0.183, 0.301, 0.087, 0.172, carved)
  }
  k.box(0, 11.101, 0.221, 0.476, 0.086, 0.331, lip)
  k.box(0, 11.213, 0.201, 0.514, 0.143, 0.299, carved)
}

function stairSill(k: Kit) {
  k.box(0, 5.289, 0.146, 1.81, 0.513, 0.084, sandstone)
  k.box(0, 5.546, 0.28, 1.899, 0.096, 0.341, lip)
  k.box(0, 5.464, 0.249, 1.854, 0.081, 0.292, carved)
  k.box(0, 5.26, 0.191, 1.777, 0.34, 0.03, carved)
  k.box(0, 5.258, 0.288, 1.064, 0.345, 0.209, carved)
  k.box(0, 5.118, 0.383, 1.056, 0.034, 0.052, lip)
  k.sign(0, 5.309, 0.405, 0.859, 0.194, 'AD 1927', 'transparent', '#785435', 0, {
    border: false,
    weight: 500,
    tracking: 0.115,
  })
  // Approximate the shallow scrolling relief beside the existing date.
  for (const s of [-1, 1]) {
    k.box(s * 0.542, 5.253, 0.297, 0.049, 0.354, 0.23, lip)
    scroll(k, s * 0.716, 5.274, 0.217, s, 0.159)
  }
}

function entryTower(k: Kit, w: number) {
  for (const s of [-1, 1]) quoin(k, s * (w / 2 - 0.265), 11.71, 0)
  k.box(0, 15.339, -2.79, w, 0.953, 5.534, pathBrick)
  k.box(0, 15.886, -2.79, w + 0.09, 0.152, 5.624, 'stone:#a28c76')
  blindPanels(k, 0, 15.362, 0, w)
  k.box(0, 12.308, 0.071, w, 0.139, 0.18, 'brick:#b79b88')
  pediment(k, 12.532, 0.147, w + 0.29, 1.667, pathBrick)
  oculus(k)
  shield(k)
  k.box(0, 11.389, 0.117, 2.725, 0.159, 0.324, sandstone)
  k.box(0, 11.527, 0.147, 2.982, 0.114, 0.422, limestone)
  k.box(0, 11.615, 0.173, 3.074, 0.057, 0.448, iron)
  k.box(0, 7.916, 0.049, 2.448, 6.717, 0.147, limestone)
  for (const s of [-1, 1]) {
    k.box(s * 1.084, 7.847, 0.137, 0.223, 5.15, 0.125, sandstone)
    for (const y of [5.295, 10.222]) k.box(s * 1.164, y, 0.162, 0.364, 0.59, 0.165, limestone)
  }
  stairSill(k)
  stairLight(k)
  porch(k)
}

function serviceDoor(k: Kit, fan = false) {
  timberPair(k, 2.598, 1.71)
  if (!fan) {
    k.box(0, 2.649, 0.122, 2.128, 0.155, 0.301, 'brick:#a48e87')
    return
  }
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 12,
      b = ((i + 1) * Math.PI) / 12
    const x = 0.925 * Math.cos(a),
      y = 2.589 + 0.925 * Math.sin(a)
    const X = 0.925 * Math.cos(b),
      Y = 2.589 + 0.925 * Math.sin(b)
    k.tri([0, 2.589, 0.081], [x, y, 0.081], [X, Y, 0.081], 'glass:#334149')
    k.rod(x, y, 0.123, X, Y, 0.123, 0.048, '#ebeada', 6)
    if (i % 2 === 0) k.rod(0, 2.589, 0.117, x, y, 0.117, 0.026, '#efeada', 5)
  }
  k.box(0, 2.579, 0.106, 1.873, 0.068, 0.15, '#ede9dc')
}

export default {
  id: 'w28364196',
  name: 'Pathology entrance tower on Tennis Court Road',
  // Leave the original Pathology stop at the foot of the tower.
  view: [273.78, 310.297, 289.731, 303.599, 8.733],
  wall: pathBrick,
  roof: 'metal:#73787d',
  eaves: 14.9,
  roofRise: 0,
  facade(k, { x, z, w }) {
    if (z < 290 && x < 300) return true // party wall to D038
    if (x < 284) {
      entryTower(k, w)
      return true
    }
    if (x < 290) {
      // The northern recess is short on the map. Continue the laboratory
      // lights around both returns, including the facing wall on D038.
      // Smb1001, 19 March 2022, across Tennis Court Road. Approximate the
      // varied drops of the blinds on the two ranges facing the street.
      if (w > 7) labRange(k, w, 3, [], 0, [0.36, 0.92, 0])
      else labRange(k, w, 2)
      if (w > 7) pipe(k, -w / 2 + 0.222, 11.56)
    } else if (x < 300) {
      const end = 13.89
      k.at(-end / 2, 0, 0, 0, () => labRange(k, w - end, 7, [], 0, [0.53, 0.17, 0.62, 0.48, 0, 0.32, 0]))
      k.at((w - end) / 2, 0, 0, 0, () => labRange(k, end, 5, [], 3))
      for (const p of [-w / 2 + 2.655, w / 2 - end, w / 2 - 0.31]) pipe(k, p, 11.62)
    } else if (z > 330) {
      labRange(k, w, 5, [-0.347], 3)
      k.at(-0.347, 0, 0.065, 0, () => serviceDoor(k))
      for (const s of [-1, 1]) pipe(k, s * 6.59, 11.5)
    } else if (z < 290) {
      labRange(k, w, 1)
    } else {
      const doors = z > 323 ? [-1.168] : z > 317 ? [-2.458, 2.939] : x > 325 ? [] : x > 315 ? [4.454] : [-8.372]
      const n = z > 323 ? 2 : z > 317 ? 3 : x > 315 ? 5 : 8
      labRange(k, w, n, doors, n === 8 ? 3 : 0)
      for (const d of doors) k.at(d, 0, 0, 0, () => serviceDoor(k, d === 4.454))
      pipe(k, w / 2 - 0.259, 11.64)
      // Equipment on the service court, clear of the paths below it.
      if (n > 3) {
        const p = -w / 2 + w / n
        for (const y of [3.71, 5.72]) condenser(k, p, y)
        k.cyl(p + 0.329, 10.52, 0.199, 0.137, 0.137, 9.636, 'metal:#a4aaad', 8)
        k.cyl(p + 0.329, 15.35, 0.199, 0.19, 0.19, 0.125, 'metal:#838994', 8)
      }
    }
    return true
  },
  extra(k) {
    k.at(283.74, 14.9, 306.01, -1.154, () => {
      k.at(2.61, 0, -7.28, 0, () => roofLab(k, 25.56, 10.21, 4.3))
      k.at(26.58, 0, -7.06, 0, () => roofLab(k, 16.38, 8.25, 4.13))
      k.box(28.71, 0.722, -23.4, 4.65, 1.46, 3.01, 'metal:#8e999d')
    })
  },
} satisfies BuildingDetail
