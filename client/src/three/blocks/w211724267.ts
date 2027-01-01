import { terrainHeight } from '@camwalk/shared'
import { rigid, type Kit } from '../kit'
import { at, bay, datum, entrance, gardenDoor, origin, yaw } from '../regional/fenPloughPlan'
import { publicRooms } from '../regional/fenPloughRooms'
import { glazedLeaf, kiteGlass } from '../regional/kiteJoinery'
import { masonry, opening, panel, sash, type Opening } from './botolphMasonry'
import { run } from './grantchesterCottages'
import { hip } from './pembrokeCourts'
import type { BuildingDetail } from './types'

// The Plough, Green End. The operator's current gallery shows the new
// glazed room and timber screens in front of the original river elevation.
// https://www.theploughfenditton.co.uk/aboutus
// https://www.geograph.org.uk/photo/7344497 (John Sutton, 18 Nov 2022)
const red = 'stock:#cc7754:#953e28:0.66'
const white = 'paintedStock:#e9e4d9'
const roof = 'slate:#959694'
const iron = 'metal:#37383a'
const teal = '#265458'
const turn = Math.PI / 2

function panes(
  k: Kit,
  x: number,
  sill: number,
  head: number,
  w: number,
  cols: number,
  rows: number,
  pane = kiteGlass
) {
  const y = (sill + head) / 2,
    h = head - sill
  panel(k, x, y, 0, w, h, pane)
  for (let i = 0; i <= cols; i++) {
    const wide = i === 0 || i === cols || i % 3 === 0
    k.box(x + w * (i / cols - 0.5), y, 0, wide ? 0.068 : 0.028, h, wide ? 0.1 : 0.052, iron)
  }
  for (let i = 0; i <= rows; i++) {
    const edge = i === 0 || i === rows
    k.box(x, sill + (h * i) / rows, 0, w, edge ? 0.072 : 0.032, edge ? 0.102 : 0.048, iron)
  }
}

function blind(k: Kit, w: number, y: number) {
  for (let i = 0; i < 3; i++) k.box(0, y - i * 0.064, -0.072 - i * 0.009, w, 0.085, 0.043, '#958c7e', 0.18)
}

function lantern(k: Kit, x: number, y: number) {
  k.box(x, y, 0.041, 0.095, 0.26, 0.082, iron)
  k.box(x, y, 0.143, 0.139, 0.212, 0.124, 'light:#ffdfa4')
  for (const s of [-1, 1]) k.box(x, y + s * 0.122, 0.14, 0.168, 0.034, 0.164, iron)
}

function riverBay(k: Kit) {
  // Both courses of windows project beyond the masonry. The lower
  // lights are open to the bar and the rooms upstairs stay private.
  for (let i = 1; i < bay.length; i++) {
    run(k, bay[i - 1], bay[i], (w) =>
      k.at(w / 2, 0, 0, 0, () => {
        const n = i === 2 ? 6 : 2
        k.box(0, 0.337, -0.068, w, 1.414, 0.136, red)
        k.box(0, 0.548, -0.143, w, 1.02, 0.032, teal)
        k.box(0, 1.053, 0, w + 0.045, 0.081, 0.249, '#797469')
        panes(k, 0, 1.113, 2.81, w, n, 4)
        blind(k, w, 2.76)
        k.box(0, 3.039, -0.076, w + 0.022, 0.43, 0.18, red)
        for (const y of [2.846, 3.245, 5.225]) k.box(0, y, 0, w + 0.056, 0.076, 0.216, iron)
        panes(k, 0, 3.301, 5.201, w, n, 4, 'glass:#596166')
        k.box(0, 5.359, -0.26, w + 0.096, 0.211, 0.704, roof)
      })
    )
  }
  for (const [x, z, d] of [
    [0, -0.84, 1.68],
    [0, -5.3, 1.68],
  ]) {
    k.box(x + 0.095, 2.52, z, 0.19, 5.87, d, red)
    k.box(x + 0.199, 1.276, z, 0.023, 3.37, d, teal)
  }
  k.box(0.122, 4.171, -3.07, 0.222, 2.51, 2.8, '#403936')
  for (const z of [-0.24, -5.94]) k.cyl(-0.062, 2.698, z, 0.046, 0.046, 5.48, iron, 7)
  k.at(-0.02, 0, -5.07, -turn, () => lantern(k, 0, 2.149))
}

