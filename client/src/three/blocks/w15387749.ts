import type { Kit } from '../kit'
import type { BuildingDetail } from './types'
import { panel, rakes, roundel, saddle } from './pembrokeCourts'
import { brick, drain, gablet, iron, mullions, oak, sill, slate, stone, worn } from './pembrokeWaterhouse'
import { clock, extensionBrick, limestone, powder, screen } from './pembrokeLibrary'

// Alfred Waterhouse's reading room. There is a low projection between
// two ground floor lights. Its roof stops below the reading room sill.
// https://www.cambridge2000.com/cambridge2000/html/2002/P3115244.html
function readingRoom(k: Kit, x: number, lower = true) {
  if (lower) {
    mullions(k, x, 1.224, 4.785, 2.363, 3, 'label', [3.052], true)
    for (const s of [-1, 1]) panel(k, x + s * 0.511, 0.609, 0.116, 0.267, 0.238, iron)
  }
  // A shallow stone grille interrupts the spandrel below each tall pair.
  panel(k, x, 5.296, 0.047, 1.507, 0.393, worn)
  for (let i = -2; i <= 2; i++) panel(k, x + i * 0.271, 5.263, 0.058, 0.139, 0.289, stone)
  k.box(x, 9.716, -0.833, 2.584, 1.342, 1.753, brick)
  mullions(k, x, 5.88, 10.292, 1.824, 2, 'square', [7.387, 8.851], true)
  gablet(k, x, 10.367, 2.591, 1.709, true)
  for (const s of [-1, 1]) k.box(x + s * 1.225, 9.54, 0.053, 0.199, 1.872, 0.239, stone)
}

function courses(k: Kit, x: number, w: number) {
  k.box(x, 0.563, 0.022, w, 1.144, 0.146, stone)
  k.box(x, 1.148, 0.062, w, 0.112, 0.175, worn)
  k.box(x, 5.701, 0.084, w, 0.166, 0.203, sill)
  k.box(x, 9.047, 0.016, w, 0.16, 0.135, worn)
}

function porch(k: Kit) {
  k.at(135.665, 0, 263.3, Math.atan2(-0.456, -0.89), () => {
    k.box(0, 1.648, -1.251, 3.947, 3.375, 2.501, brick)
    k.box(0, 0.427, -1.195, 4.02, 0.896, 2.56, stone)
    k.tri([-1.978, 3.335, 0.022], [1.978, 3.335, 0.022], [0, 5.322, 0.022], brick)
    rakes(k, 0, 3.312, 4.065, 2.041, 2.51, -1.158, 0.152, slate)
    rakes(k, 0, 3.312, 4.065, 2.041, 0.188, 0.122, 0.164, sill)
    mullions(k, 0, 1.164, 3.396, 1.624, 2, 'round', [2.431], true)
    for (const s of [-1, 1]) {
      k.box(s * 1.837, 2.05, 0.039, 0.284, 2.362, 0.152, stone)
      k.at(s * 1.973, 0, -1.042, (s * Math.PI) / 2, () =>
        mullions(k, 0, 1.353, 2.818, 0.608, 1, 'square', [], true)
      )
    }
    k.box(0, 5.443, 0.036, 0.171, 0.408, 0.225, stone)
  })
}

function libraryDoor(k: Kit, x: number, w: number) {
  // Keep the glazed door centred on PEM014-A and the face closed. Only
  // the shallow stone piers reach the ground beneath the canopy.
  const l = -w / 2
  k.box(l + 4.85, 4.529, 0.006, 9.699, 9.121, 0.047, extensionBrick)
  k.at(l + 4.685, 0, 0.026, 0, () => {
    screen(k, 0, 2.139, 8.86, 4.213, 9)
    screen(k, 0, 5.184, 8.86, 1.863, 9)
    screen(k, 0, 7.536, 8.86, 2.841, 9)
    k.box(0, 9.074, 0.154, 9.472, 0.193, 0.372, powder)
    for (const s of [-1, 1]) k.box(s * 4.471, 4.528, 0.078, 0.351, 9.017, 0.153, limestone)
  })
  k.at(x, 0, 0, 0, () => {
    k.box(0, 1.381, 0.107, 3.568, 2.765, 0.079, powder)
    for (let j = -2; j <= 1; j++) {
      const u = (j + 0.5) * 0.854
      panel(k, u, 1.39, 0.153, 0.804, 2.557, 'glass:#32424a')
      panel(k, u, 1.647, 0.166, 0.805, 0.037, '#a1a5a1')
    }
    for (const s of [-1, 1]) {
      k.box(s * 1.942, 1.441, 0.091, 0.383, 2.942, 0.31, limestone)
      k.box(s * 0.071, 1.236, 0.181, 0.031, 0.381, 0.053, iron)
    }
    k.box(0, 2.973, 0.746, 4.725, 0.201, 1.592, powder)
    k.box(0, 3.097, 0.751, 4.829, 0.066, 1.658, iron)
  })
}

