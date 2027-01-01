import { rng } from '../../art/pixel'
import type { BuildingDetail } from './types'
import { foliage, leafSprays } from '../plants'
import { rigid, terrain, type Kit } from '../kit'
import { keelson } from '../regional/hillsPavilions'
import { pave, gravelUV, sheet, shrub } from '../regional/placeParts'
import { quad, hole, pierced, glass } from '../regional/wychfieldParts'

// Keelson, 8A Hills Avenue. Low white walls and timber structure
// continue behind the entrance into a glazed, sheltered garden court.
// Historic England 1375672, Cambridge 2000 P8292254 and P1139861,
// and Inclume Architects' conservation photographs.
const { entrance, court, garden, bedroom, sitting } = keelson
const dark = 'weatheredOak:#302b29'
const brick = 'paintedStock:#efede4'
const timber = 'weatheredOak:#755143'
const lead = 'metal:#546666'
const frame = '#282724'
const clear = 'plateGlass:#688284'
const top = 2.168
const ceiling = 2.523

function clerestory(k: Kit, l: number, r: number, bays: number) {
  glass(k, hole((l + r) / 2, r - l, top, ceiling - top), -0.045, {
    frame,
    lights: bays,
    bar: 0.048,
    tint: 'glass:#617579',
  })
}

// Northwest entrance. Keep the broad carport to the left free of walls.
function approach(k: Kit) {
  k.at(0, 0, entrance, 0, () => {
    const door = hole(-4.135, 1.012, 0.072, 2.096)
    const light = hole(-1.285, 0.602, 0.93, 0.605)
    pierced(k, [-11.24, 2.68], [-0.29, top], [door, light], brick, 0.103)
    clerestory(k, -11.24, 2.68, 8)
    k.box(-4.28, 0.029, 0.012, 13.92, 0.104, 0.061, dark)
    glass(k, light, -0.098, { frame, bar: 0.055, tint: clear })
    glass(k, door, -0.095, { frame, bar: 0.049, tint: 'enamel:#e3e0d7' })
    k.box(-4.135, 0.067, 0, 1.016, 0.081, 0.326, '#797267')
    k.cyl(-3.744, 1.129, -0.012, 0.032, 0.032, 0.095, frame, 10, Math.PI / 2)
    k.cyl(-4.139, 1.652, -0.088, 0.016, 0.016, 0.023, frame, 8, Math.PI / 2)
    k.box(-5.09, 1.122, 0.016, 0.365, 0.084, 0.032, 'metal:#4b4741')
    k.box(-5.09, 1.124, 0.036, 0.294, 0.039, 0.011, '#241e1b')
    k.sign(-7.09, 1.836, 0.021, 0.653, 0.121, 'KEELSON', 'transparent', '#2c2621', 0, {
      raised: true,
      weight: 600,
      tracking: 0.04,
    })
    k.box(-7.838, 1.183, 0.061, 0.049, 2.492, 0.113, lead)
  })
  k.box(-11.161, 1.126, (entrance + court) / 2, 0.158, 2.797, entrance - court, brick)
  k.box(-10.349, 1.126, court + 0.092, 1.782, 2.797, 0.184, brick)
  k.at(2.68, 0, entrance, Math.PI / 2, () => {
    const board = hole(3.598, 3.034, 0.034, 2.13)
    pierced(k, [0, entrance - court], [-0.29, top], [board], brick, 0.083)
    quad(k, board.l, board.r, board.y, top, -0.079, timber)
    for (let i = 0; i < 23; i++)
      k.box(board.l + 0.06 + 0.132 * i, 1.101, -0.052, 0.093, 2.118, 0.059, 'weatheredOak:#8a5947')
    clerestory(k, 0, entrance - court, 6)
  })
  k.at(3.54, 0, -7.144, Math.PI / 2, () => {
    quad(k, 0, 2.256, 0.031, 2.152, -0.029, dark)
    for (let i = 0; i < 17; i++) k.box(0.066 + 0.132 * i, 1.096, 0, 0.109, 2.132, 0.103, timber)
    clerestory(k, 0, 2.256, 2)
  })
}

