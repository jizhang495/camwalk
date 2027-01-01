import { terrainHeight } from '@camwalk/shared'
import { rigid, type Kit } from '../kit'
import { at, bay, datum, door, east, lobby, origin, west, yaw } from '../regional/fenShepherdsPlan'
import { restaurant } from '../regional/fenShepherdsRooms'
import { glazedLeaf, kiteGlass } from '../regional/kiteJoinery'
import { glazed, pitched, sheet, stack } from '../regional/placeParts'
import { downpipe } from '../regional/quaysideParts'
import { masonry, opening, panel, type Opening } from './botolphMasonry'
import { run } from './grantchesterCottages'
import type { BuildingDetail } from './types'

// The Ancient Shepherd, listed as 1157152. The gable board directs
// restaurant visitors to the car park entrance behind the building.
// https://historicengland.org.uk/listing/the-list/list-entry/1157152
// https://www.geograph.org.uk/photo/8191797 (John Sutton, 11 November 2025)
const cream = 'render:#efe7cb'
const brick = 'paintedStock:#eae2c9'
const clay = 'plainClay:#685044'
const gault = 'stock:#928069:#61594e:0.46'
const black = 'metal:#28282b'
const plinth = 'paintedStock:#353337'
const trim = '#c6bbaa'
const lintel = '#ad9e8f'
const wall = '#ead8d0'
const turn = Math.PI / 2
const barDoor = 14.398
type Grade = (x: number, z: number) => number

function sashes(k: Kit, x: number, w: number, sill: number, head: number, cols: number, rows: number) {
  const y = (sill + head) / 2,
    h = head - sill
  panel(k, x, y, 0, w, h, kiteGlass)
  for (let i = 0; i <= cols; i++) {
    const face = i === 0 || i === cols || (cols === 6 && i % 2 === 0)
    k.box(x + (i / cols - 0.5) * w, y, 0, face ? 0.059 : 0.029, h, face ? 0.082 : 0.044, trim)
  }
  for (let i = 0; i <= rows; i++) {
    const face = i === 0 || i === rows || (cols === 2 && rows === 2)
    k.box(x, sill + (i * h) / rows, 0, w, face ? 0.062 : 0.029, face ? 0.089 : 0.049, trim)
  }
}

function window(k: Kit, o: Opening, wide: boolean) {
  k.at(o.x, 0, -o.depth, 0, () => sashes(k, 0, o.w, o.sill, o.head, wide ? 6 : 2, wide ? 3 : 2))
  k.box(o.x, o.sill - 0.044, -0.039, o.w + 0.137, 0.087, 0.329, trim)
  if (!wide) {
    k.box(o.x, o.head + 0.045, -0.026, o.w + 0.129, 0.084, 0.157, trim)
    return
  }
  for (let i = -6; i <= 6; i++) {
    const x = (i * (o.w + 0.114)) / 13
    k.box(
      o.x + x,
      o.head + 0.162 - 0.155 * x * x,
      -0.044,
      0.128,
      0.187,
      0.105,
      i % 2 ? '#d4c7af' : '#dacfb8',
      0,
      0,
      -0.326 * x
    )
  }
}

function closed(k: Kit, o: Opening, westEnd: boolean) {
  const h = o.head - o.sill
  k.at(o.x, o.sill, -0.106, 0, () => {
    for (const s of [-1, 1]) k.box(s * (o.w / 2 - 0.041), h / 2, 0, 0.082, h, 0.159, trim)
    if (westEnd) glazedLeaf(k, 0, 0, 0, o.w - 0.132, h, '#91867a', o.w - 0.377, 1.026, h - 1.172, true)
    else {
      k.box(0, h / 2, 0, o.w - 0.144, h, 0.094, '#998b7d')
      for (const y of [0.27 * h, 0.739 * h])
        for (const s of [-1, 1]) {
          panel(k, s * 0.217, y, 0.052, 0.376, 0.411 * h, '#655c52')
          panel(k, s * 0.217, y, 0.056, 0.328, 0.378 * h, '#a39687')
        }
      k.ball(-0.377, 0.838, 0.084, 0.049, 0.047, 0.047, 'metal:#7d6451')
      for (let i = 0; i < 2; i++) {
        k.box(0, -0.176 - i * 0.059, 0.268 + i * 0.262, 1.394, 0.352 - i * 0.118, 0.269, 'stone:#544b44')
      }
    }
  })
}

