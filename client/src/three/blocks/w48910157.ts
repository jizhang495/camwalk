import type { Kit } from '../kit'
import { glazed, pitched } from '../regional/placeParts'
import { masonry, opening, panel, type Opening } from './botolphMasonry'
import { bistro, counter, shelves } from './displayJoinery'
import { clearPane } from './norfolkJoinery'
import type { BuildingDetail } from './types'

// The 2010 view from the fairway resolves the three windows, tall
// glazed entrance and sheltered return on the western face.
// https://www.geograph.org.uk/photo/1805340, 4 April 2010
// https://www.geograph.org.uk/photo/1045583, 12 October 2008
// The two hips and lower spine survive in the EA TL4055 composite.
// https://www.kingswaygolfcentre.co.uk/cambridge/ for current use.
const brick = 'brick:#d19e76:#c1a588:0.66'
const plinth = 'brick:#654031'
const wood = '#513223'
const trim = '#382c25'
const tile = 'concreteTile:#403d38'
const ridge = '#594c41'
const rain = 'metal:#343435'

function hip(k: Kit, x: number, z: number, w: number, d: number, top: number, edge: number) {
  const h = 0.46
  k.at(x, 0, z, 0, () => {
    const eaves = edge + ((top - edge) * h) / (d + h)
    pitched(k, { w, d, eaves, ridge: top, finish: tile, wall: brick, hips: [d, d], over: h, trim })
    for (const s of [-1, 1]) {
      const x = s * (w + h)
      // Close the short soffits and return both gutters. A raised row
      // of capping tiles catches the light along each diagonal.
      k.box(s * (w + h / 2), edge - 0.034, 0, h + 0.018, 0.034, d * 2, trim)
      k.box(x + s * 0.064, edge + 0.01, 0, 0.084, 0.097, 2 * d + 2 * h + 0.08, rain)
      for (const t of [-1, 1]) k.rod(x, edge + 0.025, t * (d + h), s * (w - d), top + 0.025, 0, 0.072, ridge, 7)
    }
  })
}

function joinery(k: Kit, { x, w, sill, head, depth }: Opening) {
  const half = w / 2,
    mid = (head + sill) / 2
  const door = sill < 0.2
  panel(k, x, mid, -depth + 0.01, w - 0.038, head - sill - 0.045, clearPane)
  for (const s of [-1, 1]) {
    k.box(x + s * (half - 0.033), mid, -0.082, 0.072, head - sill, 0.099, wood)
    k.box(x, mid + (s * (head - sill - 0.076)) / 2, -0.082, w, 0.076, 0.105, wood)
    if (door) {
      k.box(x + s * 0.044, mid, -0.068, 0.081, head - sill, 0.107, wood)
      k.box(x + (s * half) / 2, 0.388, -0.069, half - 0.118, 0.551, 0.054, 'weatheredOak:#67422b')
      k.box(x + (s * half) / 2, 0.69, -0.031, half - 0.098, 0.065, 0.086, wood)
      k.box(x + s * 0.052, 1.071, 0.019, 0.033, 0.272, 0.042, 'metal:#ac9c78')
      for (const y of [0.957, 1.185]) k.box(x + s * 0.052, y, -0.018, 0.031, 0.034, 0.059, 'metal:#ac9c78')
    }
  }
  if (door) {
    k.box(x, 0.043, -0.057, w + 0.15, 0.075, 0.213, 'castConcrete:#af9982')
    k.box(x, 2.252, 0.019, 0.318, 0.102, 0.116, '#dad5be')
  } else {
    k.box(x, mid, -0.074, 0.058, head - sill, 0.078, wood)
    k.box(x, head - 0.296, -0.081, w, 0.058, 0.076, wood)
    k.box(x, sill - 0.043, -0.009, w + 0.115, 0.086, 0.177, 'brick:#8a533b')
  }
}