// The private service and upper rooms have recessed lights with drawn
// blinds. The adjoining single-storey dining room uses actual glazing.
function closed(k: Kit, w: number, xs: number[], base: number, h: number, upper = false) {
  const holes: Opening[] = xs.map((x) => opening(x, 1.18, base + 0.82, h - 0.332))
  masonry(k, w, upper ? base : -0.1, h, red, holes)
  for (const o of holes) sash(k, o, upper ? '#515c5c' : '#635e56', false, upper ? 0.28 : 0.509)
}

function house(k: Kit) {
  k.at(9.47, 0, -3.07, 0, () => {
    hip(k, 19.33, 6.51, 5.454, 1.435, roof)
    k.box(0, 5.384, 0, 19.25, 0.156, 6.43, iron)
    k.box(0, 6.888, 0, 12.9, 0.078, 0.126, 'metal:#8a8276')
  })
  // Southern face and the upper rooms behind the river bay.
  k.at(9.47, 0, 0, 0, () => closed(k, 18.94, [-7.94, -5.07, -2.15, 0.939, 4.75, 7.88], 3.011, 5.36, true))
  for (const x of [1.45, 4.46, 7.41, 10.45]) {
    const o = opening(0, 1.32, 1.561, 2.795)
    k.at(x, 0, 0, 0, () => {
      const l = x === 1.45 ? -1.45 : -1.51,
        r = x === 10.45 ? 1.75 : 1.51
      for (const [a, b] of [
        [l, -0.66],
        [0.66, r],
      ])
        k.box((a + b) / 2, 1.31, -0.096, b - a, 3.244, 0.192, red)
      k.box(0, 0.631, -0.096, 1.32, 1.86, 0.192, red)
      k.box(0, 2.868, -0.096, 1.32, 0.146, 0.192, red)
      k.at(0, 0, -0.09, 0, () => panes(k, 0, o.sill, o.head, o.w, 4, 3))
    })
  }
  // The eastern ceiling rises with the approach. Carry the window
  // heads up to that step without doubling the brick face upstairs.
  k.box(6.1, 2.972, -0.096, 12.2, 0.093, 0.191, red)
  k.box(10.321, 3.221, -0.094, 3.754, 0.443, 0.18, teal)
  k.at(15.57, 0, 0, 0, () => closed(k, 6.74, [-1.62, 1.62], 1.102, 3.011))
  k.box(6.1, 5.153, -5.77, 12.2, 0.288, 0.68, red)
  k.box(3.745, 4.076, -6.07, 7.49, 2.567, 0.18, red)
  k.box(9.853, 4.415, -6.07, 4.726, 1.889, 0.18, red)
  riverBay(k)
}

function glassRoom(k: Kit, grade: (x: number, z: number) => number) {
  const low = grade(-9.42, -10.24)
  const head = 2.822
  k.box(-6.82, 2.947, -10.235, 5.523, 0.25, 6.512, iron)
  // The fabric folds run to the north glazing. Small lights are fixed to
  // the runners and three radiant heaters sit below the outside frame.
  for (let i = 0; i < 16; i++) {
    const x = -9.258 + i * 0.326
    for (const s of [-1, 1])
      k.box(x + s * 0.0815, 2.749, -10.235, 0.194, 0.029, 6.314, s < 0 ? '#888b88' : '#b7b8b1', 0, 0, s * 0.521)
    if (i % 4 === 0) {
      k.box(x - 0.157, 2.766, -10.235, 0.036, 0.109, 6.36, iron)
      for (const z of [-8.286, -10.26, -12.345])
        k.cyl(x - 0.157, 2.679, z, 0.022, 0.027, 0.067, 'light:#eee7d9', 6)
    }
  }
  for (const x of [-9.419, -6.811, -4.21]) k.box(x, 2.772, -10.235, 0.125, 0.157, 6.43, iron)
  for (const [x, z, angle] of [
    [-9.297, -10.228, turn],
    [-8.777, -13.232, 0],
    [-5.64, -13.232, 0],
  ]) {
    k.at(x, 2.436, z, angle, () => {
      k.box(0, 0, 0, 0.879, 0.113, 0.079, 'metal:#97938b')
      panel(k, 0, 0, 0.042, 0.811, 0.072, '#3e4040')
    })
  }
  k.at(-9.418, 0, -10.235, -turn, () => {
    panes(k, 0, low + 0.19, head, 6.312, 6, 1)
    k.box(0, low - 0.007, 0, 6.365, 0.393, 0.136, iron)
  })
  k.at(-6.81, 0, -7.098, 0, () => panes(k, 0, low - 0.112, head, 5.257, 4, 1))
  for (const [l, r] of [
    [-9.425, gardenDoor - 0.83],
    [gardenDoor + 0.83, -4.14],
  ]) {
    k.at((l + r) / 2, 0, -13.373, Math.PI, () =>
      panes(k, 0, low - 0.112, head, r - l, l < gardenDoor ? 1 : 3, 1)
    )
  }
  // Fold the central pair back against the jambs. Keep the whole opening
  // clear of the adjacent table for the path to the garden.
  for (const s of [-1, 1]) {
    k.at(gardenDoor + s * 0.858, grade(gardenDoor, -13.44), -13.722, s * turn, () => {
      glazedLeaf(k, 0, 0, 0, 0.719, 2.393, iron, 0.572, 0.2, 2.096)
    })
  }
  k.at(gardenDoor, 0, -13.368, 0, () => panes(k, 0, grade(gardenDoor, -13.44) + 2.393, head, 1.66, 2, 1))
  for (const z of [-12.264, -8.166]) k.at(-4.14, 0, z, -turn, () => panes(k, 0, low - 0.102, 2.84, 2.108, 2, 1))
  k.box(-4.14, 2.71, -10.226, 0.152, 0.399, 2.013, iron)
}

