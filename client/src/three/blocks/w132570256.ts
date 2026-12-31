import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { counter } from './displayJoinery'
import { cool, frame, island, lights, orange, slidingPair, steel, storeName } from './coldhamsDisplays'
import type { BuildingDetail } from './types'

// Brooks Road, Coldhams Lane. The car park photograph places the trolleys
// to the right under cover, with Argos below the orange lettering. The
// powered doors, spacing of the white supports and return glass are estimates.
// https://www.givefood.org.uk/needs/at/cambridge-city/donationpoint/sainsburys-brooks-road/
// https://www.sainsburyarchive.org.uk/memory/memories/jules-peskett-1990-1994-cambridge
// https://www.geograph.org.uk/photo/360161 (10 March 2007)
const pearl = 'enamel:#eeeae1',
  slate = '#343b3e',
  oak = '#ae8055',
  green = '#135841',
  berry = '#67354b'

function entrance(k: Kit, w: number) {
  const end = 0.47 * w
  lights(k, -end, -3.72, 6, 2.95, 0.234)
  lights(k, -0.98, 0.98, 1, 2.95, 0.234)
  lights(k, 3.72, end, 6, 2.95, 0.234)
  for (const s of [-1, 1]) {
    slidingPair(k, s * 2.35, 2.74, 2.95)
    k.box(s * 2.35, 0.008, -1.22, 2.774, 0.018, 2.422, slate)
    k.box(s * 6.33, 4.117, 0.811, 0.102, 1.692, 1.672, steel)
  }
  k.box(0, 3.055, 0.921, w, 0.219, 1.912, 'castConcrete:#d3cec2')
  k.box(0, 3.128, 1.89, w, 0.332, 0.119, frame)
  k.box(0, 3.307, 1.891, w, 0.041, 0.146, steel)
  for (let i = -5; i <= 5; i++) {
    const x = i * 2.62
    k.box(x, 2.911, 0.967, 0.075, 0.078, 1.706, frame)
    k.box(x, 2.864, 0.957, 0.058, 0.024, 1.243, cool)
  }
  k.box(0, 4.117, 1.764, 12.76, 1.692, 0.274, pearl)
  k.box(0, 4.99, 0.949, 12.83, 0.083, 1.996, steel)
  storeName(k, 4.355, 1.924, 9.53)
  k.box(0, 3.565, 1.938, 1.54, 0.469, 0.091, 'enamel:#c5272d')
  k.sign(0, 3.593, 1.997, 1.32, 0.37, 'Argos', 'transparent', '#fffbf4', 0, { border: false, height: 0.86 })
}

function marker(k: Kit, x: number, z: number, w: number, text: string, bg: string) {
  for (const s of [-1, 1]) k.box(x + s * w * 0.373, 3.443, z, 0.022, 1.114, 0.022, steel)
  k.box(x, 2.646, z, w, 0.48, 0.082, bg)
  k.sign(x, 2.646, z + 0.055, w - 0.131, 0.382, text, 'transparent', '#fff9ed', 0, { border: false })
}

function trolleys(k: Kit, x: number) {
  // The baskets nest into a single wire run with a handle for each trolley.
  k.box(x, 0.671, -2.654, 0.54, 0.389, 2.64, 'grate:#aaa8a1')
  for (const side of [-1, 1]) {
    k.box(x + side * 0.265, 0.879, -2.654, 0.024, 0.028, 2.64, steel)
    k.box(x + side * 0.223, 0.231, -2.654, 0.042, 0.074, 2.64, steel)
  }
  for (let i = 0; i < 6; i++) {
    const z = -1.279 - 0.394 * i
    k.box(x, 0.992, z, 0.577, 0.053, 0.058, orange)
    k.box(x, 0.915, z, 0.272, 0.136, 0.031, steel)
    if (i === 0 || i === 5)
      for (const s of [-1, 1]) {
        k.box(x + s * 0.267, 0.607, z - 0.119, 0.027, 0.791, 0.035, steel, 0.281)
        k.box(x + s * 0.217, 0.121, z - 0.237, 0.069, 0.201, 0.127, slate)
      }
  }
}

