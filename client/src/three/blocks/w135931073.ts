import type { Kit } from '../kit'
import { oval, panel } from '../regional/millPanels'
import { counter, lining, shelves } from './displayJoinery'
import type { BuildingDetail } from './types'

// D10 B262. The two photographs show a change of fascia. The five
// openings of Jars Court and the ground-floor sill positions agree.
// https://www.geograph.org.uk/photo/6754217
// https://www.geograph.org.uk/photo/4270377
// https://ratings.food.gov.uk/business/1472601/shans-green-end-convenience-store-cambridge
const wall = 'stock:#c8ac81'
const frame = '#eae8e0'
const metal = 'metal:#bcbeb6'
const tile = 'pantile:#504439'
const dark = '#29323e'
const gold = '#dbb13d'
const head = 2.957
const storeWidth = Math.hypot(10.5, 10.9)
const displays: [number, number][] = [
  [2.533, 5.644],
  [7.036, 8.107],
  [9.514, 12.496],
]
const goods = ['#dda74a', '#725144', '#799541', '#bc4433', '#699c97', '#ae9e84']

function rooms(k: Kit) {
  k.at(7.529, 0, -0.015, 0, () => lining(k, 10.573, 3.067, 4.415, '#aa9677', 'slate:#938678'))
  // Chilled goods against the far wall. Leave a clear aisle at the door.
  for (const x of [3.994, 6.333, 8.672, 11.011]) {
    k.at(x, 0, -4.169, 0, () => shelves(k, 2.321, metal, goods, 4))
    k.box(x, 2.114, -4.017, 2.319, 0.106, 0.044, 'light:#ffedd3')
  }
  k.at(10.31, 0, -1.561, 0, () => counter(k, 2.147, '#b69a6f', metal))
  k.at(11.946, 0, -0.545, 0, () => shelves(k, 0.864, metal, goods, 4))
  for (let i = 0; i < 7; i++) {
    const x = 9.774 + i * 0.272
    k.box(x, 0.979, -0.331, 0.251, 0.342, 0.353, goods[i % 3])
    panel(k, x, 0.996, -0.149, 0.167, 0.109, '#ded29f')
  }
  k.at(4.176, 0, -0.853, 0, () => shelves(k, 2.945, metal, goods, 4))
}

// The two 2019 posters face the side drive. Their silhouettes distinguish
// the covered left window from the views of the till through the other one.
function posters(k: Kit) {
  panel(k, 3.331, 1.864, 0.001, 1.466, 2.062, '#352621')
  panel(k, 4.829, 1.864, 0.001, 1.417, 2.062, '#302834')
  k.sign(3.331, 2.628, 0.012, 1.16, 0.145, 'ALWAYS FRESH', 'transparent', '#e8e1cf')
  k.sign(4.829, 2.628, 0.012, 1.117, 0.145, 'OFF LICENCE', 'transparent', '#e8e1cf')
  for (const [x, y] of [
    [3.075, 1.762],
    [3.54, 2.194],
    [3.593, 1.248],
  ]) {
    oval(k, x, y, 0.008, 0.588, 0.539, '#aa3223')
    oval(k, x + 0.046, y + 0.21, 0.012, 0.223, 0.093, '#577442')
    oval(k, x - 0.152, y + 0.079, 0.013, 0.091, 0.136, '#cd6044')
  }
  oval(k, 5.144, 1.681, 0.009, 0.568, 0.716, '#ba9a70')
  oval(k, 5.144, 1.681, 0.012, 0.452, 0.579, '#302834')
  panel(k, 4.73, 1.668, 0.016, 0.591, 1.116, '#b99a62')
  panel(k, 4.73, 1.652, 0.019, 0.458, 0.971, '#a5662f')
  panel(k, 4.73, 2.153, 0.021, 0.588, 0.222, '#ded1b5')
  oval(k, 4.73, 2.272, 0.026, 0.58, 0.187, '#e5e1d5')
}

function frameWindow(k: Kit, x: number, w: number) {
  k.box(x, 0.278, 0, w, 0.991, 0.236, wall)
  k.box(x, 0.763, 0.095, w + 0.144, 0.081, 0.227, frame)
  panel(k, x, 1.851, -0.023, w - 0.037, 2.199, 'plateGlass:#919e99')
  for (const u of [x - w / 2, x, x + w / 2]) k.box(u, 1.872, 0.034, 0.065, 2.199, 0.106, frame)
  k.box(x, 2.924, 0.062, w, 0.087, 0.113, frame)
}

function entrance(k: Kit) {
  panel(k, 7.572, 1.409, -0.031, 1.054, 2.765, 'plateGlass:#a3acab')
  k.box(7.572, 2.699, 0.002, 1.014, 0.513, 0.109, '#61294a')
  k.sign(7.572, 2.716, 0.072, 0.636, 0.143, '192 - 194', 'transparent', frame)
  k.box(7.572, 0.299, 0.029, 0.995, 0.629, 0.113, frame)
  for (const x of [7.071, 8.066]) k.box(x, 1.451, 0.056, 0.085, 2.983, 0.137, frame)
  for (const y of [0.627, 2.419, 2.921]) k.box(7.572, y, 0.062, 1.053, 0.079, 0.158, frame)
  k.box(7.572, 0.676, 0.154, 0.294, 0.052, 0.038, metal)
  k.box(7.208, 1.193, 0.148, 0.056, 0.393, 0.044, dark)
  k.box(7.572, 0.015, 0.076, 1.07, 0.088, 0.293, 'stone:#817872')
  panel(k, 8.759, 1.419, 0.042, 1.152, 1.948, dark)
  panel(k, 8.759, 1.419, 0.051, 1.051, 1.819, frame)
  k.sign(8.759, 2.132, 0.064, 0.816, 0.152, 'OPEN', 'transparent', dark)
  for (let i = 0; i < 7; i++) {
    panel(k, 8.561, 1.896 - i * 0.157, 0.066, 0.371, 0.044, dark)
    panel(k, 8.966, 1.896 - i * 0.157, 0.066, 0.235, 0.044, dark)
  }
}