function porch(k: Kit, grade: (x: number, z: number) => number) {
  k.at(-2.09, 0, -5.919, 0, () => {
    hip(k, 4.463, 2.573, 2.438, 0.886, roof)
    k.box(0, 2.35, 0, 4.374, 0.18, 2.525, iron)
    for (const s of [-1, 1]) {
      for (const t of [-1, 1])
        k.rod(s * 0.941, 3.331, 0, s * 2.239, 2.438, t * 1.293, 0.041, 'metal:#aeaaa1', 6)
    }
  })
  k.at(-4.096, 0, -5.917, -turn, () => {
    for (const s of [-1, 1]) {
      k.box(s * 0.948, 0.824, 0, 0.377, 3.03, 0.174, white)
      glazedLeaf(k, s * 0.369, grade(-4, -6), 0.023, 0.736, 2.028, iron, 0.607, 0.723, 1.175, true)
      for (const y of [0.838, 1.142, 1.445]) k.box(s * 0.369, y, 0.063, 0.614, 0.04, 0.055, iron)
      lantern(k, s * 0.949, 1.74)
    }
    k.box(0, 2.043, 0, 1.521, 0.446, 0.182, white)
    k.sign(0, 2.041, 0.097, 1.212, 0.197, 'THE PLOUGH', '#e6e1d5', '#4e493e')
  })
  k.at(-2.083, 0, -4.869, 0, () => {
    k.box(0, 0.067, 0, 4.078, 1.353, 0.184, white)
    k.box(0, 2.085, 0, 4.078, 0.354, 0.184, white)
    for (const x of [-1.904, 0, 1.904]) k.box(x, 1.325, 0, 0.283, 1.171, 0.184, white)
    for (const x of [-0.954, 0.954]) panes(k, x, 0.736, 1.918, 1.624, 4, 3)
  })
}