function shelter(k: Kit) {
  // Flat deck, weathered green cap and projecting dark beam ends.
  const deck = (l: number, r: number, z: number, Z: number) => {
    const u = (l + r) / 2,
      v = (z + Z) / 2
    k.box(u, 2.584, v, r - l, 0.138, z - Z, dark)
    k.box(u, 2.707, v, r - l, 0.108, z - Z, lead)
  }
  deck(-11.72, 4.085, entrance, -20.79)
  deck(-11.72, -7.26, -6.099, -8.244)
  deck(-11.72, -2.398, -8.244, entrance)
  deck(2.68, 4.085, -6.65, entrance)
  deck(-9.812, 2.68, -20.79, -23.528)
  deck(-9.812, -2.061, -23.528, sitting)
  for (const [x, z] of keelson.posts) {
    k.box(x, 1.317, z, 0.112, 2.412, 0.112, dark)
    k.cyl(x, 0.048, z, 0.117, 0.185, 0.235, '#716d64', 4, 0, Math.PI / 4)
  }
  k.box(-7.044, 2.397, -9.674, 9.352, 0.226, 0.142, dark)
  k.box(-9.414, 2.411, -6.647, 4.642, 0.21, 0.142, dark)
  for (let i = 0; i <= 8; i++) {
    const x = -11.238 + 1.059 * i,
      z = x < -7.26 ? -6.011 : -8.154
    k.box(x, 2.442, (entrance + z) / 2, 0.078, 0.168, z - entrance, dark)
  }
  k.box(3.54, 2.398, -13.71, 0.143, 0.224, 14.14, dark)
  for (let i = 0; i < 13; i++) k.box(3.401, 2.441, -7.201 - i * 1.084, 1.518, 0.162, 0.087, dark)
  k.box(-0.431, 2.398, -21.881, 6.269, 0.224, 0.152, dark)
  for (let i = 0; i < 7; i++) k.box(-3.201 + 0.927 * i, 2.441, -21.733, 0.084, 0.165, 3.758, dark)
  k.box(-2.792, 2.394, -25.418, 0.146, 0.226, 7.399, dark)
  for (let i = 0; i < 8; i++) k.box(-2.771, 2.441, -22.322 - i * 0.924, 1.609, 0.165, 0.099, dark)
}

function windows(k: Kit, bars: number[], tint = clear) {
  const l = bars[0],
    r = bars.at(-1)!
  quad(k, l, r, 0.088, top, -0.046, tint)
  for (const u of bars) k.box(u, 1.138, 0, 0.068, 2.195, 0.108, dark)
  for (const y of [0.105, top - 0.051]) k.box((l + r) / 2, y, 0.013, r - l, 0.106, 0.123, dark)
  k.box((l + r) / 2, -0.133, -0.066, r - l, 0.398, 0.164, frame)
}