function wall(k: Kit, width: number, entry: number, lights: number[]) {
  const holes = [
    opening(entry, 1.756, 0.073, 2.166, 0.135),
    ...lights.map((x) => opening(x, 1.473, 0.892, 2.166, 0.135)),
  ]
  masonry(k, width, -0.34, 2.983, brick, holes, '#8c6449')
  for (const o of holes) joinery(k, o)
  for (const s of [-1, 1]) {
    const left = s > 0 ? entry + 0.926 : -width / 2
    const right = s > 0 ? width / 2 : entry - 0.926
    k.box((left + right) / 2, 0.008, 0.006, right - left, 0.29, 0.024, plinth)
    const x = s * (width / 2 - 0.237)
    k.cyl(x, 1.321, 0.046, 0.041, 0.041, 2.931, rain, 7)
    k.rod(x, 2.574, 0.046, x, 2.839, 0.526, 0.041, rain, 7)
  }
}

// Kingsway lists club hire. The UK Golf Federation lists a coffee shop.
// A suggested arrangement visible behind closed panes. The two path
// ends opposite one another fix the doors on the east and west.
// https://www.ukgolffederation.com/venues/12
function clubroom(k: Kit) {
  k.box(0, 0.033, -6.4, 14.975, 0.081, 12.79, '#957e65')
  k.box(0, 2.682, -6.4, 14.975, 0.089, 12.79, '#ddceaf')
  k.box(0, 1.358, -12.719, 14.97, 3.222, 0.164, brick)
  k.box(0.71, 1.357, -7.91, 0.164, 2.596, 9.58, '#d2ba91')
  for (const s of [-1, 1]) {
    k.box(0.71 + s * 0.09, 0.138, -7.91, 0.028, 0.132, 9.58, wood)
    const x = s * 6.542,
      z = s > 0 ? -9.259 : -8.942
    k.box(x, 0.083, z, 1.457, 0.014, 1.713, '#3a3a32')
    for (let i = -6; i <= 6; i++) k.box(x + 0.103 * i, 0.093, z, 0.04, 0.006, 1.628, '#525242')
  }
  for (const x of [-5.34, -2.19, 3.2, 5.79]) {
    for (const z of [-2.32, -6.34, -10.44]) {
      k.box(x, 2.596, z, 0.798, 0.094, 0.27, trim)
      k.box(x, 2.535, z, 0.732, 0.046, 0.179, 'light:#f9e6be')
    }
  }
  k.at(3.151, 0.078, -8.711, Math.PI / 2, () => {
    counter(k, 3.99, '#405649', '#b3966d')
    k.at(0, 0, -2.165, 0, () => shelves(k, 3.24, wood, ['#a98c47', '#57594d', '#bcc7c2', '#335a52'], 4))
  })
  // Sets by the desk with steel shafts and angled irons.
  for (let i = 0; i < 5; i++) {
    const z = -6.212 + i * 0.465
    const bag = ['#556851', '#67504c', '#3b4147'][i % 3]
    k.cyl(1.28, 0.519, z, 0.166, 0.139, 0.862, bag, 7)
    for (const y of [0.17, 0.738, 0.937]) k.cyl(1.28, y, z, 0.165, 0.171, 0.052, trim, 7)
    k.box(1.446, 0.533, z, 0.074, 0.358, 0.183, bag)
    for (const s of [-1, 1]) {
      const y = 1.408 + s * 0.093
      k.rod(1.28, 0.89, z + s * 0.06, 1.36, y, z + s * 0.132, 0.012, 'metal:#b2b0a5', 5)
      k.box(1.415, y, z + s * 0.132, 0.128, 0.058, 0.034, 'metal:#a6a69b', 0, 0, 0.21)
    }
  }
  k.at(-1.611, 0.076, -8.116, -Math.PI / 2, () => counter(k, 3.31, wood, '#c1a17a'))
  for (const [x, z, yaw] of [
    [-5.78, -5.86, 1.43],
    [-5.62, -2.8, 1.2],
    [-2.71, -1.69, 0.17],
    [4.238, -2.12, -0.38],
  ]) {
    k.at(x, 0.076, z, yaw, () => bistro(k, '#875735', '#4e6558'))
  }
}

