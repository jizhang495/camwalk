import { masonry, opening } from './botolphMasonry'
import { bistro, counter, lining } from './displayJoinery'
import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import {
  both,
  display,
  iron,
  ivory,
  lights,
  pho,
  roundHead,
  shopDoor,
  sill,
  step,
  tiledRoof,
} from './peasHillFronts'
import type { BuildingDetail, Elevation } from './types'

// The listed group includes the red corner shop and the box office.
// A separate address across the road also uses 2 Wheeler Street.
// https://historicengland.org.uk/listing/the-list/list-entry/1331931
// https://steakandhonour.co.uk/where-to-find-us
// https://images.squarespace-cdn.com/content/v1/5e9d61e32f1c2d4970c75319/1e5b6aed-a1f1-40e9-99a6-9de55141b693/Screenshot%2B2022-06-14%2Bat%2B11.34.25.png
const id = 'w1095394771'
const grey = 'stock:#c7b99e'
const white = 'paintedStock:#eee8da'
const tile = 'slate:#90786d'
const black = '#29272b'

function mansard(k: Kit, w: number, h: number) {
  const a = w / 2
  // The roof grid places the high point over the back half of the section.
  tiledRoof(
    k,
    [
      [
        [-a, h, 0],
        [a, h, 0],
      ],
      [
        [-a, 9.131, -1.673],
        [a, 9.131, -1.673],
      ],
      [
        [-a, 10.489, -4.136],
        [a, 10.489, -4.136],
      ],
      [
        [-a, h, -6.46],
        [a, h, -6.46],
      ],
    ],
    tile,
    grey
  )
  k.box(0, 10.493, -4.133, w, 0.11, 0.141, '#775648')
  k.box(0, 9.129, -1.664, w, 0.062, 0.092, '#776255')
  k.box(0, h - 0.047, 0.049, w, 0.142, 0.191, iron)
  // Five flat-roofed dormers. The middle one is distinctly narrower.
  for (const [x, width] of [
    [-7.099, 1.591],
    [-4.562, 1.432],
    [-0.39, 1.036],
    [3.245, 1.871],
    [6.381, 1.905],
  ]) {
    k.box(x, 7.623, -1.043, width, 1.679, 1.542, '#e1ddd4')
    k.box(x, 8.493, -1.038, width + 0.154, 0.112, 1.826, 'enamel:#636568')
    k.box(x, 6.815, -0.312, width + 0.193, 0.103, 0.357, 'metal:#5b5a58')
    k.box(x, 7.623, -0.261, width - 0.157, 1.409, 0.067, 'glass:#394457')
    if (width > 1.25) {
      k.box(x, 7.623, -0.191, 0.089, 1.511, 0.087, ivory)
      k.box(x + width * 0.239, 8.051, -0.187, width * 0.447, 0.074, 0.073, ivory)
    }
    for (const s of both) k.box(x + s * (width / 2 - 0.081), 7.623, -0.209, 0.094, 1.539, 0.091, ivory)
  }
}