// The garden bay has a solid stepped corbel in place of a lower window.
// Richard Humphrey's 10 April 2014 view, Geograph 3925967.
function gardenBay(k: Kit) {
  for (let i = 0; i < 7; i++) {
    const depth = 0.242 + i * 0.138
    k.box(0, 3.156 + i * 0.239, depth / 2 - 0.018, 1.214 + i * 0.229, 0.248, depth, i % 2 ? worn : stone)
  }
  // Close the underside between the corbel and the two splayed corners.
  k.tri([-1.879, 4.712, 0], [1.879, 4.712, 0], [1.046, 4.712, 0.982], worn)
  k.tri([-1.879, 4.712, 0], [1.046, 4.712, 0.982], [-1.046, 4.712, 0.982], worn)
  for (const s of [-1, 0, 1]) {
    const width = s ? 1.223 : 2.094
    k.at(s * 1.456, 0, s ? 0.514 : 0.972, s * 0.833, () => {
      k.box(0, 6.848, -0.096, width, 4.293, 0.232, stone)
      k.box(0, 4.762, 0.063, width + 0.068, 0.147, 0.264, sill)
      for (let i = 0; i < (s ? 2 : 4); i++)
        panel(k, (i - (s ? 0.5 : 1.5)) * 0.428, 5.223, 0.043, 0.323, 0.587, worn)
      mullions(k, 0, 5.859, 8.653, s ? 0.586 : 1.548, s ? 1 : 2, 'square', [7.273], true)
      k.box(0, 8.969, 0.056, width + 0.091, 0.175, 0.247, iron)
    })
  }
  k.tri([-1.163, 9.023, 1.162], [1.163, 9.023, 1.162], [0.962, 10.558, 0], slate)
  k.tri([-1.163, 9.023, 1.162], [0.962, 10.558, 0], [-0.962, 10.558, 0], slate)
  k.tri([1.163, 9.023, 1.162], [2.092, 9.023, 0], [0.962, 10.558, 0], slate)
  k.tri([-2.092, 9.023, 0], [-1.163, 9.023, 1.162], [-0.962, 10.558, 0], slate)
}

function westGable(k: Kit, w: number) {
  courses(k, 0, w)
  k.tri([-w / 2, 9.079, 0.028], [w / 2, 9.079, 0.028], [0, 14.344, 0.028], brick)
  rakes(k, 0, 9.046, w + 0.085, 5.343, 0.24, 0.06, 0.211, stone)
  for (const [y, span] of [
    [9.046, w],
    [10.246, 7.441],
    [11.657, 4.689],
  ]) {
    panel(k, 0, y, 0.052, span, 0.129, sill)
  }
  k.box(0, 11.553, 0.118, 1.521, 1.42, 0.157, stone)
  panel(k, 0, 11.553, 0.199, 1.216, 1.101, 'leaded:#49473e')
  for (const s of [-1, 1]) {
    k.box(0, 11.553, 0.222, 1.538, 0.049, 0.036, sill, 0, 0, s * 0.741)
    mullions(k, s * 3.366, 1.22, 3.949, 1.449, 1, 'round', [3.06], true)
    mullions(k, s * 2.894, 5.925, 8.594, 0.972, 1, 'square', [7.287], true)
    drain(k, s * (w / 2 - 0.196), 9.024)
  }
  roundel(k, 0, 11.553, 0.251, 0.428, sill)
  roundel(k, 0, 11.553, 0.272, 0.323, iron)
  gardenBay(k)
  k.box(0, 14.436, 0, 0.197, 0.527, 0.233, stone)
}

