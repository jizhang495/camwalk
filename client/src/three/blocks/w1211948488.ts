import type { Kit } from '../kit'
import { marketCourses, marketLights, scroll } from './marketHillCorner'
import { counter, lining } from './displayJoinery'
import { mannequin } from './shopDisplays'
import type { BuildingDetail } from './types'

// The northern property numbered 2, between Popeyes and Stazione.
// https://commons.wikimedia.org/wiki/File:1-3_Market_Hill,_Cambridge.jpg
// The double door aligns with n2382470244's existing exterior approach.
const stone = 'portland:#edd3aa',
  cream = '#faf5e9',
  dark = 'metal:#373231'
const sides = [-1, 1]

function bay(k: Kit, x: number, count: number) {
  const width = count * 0.819
  for (const y of [5.673, 9.457]) {
    marketLights(k, x, y, 0.136, width, 2.046, count, true)
    for (const s of sides) k.box(x + s * (width / 2 + 0.091), y, 0.202, 0.163, 2.357, 0.211, stone)
    k.box(x, y - 1.145, 0.198, width + 0.551, 0.109, 0.344, stone)
    k.box(x, y + 1.203, 0.176, width + 0.424, 0.262, 0.267, stone)
    k.box(x, y + 1.361, 0.211, width + 0.568, 0.078, 0.341, stone)
    for (let i = 0; i < 8 * count; i++)
      k.box(x + 0.104 * (i + 0.5 - count * 4), y + 1.274, 0.324, 0.047, 0.082, 0.058, '#cbb48f')
  }
  if (count === 4) {
    k.box(x, 7.701, 0.131, width + 0.294, 1.09, 0.24, stone)
    for (const y of [7.29, 8.135]) k.box(x, y, 0.176, width + 0.397, 0.079, 0.263, '#b99d76')
    // The crest stands on the cornice in front of the pale eaves.
    k.box(x, 11.044, 0.164, 0.269, 0.329, 0.127, stone)
    for (const s of sides) {
      scroll(k, x + s * 0.329, 11.013, 0.173, 0.147, s)
      scroll(k, x + s * 0.084, 11.203, 0.228, 0.084, -s)
      k.rod(x + s * 0.135, 11.061, 0.184, x + s * 0.663, 10.894, 0.18, 0.032, stone, 6)
    }
  }
}

// White gable and smaller square dormer above the original rear roof.
function attic(k: Kit) {
  const x = -1.345
  k.tri([x - 2.136, 12, 0.029], [x + 2.136, 12, 0.029], [x, 15.047, 0.029], cream)
  k.tri([x - 1.198, 13.352, 0.053], [x + 1.198, 13.352, 0.053], [x, 15.047, 0.053], 'plainClay:#a9785c')
  for (const s of sides) {
    const edge = x + s * 2.134
    const tile = 'plainClay:#b99b86'
    // U follows the eave into the return. V climbs from eave to ridge.
    k.tri([edge, 12, 0], [x, 15.041, 0], [x, 15.041, -3.385], tile, [
      [0, 0],
      [0, 3.717],
      [3.385, 3.717],
    ])
    k.tri([edge, 12, 0], [x, 15.041, -3.385], [edge, 12, -3.385], tile, [
      [0, 0],
      [3.385, 3.717],
      [3.385, 0],
    ])
    k.rod(edge, 12.075, 0.106, x, 15.122, 0.106, 0.089, dark, 6)
  }
  k.tri([x - 2.136, 12, -3.381], [x, 15.047, -3.381], [x + 2.136, 12, -3.381], 'brick:#cca58f')
  marketLights(k, x, 12.656, 0.097, 1.493, 0.985, 3)
  k.box(2.026, 12.577, -0.678, 1.617, 1.24, 1.483, cream)
  marketLights(k, 2.026, 12.552, 0.147, 1.295, 0.971, 2)
  k.box(2.026, 13.225, -0.589, 1.773, 0.106, 1.732, dark)
  k.box(2.203, 13.642, -2.035, 0.736, 2.596, 0.945, 'brick:#ad806a')
  for (const y of [14.732, 14.939]) k.box(2.203, y, -2.035, 0.843, 0.105, 1.022, 'brick:#bf927e')
}

