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
  k.box(0, 1.409, 0.014, 6.49, 3.411, 0.072, black)
  // Mirrored glazed entrance on the mapped centreline. The two fixed
  // lights have different, non-figurative display graphics.
  const floor = step(k, id, face, 0, 1.946)
  for (const s of both) {
    shopDoor(k, s * 0.478, 0.953, floor, 2.306, black, -s)
    const axis = s * 2.01
    display(k, axis, 0.339, 1.963, 1.976, black, 1)
    panel(k, axis, 2.512, 0.107, 1.976, 0.336, 'glass:#423d48')
    const x = s * 3.111
    k.box(x, 1.463, 0.115, 0.229, 3.224, 0.19, '#1e2020')
    for (const [y, h] of [
      [0.122, 0.457],
      [0.386, 0.071],
      [2.669, 0.168],
    ])
      k.box(x, y, 0.124, 0.336, h, 0.239, iron)
    k.box(s * 0.465, 1.743, 0.151, 0.781, 0.893, 0.037, '#232227')
    for (let i = 0; i < 6; i++)
      panel(k, s * 0.465, 1.538 + i * 0.084, 0.177, i % 2 ? 0.416 : 0.618, 0.026, i ? '#ded8c7' : '#dc8545')
  }
  for (const s of both) {
    const x = 2.022 * s
    panel(k, x, 1.321, 0.089, 1.864, 1.846, s > 0 ? '#47506a' : '#a95a42')
    k.tri(
      [x - 0.915, 0.415, 0.111],
      [x + 0.915, 0.415, 0.111],
      [x + 0.915 * s, 1.949, 0.111],
      s > 0 ? '#95a2a5' : '#e6a333'
    )
    k.cyl(x - 0.131 * s, 1.618, 0.116, 0.382, 0.382, 0.032, s > 0 ? '#877b9e' : '#ac2f29', 12, Math.PI / 2)
    for (const v of [0.7, 0.794, 0.921]) panel(k, x, v, 0.147, v > 0.9 ? 0.674 : 1.136, 0.033, '#ece4ca')
    k.box(s * 2.681, 2.967, 0.166, 0.139, 0.244, 0.077, '#c7a533', 0, 0, s * 0.489)
  }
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
      pho(k, id, face, 3.248, w / 2)
      mansard(k, w, h)
      for (const u of [-3.246, 8.536]) k.cyl(u, 4.849, 0.118, 0.048, 0.048, 3.259, 'enamel:#c5c1b5', 8)
    }
    return true
  },
} satisfies BuildingDetail
