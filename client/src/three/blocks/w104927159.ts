import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { boards, bow, casement, frame, gableMark, iron, porch, white } from '../regional/hickorysFront'
import { pubBar, pubSnug } from '../regional/kiteTaprooms'
import { pitched, sheet } from '../regional/placeParts'
import { deck, flush, fronted, lattice, wall } from '../regional/regentShopParts'
import { opening, panel } from './botolphMasonry'
import { bistro } from './displayJoinery'
import { pendant } from './millRoadTaprooms'
import type { BuildingDetail } from './types'

// Hickory's, 205 Milton Road. CAMRA street and terrace views, October 2026.
// https://camra.org.uk/pubs/hickorys-smokehouse-cambridge-131220
// The operator shows the two timber dining rooms and the bar beside the bay.
// https://hickorys.co.uk/venue/cambridge/
const clay = 'plainClay:#704d3b',
  oak = '#804a32',
  eaves = 5.972,
  wing = 3.358,
  turn = Math.PI / 2
const west = 10.807,
  east = 23.091,
  porchX = 27.026

function downpipe(k: Kit, x: number, z: number, h: number) {
  k.cyl(x, h / 2, z, 0.058, 0.061, h, iron, 7)
  for (const y of [0.395, 1.845, h - 0.386]) k.cyl(x, y, z, 0.076, 0.076, 0.071, iron, 7)
  k.box(x, h - 0.18, z, 0.189, 0.221, 0.167, iron)
}

function frontage(k: Kit, r: Vec2[], base: number) {
  const panes = [3.473, 8.624, 12.268].map((x, i) => opening(x, i ? 1.702 : 2.468, 0.834, 2.497, 0.11))
  boards(k, r[4], r[5], base, wing, panes)
  boards(k, r[5], r[6], base, wing, [])
  downpipe(k, 14.154, -3.133, wing)
  const porchDoor = opening(2.982, 1.571, 0.148, 2.269, 0.104)
  const lower = [opening(0.873, 1.158, 0.871, 2.341), porchDoor, opening(5.044, 1.181, 0.877, 2.346)]
  const upper = opening(2.976, 3.223, 4.024, 5.665, 0.102)
  wall(k, r[6], r[7], [base, eaves], white, {
    holes: [...lower, upper],
    trim() {
      for (const o of lower) casement(k, o, 2, true)
      casement(k, upper, 6)
      k.box(2.982, 0.059, 0.312, 1.866, 0.206, 0.852, 'brick:#845239')
      k.box(2.982, 0.148, 0.147, 1.817, 0.059, 0.55, 'stone:#a49684')
    },
  })
  wall(k, r[7], r[8], [base, eaves], white)
  downpipe(k, 14.224, -5.018, eaves)
  downpipe(k, 19.806, -4.971, eaves)
  // The bow of the left wing is only visible above the dining extension.
  wall(k, [7.57, -4.316], [14.043, -4.316], [wing, eaves], white, {
    holes: [opening(west - 7.57, 3.14, 3.744, 5.794)],
  })
  wall(k, [14.043, -4.316], r[6], [wing, eaves], white)
  k.at(west, 0, -4.316, 0, () => bow(k, false))
  const start: Vec2 = [19.98, -4.32],
    centre = 23.458
  wall(k, start, [porchX - 1.484, -4.32], [base, wing], white, {
    holes: [opening(centre - start[0], 3.14, 0.875, 2.773)],
  })
  wall(k, start, r[9], [wing, eaves], white, { holes: [opening(centre - start[0], 3.14, 3.744, 5.794)] })
  wall(k, [porchX - 1.484, -4.32], [r[9][0], -4.32], [2.482, wing], white)
  k.at(centre, 0, -4.32, 0, () => bow(k, true))
  downpipe(k, 21.641, -4.218, eaves)
  k.at(east, 0, -4.31, 0, () => gableMark(k))
  for (const [x, w] of [
    [20.931, 1.888],
    [25.292, 0.513],
  ]) {
    k.box(x, 0.418, -4.283, w, 0.835, 0.089, 'paintedStock:#e8e2db')
    k.box(x, 0.109, -4.219, w, 0.215, 0.132, frame)
  }
  const datum = k.scope === 'building' ? 0 : (k.ground(...r[4]) + k.ground(...r[5])) / 2
  k.at(porchX, 0, -2.473, 0, () => porch(k, datum))
}