// Zip jackets on the shared shop figures, with a contrasting shirt and collar.
function jacket(k: Kit, x: number, cloth: string, shirt: string) {
  mannequin(k, x, cloth, false, 0.359)
  k.box(x, 1.537, 0.349, 0.224, 0.564, 0.046, shirt)
  for (const s of sides) {
    k.box(x + s * 0.126, 1.519, 0.349, 0.094, 0.59, 0.05, cloth)
    k.rod(x + s * 0.116, 1.797, 0.376, x + s * 0.073, 1.662, 0.38, 0.016, cloth, 6)
    k.box(x + s * 0.079, 1.466, 0.378, 0.011, 0.403, 0.008, '#998e7c')
  }
}

// The dated view shows folded kit and dark hanging rails behind the display.
// Use the same garment colours in the wall bays and on the island rails.
const cloth = ['#363236', '#4e4741', '#87432a', '#2e2827', '#797667', '#302f35', '#5d4b38', '#b7a488']

function clothesRail(k: Kit, x: number, y: number, width: number, drop: number, seed: number) {
  const count = Math.round(width / 0.123)
  const pitch = width / count
  k.box(x, y, 0.08, width + 0.038, 0.036, 0.06, dark)
  for (const s of sides) k.box(x + (s * width) / 2, y / 2, 0.08, 0.031, y, 0.041, dark)
  for (let i = 0; i < count; i++) {
    const u = x + (i + 0.5 - count / 2) * pitch
    const colour = cloth[(i * 3 + seed) % cloth.length]
    const h = drop * (0.84 + ((i + seed) % 3) * 0.074)
    const lean = i % 2 ? 1 : -1
    k.box(u, y - 0.048, 0.082, 0.013, 0.068, 0.013, '#99764e')
    k.box(u, y - 0.077 - h / 2, 0.077, pitch * 0.94, h, 0.325, colour, 0, 0.033 * lean)
    k.box(
      u + 0.014 * lean,
      y - 0.124 - h * 0.34,
      0.245,
      pitch * 0.43,
      h * 0.694,
      0.022,
      colour,
      0,
      0,
      lean * 0.081
    )
  }
}

function folded(k: Kit, x: number, y: number, width: number, seed: number, z: number) {
  k.box(x, y, z, width, 0.037, 0.381, '#93694b')
  for (let i = 0; i < 3; i++)
    k.box(
      x + (i % 2) * 0.017,
      y + 0.046 + i * 0.056,
      z - 0.006,
      width - 0.087 - i * 0.029,
      0.054,
      0.312,
      cloth[(seed + i) % cloth.length]
    )
}

// Follow the visible pale stair stringers and two tiers of hanging kit in
// the October 2021 view. Room depth, till position and stock are estimates.
function sportsRoom(k: Kit, door: number) {
  const wood = 'weatheredOak:#b88c63'
  lining(k, 6.72, 2.643, 5.61, 'plaster:#edd2ab', wood)
  k.box(door, 0.008, -0.405, 1.945, 0.016, 0.803, '#3b3430')
  // The stair runs away from the left display towards the back wall.
  for (let j = 0; j < 14; j++) {
    const z = -1.657 - 0.261 * j
    k.box(-2.449, 0.18 * j + 0.09, z, 1.235, 0.18, 0.269, '#855e42')
    k.box(-2.449, 0.18 * j + 0.181, z + 0.109, 1.249, 0.031, 0.063, '#e2c79e')
  }
  for (const s of sides) {
    const x = -2.449 + s * 0.649
    k.box(x, 1.256, -3.354, 0.098, 0.221, 4.431, cream, 0.604)
    k.rod(x, 0.988, -1.648, x, 2.637, -4.031, 0.035, cream)
    for (let i = 0; i < 3; i++) k.box(x, 0.591 + i * 0.543, -1.657 - i * 0.783, 0.033, 0.808, 0.033, cream)
  }
  k.at(-0.909, 0, -2.049, 0, () => clothesRail(k, 0, 1.619, 1.125, 1.137, 1))
  k.at(2.858, 0, -2.477, -Math.PI / 2, () => {
    clothesRail(k, 0, 1.995, 3.109, 0.881, 4)
    clothesRail(k, 0, 0.967, 2.998, 0.692, 2)
    for (let i = -2; i <= 2; i++) folded(k, i * 0.566, 2.107, 0.564, i + 2, -0.027)
    for (const s of sides) k.box(s * 1.312, 2.087, -0.22, 0.046, 0.05, 0.49, dark)
  })
  k.at(1.844, 0, -5.137, 0, () => {
    clothesRail(k, 0, 2.063, 2.296, 0.856, 3)
    clothesRail(k, 0, 0.978, 2.198, 0.656, 6)
  })
  k.at(-0.482, 0, -4.074, 0, () => counter(k, 1.827, wood, cream))
  k.at(-0.456, 1.787, -5.517, 0, () => roundel(k, 0.293))
  k.box(1.809, 0.362, -1.825, 1.062, 0.724, 0.857, '#694b38')
  for (const s of sides) {
    folded(k, 1.809 + s * 0.25, 0.742, 0.499, s + 4, -1.625)
    folded(k, 1.809 + s * 0.25, 0.742, 0.499, s + 2, -2.024)
  }
}