function lights(k: Kit, x: number, y: number, w: number, h: number) {
  panel(k, x, y, 0.024, w, h, 'glass:#a7b6bb')
  for (const u of [-w / 2, w / 2]) k.box(x + u, y, 0.051, 0.063, h, 0.085, frame)
  for (const s of [-1, 1]) k.box(x, y + (s * h) / 2, 0.053, w + 0.067, 0.069, 0.093, frame)
  k.box(x, y - h / 2 - 0.065, 0.077, w + 0.238, 0.089, 0.207, 'stone:#d6cdb7')
}

function front(k: Kit, w: number) {
  rooms(k)
  for (const [a, b] of [displays[0], displays[2]]) frameWindow(k, (a + b) / 2, b - a)
  posters(k)
  entrance(k)
  k.box(w / 2, 3.465, 0.102, w - 0.19, 1.033, 0.239, 'enamel:#344252')
  k.box(w / 2, 3.026, 0.222, w - 0.184, 0.169, 0.036, gold)
  k.box(w / 2, 4.009, 0.133, w - 0.011, 0.091, 0.302, '#2f3336')
  k.box(7.556, 3.532, 0.235, 4.225, 0.83, 0.038, '#eee9e0')
  k.sign(6.949, 3.549, 0.259, 1.464, 0.612, 'Nisa', 'transparent', '#36425a', 0, { weight: 700 })
  k.sign(8.548, 3.542, 0.259, 1.712, 0.594, 'local', 'transparent', '#bb772f', 0, { border: false })
  k.sign(13.229, 3.036, 0.249, 3.099, 0.12, '192 - 194  SHAN’S GREEN END', 'transparent', dark)
  for (const x of [2.174, 4.956, 7.57, 10.313, 13.035]) lights(k, x, 4.937, 1.147, 0.916)
  for (const x of [1.247, 7.571, 14.19]) {
    k.box(x, 4.269, 0.124, 0.276, 0.136, 0.218, dark, 0.389)
    k.box(x, 4.224, 0.199, 0.214, 0.089, 0.092, '#cabf9a', 0.389)
  }
  k.box(w / 2, 5.674, 0.154, w + 0.127, 0.162, 0.221, frame)
  k.cyl(0.269, 2.838, 0.124, 0.063, 0.063, 5.782, frame, 8)
}

// Left gable facing the narrow drive. Translucent blockwork screens the shop.
function side(k: Kit) {
  for (const x of [-0.884, 3.141]) {
    k.box(x, 2.084, 0.041, 1.134, 1.37, 0.114, 'glass:#879594')
    for (let i = 0; i <= 5; i++) panel(k, x - 0.561 + i * 0.224, 2.084, 0.101, 0.025, 1.375, metal)
    for (let i = 0; i <= 6; i++) panel(k, x, 1.404 + i * 0.226, 0.102, 1.136, 0.024, metal)
  }
  for (const x of [-2.162, 0.665]) {
    lights(k, x, 4.959, 1.237, 0.986)
    k.box(x, 5.123, 0.072, 1.221, 0.057, 0.089, frame)
  }
  k.cyl(1.915, 3.181, 0.087, 0.061, 0.061, 6.407, metal, 8)
}

export default {
  id: 'w135931073',
  name: 'Shan’s Green End Convenience Store',
  aliases: ["Shan's Green End Convenience Store", 'Nisa Local'],
  view: [1973.61, -1848.763, 1977.857, -1844.672, 1.637],
  wall,
  roof: tile,
  eaves: 5.69,
  roofRise: 0,
  shopOpenings: displays.map(([a, b]) => ({
    from: [1983.2, -1850],
    to: [1972.7, -1839.1],
    head,
    span: [a / storeWidth, b / storeWidth],
  })),
  facade(k, { a, w }) {
    if (a[0] === 1983.2) k.at(-w / 2, 0, 0, 0, () => front(k, w))
    else if (a[0] === 1993.4) side(k)
    else if (a[0] === 1983) {
      for (const x of [-5.318, -2.743, 0.112, 3.346, 5.651]) lights(k, x, 4.899, 1.12, 0.986)
      k.box(-5.924, 1.079, 0.041, 1.718, 2.272, 0.103, 'metal:#68615a')
      k.box(3.459, 1.827, 0.171, 2.806, 1.076, 0.381, metal)
      for (let i = 0; i < 6; i++) k.box(3.459, 1.431 + i * 0.15, 0.379, 2.751, 0.059, 0.078, dark)
    }
    return true
  },
  extra(k) {
    // Wide low gable parallel to the shopfront, with a continuous tile ridge.
    k.at(1983.2, 0, -1850, Math.atan2(-10.9, -10.5), () => {
      for (const s of [-1, 1]) {
        k.box(7.524, 7.218, -7.089 + s * 3.584, 15.368, 0.149, 7.913, tile, s * 0.411)
      }
      k.tri([0, 5.688, 0.001], [-0.009, 8.807, -7.071], [-0.019, 5.688, -14.145], wall)
      k.tri([15.135, 5.688, 0.001], [15.047, 5.688, -14.217], [15.091, 8.807, -7.109], wall)
      k.box(7.521, 8.866, -7.089, 15.386, 0.144, 0.208, tile)
    })
  },
} satisfies BuildingDetail