function bedrooms(k: Kit) {
  k.box(-9.348, 1.126, (court + garden) / 2, 0.222, 2.797, court - garden, brick)
  // A central sliding door looks back into the entrance hall.
  k.at(bedroom, 0, court, Math.PI, () => {
    windows(k, [-6.16, -4.89, -2.845, -2.771, -1.496, -0.15, 0])
    clerestory(k, -6.16, 0, 4)
    k.box(-2.721, 1.056, 0.104, 0.033, 0.337, 0.056, 'metal:#948877')
  })
  k.at(bedroom, 0, court, Math.PI / 2, () => {
    windows(k, [0, 1.275, 2.691, 4, 5.338, 6.79, 8.381, court - sitting], 'glass:#42575a')
    clerestory(k, 0, court - sitting, 6)
    // A bank of closely spaced fins projects from each shutter.
    for (const l of [0.075, 2.714, 6.888]) {
      const n = l > 6 ? 17 : 20
      quad(k, l, l + n * 0.129, 0.158, top - 0.037, 0.108, 'weatheredOak:#4c3932')
      for (let i = 0; i < n; i++) {
        const x = l + (i + 0.5) * 0.129
        k.box(x, 1.132, 0.176, 0.072, 1.952, 0.142, i % 4 ? timber : 'weatheredOak:#886450', 0, 0.162)
      }
    }
    k.cyl(2.64, 1.29, 0.457, 0.046, 0.046, 2.582, 'metal:#c6c7c5', 8)
  })
  // Estimate the entrance partition from its silhouette through the court.
  k.box(-0.458, 0.051, (entrance + court) / 2, 6.511, 0.091, entrance - court, '#945644')
  k.box(-0.458, 1.177, entrance - 0.67, 6.549, 2.292, 0.116, '#d6d0be')
  k.box(-3.589, 1.202, (entrance + court) / 2, 0.129, 2.427, entrance - court, '#b2aa9b')
  k.box(-0.451, 2.462, (entrance + court) / 2, 6.457, 0.107, entrance - court, '#cec7b2')
  k.box(1.465, 1.109, -15.421, 2.54, 2.202, 0.097, '#d5d0c4')
  k.box(-2.284, 1.109, -15.421, 2.527, 2.202, 0.097, '#c0b6a2')
  k.box(-0.806, 2.029, -15.421, 5.724, 0.08, 0.123, dark)
  k.box(-1.645, 0.46, -17.251, 1.878, 0.713, 0.547, timber)
  for (let i = 0; i < 3; i++)
    k.box(-2.246 + i * 0.607, 0.476, -17.543, 0.573, 0.59, 0.068, 'weatheredOak:#976655')
}

function living(k: Kit) {
  // A shallow saddle roof meets the brick stack at the east gable.
  const gable = (sitting + garden) / 2
  k.at(1.05, 0, garden, Math.PI, () => {
    windows(k, [0, 2.628, 5.255, 7.889, 10.509])
    clerestory(k, 0, 10.509, 4)
  })
  k.box(-1.206, 1.165, sitting - 0.093, 4.555, 2.84, 0.186, brick)
  k.box(0.958, 1.165, gable, 0.184, 2.84, sitting - garden, brick)
  k.box(-4.241, 2.575, gable, 11.416, 0.124, 10.122, dark)
  for (const side of [-1, 1]) {
    const z = gable + 5.061 * side,
      x = -4.241
    k.box(x, 2.885, (gable + z) / 2, 11.416, 0.136, 5.082, lead, side * 0.087)
    k.box(x, 2.615, z, 11.419, 0.161, 0.121, '#d3cfc0')
    for (const a of [-9.938, 1.456])
      sheet(
        k,
        [
          [a, 2.611, z],
          [a, 2.611, gable],
          [a, 3.111, gable],
        ],
        dark
      )
  }
  k.box(-9.306, 2.292, -32.781, 0.921, 4.987, 1.322, 'brick:#544138')
  k.box(-9.306, 4.744, -32.781, 1.023, 0.144, 1.432, '#403c38')
  k.cyl(-9.306, 5.123, -32.781, 0.212, 0.212, 0.656, frame)
  k.cyl(-9.306, 5.458, -32.781, 0.058, 0.298, 0.141, frame)
  k.box(-4.191, 0.042, gable, 10.501, 0.125, sitting - garden, '#93573f')
  // Full glazing reveals a quarry floor and a freestanding pair of posts.
  for (const x of [-6.827, -1.589]) k.box(x, 1.257, gable, 0.113, 2.527, 0.121, dark)
  for (const a of [-8.791, -6.579, -3.953, -1.327, 0.471]) {
    for (let i = 0; i < 5; i++)
      k.box(a + i * 0.088, 1.276, garden + 0.267, 0.095, 2.295, 0.173, i % 2 ? '#d5c8b2' : '#e4dcc9')
  }
  k.box(-4.746, 0.163, -34.031, 4.449, 0.027, 3.008, '#bbaf9a')
  for (let i = 0; i < 3; i++) {
    const x = -5.838 + i * 1.007
    k.box(x, 0.384, -32.831, 0.999, 0.464, 1.005, '#514e4b')
    k.box(x, 0.822, -32.411, 0.99, 0.516, 0.263, '#615f58', 0.17)
  }
  k.box(-4.769, 0.516, -34.544, 1.614, 0.086, 0.842, timber)
  for (const x of [-5.414, -4.142]) k.box(x, 0.337, -34.544, 0.066, 0.322, 0.623, dark)
  k.box(-7.444, 0.458, -34.238, 0.976, 0.491, 0.846, '#9f543e')
  k.box(-7.775, 0.843, -34.238, 0.269, 0.827, 0.854, '#995741')
  k.cyl(-7.622, 0.87, -34.954, 0.015, 0.015, 1.439, 'metal:#725d4c', 6)
  k.cyl(-7.622, 1.511, -34.954, 0.11, 0.279, 0.273, '#eee1c0')
}