function display(k: Kit, mid: number, width: number) {
  const left = mid < 0
  const returnWidth = width * (left ? 0.174 : 0.368)
  const outer = left ? -1 : 1
  k.box(mid + (outer * (width - returnWidth)) / 2, 1.318, 0.071, returnWidth, 1.93, 0.073, '#e7b984')
  k.box(mid + outer * (width / 2 - returnWidth), 1.318, 0.141, 0.025, 1.93, 0.164, '#ad8765')
  k.box(mid, 2.208, 0.155, width * 0.785, 0.031, 0.041, '#453b32')
  for (const s of [-1, 0, 1]) {
    const lamp = mid + s * width * 0.278
    k.box(lamp, 2.175, 0.169, 0.102, 0.077, 0.081, dark)
    k.box(lamp, 2.132, 0.187, 0.088, 0.019, 0.073, '!#ffdfad')
  }
  if (left) {
    k.box(mid - 0.04, 0.434, -0.669, 1.096, 0.685, 0.513, '#473831')
    for (const s of sides) folded(k, mid - 0.04 + s * 0.256, 0.795, 0.501, s + 3, -0.669)
    jacket(k, mid - 0.528, '#2f3031', '#999a77')
    const figure = mid + 0.441
    jacket(k, figure, '#f2e9dc', '#674739')
    k.ball(figure, 2.061, 0.215, 0.113, 0.101, 0.117, '#2f3031')
    k.box(figure + 0.024, 1.534, 0.388, 0.029, 0.529, 0.016, '#543e2d', 0, 0, 0.407)
  } else {
    jacket(k, mid, '#6b5541', '#333331')
  }
}

function roundel(k: Kit, r: number) {
  k.cyl(0, 0, 0, r, r, 0.046, '#be2632', 20, Math.PI / 2)
  for (const s of sides) {
    k.rod(0, 0.51 * r, 0.034, s * 0.318 * r, 0.285 * r, 0.034, 0.107 * r, cream, 6)
    k.rod(s * 0.318 * r, 0.285 * r, 0.034, s * 0.248 * r, -0.364 * r, 0.034, 0.107 * r, cream, 6)
    k.rod(s * 0.248 * r, -0.364 * r, 0.034, s * 0.505 * r, -0.444 * r, 0.034, 0.107 * r, cream, 6)
  }
}

