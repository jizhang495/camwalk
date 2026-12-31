import { streetThreshold } from '../coreFrontage'
import type { Kit } from '../kit'
import { bookmaker, clubLobby } from './guildhallChambers'
import type { BuildingDetail, Elevation } from './types'

const id = 'w1206340007'
const zinc = 'metal:#72767a',
  pale = '#e8e6da',
  navy = '#104897',
  red = '#b61d2e',
  glass = 'glass:#63808c',
  pane = 'plateGlass:#bccad2',
  brass = 'metal:#d2aa63'
const sides = [-1, 1]

function doubleDoors(k: Kit, x: number, w: number, floor: number, trim: string) {
  const h = 2.36
  k.box(x, floor + h, 0.119, w, 0.106, 0.135, trim)
  k.box(x, floor, 0.112, w, 0.099, 0.222, zinc)
  for (const s of sides) {
    const centre = x + (s * w) / 4
    for (const t of sides) k.box(centre + t * (w / 4 - 0.041), floor + h / 2, 0.119, 0.082, h, 0.094, trim)
    k.box(centre, floor + 0.121, 0.119, w / 2 - 0.164, 0.163, 0.083, trim)
    k.box(centre, floor + 1.258, 0.116, w / 2 - 0.164, 2.113, 0.011, pane)
    k.box(x + s * 0.152, floor + 1.171, 0.199, 0.044, 0.517, 0.07, zinc)
  }
}

function logo(k: Kit, x: number, y: number, z: number, w: number) {
  k.box(x - 0.284 * w, y, z, w * 0.432, w * 0.224, 0.012, red)
  k.sign(x, y, z + 0.009, w, w * 0.21, 'BETFRED', 'transparent', '#fbfbf5', 0, {
    font: 'Arial',
    weight: 900,
    height: 0.93,
    border: false,
  })
}

// Facing Fisher House. The close pier, projecting board, glazed triples,
// red entrance and brass handrail follow John Sutton's view of 5 June 2024.
// https://www.geograph.org.uk/photo/7789894
// https://www.gamblingcommission.gov.uk/public-register/business/detail/premises/1058
function bettingFront(k: Kit, face: Elevation) {
  const grey = '#a6abaf',
    door = -4.115,
    floor = streetThreshold(k, id, face, door) + 0.047
  k.at(0, floor, 0, 0, () => bookmaker(k, 3.025 - floor))
  for (const x of [-5.49, -2.74, 1.695, 6.13]) {
    k.box(x, 1.761, 0.081, 0.528, 4.096, 0.697, grey)
    for (const y of [0.94, 1.057]) {
      k.box(x, y, 0.116, 0.583, 0.083, 0.765, pale)
      k.cyl(x, y, 0.489, 0.045, 0.045, 0.582, pale, 8, 0, 0, Math.PI / 2)
    }
    k.ball(x, 0.629, 0.418, 0.19, 0.263, 0.047, '#b8babc')
  }
  for (const x of [-0.5225, 3.9125]) {
    k.box(x, 0.026, 0.085, 3.923, 0.654, 0.177, zinc)
    k.box(x, 1.665, 0.14, 3.915, 2.69, 0.012, pane)
    for (const y of [0.339, 2.994]) k.box(x, y, 0.174, 3.932, 0.089, 0.161, pale)
    for (const n of [-1.5, -0.5, 0.5, 1.5]) k.box(x + 1.288 * n, 1.657, 0.179, 0.069, 2.626, 0.138, pale)
  }
  k.box(door, (floor - 0.26) / 2, 0.209, 2.226, floor + 0.26, 0.462, 'stone:#c8bda2')
  doubleDoors(k, door, 2.238, floor, red)
  const transom = 2.407 + floor
  k.box(door, (3.025 + transom) / 2, 0.124, 2.238, 3.025 - transom, 0.011, pane)
  for (const [x, w] of [
    [door, 2.25],
    [-0.5225, 3.925],
    [3.9125, 3.925],
  ]) {
    k.box(x, 3.392, 0.205, w, 0.784, 0.421, navy)
    logo(k, x, 3.389, 0.421, 1.581)
    k.box(x, 3.808, 0.44, 0.186, 0.091, 0.202, zinc)
    k.box(x, 3.813, 0.546, 0.161, 0.079, 0.025, 'light:#ffd78b', -0.39)
  }
  k.box(-2.74, 3.542, 0.982, 0.088, 0.079, 1.176, navy)
  k.box(-2.74, 3.081, 1.149, 0.127, 0.853, 0.871, navy)
  for (const s of sides) k.at(-2.74 + 0.069 * s, 3.081, 1.149, (s * Math.PI) / 2, () => logo(k, 0, 0, 0, 0.729))

  // Retain the dark corner unit and the blue service entrance beyond the lease.
  k.box(-7.055, 1.84, 0.086, 2.328, 2.588, 0.155, glass)
  k.box(-7.055, 0.165, 0.083, 2.37, 0.822, 0.207, grey)
  k.box(-7.055, 3.401, 0.162, 2.37, 0.77, 0.331, navy)
  for (const s of [-1, 0, 1]) k.box(-7.055 + 1.149 * s, 1.832, 0.181, 0.063, 2.56, 0.118, pale)
  k.box(7.254, 1.44, 0.057, 1.718, 2.88, 0.117, navy)
  k.box(7.254, 3.28, 0.211, 1.718, 0.842, 0.434, grey)
  for (const s of sides) {
    k.box(7.254 + s * 0.725, 0.519, 0.395, 0.032, 1.038, 0.032, brass)
    k.rod(7.254 + s * 0.725, 1.086, 0.128, 7.254 + s * 0.725, 1.026, 0.438, 0.026, brass)
  }
}

