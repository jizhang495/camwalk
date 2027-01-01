import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { pitched, sheet } from '../regional/placeParts'
import { posts, setback } from '../regional/places/plans/pianoforte'
import { deck, flush, fronted, lattice, wall } from '../regional/regentShopParts'
import { uprightPiano } from '../regional/romseySlateRooms'
import { opening, panel, type Opening, type Point } from './botolphMasonry'
import { counter, lining, shelves } from './displayJoinery'
import type { BuildingDetail } from './types'

// 10–12 Kings Hedges Road. https://cambridgepianos.co.uk/contact-us/
// The upper pair of windows and the two unequal gables establish the scale.
// EA returns show a much longer and lower pitch over the rear workshop.
const white = 'render:#f2f0e9',
  black = 'enamel:#211f22',
  clay = 'plainClay:#a95937',
  lead = 'metal:#84827f',
  glass = 'plateGlass:#99aaac',
  quarter = Math.PI / 2

function display(k: Kit, o: Opening, cards: number) {
  const { x, sill, head, w } = o
  lattice(k, o, 1, 1, black, glass)
  k.box(x, sill - 0.027, 0.011, w + 0.21, 0.054, 0.242, black)
  k.box(x, sill - 0.026, -0.264, w, 0.05, 0.323, '#926b48')
  for (let j = 0; j < cards; j++) {
    const u = x + ((j + 0.5) / cards - 0.5) * w
    k.box(u, sill + 0.164, -0.201, 0.195, 0.283, 0.015, '#faf5ec', -0.14)
    k.box(u, sill + 0.026, -0.236, 0.208, 0.052, 0.129, '#615f5e')
    panel(k, u, sill + 0.213, -0.196, 0.132, 0.021, '#50524d')
    k.box(u, head - 0.094, -0.341, 0.059, 0.155, 0.088, black, 0.24)
    panel(k, u, head - 0.156, -0.294, 0.054, 0.037, 'light:#ffe6b0')
  }
}

function front(k: Kit, foot: number, end: Vec2) {
  const gate = opening(0.874, 1.021, 0.032, 1.907, 0.146),
    front = opening(3.701, 3.754, 0.374, 2.166, 0.109),
    door = opening(7.061, 1.452, 0.03, 2.715, 0.232),
    small = opening(9.031, 1.157, 0.313, 2.166, 0.104),
    gallery = opening(11.274, 2.089, 0.289, 1.932, 0.104)
  wall(k, [0, 0], [9.89, 0], [foot, 2.839], white, { holes: [gate, front, door, small] })
  wall(k, [9.89, 0], end, [foot, 2.213], white, { holes: [{ ...gallery, x: gallery.x - 9.89 }] })
  // Half-glazed side gate to the left of the original shop.
  k.box(gate.x, 0.504, -0.118, gate.w, 0.985, 0.08, '#392c21')
  lattice(k, { ...gate, sill: 0.956 }, 4, 5, black, 'glass:#78776c')
  k.box(gate.x + 0.39, 0.817, -0.055, 0.128, 0.035, 0.042, lead)
  display(k, front, 3)
  display(k, small, 1)
  display(k, gallery, 2)
  for (let i = 0; i < 5; i++)
    k.box(
      1.916 + 0.054 * i,
      1.278,
      -0.251 - 0.018 * (i % 2),
      0.054,
      1.695,
      0.045,
      i % 2 ? '#bea377' : '#ccba95'
    )
  lattice(k, door, 1, 1, black, glass)
  panel(k, door.x, 2.336, -0.246, door.w - 0.04, 0.688, 'glass:#345142')
  k.box(door.x, 1.958, -0.163, door.w, 0.112, 0.135, black)
  k.box(door.x, 0.134, -0.169, 0.887, 0.227, 0.117, black)
  k.box(door.x, 0.033, -0.091, 1.052, 0.073, 0.335, 'stone:#a29e91')
  k.box(7.421, 1.032, -0.064, 0.028, 0.343, 0.041, lead)
  for (const s of [-1, 1]) {
    k.box(door.x + s * 0.462, 1.352, -0.166, 0.071, 2.668, 0.121, black)
    k.box(door.x + s * 0.583, 0.177, -0.103, 0.223, 0.349, 0.245, white)
    panel(k, door.x + s * 0.161, 1.705, -0.204, 0.311, 0.078, '#e4ded0')
    panel(k, door.x + s * 0.161, 1.386, -0.204, 0.257, 0.102, '#eee7d8')
  }
  for (const x of posts) k.cyl(x, 1.43, setback, 0.043, 0.043, 3.096, lead, 8)
  k.box(7.132, 3.053, 0.467, 3.307, 0.184, 1.413, '#78736d')
  k.box(7.132, 3.155, 0.484, 3.364, 0.047, 1.432, lead)
  k.box(7.132, 2.959, 0.478, 3.218, 0.047, 1.339, '#d9cab9')
  // The Music Gallery lettering belongs to the right fascia of the same shop.
  k.box(3.689, 2.319, 0.071, 4.201, 0.338, 0.158, black)
  k.box(3.689, 2.543, 0.043, 4.328, 0.103, 0.206, '#b6b0a6')
  k.box(11.889, 2.058, 0.057, 3.464, 0.314, 0.128, black)
  const style = { font: 'Arial,sans-serif', weight: 700, height: 0.79, border: false }
  for (const [word, x, w, c] of [
    ['CAMBRIDGE', 2.676, 1.212, '#e9e8dd'],
    ['PIANOFORTE', 3.999, 1.396, '#81b7d1'],
    ['CENTRE', 5.169, 0.917, '#e9e8dd'],
  ] as const)
    k.sign(x, 2.315, 0.155, w, 0.249, word, 'transparent', c, 0, style)
  k.sign(11.923, 2.044, 0.128, 1.859, 0.257, 'MUSICGALLERY', 'transparent', '#91b7df', 0, style)
}