function sportswear(k: Kit, w: number) {
  const door = w * 0.04,
    half = 1.062
  const left = -w / 2 + 0.235,
    right = w / 2 - 0.34
  k.box(0, 2.862, 0.0045, w, 1.206, 0.035, stone)
  for (const [a, b] of [
    [-w / 2, left],
    [right, w / 2],
  ])
    k.box((a + b) / 2, 1.135, 0.0045, b - a, 2.27, 0.035, stone)
  k.at(-0.124, 0.09, 0.081, 0, () => sportsRoom(k, door + 0.124))
  for (const [a, b] of [
    [left, door - half],
    [door + half, right],
  ]) {
    const mid = (a + b) / 2,
      width = b - a
    k.box(mid, 0.179, 0.242, width, 0.358, 0.357, cream)
    display(k, mid, width)
    k.box(mid, 1.319, 0.404, width, 1.929, 0.011, 'plateGlass:#b9c9ce')
    k.box(mid, 2.508, 0.349, width, 0.455, 0.073, 'glass:#6c6357')
    for (let i = 1; i < 6; i++) k.box(a + (i * width) / 6, 2.508, 0.401, 0.034, 0.445, 0.066, cream)
    for (const x of [a, b]) k.box(x, 1.371, 0.24, 0.083, 2.74, 0.375, cream)
  }
  // Close the glazed leaves between the same jambs, with both pulls facing the pavement.
  k.box(door, 0.045, 0.232, half * 2, 0.09, 0.373, '#c7b7a7')
  k.box(door, 2.499, 0.25, half * 2, 0.464, 0.293, '#e2dfd8')
  for (let j = -2; j <= 2; j++) k.box(door + j * 0.351, 2.499, 0.404, 0.028, 0.44, 0.038, cream)
  for (const s of sides) {
    k.box(door + s * 0.985, 1.175, 0.213, 0.073, 2.16, 0.22, '#907b5d')
    k.at(door + s * 0.481, 0, 0.219, 0, () => {
      k.box(0, 1.182, 0, 0.94, 2.108, 0.013, 'plateGlass:#bbb5a7')
      for (const edge of sides) k.box(0.457 * edge, 1.182, 0, 0.048, 2.143, 0.056, cream)
      k.box(0, 0.212, 0, 0.953, 0.203, 0.053, cream)
      k.box(0, 2.209, 0, 0.953, 0.099, 0.053, cream)
      for (const y of [0.779, 1.365]) k.box(-s * 0.347, y, 0.05, 0.056, 0.025, 0.084, dark)
      k.box(-s * 0.347, 1.072, 0.101, 0.028, 0.613, 0.029, 'metal:#aaa69c')
    })
  }
  for (const y of [2.282, 2.742]) k.box((left + right) / 2, y, 0.397, right - left, 0.059, 0.067, cream)
  k.box(0, 3.094, 0.193, w, 0.684, 0.357, stone)
  k.box(door, 3.362, 0.415, 2.898, 0.044, 0.105, dark)
  k.at(door - 1.059, 3.069, 0.399, 0, () => roundel(k, 0.214))
  // Small double-sided blade above the pavement at the restaurant join.
  const blade = w / 2 - 0.103
  k.box(blade, 3.391, 0.711, 0.069, 0.057, 0.809, dark)
  k.box(blade, 3.033, 0.759, 0.074, 0.662, 0.604, '#14151a')
  for (const s of sides)
    k.at(blade + s * 0.043, 3.096, 0.759, (s * Math.PI) / 2, () => {
      roundel(k, 0.164)
      k.sign(0, -0.239, 0.01, 0.516, 0.109, 'lululemon', 'transparent', cream, 0, {
        font: 'Arial,sans-serif',
        border: false,
      })
    })
  k.sign(door + 0.371, 3.059, 0.402, 2.148, 0.475, 'lululemon', 'transparent', '#272326', 0, {
    font: 'Arial,sans-serif',
    height: 0.922,
    border: false,
    raised: true,
  })
}

export default {
  id: 'w1211948488',
  shopOpenings: [{ from: [139.07, -142.49], to: [140.04, -135.09], span: [0.034, 0.953], head: 2.29 }],
  name: 'Lululemon',
  aliases: ['2 Market Hill', 'No. 2 Market Hill', 'Lulu Lemon', 'Lululemon Market Hill'],
  view: [135.33, -137.94, 139.54, -138.49, 2.278],
  facade(k, { yaw, w }) {
    if (Math.sin(yaw) > -0.9 || w < 5) return false
    marketCourses(k, w, false)
    bay(k, -1.345, 4)
    bay(k, 2.029, 2)
    attic(k)
    sportswear(k, w)
    return true
  },
} satisfies BuildingDetail