function face(k: Kit, left: number, right: number, westEnd: boolean, grade: Grade) {
  const centre = (left + right) / 2,
    w = right - left,
    u = westEnd ? barDoor : door
  const level = grade(u, 0) + (westEnd ? 0.017 : 0.266)
  const gate = opening(u - centre, 1.137, level, westEnd ? 2.297 : 2.319, 0.131)
  const lights = (westEnd ? [11.775, 16.635] : [1.741, 4.665]).map((x) =>
    opening(x - centre, westEnd ? 1.653 : 0.951, westEnd ? 0.881 : 0.807, westEnd ? 2.232 : 2.139, 0.131)
  )
  const openings = [gate, ...lights]
  k.at(centre, 0, 0, 0, () => {
    masonry(k, w, -0.314, 2.892, westEnd ? brick : cream, openings)
    for (const o of lights) window(k, o, westEnd)
    closed(k, gate, westEnd)
  })
  k.at(centre, 0, -0.233, Math.PI, () => {
    masonry(
      k,
      w,
      -0.231,
      2.616,
      wall,
      openings.map((o) => ({ ...o, x: -o.x, depth: 0.102 })),
      trim
    )
  })
  for (const [a, b] of [
    [left, u - 0.57],
    [u + 0.57, right],
  ])
    k.box((a + b) / 2, 0.061, 0.014, b - a, 0.652, 0.036, plinth)
}

function projectingBay(k: Kit) {
  for (let i = 1; i < bay.length; i++)
    run(k, bay[i - 1], bay[i], (w) =>
      k.at(w / 2, 0, 0, 0, () => {
        k.box(0, 0.125, -0.072, w, 0.821, 0.144, plinth)
        k.box(0, 0.523, -0.036, w + 0.032, 0.149, 0.211, trim)
        sashes(k, 0, w, 0.593, 2.081, i === 2 ? 4 : 2, 4)
        k.box(0, 2.162, -0.044, w + 0.031, 0.169, 0.231, trim)
        k.box(0, 2.235, 0.041, w + 0.061, 0.074, 0.153, black)
      })
    )
  k.box(8.547, 2.559, -0.106, 2.344, 0.671, 0.213, cream)
  const a: [number, number, number] = [7.254, 2.253, 0],
    b: [number, number, number] = [7.721, 2.253, 0.791]
  const c: [number, number, number] = [9.373, 2.253, 0.791],
    d: [number, number, number] = [9.842, 2.253, 0]
  const l: [number, number, number] = [8.038, 2.594, -0.047],
    r: [number, number, number] = [9.056, 2.594, -0.047]
  k.tri(a, b, l, clay)
  sheet(k, [b, c, r, l], clay)
  k.tri(c, d, r, clay)
}

function dormer(k: Kit, x: number) {
  k.at(x, 0, -0.371, 0, () => {
    k.box(0, 3.812, -0.986, 1.372, 1.454, 1.972, cream)
    k.at(0, 0, -0.952, turn, () =>
      pitched(k, {
        w: 0.952,
        d: 0.686,
        eaves: 4.519,
        ridge: 5.013,
        over: 0.076,
        verge: 0.077,
        finish: clay,
        wall: cream,
        trim: '#6e5d51',
      })
    )
    glazed(k, 0, 3.368, 1.114, 1.097, { lights: 2, frame: trim, transom: 0.516 })
    for (const s of [-1, 1]) k.box(s * 0.252, 3.91, 0.042, 0.022, 1.012, 0.023, trim)
  })
}