function tickets(k: Kit, face: Elevation) {
  // November 2024. A single graphic fills the left bay, with a low
  // handrail in the right light. https://www.geograph.org.uk/photo/7939615
  const floor = step(k, id, face, 0, 1.946)
  k.at(0, 0, 0.05, 0, () =>
    masonry(
      k,
      6.49,
      -0.64,
      3.115,
      black,
      [
        opening(0, 1.909, floor, 2.306, 0.07),
        ...both.map((s) => opening(s * 2.01, 1.963, 0.339, 2.315, 0.07)),
        ...both.map((s) => opening(s * 2.01, 1.976, 2.344, 2.68, 0.07)),
      ],
      black
    )
  )
  k.at(0, floor, 0, 0, () => boxOffice(k, 2.82 - floor))
  for (const s of both) {
    shopDoor(k, s * 0.478, 0.953, floor, 2.306, black, -s, true)
    const axis = s * 2.01
    display(k, axis, 0.339, 1.963, 1.976, black, 1, true)
    panel(k, axis, 2.512, 0.107, 1.976, 0.336, 'plateGlass:#7d868f')
    const x = s * 3.111
    k.box(x, 1.463, 0.115, 0.229, 3.224, 0.19, '#1e2020')
    for (const [y, h] of [
      [0.122, 0.457],
      [0.386, 0.071],
      [2.669, 0.168],
    ])
      k.box(x, y, 0.124, 0.336, h, 0.239, iron)
    k.box(s * 0.465, 1.746, 0.117, 0.429, 0.468, 0.021, '#232227')
    for (let i = 0; i < 6; i++)
      panel(k, s * 0.465, 1.615 + i * 0.053, 0.13, i % 2 ? 0.235 : 0.347, 0.019, i ? '#ded8c7' : '#dc8545')
  }
  const x = -2.01
  k.box(x, 1.332, -0.259, 1.923, 1.988, 0.045, iron)
  panel(k, x, 1.332, -0.231, 1.883, 1.956, '#ac2d28')
  for (let i = 0; i < 8; i++) {
    const u = x + 0.932 * Math.cos((i * Math.PI) / 4)
    const v = 1.343 + 0.963 * Math.sin((i * Math.PI) / 4)
    const a = ((i + 1) * Math.PI) / 4
    k.tri(
      [x - 0.089, 1.172, -0.211],
      [u, v, -0.21],
      [x + 0.932 * Math.cos(a), 1.343 + 0.963 * Math.sin(a), -0.21],
      ['#de7330', '#b7412b', '#e6b34d', '#c62831'][i % 4]
    )
  }
  for (const s of both) {
    k.box(2.01 + 0.499 * s, 0.615, -0.426, 0.035, 0.878, 0.037, 'metal:#b0afab')
    k.box(0.087 * s, 1.033 + floor, 0.224, 0.033, 0.963, 0.061, black)
    for (let j = -1; j <= 1; j++)
      k.box(
        s * 2.682 + j * 0.057,
        2.967 + j * 0.076,
        0.204,
        0.106,
        0.112,
        0.038,
        ['#d58c3d', '#d74333', '#efb537'][j + 1],
        0,
        0,
        s * 0.534
      )
  }
  k.box(2.01, 1.061, -0.426, 1.032, 0.035, 0.037, 'metal:#b0afab')
  k.box(0, 2.942, 0.058, 6.471, 0.514, 0.211, '#343338')
  k.box(0, 3.194, 0.109, 6.496, 0.087, 0.381, iron)
  const label = { font: 'Arial', weight: 800, border: false, raised: true }
  k.sign(-0.856, 2.939, 0.178, 2.919, 0.367, 'CAMBRIDGE LIVE', 'transparent', '#e8e6dc', 0, label)
  k.sign(1.537, 2.939, 0.178, 1.721, 0.367, 'TICKETS', 'transparent', '#ec783b', 0, label)
  k.box(2.823, 4.105, 0.473, 0.061, 0.064, 0.869, iron)
  k.box(2.823, 3.801, 0.739, 0.102, 0.595, 0.441, black)
  for (const s of both)
    k.at(2.823 + s * 0.064, 3.791, 0.739, (s * Math.PI) / 2, () => {
      k.sign(0, 0, 0, 0.379, 0.211, 'LIVE', 'transparent', ivory, 0, { font: 'Arial', border: false })
    })
}

function boxOffice(k: Kit, height: number) {
  lining(k, 6.279, height, 4.06, '#77767d', '#61595c')
  k.box(0, 0.012, -1.038, 1.964, 0.024, 1.548, '#29282b')
  for (const s of both) {
    k.at(s * 0.985, 0, -2.604, 0, () => counter(k, 1.965, '#503c4e', '#ddd3bd'))
    k.box(s * 0.985, 0.572, -2.297, 1.87, 0.115, 0.032, '#db703c')
    k.box(s * 0.985, 1.776, -3.973, 1.831, 0.942, 0.068, black)
    for (let i = 0; i < 6; i++) {
      const y = 2.097 - i * 0.133
      panel(k, s * 0.985 - 0.298, y, -3.931, i % 2 ? 0.75 : 1.002, 0.041, i ? '#f1e6d1' : '#ec8f42')
      panel(k, s * 0.985 + 0.606, y, -3.931, 0.347, 0.05, i ? '#a4beb8' : '#ec8f42')
    }
    k.box(s * 2.776, 0.617, -1.781, 0.548, 1.234, 0.346, '#373536')
    for (let j = 0; j < 3; j++) {
      const y = 0.768 + j * 0.246
      k.box(s * 2.776, y, -1.561, 0.57, 0.029, 0.231, iron)
      for (const t of both)
        k.box(
          s * 2.776 + t * 0.124,
          y + 0.119,
          -1.517,
          0.216,
          0.224,
          0.045,
          ['#c28941', '#915978', '#408195'][(j + t + 3) % 3],
          -0.187
        )
    }
  }
}