function returnWing(k: Kit, r: Vec2[], base: number) {
  // The short hipped return is east of the older mapped footprint.
  const front = -6.951,
    back = -13.58,
    outer = 28.867,
    h = 5.568
  const w = outer - r[9][0],
    high = opening(w / 2, 1.078, 3.957, 5.254)
  wall(k, r[9], [r[9][0], front], [2.481, eaves], white)
  wall(k, [r[9][0], front], [outer, front], [2.45, h], white, {
    holes: [high],
    trim: () => casement(k, high, 1),
  })
  wall(k, [porchX - 1.484, front], [outer, front], [base, 2.451], white, {
    holes: [opening(1.484, 1.728, 0.145, 2.341)],
    trim() {
      lattice(k, opening(1.484, 1.728, 0.145, 2.341), 2, 1, frame, 'plateGlass:#ac9c7a')
      // Short timber returns around the inner doors of the lobby.
      for (const x of [0.313, 2.655]) {
        k.box(x, 1.297, 0.019, 0.608, 2.324, 0.073, 'weatheredOak:#916d59')
        k.box(x, 1.548, 0.087, 0.443, 0.669, 0.063, oak)
        panel(k, x, 1.548, 0.125, 0.374, 0.599, '#dfcda9')
        panel(k, x, 1.733, 0.13, 0.286, 0.094, '#913e2b')
        for (let i = 0; i < 5; i++) panel(k, x, 1.616 - 0.061 * i, 0.13, 0.224, 0.011, '#664632')
      }
    },
  })
  wall(k, [outer, front], [outer, back], [base, h], white, {
    trim() {
      for (const x of [1.564, 4.829]) flush(k, x, 3.97, 1.242, 1.244, 1, 2, frame)
      k.box(3.311, 0.349, 0.031, 6.636, 0.891, 0.099, 'paintedStock:#e1d9cf')
      k.box(3.311, 0.077, 0.067, 6.638, 0.218, 0.135, frame)
    },
  })
  wall(k, [outer, back], [r[9][0], back], [base, h], white)
  wall(k, [r[9][0], front], [r[9][0], back], [h, eaves], white)
  wall(k, [r[9][0], back], r[10], [base, eaves], white)
  downpipe(k, 28.889, front + 0.086, h)
  downpipe(k, 26.337, front + 0.112, eaves)
  k.at(26.331, 0, (front + back) / 2, turn, () =>
    pitched(k, {
      w: (front - back) / 2,
      d: 2.536,
      eaves: h,
      ridge: 6.446,
      finish: clay,
      wall: white,
      hips: [2.34, 2.39],
      over: 0.168,
      trim: frame,
    })
  )
  for (const y of [0.128, 2.485])
    deck(
      k,
      [
        [25.542, -2.473],
        [28.51, -2.473],
        [28.51, front],
        [25.542, front],
      ],
      y,
      y < 1 ? '#886145' : '#e4cba2'
    )
  deck(
    k,
    [
      [26.18, front],
      [outer, front],
      [outer, back],
      [26.18, back],
    ],
    0.127,
    '#795437'
  )
}

function returns(k: Kit, r: Vec2[], base: number) {
  for (const i of [0, 1, 2, 3, 10, 11, 12, 13, 14, 15, 16, 17]) {
    const p = r[i],
      q = r[(i + 1) % r.length]
    const high = [10, 11, 12, 13, 14].includes(i) ? eaves : wing
    wall(k, p, q, [base, high], white, {
      trim(w) {
        if (w > 3.1)
          for (let j = 0; j < Math.floor(w / 3.1); j++) {
            const x = (w * (j + 0.5)) / Math.floor(w / 3.1)
            flush(k, x, 0.94, 1.347, 1.391, 2, 2, frame)
            if (high > wing) flush(k, x, 3.873, 1.419, 1.41, 2, 2, frame)
          }
        k.box(w / 2, 0.108, 0.02, w, 0.248, 0.114, frame)
      },
    })
  }
  wall(k, r[15], [7.57, -4.316], [wing, eaves], white, {
    trim() {
      for (const x of [3.119, 6.418, 10.469]) flush(k, x, 3.922, 1.515, 1.537, 3, 2, frame)
    },
  })
  // A single-storey flat roof extends around two sides of the west wing.
  deck(k, r, wing - 0.018, 'matte:#555451')
}

function roofs(k: Kit) {
  for (const [x, d, ridge] of [
    [west, 3.247, 9.231],
    [east, 3.117, 9.299],
  ])
    k.at(x, 0, -11.128, turn, () =>
      pitched(k, {
        w: 6.814,
        d,
        eaves,
        ridge,
        finish: clay,
        wall: white,
        over: 0.104,
        verge: 0.088,
        trim: frame,
      })
    )
  k.at((east + west) / 2, 0, -8.797, 0, () =>
    pitched(k, {
      w: (east - west) / 2,
      d: 3.63,
      eaves,
      ridge: 9.054,
      finish: clay,
      wall: white,
      over: 0.174,
      verge: 0.059,
      trim: iron,
    })
  )
  // The flush, dark dormer occupies most of the middle slope.
  k.at(16.997, 0, -6.247, 0, () => {
    k.box(0, 7.761, -0.961, 3.258, 1.744, 1.932, frame)
    k.box(0, 8.583, -0.998, 3.448, 0.132, 2.279, iron)
    k.box(0, 6.99, -0.273, 3.343, 0.091, 0.689, iron)
    lattice(k, opening(0, 3.122, 7.071, 8.473, -0.022), 6, 1, frame, 'glass:#414853')
    panel(k, 0, 8.149, 0.089, 3.043, 0.041, iron)
  })
  for (const [x, z, height, w] of [
    [25.866, -8.978, 10.632, 0.714],
    [24.897, -14.742, 8.922, 0.591],
    [9.36, -13.776, 8.496, 0.617],
  ]) {
    k.box(x, (height + 5.044) / 2, z, w, height - 5.044, w + 0.057, white)
    k.box(x, height - 0.082, z, w + 0.175, 0.243, w + 0.19, 'brick:#754632')
    k.box(x, height + 0.062, z, w + 0.263, 0.094, w + 0.288, iron)
    k.cyl(x, height + 0.174, z, 0.142, 0.164, 0.208, '#966046', 8)
  }
}