// The mapped KiKi stop is on the short edge facing Fisher Square. The
// masonry between the club stair and the bookmaker is a full partition.
function club(k: Kit, face: Elevation) {
  const door = -0.255,
    floor = streetThreshold(k, id, face, door) + 0.054,
    wood = '#4f372c',
    edge = '#213733'
  k.at(0, floor, 0, 0, () => clubLobby(k, 3.964 - floor))
  k.box(-1.279, (floor - 0.24) / 2, 0.06, 5.138, floor + 0.24, 0.204, 'stone:#908478')
  k.box(-2.465, 0.144, 0.077, 2.698, 0.787, 0.214, edge)
  k.box(-2.465, 1.727, 0.093, 2.698, 2.427, 0.012, pane)
  k.box(0.87, 1.517, 0.093, 0.598, 2.859, 0.012, pane)
  for (const x of [-3.817, -2.462, -1.106, 0.596, 1.169]) k.box(x, 1.457, 0.109, 0.115, 3.026, 0.178, wood)
  k.box(-2.456, 0.537, 0.127, 2.677, 0.069, 0.221, brass)
  doubleDoors(k, door, 1.677, floor, wood)
  k.box(door, 2.681, 0.095, 1.677, 0.518, 0.023, edge)
  k.box(-1.326, 3.281, 0.132, 5.171, 0.753, 0.367, edge)
  k.sign(-1.326, 3.274, 0.321, 2.113, 0.51, 'KIKI', 'transparent', '#ffcf8c', 0, {
    weight: 800,
    border: false,
    tracking: 0.246,
  })
  for (const y of [2.943, 3.616]) k.box(-1.326, y, 0.334, 5.167, 0.022, 0.041, brass)
}

export default {
  id,
  name: 'Guildhall Place · Fisher Square',
  view: [178.94, -57.408, 177.871, -54.797, 3.089],
  wall: 'stock:#c2ad9d',
  shopOpenings: [
    { from: [174.07, -39.32], to: [183.62, -47.41], span: [0.197, 0.594], head: 2.96 },
    { from: [183.62, -47.41], to: [173.25, -60.73], span: [0.186, 0.858], head: 3.025 },
  ],
  facade(k, face) {
    const { w, h, a } = face
    if (a[0] === 174.07) club(k, face)
    else if (a[0] === 183.62) bettingFront(k, face)
    else return false
    const step = (w - 0.42) / 6
    k.box(0, 3.914, 0.036, w, 0.213, 0.103, 'brick:#987258')
    for (let i = -1; i <= 1; i++) {
      const u = i * step * 2
      k.box(u, 4.984, 0.256, step * 1.537, 1.911, 0.534, zinc)
      k.box(u, 5.086, 0.54, step * 1.438, 1.397, 0.068, glass)
      for (let j = -2; j <= 2; j++) k.box(u + j * step * 0.359, 5.098, 0.589, 0.082, 1.469, 0.102, zinc)
      k.box(u, 5.865, 0.295, step * 1.59, 0.128, 0.741, 'metal:#aeaaa0')
      if (h > 8) k.box(u, 7.739, 0.088, 2.364, 1.957, 0.124, glass)
    }
    return true
  },
} satisfies BuildingDetail