// The trolley park, café and travel desk share the 29.44 m bay.
// The position of each concession beyond the entrance is inferred.
// https://www.starbuckseverywhere.net/bigimages/46/DSCN46292.htm
// https://stores.sainsburys.co.uk/0815/coldhams-lane
function lobby(k: Kit) {
  k.box(0, -0.054, -3.955, 29.33, 0.108, 7.95, '#cfccc2')
  k.box(0, 4.034, -3.955, 29.33, 0.068, 7.95, '#efece6')
  for (let i = -5; i <= 5; i++) k.box(i * 2.62, 3.94, -4.12, 0.149, 0.114, 7.45, cool)
  for (const x of [-13.84, -3.947, 3.947, 13.84]) k.box(x, 2, -0.205, 0.276, 4, 0.389, pearl)
  k.at(-12.58, 0, -4.41, Math.PI / 2, () => {
    counter(k, 5.21, oak, slate)
    k.box(0, 1.127, 0, 1.03, 0.38, 0.456, green)
    k.box(0, 1.309, 0.137, 1.111, 0.147, 0.261, steel)
    k.box(-1.62, 1.235, 0, 1.41, 0.59, 0.52, 'plateGlass:#b6cbd2')
    for (const y of [1.02, 1.25]) {
      k.box(-1.62, y, 0, 1.4, 0.044, 0.515, steel)
      k.box(-1.62, y + 0.085, 0, 1.2, 0.126, 0.388, '#cb914d')
    }
  })
  for (const x of [-10.413, -7.218])
    for (const z of [-2.06, -5.82]) {
      k.box(x, 0.368, z, 0.097, 0.736, 0.097, slate)
      k.box(x, 0.744, z, 1.151, 0.061, 0.75, oak)
      for (const side of [-1, 1]) {
        k.box(x, 0.233, z + side * 0.728, 1.47, 0.466, 0.64, green)
        k.box(x, 0.712, z + side * 0.958, 1.47, 0.514, 0.134, green)
      }
    }
  marker(k, -9.63, -3.807, 3.265, 'STARBUCKS', green)
  for (const x of [5.76, 6.69, 7.62]) trolleys(k, x)
  k.at(11.94, 0, -5.32, 0, () => {
    counter(k, 3.43, berry, pearl)
    k.box(0, 1.331, -1.72, 3.596, 2.662, 0.129, berry)
    for (const x of [-1.198, 0, 1.198]) {
      panel(k, x, 1.685, -1.647, 0.906, 1.397, '#312b35')
      for (let j = 0; j < 5; j++) panel(k, x, 2.21 - j * 0.181, -1.638, 0.662, 0.036, j ? '#fff0df' : orange)
    }
  })
  marker(k, 11.93, -5.31, 3.427, 'Travel Money', berry)
}

function tills(k: Kit) {
  for (const s of [-1, 1])
    for (const z of [-11.9, -14.95]) {
      k.at(2.35 + s * 2.33, 0, z, -s * 1.18, () => {
        k.box(0, 0.45, 0, 1.038, 0.9, 0.723, slate)
        k.box(0, 0.93, 0, 1.164, 0.06, 0.776, steel)
        k.box(0, 1.17, -0.104, 0.221, 0.433, 0.178, slate)
        k.box(0, 1.354, -0.079, 0.514, 0.419, 0.121, slate, -0.18)
        k.box(0, 1.369, -0.014, 0.426, 0.328, 0.019, 'light:#b5d5db', -0.18)
        k.box(0.443, 1.441, -0.296, 0.046, 0.96, 0.045, steel)
        k.box(0.443, 1.99, -0.296, 0.112, 0.163, 0.108, 'light:#a6de73')
      })
    }
  for (const x of [7.83, 10.98, 14.13, 17.28, 20.43]) {
    k.box(x, 0.43, -13.72, 0.97, 0.86, 3.2, '#c5beb1')
    k.box(x, 0.886, -13.72, 1.101, 0.054, 3.296, steel)
    k.box(x, 0.926, -14.118, 0.911, 0.029, 2.258, slate)
    k.box(x, 1.027, -12.345, 0.717, 0.207, 0.193, slate)
    k.box(x + 0.48, 1.441, -12.46, 0.041, 1.087, 0.042, steel)
    k.box(x + 0.48, 2.118, -12.46, 0.36, 0.312, 0.089, orange)
  }
  marker(k, 2.35, -11.753, 3.38, 'Self checkout', berry)
  marker(k, 15.21, -11.753, 3.38, 'Checkouts', berry)
}