function roof(k: Kit) {
  k.at((east + west) / 2, 0, -3.328, 0, () =>
    pitched(k, {
      w: (west - east) / 2,
      d: 3.328,
      eaves: 2.892,
      ridge: 6.068,
      hips: [0, 2.133],
      over: 0.129,
      verge: 0.079,
      finish: clay,
      wall: cream,
      trim: '#6b604e',
    })
  )
  k.rod(east - 0.071, 6.087, -3.328, west - 2.087, 6.087, -3.328, 0.088, '#786357', 7)
  for (const x of [7.342, 11.361, 15.526]) dormer(k, x)
  stack(k, 0.653, -3.287, 5.808, 7.172, gault, 1)
  stack(k, 6.416, -3.336, 5.136, 7.158, gault, 2)
  stack(k, 10.783, -3.289, 5.137, 6.69, gault, 1)
  k.box(9.504, 2.785, -7.692, 18.047, 0.216, 2.438, '#777473')
  k.box(9.449, 2.646, -8.825, 17.978, 0.096, 0.123, black)
  for (const x of [east + 0.126, 5.406, 10.355, 18.244]) downpipe(k, x, 0.117, 2.788, black)
}

function basket(k: Kit, x: number, y: number) {
  k.cyl(x, y, 0.06, 0.265, 0.136, 0.256, '#875a34', 10)
  k.cyl(x, y + 0.117, 0.061, 0.276, 0.276, 0.027, black, 10)
  for (let i = -2; i <= 2; i++) {
    const a = i * 0.477
    k.rod(
      x + 0.123 * Math.sin(a),
      y - 0.133,
      0.06 + 0.132 * Math.cos(a),
      x + 0.26 * Math.sin(a),
      y + 0.119,
      0.06 + 0.26 * Math.cos(a),
      0.013,
      black,
      4
    )
    k.tri(
      [x - 0.026, y + 0.125, 0.073],
      [x + 0.041, y + 0.125, 0.118],
      [x + 0.181 * i, y + 0.491 - 0.116 * Math.abs(i), 0.201],
      i % 2 ? '#596934' : '#6d673c'
    )
    if (i) {
      const u = x + 0.056 * i
      k.ball(u, y + 0.134, 0.189, 0.115, 0.068, 0.084, '#536334')
      k.ball(u, y + 0.162, 0.244, 0.052, 0.037, 0.037, i > 0 ? '#a04641' : '#af6666')
    }
  }
}

function eastGable(k: Kit) {
  // The broad base of the chimney tapers to the flue above the eaves.
  // https://www.geograph.org.uk/photo/7346691 (Geographer, 25 August 2022)
  k.at(east, 0, 0, -turn, () => {
    glazed(k, -4.528, 3.326, 0.618, 1.103, { frame: trim, transom: 0.609 })
    k.box(-4.528, 3.691, 0.041, 0.594, 0.023, 0.037, trim)
    k.box(-4.698, 1.236, 0.078, 3.472, 3.195, 0.201, brick)
    k.box(-2.643, 0.723, 0.078, 0.638, 2.169, 0.201, brick)
    k.tri([-2.962, 1.807, 0.179], [-2.324, 1.807, 0.179], [-2.962, 2.834, 0.179], brick)
    sheet(
      k,
      [
        [-2.324, 1.807, 0.179],
        [-2.324, 1.807, 0],
        [-2.962, 2.834, 0],
        [-2.962, 2.834, 0.179],
      ],
      cream
    )
    k.box(-3.287, 4.211, 0.112, 0.651, 3.481, 0.252, brick)
    k.box(-3.287, 5.887, 0.096, 0.693, 0.141, 0.279, brick)
    k.box(-1.161, 0.059, 0.016, 2.325, 0.656, 0.043, plinth)
    k.box(-4.379, 0.059, 0.198, 4.11, 0.656, 0.044, plinth)
    k.at(0, 0, 0.168, 0, () => {
      basket(k, -3.282, 1.994)
      basket(k, -5.065, 1.735)
    })
  })
}