export default {
  id: 'w15387749',
  name: 'Library Court clock tower, Pembroke College',
  view: [120, 245, 129, 268, 7.5],
  wall: brick,
  roof: powder,
  roofRise: 0,
  shell(site) {
    // Only the roof and upper storey continue straight past the porch.
    // The original footprint remains the collision and survey reference.
    return { ...site, points: site.points.filter(([x, z]) => !(x > 133 && x < 145 && z < 267)) }
  },
  facade(k, { x, z, w }) {
    if (w > 32) {
      const l = -w / 2
      libraryDoor(k, l + 7.652, w)
      courses(k, l + (w + 9.7) / 2, w - 9.7)
      // Memorials.pitt already supplies the mullioned light 23.95 m
      // from this return. Leave it and the immediate planting untouched.
      for (const u of [11.557, 15.492, 19.737, 23.95, 27.328, 30.972]) {
        readingRoom(k, l + u, u !== 23.95 && u !== 15.492)
      }
      for (const u of [9.681, 17.665, 25.717, 29.187]) drain(k, l + u, 9.06)
    } else if (w > 30) {
      // The gable of the Peterhouse Brewhouse shares the lower wall
      // between 3.16 m and 10.42 m from the library's west corner.
      courses(k, -w / 2 + 1.565, 3.13)
      courses(k, 5.229, w - 10.458)
      for (let j = 0; j < 8; j++) readingRoom(k, w * ((j + 0.5) / 8 - 0.5), j > 2)
      mullions(k, -w / 2 + 1.511, 1.224, 4.785, 1.36, 2, 'label', [3.052], true)
      for (const u of [0, 0.25]) drain(k, u * w, 9.019)
    } else if (x > 150 && z < 265) {
      // The glazed stair adjoins the new reading rooms here.
      return true
    } else if (x > 145) {
      if (w > 5) {
        k.box(0, 2.402, 0.022, w, 4.824, 0.093, extensionBrick)
        screen(k, 0, 5.174, w, 1.84, 6, true)
        screen(k, 0, 7.558, w, 2.886, 6)
      } else {
        screen(k, 0, 2.422, w, 4.856, 4)
        screen(k, 0, 6.949, w, 4.234, 4)
      }
    } else if (w > 9) {
      westGable(k, w)
    } else if (z > 275) {
      courses(k, 0, w)
      readingRoom(k, 0)
    } else {
      courses(k, 0, w)
      for (const s of [-1, 1]) {
        k.box(s * (w / 2 - 0.231), 5.011, 0.032, 0.456, 7.939, 0.159, stone)
        for (const y of [1.589, 2.431, 3.273, 4.115, 4.957, 6.413, 7.255, 8.097])
          panel(k, s * (w / 2 - 0.516), y, 0.088, 0.217, 0.215, sill)
      }
      if (x < 117) {
        oak(k, 0, 1.489, 2.404)
        k.tri([-1.57, 2.405, 0.06], [1.57, 2.405, 0.06], [0, 4.357, 0.06], stone)
        rakes(k, 0, 2.352, 3.197, 2.061, 0.38, 0.098, 0.184, sill)
        k.cyl(0, 3.424, 0.11, 0.198, 0.198, 0.174, iron, 12, Math.PI / 2)
        mullions(k, 0, 6.101, 8.105, 1.457, 2, 'round', [7.13], true)
      } else if (x < 119) {
        k.box(0, 3.718, 0.047, 1.013, 1.114, 0.112, stone)
        panel(k, 0, 3.718, 0.109, 0.731, 0.848, '#73533b')
        mullions(k, 0, 5.927, 8.208, 1.559, 2, 'round', [], true)
      } else {
        mullions(k, 0, 2.388, 3.692, 1.204, 2, 'square', [], true)
        mullions(k, 0, 4.836, 8.195, 1.633, 2, 'round', [6.832], true)
      }
    }
    return true
  },
  extra(k, _, h) {
    // The roof survey peaks above the long reading room. Keep the lower
    // glazed link separate and continue to the gable over the garden.
    k.at(128.125, 0, 269.6, Math.atan2(-0.443, -0.896), () => {
      saddle(k, 0.153, -4.884, h, 32.14, 4.859, 5.241, slate)
      k.box(0.153, 14.398, -4.884, 32.195, 0.158, 0.264, 'brick:#c18669')
      k.at(-15.735, 0, -4.88, -Math.PI / 2, () => {
        k.tri([-5.032, h - 0.033, 0], [5.032, h - 0.033, 0], [0, 14.341, 0], brick)
        rakes(k, 0, h, 10.081, 5.278, 0.17, 0.011, 0.146, stone)
        k.cyl(0, 11.281, 0.087, 0.662, 0.662, 0.188, stone, 12, Math.PI / 2)
        k.cyl(0, 11.281, 0.191, 0.49, 0.49, 0.051, 'leaded:#403f43', 12, Math.PI / 2)
      })
      k.box(-15.49, 14.402, -4.885, 0.772, 2.433, 0.656, stone)
      k.box(-15.49, 15.525, -4.885, 0.858, 0.211, 0.757, worn)
      for (const side of [-1, 1]) k.cyl(-15.49 + side * 0.183, 15.966, -4.885, 0.139, 0.16, 0.766, sill, 8)
    })
    porch(k)
    clock(k, h)
  },
} satisfies BuildingDetail