function noodles(k: Kit) {
  const wood = 'weatheredOak:#9d6744'
  lining(k, 5.257, 2.744, 5.176, 'brick:#ac6f54', '#73635a')
  k.at(-0.54, 0, -3.696, 0, () => counter(k, 3.76, '#653f2b', wood))
  k.box(-0.499, 1.687, -5.042, 3.968, 1.282, 0.102, '#362c29')
  for (const s of both) {
    k.at(s * 2.519, 0, -2.317, (-s * Math.PI) / 2, () => {
      k.box(0, 0.519, 0, 4.452, 1.038, 0.071, wood)
      for (let i = -5; i <= 5; i++) k.box(i * 0.386, 0.523, 0.058, 0.053, 1.047, 0.058, '#563628')
      k.box(0, 1.049, 0.064, 4.452, 0.078, 0.117, wood)
    })
    const x = -0.54 + s * 1.011
    k.at(x, 0, -1.219, 0, () => bistro(k, wood, '#aa332c'))
    k.cyl(x, 0.803, -1.232, 0.119, 0.059, 0.108, ivory, 10)
    k.cyl(x, 0.856, -1.232, 0.111, 0.111, 0.007, '#b16e38', 10)
    for (const t of both)
      k.box(x + 0.095 + t * 0.018, 0.958, -1.232, 0.011, 0.292, 0.011, '#e3b072', 0, 0, -0.421)
    for (const z of [-1.827, -3.218]) {
      k.cyl(x, 2.472, z, 0.011, 0.011, 0.54, iron, 5)
      k.ball(x, 2.021, z, 0.21, 0.278, 0.21, '!#d65c3a')
      for (const t of both) k.cyl(x, 2.022 + t * 0.26, z, 0.103, 0.103, 0.047, iron, 8)
    }
    for (let i = -2; i <= 2; i++) {
      const u = x + i * 0.284
      k.cyl(u, 1.44, -4.766, 0.091, 0.075, 0.428, i % 2 ? '#b3452a' : '#6a844b', 7)
      k.cyl(u, 1.682, -4.766, 0.029, 0.039, 0.071, ivory, 7)
      panel(k, u, 1.436, -4.671, 0.117, 0.133, '#e9b663')
    }
  }
  k.box(-0.54, 1.204, -4.749, 3.866, 0.059, 0.411, wood)
  k.sign(-0.54, 2.039, -4.973, 1.338, 0.36, 'PHỞ', 'transparent', '#ed9a77', 0, { border: false })
}

function corner(k: Kit) {
  // The shop door is round the corner. Two display lights and a dark
  // tiled stallriser front Wheeler Street. Retain the red fascia unlettered.
  const tileBlack = '#25282c'
  k.box(-5.967, 1.441, 0.009, 5.446, 3.471, 0.079, tileBlack)
  for (const x of [-6.973, -4.622]) {
    display(k, x, 0.981, 2.09, 1.746, iron, 1)
    panel(k, x, 0.491, 0.107, 2.094, 0.83, 'enamel:#282a30')
    for (let n = -2; n <= 2; n++) panel(k, x + n * 0.395, 0.488, 0.115, 0.012, 0.831, '#4b4b4a')
    for (let i = 0; i < 3; i++) panel(k, x, 0.237 + 0.236 * i, 0.121, 2.095, 0.014, '#55534f')
    k.box(x, 2.377, 0.148, 2.144, 0.062, 0.09, iron)
    k.box(x, 2.573, 0.154, 0.033, 0.396, 0.074, iron)
    k.box(x, 2.181, 0.111, 0.016, 0.451, 0.024, black)
    k.tri([x - 0.155, 1.816, 0.102], [x + 0.155, 1.816, 0.102], [x, 1.992, 0.137], '#d6d4c8')
    k.box(x, 1.797, 0.118, 0.254, 0.047, 0.088, '!#f6d59a')
    k.box(x, 1.111, 0.107, 1.953, 0.063, 0.123, '#bb8959')
  }
  k.box(-8.368, 1.229, 0.081, 0.642, 3.054, 0.122, '#27768a')
  k.box(-5.957, 2.966, 0.111, 5.421, 0.458, 0.266, 'enamel:#b23c32')
  k.box(-5.958, 3.224, 0.107, 5.444, 0.067, 0.342, black)
  k.box(-8.155, 4.469, 0.068, 0.049, 0.058, 0.257, iron)
  k.cyl(-8.155, 4.398, 0.249, 0.059, 0.116, 0.103, iron, 10)
  k.cyl(-8.155, 4.305, 0.249, 0.066, 0.042, 0.071, '!#fff0c6', 8)
}