function house(k: Kit) {
  const pair = [opening(1.603, 0.834, 3.095, 4.436), opening(2.784, 0.834, 3.095, 4.436)]
  wall(k, [1.46, 0], [5.9, 0], [2.839, 4.547], white, {
    holes: pair,
    trim() {
      for (const o of pair) {
        lattice(k, o, 1, 1, black, 'glass:#a4a08b')
        for (let j = -5; j <= 5; j++)
          panel(k, o.x + j * 0.064, 3.767, -0.142, 0.06, 1.218, j % 2 ? '#c3bfa9' : '#b8b29d')
        k.box(o.x, 3.442, -0.113, o.w, 0.093, 0.097, black)
        k.box(o.x, 3.094, -0.026, o.w + 0.037, 0.076, 0.204, black)
        k.box(o.x, 4.431, -0.027, o.w + 0.102, 0.064, 0.201, '#bdb5a9')
      }
    },
  })
  for (const x of [1.46, 5.9]) {
    k.box(x, 3.689, -7.743, 0.035, 1.747, 15.48, white)
    k.cyl(x + (x < 3 ? -0.043 : 0.043), 3.62, -0.174, 0.036, 0.036, 1.673, lead, 6)
  }
  wall(k, [5.9, -15.48], [1.46, -15.48], [2.836, 4.547], white, {
    trim: () => {
      for (const x of [1.204, 3.236]) flush(k, x, 3.199, 0.903, 1.148, 2, 2, black)
    },
  })
  k.at(3.68, 0, -7.74, quarter, () =>
    pitched(k, {
      w: 7.74,
      d: 2.22,
      eaves: 4.547,
      ridge: 6.659,
      wall: white,
      finish: 'slate:#797673',
      over: 0.061,
      verge: 0.011,
      trim: '#f1eee9',
    })
  )
  // The vent below the ridge and wire bracket above the right-hand window.
  k.box(3.68, 5.544, 0.015, 0.201, 0.202, 0.044, '#763c31')
  for (let i = 0; i < 3; i++) panel(k, 3.68, 5.482 + i * 0.06, 0.039, 0.151, 0.027, '#422420')
  k.box(4.763, 4.868, 0.023, 0.056, 0.219, 0.063, lead)
  k.rod(4.763, 4.84, 0, 4.763, 4.84, 0.182, 0.021, black, 5)
}

function shell(k: Kit, ring: Vec2[], foot: number) {
  const step: Vec2 = [13.87, -4.66],
    rear: Vec2 = [13.88, -15.495]
  front(k, foot, ring[0])
  wall(k, ring[0], step, [foot, 2.213], white)
  wall(k, step, rear, [foot, 2.839], white)
  wall(k, rear, ring[1], [foot, 2.735], 'stock:#c9b693')
  wall(k, ring[1], ring[2], [foot, 2.735], 'stock:#c9b693', {
    trim: (w) => {
      k.box(w * 0.5, 1.206, 0.012, 2.804, 2.47, 0.054, 'ribbedMetal:#76746c')
      for (const x of [1.812, w - 1.812]) flush(k, x, 1.48, 1.73, 0.783, 3, 1, '#585550')
    },
  })
  wall(k, ring[2], ring[3], [foot, 2.735], 'stock:#c9b693')
  wall(k, ring[3], ring[4], [foot, 2.839], white)
  wall(k, ring[4], ring[5], [foot, 2.839], white)
  deck(k, [ring[5], [9.89, 0], [9.89, -4.66], step, rear, ring[3], ring[4]], 2.839)
  wall(k, [9.89, 0], [9.89, -4.66], [2.213, 2.839], white)
  wall(k, [9.89, -4.66], step, [2.213, 2.839], white)
  wall(k, rear, ring[3], [2.735, 2.839], white)
  k.box(7.178, 2.907, -1.95, 2.57, 0.158, 3.914, '#7b7b72')
  house(k)
  k.at(11.88, 0, -2.99, quarter, () =>
    pitched(k, {
      w: 2.99,
      d: 1.99,
      eaves: 2.213,
      ridge: 4.104,
      wall: white,
      finish: clay,
      over: 0.081,
      verge: 0.153,
      trim: '#faf8f3',
    })
  )
  k.box(11.879, 3.612, 0.031, 0.209, 0.218, 0.103, '#b7906a')
  panel(k, 11.879, 3.651, 0.085, 0.184, 0.039, '#f3e5bf')
  k.at(10.72, 0, -9.589, quarter, () =>
    pitched(k, {
      w: 5.953,
      d: 3.189,
      eaves: 2.842,
      ridge: 5.19,
      hips: [2.786, 3.424],
      wall: white,
      finish: clay,
      over: 0.035,
    })
  )
  k.at(8.312, 0, -25.51, quarter, () =>
    pitched(k, {
      w: 10.036,
      d: 5.587,
      eaves: 2.735,
      ridge: 4.213,
      wall: 'stock:#c9b693',
      finish: 'ribbedMetal:#858589',
      over: 0.13,
      verge: 0.108,
      trim: lead,
    })
  )
}