// The archive view shows long parallel runs of groceries. Only the first
// cross-aisle and bank of shelves are needed from the entrance and returns.
// https://www.sainsburyarchive.org.uk/catalogue/search/sabra7c43284-image-of-cambridge-coldhams-lane-store-interior-elevated-view-of-aisles
function salesFloor(k: Kit) {
  k.box(0, -0.054, -20.955, 52, 0.108, 26.05, '#cfccc2')
  k.box(0, 4.034, -20.955, 52, 0.068, 26.05, '#efece6')
  k.box(0, 2, -33.93, 52, 4, 0.1, '#c2bbae')
  for (const s of [-1, 1]) k.box(s * 25.924, 2, -21, 0.143, 4, 25.97, '#e1ded4')
  for (let i = -6; i <= 6; i++) {
    const x = 4.2 * i
    k.box(x, 3.92, -20.92, 0.16, 0.129, 25.127, cool)
    if (i < 6) island(k, x + 2.1, -20.58, 10.237, i + 6, 1.83)
  }
  for (const x of [-20.24, -16.11, -11.97, -7.83]) {
    k.box(x, 0.37, -11.9, 2.74, 0.74, 1.21, oak)
    for (const [j, tint] of ['#739741', '#b23830', '#d38534', '#dbb537'].entries()) {
      const u = x + (j - 1.5) * 0.68
      k.box(u, 0.839, -11.9, 0.657, 0.198, 1.161, tint)
      panel(k, u, 0.684, -11.29, 0.174, 0.095, '#efeadd')
    }
  }
  marker(k, -11.97, -11.62, 4.33, 'Fruit & vegetables', '#477042')
  tills(k)
}

export default {
  id: 'w132570256',
  name: 'Sainsbury’s, Coldhams Lane',
  view: [2722.5, 438.9, 2752.55, 496.85, 2.414],
  wall: 'stock:#d8bc98',
  roof: 'metal:#a7a6a3',
  roofRise: 0,
  eaves: 4.9,
  shopOpenings: [
    { from: [2779, 521.2], to: [2761.3, 511], span: [0.55, 0.95], head: 3.06 },
    { from: [2761.3, 511], to: [2765.3, 504.2], span: [0.11, 0.89], head: 3.06 },
    { from: [2765.3, 504.2], to: [2739.8, 489.5], span: [0.03, 0.97], head: 3.06 },
    { from: [2739.8, 489.5], to: [2735.9, 496.4], span: [0.11, 0.89], head: 3.06 },
    { from: [2735.9, 496.4], to: [2723.4, 489.2], span: [0.06, 0.7], head: 3.06 },
  ],
  facade(k, { a, w, h }) {
    k.box(0, h - 0.066, 0.043, w, 0.132, 0.186, frame)
    if (a[0] === 2765.3) {
      k.at(0, 0.11, 0, 0, () => {
        entrance(k, w)
        lobby(k)
        salesFloor(k)
      })
    } else if (a[0] === 2761.3 || a[0] === 2739.8 || a[0] === 2779 || a[0] === 2735.9) {
      const [l, r] = a[0] === 2779 ? [0.05, 0.45] : a[0] === 2735.9 ? [-0.44, 0.2] : [-0.39, 0.39]
      k.at(0, 0.11, 0, 0, () => lights(k, l * w, r * w, Math.round((w * (r - l)) / 1.78), 2.95, 0.236))
      k.box(0, 3.165, 0.17, w, 0.24, 0.39, frame)
    } else if (w > 18) {
      const count = Math.ceil(w / 9)
      for (let i = 0; i < count; i++) {
        const x = w * ((i + 0.5) / count - 0.5)
        k.box(x, h / 2, 0.054, 0.31, h, 0.142, 'stock:#c4ab89')
        k.box(x, h - 0.87, 0.142, 0.66, 0.23, 0.064, frame)
        k.box(x, h - 0.955, 0.183, 0.51, 0.034, 0.046, cool)
      }
    }
    return true
  },
} satisfies BuildingDetail