function signs(k: Kit) {
  const paper = '#e8dfbe',
    ink = '#453e36'
  k.at(east, 0, 0, -turn, () => {
    // Current venue name on the two boards. The operators' earlier
    // monogram and the old promotional badges are not carried over.
    const x = -1.138
    k.box(x, 2.834, 0.036, 1.224, 1.224, 0.081, lintel)
    panel(k, x, 2.834, 0.079, 1.164, 1.164, paper)
    k.sign(x, 3.136, 0.081, 1.065, 0.189, 'ANCIENT SHEPHERDS', paper, ink, 0, {
      font: 'Georgia',
      height: 0.627,
    })
    k.sign(x, 2.856, 0.081, 1.038, 0.149, 'Restaurant & Rooms', paper, ink, 0, {
      font: 'Georgia',
      height: 0.643,
    })
    k.sign(x, 2.668, 0.081, 1.081, 0.133, 'Car park & entrance', paper, ink, 0, {
      font: 'Georgia',
      height: 0.663,
    })
    k.box(x, 2.457, 0.087, 0.854, 0.019, 0.014, ink)
    k.tri([x - 0.421, 2.502, 0.098], [x - 0.421, 2.412, 0.098], [x - 0.517, 2.454, 0.098], ink)
    k.box(-0.82, 2.006, 0.031, 0.379, 0.387, 0.065, paper)
    k.cyl(-0.82, 2.006, 0.072, 0.153, 0.153, 0.026, '#3a5876', 12, turn)
    k.box(-0.82, 1.971, 0.098, 0.286, 0.078, 0.028, '#ac433a')
    basket(k, -0.746, 1.322)
  })
  const x = 2.917
  for (const s of [-1, 1]) {
    k.cyl(x + 1.641 * s, 2.495, 0.051, 0.216, 0.216, 0.088, lintel, 12, turn)
    k.cyl(x + 1.641 * s, 2.495, 0.107, 0.196, 0.196, 0.029, paper, 12, turn)
  }
  k.box(x, 2.489, 0.058, 3.326, 0.544, 0.107, lintel)
  k.box(x, 2.489, 0.113, 3.268, 0.497, 0.029, paper)
  k.sign(x, 2.533, 0.132, 3.056, 0.267, 'ANCIENT SHEPHERDS', paper, ink, 0, { font: 'Georgia', height: 0.686 })
  k.sign(x, 2.324, 0.132, 1.877, 0.108, 'RESTAURANT WITH ROOMS', paper, ink, 0, {
    font: 'Georgia',
    height: 0.746,
  })
  for (const u of [1.788, 3.085, 4.206]) {
    k.rod(u, 2.713, 0.074, u, 2.783, 0.327, 0.012, black, 5)
    k.rod(u, 2.783, 0.327, u, 2.773, 0.518, 0.012, black, 5)
    k.rod(u, 2.773, 0.518, u, 2.657, 0.579, 0.013, black, 5)
    k.cyl(u, 2.597, 0.567, 0.049, 0.123, 0.121, 'metal:#aaa29a', 9)
    k.cyl(u, 2.531, 0.567, 0.106, 0.106, 0.015, 'light:#ffde92', 9)
  }
  for (const u of [1.722, 4.683, 11.712, 16.631]) basket(k, u, u < 5 ? 0.568 : 0.662)
  for (const u of [6.621, 14.126]) {
    k.rod(u, 2.496, 0.019, u, 2.496, 0.386, 0.017, black, 5)
    k.rod(u, 2.264, 0.035, u, 2.496, 0.287, 0.016, black, 5)
    k.cyl(u, 2.276, 0.368, 0.113, 0.061, 0.279, 'light:#ffd988', 4)
    k.cyl(u, 2.456, 0.368, 0.042, 0.153, 0.097, black, 4)
    k.cyl(u, 2.126, 0.368, 0.069, 0.043, 0.042, black, 4)
  }
}