function parsons(k: Kit, face: Elevation) {
  // MarketLanes already supplies the two black doors, wall and street
  // plate from x = -1.53 back along the passage. Leave them exposed.
  k.box(0, 1.497, 0.018, face.w, 3.603, 0.102, 'plaster:#4b464e')
  k.box(1.701, 1.349, 0.067, 3.025, 3.087, 0.046, '#246780')
  panel(k, 2.698, 1.384, 0.103, 1.019, 2.927, '#357d96')
  k.tri([2.11, 0.042, 0.109], [3.186, 0.042, 0.109], [2.11, 2.706, 0.109], '#3e5879')
  shopDoor(k, 1.357, 1.178, step(k, id, face, 1.357, 1.222), 2.477, black)
  panel(k, 1.357, 2.626, 0.12, 0.976, 0.197, 'glass:#242531')
  k.box(0, 3.284, 0.107, face.w, 0.116, 0.217, iron)
  k.cyl(2.778, 4.917, 0.105, 0.049, 0.049, 3.233, iron, 8)
  for (const u of [-1.746, 1.484]) {
    k.box(u, 4.869, 0.042, 1.235, 1.912, 0.097, 'stock:#b6a893')
    roundHead(k, u, 5.819, 0.594, 0.144, 0.097, '#9e907c', '#c2a98a')
    sill(k, u, 3.867, 1.088, iron)
  }
}

export default {
  id,
  name: 'Wheeler Street mansard row',
  shopOpenings: [
    { from: [133.67, -40.26], to: [118.38, -31.97], span: [0.326, 0.674], head: 2.69 },
    { from: [133.67, -40.26], to: [118.38, -31.97], span: [0.701, 0.985], head: 2.53 },
  ],
  // The cycle shop tag belongs to a different site on Corn Exchange Street.
  tenantUnverified: true,
  view: [128.1, -45.21, 127.349, -36.76, 4.076],
  wall: grey,
  roof: tile,
  eaves: 6.521,
  roofRise: 0,
  facade(k, face) {
    const { w, z, x, h } = face
    if (x > 134) parsons(k, face)
    else if (z < -35 && w > 17) {
      // Clear both 17.5 mm end caps of the two adjoining gault walls.
      panel(k, 0, 4.833, 0.041, w, 3.354, white)
      k.at(0, 0, 0.044, 0, () => {
        for (const u of [-7.029, -4.712, -2.183, -0.392, 2.117, 4.705, 7.069]) {
          lights(k, u, 4.857, 1.138, 1.821, 3, 4)
          sill(k, u, 3.947, 1.138, iron)
          if (u > -3) roundHead(k, u, 5.824, 0.612, 0.123, 0.034, '#f3ecda', '#c4b99f')
        }
      })
      corner(k)
      tickets(k, face)
      pho(k, id, face, 3.248, w / 2, true)
      k.at((3.248 + w / 2) / 2, 0.09, 0, 0, () => noodles(k))
      mansard(k, w, h)
      for (const u of [-3.246, 8.536]) k.cyl(u, 4.849, 0.118, 0.048, 0.048, 3.259, 'enamel:#c5c1b5', 8)
    }
    return true
  },
} satisfies BuildingDetail