function entryGarden(k: Kit) {
  const {
    bed,
    tree: [x, z],
  } = keelson
  pave(
    k,
    [
      [-11.91, entrance],
      [2.75, entrance],
      [2.75, 1.79],
      [-11.91, 1.79],
    ],
    0.019,
    'looseGravel:#b4a38a',
    gravelUV
  )
  const path = (i: number, j: number): [number, number] => [
    -4.778 + i * 0.629 + j * 0.044,
    entrance + j * 0.636,
  ]
  for (let j = 0; j < 20; j++)
    for (let i = 0; i < (j < 3 ? 4 : 2); i++) {
      const edge = i + 0.974,
        far = j + 0.977
      pave(
        k,
        [path(i, j), path(edge, j), path(edge, far), path(i, far)],
        0.042,
        (j * 2 + i) % 3 ? '#c3beb2' : '#b9b5aa'
      )
    }
  pave(k, bed, 0.061, '#4d4533')
  terrain(k, () => {
    bed.forEach(([a, b], i) => {
      const [c, d] = bed[(i + 1) % bed.length]
      k.box(
        (a + c) / 2,
        0.047,
        (b + d) / 2,
        Math.hypot(c - a, d - b),
        0.19,
        0.084,
        '#948c7f',
        0,
        Math.atan2(b - d, c - a)
      )
    })
  })
  // Low flowers around the three exposed sides of the bed in P8292254.
  const random = rng(2254)
  for (let i = 0; i < 24; i++) {
    const u = i < 9 ? -6.58 + i * 0.218 : (i % 2 ? -6.7 : -4.87) - i * 0.004
    const v = i < 9 ? -7.11 : -7.3 - (i - 9) * 0.13
    rigid(k, k.ground(u, v), () => {
      leafSprays(k, [u, 0.212, v], 0.203, foliage('#688237'), random, 11)
      const bloom = ['#bc4462', '#9a253d', '#ed8eae', '#eee2d4'][i % 4]
      for (let j = 0; j < 3; j++) {
        const x = u + random(0.18) - 0.09,
          y = 0.295 + random(0.086),
          z = v - random(0.11)
        k.tri([x, y - 0.058, z], [x - 0.043, y, z + 0.02], [x + 0.036, y, z + 0.012], bloom)
        k.tri([x, y - 0.058, z], [x + 0.009, y, z - 0.031], [x, y + 0.015, z + 0.04], bloom)
      }
    })
  }
  rigid(k, k.ground(x, z), () => {
    k.cyl(x, 1.192, z, 0.053, 0.095, 2.657, 'weatheredOak:#67573d', 8)
    for (let i = 0; i < 5; i++) {
      const a = i * 2.51
      const tip: [number, number, number] = [x + 1.129 * Math.cos(a), 3.15 + (i % 3), z + 1.129 * Math.sin(a)]
      k.rod(x, 1.741, z, ...tip, 0.034, '#574831', 5)
      leafSprays(k, tip, 1.27, foliage(i % 2 ? '#71873c' : '#82923d'), random, 86)
    }
    leafSprays(k, [x, 5.84, z], 1.96, foliage('#738042'), random, 128)
  })
  shrub(k, -5.903, -8.163, 1.456, '#57723c')
}