function entranceWing(k: Kit, level: number) {
  k.at(13.94, 0, -8.247, turn, () => {
    hip(k, 10.89, 7.077, 5.397, 1.43, roof)
    k.box(0, 5.334, 0, 10.814, 0.148, 6.998, iron)
  })
  k.box(13.946, 4.666, -9.829, 6.763, 1.238, 7.413, red)
  k.box(11.382, 3.988, -9.829, 1.641, 0.174, 7.413, red)
  k.box(18.12, 4.175, -10.174, 1.672, 0.242, 6.968, roof)
  for (const [a, b, top] of [
    [-6.69, 0, 5.317],
    [-13.53, -10.44, 4.16],
  ]) {
    const recess = b === 0 ? 0.186 : 0
    k.box(15.47, (top + 0.51) / 2, (a + b - recess) / 2, 6.54, top - 0.51, b - a - recess, white)
    k.box(18.834, (top + 4.06) / 2, (a + b) / 2, 0.218, top - 4.06, b - a, red)
    k.box(12.187, 2.205, (a + b) / 2, 0.034, 3.89, b - a, teal)
    k.at(18.948, 0, (a + b) / 2, turn, () => {
      closed(k, b - a, a === -6.69 ? [-1.638, 1.638] : [0], 1.7, 4.061)
    })
  }
  // Wrap the red brick around the step in the entrance roof.
  k.box(18.021, 4.691, -6.652, 1.438, 1.281, 0.094, red)
  k.box(18.169, 5.334, -6.487, 1.714, 0.112, 0.482, iron)
  k.box(18.957, 5.234, -3.361, 0.13, 0.148, 6.776, iron)
  k.box(18.978, 4.224, -3.36, 0.107, 0.095, 6.709, 'stock:#ba744e')
  for (const z of [-0.185, -6.571]) k.cyl(19.006, 3.288, z, 0.045, 0.045, 3.902, iron, 7)
  k.at(18.847, 0, entrance, turn, () => {
    for (const [l, r] of [
      [-2, -0.82],
      [0.82, 1.75],
    ]) {
      k.box((l + r) / 2, 2.274, 0, r - l, 3.536, 0.191, white)
      lantern(k, (l + r) / 2, level + 1.827)
    }
    k.box(0, (4.096 + level + 2.27) / 2, 0, 1.644, 4.096 - level - 2.27, 0.19, white)
    k.box(0, 4.051, 0.145, 3.062, 0.427, 0.125, iron)
    k.sign(0, 4.051, 0.212, 2.946, 0.341, 'THE PLOUGH', '#353939', '#f3ebdd', 0, { tracking: 0.093 })
    for (const s of [-1, 1])
      k.at(s * 0.869, level, -0.478, s * turn, () =>
        glazedLeaf(k, 0, 0, 0, 0.781, 2.277, teal, 0.626, 0.633, 1.492)
      )
  })
}

function diningWing(k: Kit) {
  k.box(8.211, 3.679, -11.811, 13.743, 0.538, 11.68, roof)
  k.box(-1.122, 3.043, -9.73, 6.347, 0.227, 7.71, iron)
  k.box(-1.122, 3.308, -9.73, 6.292, 0.334, 7.65, roof)
  for (const x of [-2.69, 0.15, 3.517, 7.795])
    k.box(x, x < 1 ? 3.494 : 3.985, -10.587, 1.868, 0.116, 1.195, 'glass:#869ba3', -0.035)
  k.box(13.564, 1.962, -15.516, 2.73, 3.403, 4.02, white)
  k.box(16.894, 2.297, -13.456, 4.116, 3.609, 0.187, white)
  k.box(1.586, 1.589, -15.493, 0.19, 3.753, 4.014, white)
  k.box(-1.049, 1.223, -13.426, 6.198, 3.476, 0.193, white)
  k.at(6.79, 0, -17.412, Math.PI, () => {
    k.box(0, 0.394, 0, 10.827, 1.568, 0.183, white)
    k.box(0, 3.108, 0, 10.827, 0.736, 0.183, white)
    for (const [l, r] of [
      [-5.41, -2.703],
      [1.952, 5.259],
    ])
      k.box((l + r) / 2, 1.964, 0, r - l, 1.605, 0.186, white)
    k.at(-0.376, 0, 0, 0, () => {
      panes(k, 0, 1.164, 2.754, 4.68, 9, 4)
      blind(k, 4.736, 2.704)
    })
    k.box(0, 1.148, 0, 5.541, 0.071, 0.328, '#b8b1a2')
  })
}

export default {
  id: 'w211724267',
  name: 'The Plough, Fen Ditton',
  aliases: ['The Plough Inn, Green End', 'The Plough Fen Ditton'],
  view: [3435.21, -2217.97, ...at(-2, -5.93), 3.73],
  eaves: 5.454,
  roofRise: 1.435,
  roof,
  wall: red,
  mass(k, site) {
    if (site.points.length !== 8) return false
    rigid(k, datum, () =>
      k.at(origin[0], 0, origin[1], yaw, () => {
        const grade = (x: number, z: number) =>
          k.scope === 'building' ? 0 : terrainHeight(...at(x, z)) - datum + 0.035
        house(k)
        diningWing(k)
        entranceWing(k, grade(18.94, entrance))
        glassRoom(k, grade)
        porch(k, grade)
        publicRooms(k, grade)
      })
    )
    return true
  },
} satisfies BuildingDetail