function equipmentWing(k: Kit) {
  k.box(-0.13, 1.32, -17.3, 6.464, 3.29, 9.4, brick)
  k.at(-0.132, 0, -16.966, Math.PI / 2, () => {
    pitched(k, { w: 7.716, d: 3.242, eaves: 3.041, ridge: 4.572, finish: tile, wall: brick, over: 0.452, trim })
  })
  k.at(3.102, 0, -17.36, Math.PI / 2, () => {
    for (const x of [-2.24, 1.972])
      glazed(k, x, 1.653, 1.541, 0.544, { frame: wood, glass: 'glass:#4b5752', sill: wood })
  })
  k.at(-3.367, 0, -17.118, -Math.PI / 2, () => {
    for (const s of [-1, 1]) {
      k.box(s * 1.92, 1.168, 0.012, 3.592, 2.398, 0.084, 'ribbedMetal:#303938')
      k.box(s * 1.92, 2.411, 0.044, 3.73, 0.176, 0.156, rain)
      k.box(s * 1.92, 0.891, 0.068, 0.32, 0.077, 0.086, 'metal:#88867a')
    }
  })
  // Secondary hip over the service wing. Dark green double leaves
  // below a deep eave are visible at left in both early photographs.
  k.box(-1.087, 1.31, -24.683, 11.96, 3.281, 6.628, brick)
  hip(k, -1.087, -24.683, 5.98, 3.314, 4.737, 2.804)
  k.at(-7.068, 0, -24.71, -Math.PI / 2, () => {
    for (const s of [-1, 1]) {
      k.box(s * 1.167, 1.148, 0.028, 2.306, 2.46, 0.079, 'ribbedMetal:#28413a')
      k.box(s * 2.35, 1.165, 0.064, 0.108, 2.548, 0.121, trim)
      k.box(s * 0.083, 0.967, 0.107, 0.04, 0.251, 0.072, 'metal:#9b9c8f')
      k.cyl(s * 3.01, 1.364, 0.083, 0.047, 0.047, 2.918, rain, 7)
    }
    k.box(0, 2.469, 0.067, 4.887, 0.233, 0.178, trim)
  })
  k.at(4.892, 0, -24.711, Math.PI / 2, () => {
    glazed(k, -1.121, 1.794, 1.78, 0.426, { frame: wood, glass: 'glass:#5c635b', sill: wood })
    k.box(1.712, 1.029, 0.034, 1.154, 2.202, 0.082, '#52483b')
    k.box(2.136, 1.092, 0.093, 0.053, 0.168, 0.055, 'metal:#abaaa4')
  })
  k.at(-1.087, 0, -28, Math.PI, () => {
    for (const x of [-3.88, 0, 3.88])
      glazed(k, x, 1.736, 1.671, 0.487, { frame: wood, glass: 'glass:#555d57', sill: trim })
  })
}

export default {
  id: 'w48910157',
  name: 'Kingsway Cambridge Lakes Golf Course',
  aliases: ['Cambridge Lakes Golf Course'],
  view: [93.17, 1954.24, 83.5, 1956.7, 1.81],
  eaves: 3.05,
  roofRise: 3.109,
  mass(k) {
    k.at(73.62, 0, 1963.33, -0.3, () => {
      clubroom(k)
      hip(k, 0, -6.4, 7.49, 6.4, 6.159, 2.846)
      wall(k, 14.98, 0.183, [-5.612, -2.681, 2.91, 5.582])
      k.at(-7.49, 0, -6.4, -Math.PI / 2, () => wall(k, 12.8, -2.542, [-0.299, 1.923, 4.69]))
      k.at(7.49, 0, -6.4, Math.PI / 2, () => wall(k, 12.8, 2.859, [-4.646, -2.202, 0.213]))
      equipmentWing(k)
    })
    return true
  },
} satisfies BuildingDetail