function gardenCourt(k: Kit) {
  // The paving steps down by a single course inside the return.
  const path = (u: number, v: number): [number, number] => [bedroom + u * 0.662, court - v * 0.651]
  pave(k, [path(0, 0), path(9, 0), path(9, 14), path(0, 14)], 0.024, '#646052')
  for (let j = 0; j < 14; j++)
    for (let i = 0; i < 9; i++) {
      const y = j < 5 || i < 2 ? 0.147 : 0.038
      const finish = ['#9f9886', '#aaa594', '#ada796', '#9a9683', '#9e9a82'][(i * 3 + j) % 5]
      pave(k, [path(i, j), path(i + 0.98, j), path(i + 0.98, j + 0.982), path(i, j + 0.982)], y, finish)
    }
  terrain(k, () => {
    k.box(-1.989, 0.077, -23.139, 1.287, 0.136, 0.146, '#847f6e')
    k.box(0.902, 0.077, -23.139, 4.671, 0.136, 0.146, '#8b8475')
    k.box(-2.176, 0.077, -26.154, 0.128, 0.136, 5.907, '#88806a')
    // Pale stone table, timber chairs and terracotta pots.
    k.box(1.072, 0.548, -21.637, 0.927, 0.043, 0.568, '#dfdacf')
    for (const u of [0.729, 1.409]) k.box(u, 0.317, -21.637, 0.05, 0.422, 0.539, '#d8d3c8')
    for (const u of [0.43, 1.042, 1.686]) {
      k.box(u, 0.547, -20.658, 0.537, 0.077, 0.565, timber)
      k.box(u, 0.918, -20.411, 0.525, 0.083, 0.081, timber)
      for (let i = 0; i < 5; i++) k.box(u - 0.209 + i * 0.103, 0.726, -20.408, 0.043, 0.364, 0.069, timber)
      for (const x of [u - 0.184, u + 0.184]) k.box(x, 0.325, -20.685, 0.048, 0.421, 0.494, dark)
    }
    k.box(-1.681, 0.301, -22.032, 0.594, 0.348, 0.583, '#d3ccb9')
    k.cyl(-1.681, 0.481, -22.032, 0.224, 0.223, 0.016, '#564a38', 8)
    k.rod(-1.684, 0.467, -22.032, -1.612, 1.361, -22.032, 0.023, timber, 5)
    for (let i = 0; i < 6; i++) {
      const a = 2.33 * i
      k.rod(
        -1.648,
        0.889,
        -22.032,
        -1.65 + 0.546 * Math.cos(a),
        1.262 + 0.226 * Math.sin(a),
        -22.032 + 0.471 * Math.sin(a),
        0.011,
        timber,
        4
      )
    }
    for (let i = 0; i < 12; i++) {
      const u = 0.625 + (i % 6) * 0.253,
        v = -23.415 - Math.floor(i / 6) * 0.294
      k.cyl(u, 0.103, v, 0.106, 0.066, 0.173, i % 4 ? '#8a4731' : '#a25c37', 7)
      k.cyl(u, 0.187, v, 0.101, 0.1, 0.021, '#4d4932', 7)
    }
  })
}

export default {
  id: 'w172818203',
  name: 'Keelson, 8A Hills Avenue',
  view: [1670.203, 2273.344, 1672.65, 2282.28, 1.624],
  wall: brick,
  roof: lead,
  eaves: 2.761,
  roofRise: 0,
  mass(k, site) {
    if (site.points.length !== 12) return false
    k.at(keelson.origin[0], 0, keelson.origin[1], keelson.yaw, () => {
      approach(k)
      shelter(k)
      bedrooms(k)
      living(k)
      if (k.scope === 'district') {
        entryGarden(k)
        gardenCourt(k)
      }
    })
    return true
  },
} satisfies BuildingDetail