function dining(k: Kit) {
  for (const x of [1.527, 3.757, 5.987, 8.217, 10.447, 12.677]) {
    k.at(x, 0.132, -2.672, 0, () => pubSnug(k, '#89392d'))
    k.box(x, 0.911, -2.342, 0.466, 0.014, 0.299, '#e6cfac')
    k.box(x - 0.327, 1.036, -2.29, 0.192, 0.284, 0.038, '#903a33')
    k.box(x, 1.614, -3.436, 2.24, 2.932, 0.14, 'weatheredOak:#ba966b')
    k.box(x, 2.208, -3.338, 0.701, 0.823, 0.082, oak)
    panel(k, x, 2.208, -3.282, 0.606, 0.726, '#dfbc83')
    panel(k, x, 2.208, -3.271, 0.517, 0.648, x < 7 ? '#83614a' : '#657654')
    pendant(k, x, -2.21, 3.104, 'metal:#8f623d', 0.916)
  }
  for (const x of [3.453, 7.929, 12.427]) k.at(x, 0.132, -1.022, 0, () => bistro(k, oak, '#784735'))
  k.box(7.119, 2.984, -1.131, 14.373, 0.193, 0.218, oak)
}

function rooms(k: Kit, r: Vec2[]) {
  deck(k, r, 0.129, '#95613b')
  deck(k, r, 3.115, '#d7b88f')
  dining(k)
  for (const x of [14.954, 18.852, 22.69, 25.337]) k.box(x, 2.978, -8.396, 0.221, 0.259, 6.681, '#61412e')
  for (const z of [-5.809, -8.586, -11.245]) k.box(20.378, 2.92, z, 11.534, 0.226, 0.187, '#61412e')
  for (const x of [15.184, 18.683, 21.961, 24.316])
    k.at(x, 0.13, -6.398, 0.163, () => bistro(k, oak, '#594030'))
  k.box(20.041, 1.59, -11.901, 12.297, 3.054, 0.172, 'brick:#87513b')
  k.box(13.853, 1.577, -7.631, 0.269, 3.061, 8.579, '#bc9266')
  k.at(22.156, 0.129, -9.784, 0, () => pubBar(k, 5.566, '#a9683b', 6))
  for (let i = 0; i < 35; i++) panel(k, 19.481 + i * 0.158, 0.593, -9.441, 0.014, 0.93, '#603626')
  for (const x of [19.833, 21.007, 22.181, 23.355, 24.529]) {
    for (const s of [-1, 1])
      for (const z of [-9.051, -8.682]) k.box(x + s * 0.19, 0.525, z, 0.052, 0.821, 0.05, oak)
    k.box(x, 0.929, -8.863, 0.482, 0.094, 0.468, '#3d3531')
    k.box(x, 1.185, -8.657, 0.442, 0.444, 0.084, '#43302a')
  }
  for (const x of [16.912, 19.787, 22.008, 24.26]) pendant(k, x, -7.683, 3.097, 'metal:#a57345', 0.518)
  for (const x of [16.176, 18.401]) k.at(x, 0.13, -10.772, 0, () => pubSnug(k, '#765342'))
  for (let i = 0; i < 26; i++) {
    const z = -5.211 - 0.236 * i
    sheet(
      k,
      [
        [14.168, 0.131, z],
        [14.168, 0.131, z - 0.231],
        [26.109, 0.131, z - 0.231],
        [26.109, 0.131, z],
      ],
      'weatheredOak:' + (i % 3 ? '#985f38' : '#9f6b43')
    )
  }
}

export default {
  id: 'w104927159',
  name: "Hickory's Smokehouse",
  aliases: ['Milton Arms', '205 Milton Road'],
  view: [1316.898, -2088.046, 1306.456, -2089.844, 4.117],
  wall: white,
  roof: clay,
  eaves,
  roofRise: 3.327,
  mass(k, site) {
    if (site.points.length !== 18) return false
    fronted(k, site, 4, (ring, base) => {
      frontage(k, ring, base)
      returnWing(k, ring, base)
      returns(k, ring, base)
      roofs(k)
      rooms(k, ring)
    })
    return true
  },
} satisfies BuildingDetail
