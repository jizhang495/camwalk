import type { Kit } from '../kit'
import { marketCourses, marketLights, scroll } from './marketHillCorner'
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
// Keep the stock in the rear 120 mm so the figures are free of the rails.
const cloth = ['#363236', '#4e4741', '#87432a', '#2e2827', '#797667', '#302f35', '#5d4b38', '#b7a488']

function clothesRail(k: Kit, x: number, y: number, width: number, drop: number, seed: number) {
  const count = Math.round(width / 0.123)
  const pitch = width / count
  k.box(x, y, 0.08, width + 0.038, 0.036, 0.06, dark)
  for (let i = 0; i < count; i++) {
    const u = x + (i + 0.5 - count / 2) * pitch
    const colour = cloth[(i * 3 + seed) % cloth.length]
    const h = drop * (0.84 + ((i + seed) % 3) * 0.074)
    const lean = i % 2 ? 1 : -1
    k.box(u, y - 0.048, 0.082, 0.013, 0.068, 0.013, '#99764e')
    k.box(u, y - 0.077 - h / 2, 0.077, pitch * 0.94, h, 0.042, colour, 0, 0.133 * lean)
    k.box(
      u + 0.014 * lean,
      y - 0.124 - h * 0.34,
      0.108,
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

function folded(k: Kit, x: number, y: number, width: number, seed: number, z = 0.131) {
  k.box(x, y, z, width, 0.037, 0.169, '#93694b')
  for (let i = 0; i < 3; i++)
    k.box(
      x + (i % 2) * 0.017,
      y + 0.046 + i * 0.056,
      z - 0.006,
      width - 0.087 - i * 0.029,
      0.054,
      0.131,
      cloth[(seed + i) % cloth.length]
    )
}

function entrance(k: Kit, door: number) {
  // Two racks flank the view inside. Leave the centre aisle and mat clear.
  k.box(door, 1.161, 0.031, 2.124, 2.305, 0.021, '#715039')
  k.box(door, 1.957, 0.049, 1.661, 0.598, 0.014, '#bf9067')
  k.box(door, 0.851, 0.067, 0.338, 1.541, 0.041, '#50382e')
  for (const s of sides) {
    const x = door + s * 0.491
    k.box(x, 2.142, 0.188, 0.171, 0.05, 0.086, '!#ffdfad')
    k.box(x, 1.919, 0.118, 0.633, 0.036, 0.105, '#593f32')
    clothesRail(k, x, 1.789, 0.581, 0.708, s + 3)
  }
  clothesRail(k, door + 0.491, 0.976, 0.569, 0.639, 6)
  k.box(door, 0.094, 0.238, 1.431, 0.011, 0.272, '#3d342f')
  k.box(door - 0.469, 0.35, 0.185, 0.454, 0.498, 0.136, '#815833')
  folded(k, door - 0.469, 0.614, 0.46, 4, 0.185)
}

function display(k: Kit, mid: number, width: number) {
  const left = mid < 0
  k.box(mid, 1.32, 0.034, width, 1.938, 0.021, left ? '#493c32' : '#685344')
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
    // The stock table and stair with two pale stringers sit behind the pair.
    clothesRail(k, mid, 1.209, 1.596, 0.677, 1)
    for (let i = 0; i < 8; i++)
      k.box(mid + 0.253 - i * 0.073, 1.313 + i * 0.103, 0.075, 0.633, 0.038, 0.053, '#926e53')
    for (const s of sides) k.box(mid + s * 0.324, 1.674, 0.092, 0.074, 0.959, 0.058, '#d3ae85', 0, 0, 0.618)
    k.box(mid - 0.04, 0.57, 0.206, 0.532, 0.424, 0.108, '#473831')
    folded(k, mid - 0.04, 0.797, 0.584, 3, 0.212)
    folded(k, mid + 0.917, 1.119, 0.471, 7)
    clothesRail(k, mid + 0.936, 1.966, 0.534, 0.546, 4)
    jacket(k, mid - 0.528, '#2f3031', '#999a77')
    const figure = mid + 0.441
    jacket(k, figure, '#f2e9dc', '#674739')
    k.ball(figure, 2.061, 0.215, 0.113, 0.101, 0.117, '#2f3031')
    k.box(figure + 0.024, 1.534, 0.388, 0.029, 0.529, 0.016, '#543e2d', 0, 0, 0.407)
  } else {
    const rail = mid - 0.172 * width
    clothesRail(k, rail, 1.872, width * 0.492, 0.727, 3)
    clothesRail(k, rail, 0.997, width * 0.511, 0.529, 6)
    folded(k, mid - 0.57, 1.911, 0.432, 6)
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
  k.box(0, 1.737, 0.0045, w, 3.456, 0.035, stone)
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
  // A shallow, lit recess between the two leaves. No change to the threshold.
  entrance(k, door)
  k.box(door, 0.045, 0.232, half * 2, 0.09, 0.373, '#c7b7a7')
  k.box(door, 2.499, 0.25, half * 2, 0.464, 0.293, '#e2dfd8')
  for (let j = -2; j <= 2; j++) k.box(door + j * 0.351, 2.499, 0.404, 0.028, 0.44, 0.038, cream)
  for (const s of sides) {
    k.box(door + s * 0.985, 1.175, 0.213, 0.073, 2.16, 0.22, '#907b5d')
    k.at(door + s * 0.879, 0, 0.253, -s * 0.82, () => {
      k.box(0, 1.182, 0, 0.343, 2.108, 0.013, 'plateGlass:#bbb5a7')
      for (const edge of sides) k.box(0.181 * edge, 1.182, 0, 0.048, 2.143, 0.056, cream)
      k.box(0, 0.212, 0, 0.362, 0.203, 0.053, cream)
      k.box(0, 2.209, 0, 0.362, 0.099, 0.053, cream)
      for (const y of [0.779, 1.365]) k.box(-s * 0.141, y, 0.05, 0.056, 0.025, 0.084, dark)
      k.box(-s * 0.141, 1.072, 0.101, 0.028, 0.613, 0.029, 'metal:#aaa69c')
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