// Curved case, soundboard, brass pedals and a lid propped open on the treble side.
function grand(k: Kit) {
  const rim: Vec2[] = [
    [-0.752, 0],
    [0.752, 0],
    [0.752, -0.61],
    [0.681, -0.843],
    [0.392, -1.125],
    [0.253, -1.428],
    [0.107, -1.65],
    [-0.095, -1.78],
    [-0.475, -1.807],
    [-0.675, -1.744],
    [-0.752, -1.588],
  ]
  const brass = 'metal:#c69952'
  const lid = (x: number, z: number, offset: number): Point => [
    -0.752 + 0.92 * (x + 0.752),
    0.969 + 0.4 * (x + 0.752) + offset,
    z,
  ]
  rim.forEach(([x, z], i) => {
    const [u, v] = rim[(i + 1) % rim.length]
    sheet(
      k,
      [
        [x, 0.661, z],
        [u, 0.661, v],
        [u, 0.965, v],
        [x, 0.965, z],
      ],
      black
    )
    k.tri(lid(-0.3, -0.7, 0), lid(x, z, 0), lid(u, v, 0), black)
    sheet(k, [lid(x, z, -0.039), lid(u, v, -0.039), lid(u, v, 0), lid(x, z, 0)], black)
  })
  deck(k, rim, 0.933, '#aa723d')
  k.rod(0.641, 0.935, -0.561, 0.581, 1.507, -0.451, 0.02, brass, 5)
  for (const [x, z] of [
    [-0.666, -0.096],
    [0.666, -0.096],
    [-0.355, -1.654],
  ]) {
    k.cyl(x, 0.358, z, 0.078, 0.041, 0.649, black, 6)
    k.box(x, 0.029, z, 0.086, 0.063, 0.078, brass)
  }
  k.box(0, 0.696, 0.074, 1.498, 0.083, 0.224, black)
  k.box(0, 0.75, 0.088, 1.281, 0.024, 0.198, '#ece6da')
  for (let j = 0; j < 51; j++)
    if (j % 7 !== 1 && j % 7 !== 4) k.box((j - 25) * 0.0245, 0.773, 0.057, 0.013, 0.022, 0.122, black)
  k.box(0, 0.327, -0.133, 0.149, 0.621, 0.088, black)
  for (const x of [-0.054, 0, 0.054]) k.box(x, 0.057, -0.023, 0.037, 0.031, 0.152, brass)
}

function showroom(k: Kit) {
  k.at(5.68, 0.059, -0.126, 0, () => lining(k, 8.362, 2.712, 7.626, '#917662', '#81583c'))
  k.at(11.867, 0.059, -0.12, 0, () => lining(k, 3.942, 2.109, 5.897, '#9c8265', '#79513c'))
  k.at(3.628, 0.061, -1.412, -0.31, () => grand(k))
  for (const [x, z, yaw] of [
    [1.975, -2.069, quarter],
    [3.649, -5.87, -0.219],
    [5.603, -4.141, 0.147],
    [8.986, -1.712, 0.152],
    [11.28, -1.674, -0.095],
  ])
    k.at(x, 0.061, z, yaw, () => uprightPiano(k))
  k.at(7.963, 0.06, -5.743, 0, () => counter(k, 2.201, '#754934', black))
  k.at(11.969, 0.06, -5.711, 0, () =>
    shelves(k, 3.395, '#8b623d', ['#dad2bb', '#976040', '#597386', '#4a4141', '#d2b464'])
  )
}

export default {
  id: 'w127965053',
  name: 'Cambridge Pianoforte Centre',
  aliases: ['Cambridge Pianoforte', '10–12 Kings Hedges Road'],
  view: [1858.2, -2677.345, 1864.91, -2683.785, 2.76],
  eaves: 4.547,
  roofRise: 2.112,
  wall: white,
  roof: 'slate:#797673',
  mass(k, site) {
    if (site.points.length !== 6) return false
    fronted(k, site, 5, (ring, foot) => {
      shell(k, ring, foot)
      showroom(k)
    })
    return true
  },
} satisfies BuildingDetail