function wings(k: Kit) {
  k.box(east + 0.104, 1.282, -3.32, 0.208, 3.221, 6.631, brick)
  k.box(18.314, 1.282, -3.32, 0.22, 3.221, 6.631, brick)
  k.at(0.811, 0, 0, turn, () => panel(k, 3.432, 1.297, 0, 6.421, 2.717, wall))
  // The narrow kitchen pass looks into a closed work space. Leave the
  // corresponding opening in the front of the rear wing.
  k.box(4.4655, 1.202, -7.702, 7.729, 3.024, 2.136, brick)
  k.box(10.771, 1.208, -7.702, 0.118, 3.036, 2.133, brick)
  k.box(13.383, 1.207, -8.661, 5.132, 3.032, 0.218, brick)
  k.box(15.952, 1.208, -7.57, 4.944, 3.036, 1.867, brick)
  k.at(0, 0, -8.77, Math.PI, () => {
    for (const x of [2.113, 4.724, 6.984, 12.119])
      glazed(k, -x, 1.208, 1.36, 1.041, { frame: trim, transom: 0.637 })
  })
  k.box(15.96, 1.137, -15.816, 4.96, 2.882, 14.092, brick)
  k.at(15.96, 0, -15.789, turn, () =>
    pitched(k, {
      w: 7.073,
      d: 2.48,
      eaves: 2.564,
      ridge: 3.326,
      over: 0.16,
      verge: 0.081,
      finish: clay,
      wall: brick,
    })
  )
  stack(k, 17.234, -7.236, 2.602, 5.741, gault, 1)
  k.at(13.479, 0, 0, -turn, () => {
    for (const u of [-11.573, -14.427, -17.726, -20.89])
      glazed(k, u, 1.311, 1.324, 1.074, { frame: trim, transom: 0.622 })
    downpipe(k, -9.057, 0.093, 2.461, black)
    downpipe(k, -22.617, 0.093, 2.461, black)
  })
  k.at(0, 0, -22.862, Math.PI, () => glazed(k, -15.966, 1.284, 1.424, 1.071, { frame: trim, lights: 3 }))
}

function rearDoor(k: Kit, grade: Grade) {
  const floor = grade(lobby, -8.748)
  k.at(lobby, 0, -8.77, Math.PI, () => {
    for (const s of [-1, 1]) {
      k.box(s * 0.966, 1.244, -0.098, 0.458, 2.94, 0.196, cream)
      k.box(s * 0.736, 1.224, -0.064, 0.116, 2.56, 0.213, '#67574b')
      k.box(s * 0.897, 2.309, 0.113, 0.113, 0.329, 0.146, 'light:#ffe2ae')
      k.box(s * 0.897, 2.489, 0.113, 0.143, 0.046, 0.162, black)
    }
    k.box(0, 2.568, -0.096, 1.471, 0.294, 0.192, cream)
    k.box(0, 2.614, 0.331, 2.743, 0.123, 1.063, clay, 0.138)
    k.box(0, 2.547, 0.846, 2.766, 0.104, 0.129, black)
    k.sign(0, 2.557, 0.915, 1.918, 0.209, 'ANCIENT SHEPHERDS', '#4b4030', '#eee4c9', 0, {
      font: 'Georgia',
      height: 0.743,
    })
    k.box(0, floor - 0.053, 0.154, 1.601, 0.121, 0.643, 'stone:#aaa393')
  })
  k.at(8.833, floor, -7.902, turn, () =>
    glazedLeaf(k, 0, 0, 0, 1.362, 2.423 - floor, '#625344', 1.122, 0.488, 1.497, true)
  )
}

export default {
  id: 'w211713399',
  name: 'Ancient Shepherds',
  aliases: ['Ancient Shepherds by Mark Poynton', 'The Ancient Shepherd'],
  view: [...at(-2.91, 3.122), ...at(3.864, 0), 2.057],
  wall: cream,
  roof: clay,
  eaves: 2.892,
  roofRise: 3.176,
  mass(k, site) {
    if (site.points.length !== 6) return false
    rigid(k, datum, () =>
      k.at(origin[0], 0, origin[1], yaw, () => {
        const grade: Grade = (x, z) => (k.scope === 'building' ? 0 : terrainHeight(...at(x, z)) - datum + 0.035)
        face(k, east, 7.375, false, grade)
        face(k, 9.719, west, true, grade)
        projectingBay(k)
        wings(k)
        eastGable(k)
        rearDoor(k, grade)
        roof(k)
        signs(k)
        restaurant(k, grade)
      })
    )
    return true
  },
} satisfies BuildingDetail
