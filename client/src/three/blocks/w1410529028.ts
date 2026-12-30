import { masonry, opening } from './botolphMasonry'
import { counter, lining } from './displayJoinery'
import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { plainSash } from './sashWindow'
import {
  both,
  ivory,
  brass,
  display,
  gauged,
  iron,
  lights,
  plant,
  roundHead,
  shopDoor,
  sill,
  stack,
  step,
  tiledRoof,
} from './peasHillFronts'
import type { BuildingDetail, Elevation } from './types'

// No. 7 abuts the new oak Arts Theatre entrance on the right.
// https://historicengland.org.uk/listing/the-list/list-entry/1068562
// https://ratings.food.gov.uk/business/1867935
const id = 'w1410529028'
const red = 'brick:#d2d4cd'
const chalk = 'portland:#e3d8be'
const black = '#43454b'
const tile = 'slate:#ac9185'

function ridges(k: Kit, w: number, h: number) {
  // No. 7 is also covered by the Spalding Hostel roof grid. Build the two
  // intersecting ridges explicitly to avoid drawing the same survey twice.
  tiledRoof(
    k,
    [
      [
        [-w / 2, h, 0],
        [w / 2, h, 0],
      ],
      [
        [-3.653, 12.458, -3.841],
        [3.658, 12.458, -3.841],
      ],
      [
        [-3.676, h, -6.722],
        [3.704, h, -6.722],
      ],
    ],
    tile,
    red
  )
  k.box(0, 12.442, -3.841, w, 0.113, 0.153, '#87685c')
  // The narrower return runs at right angles along the south party wall.
  k.at(-3.655, 0, -13.964, -Math.PI / 2, () => {
    tiledRoof(
      k,
      [
        [
          [-9.883, h, 0],
          [10.08, h, 0],
        ],
        [
          [-9.883, 12.486, -2.186],
          [10.08, 12.486, -2.186],
        ],
        [
          [-9.883, h, -5.632],
          [10.08, h, -5.632],
        ],
      ],
      tile,
      red
    )
  })
}

function shop(k: Kit, face: Elevation) {
  const w = face.w
  const door = -0.532
  const level = step(k, id, face, door, 1.061)
  const bays = [
    [-2.266, 2.092],
    [1.046, 1.714],
  ]
  k.at(0, 0, 0.052, 0, () =>
    masonry(
      k,
      w,
      -0.66,
      3.607,
      black,
      [
        ...bays.map(([x, width]) => opening(x, width, 0.388, 2.558, 0.074)),
        opening(door, 1.042, level, 2.411, 0.074),
      ],
      black
    )
  )
  k.at(-0.716, level, 0.016, 0, () => nursery(k, 3.05 - level))
  // The side passage is closed by blue boarded joinery, separate from the shop door.
  const gate = 2.767,
    radius = 0.513
  const floor = step(k, id, face, gate, 1.158)
  k.box(gate, (2.266 + floor) / 2, 0.085, 1.027, 2.266 - floor, 0.073, '#334960')
  roundHead(k, gate, 2.266, radius, 0.409, 0.124, '#334960', '#161f28')
  for (let j = -5; j <= 5; j++) {
    const top = 2.266 + 0.409 * Math.sqrt(1 - (j / 5.56) ** 2)
    panel(k, gate + j * 0.092, (top + floor) / 2, 0.134, 0.012, top - floor, '#0b1620')
  }
  k.box(gate, 2.158, 0.142, 1.09, 0.089, 0.076, '#1f3244')
  k.box(gate + 0.392, 1.18 + floor, 0.157, 0.039, 0.129, 0.047, brass)

  for (const x of [-3.452, -1.075, 0.007, 2.075, 3.421]) {
    k.box(x, 1.44, 0.107, 0.155, 3.07, 0.203, black)
    k.box(x, 0.15, 0.111, 0.198, 0.472, 0.234, iron)
    k.box(x, 2.905, 0.155, 0.208, 0.116, 0.147, iron)
  }
  shopDoor(k, door, 1.042, level, 2.411, black, 1, true)
  roundHead(k, door, 2.405, 0.444, 0.461, 0.145, '#34363b', '#13171c')
  k.cyl(door, 2.679, 0.169, 0.182, 0.182, 0.046, '#ddcfb5', 20, Math.PI / 2)
  k.box(door, 2.679, 0.199, 0.014, 0.174, 0.012, black)
  for (const s of both)
    k.box(door + s * 0.034, 2.701 + s * 0.029, 0.201, 0.033, 0.085, 0.012, '#435241', 0, 0, -s * 0.717)

  for (const [x, width] of bays) {
    display(k, x, 0.388, width, 2.17, black, 1, true)
    k.box(x, 0.212, 0.083, width + 0.049, 0.155, 0.143, iron)
    // Pots sit on two shallow shelves. Light fittings hang over the taller plants.
    k.box(x + 0.186, 0.972, 0.116, width * 0.616, 0.055, 0.103, '#986b46')
    for (let j = 0; j < 5; j++)
      plant(
        k,
        x + (j - 2) * width * 0.185,
        0.433,
        [1.32, 0.768, 1.003, 1.229, 0.8][j],
        j % 2 ? '#c59474' : '#c6b997'
      )
    for (const s of both) {
      plant(k, x + 0.172 + s * 0.253, 1, 1.14 + s * 0.323, s > 0 ? '#ad7b60' : '#e8dbc8')
      k.box(x + s * 0.441, 2.292, 0.106, 0.011, 0.493, 0.011, iron)
      k.cyl(x + s * 0.441, 2.049, 0.111, 0.042, 0.067, 0.083, '!#fce1b0', 7)
    }
  }
  for (const [y, h, d] of [
    [3.113, 0.124, 0.254],
    [3.449, 0.42, 0.193],
    [3.66, 0.094, 0.369],
    [3.746, 0.078, 0.456],
  ])
    k.box(0, y, d / 2 - 0.022, w, h, d, black)
  k.sign(-2.254, 2.805, 0.133, 2.142, 0.257, 'The Shopkeeper’s Daughter', 'transparent', '#f8f0de', 0, {
    font: 'Georgia',
    weight: 700,
    border: false,
  })
  k.sign(1.054, 2.805, 0.133, 1.736, 0.216, 'Plants   Coffee   Lifestyle', 'transparent', '#f0eadd', 0, {
    font: 'Arial',
    weight: 700,
    border: false,
  })
}

// Aisle between the plant stands, with a coffee station across the back.
function nursery(k: Kit, height: number) {
  const oak = 'weatheredOak:#ae7951'
  lining(k, 5.47, height, 4.85, '#dcd2b7', 'weatheredOak:#78513a')
  k.at(0.55, 0, -3.39, 0, () => counter(k, 2.76, '#466256', oak))
  k.box(0.32, 1.693, -4.731, 3.465, 1.383, 0.111, '#34554a')
  for (const y of [1.245, 1.828]) {
    k.box(0.32, y, -4.538, 3.449, 0.065, 0.325, oak)
    for (let i = -4; i <= 4; i++) {
      const x = 0.32 + i * 0.337
      if (i % 3) {
        k.box(x, y + 0.187, -4.543, 0.246, 0.309, 0.148, i % 2 ? '#b78b55' : '#976549')
        k.box(x, y + 0.358, -4.543, 0.261, 0.035, 0.074, ivory)
        panel(k, x, y + 0.203, -4.461, 0.12, 0.111, ivory)
      } else k.cyl(x, y + 0.162, -4.543, 0.117, 0.084, 0.257, '#ba6d42', 8)
    }
  }
  k.box(-0.03, 1.16, -3.47, 0.79, 0.443, 0.414, 'metal:#c3bab0')
  k.box(-0.03, 1.14, -3.255, 0.65, 0.23, 0.038, '#312f2c')
  for (const s of both) {
    k.cyl(-0.03 + s * 0.166, 1.003, -3.213, 0.052, 0.039, 0.114, '#f6eee4', 8)
    k.at(2.47 * s, 0, -2.16, (-s * Math.PI) / 2, () => {
      for (const x of [-1.286, 1.286]) k.box(x, 1.17, 0, 0.057, 2.34, 0.312, oak)
      for (let j = 0; j < 3; j++) {
        const y = 0.29 + 0.728 * j
        k.box(0, y, 0, 2.57, 0.047, 0.394, oak)
        for (let i = -2; i <= 2; i++)
          plant(k, i * 0.47, y + 0.024, 0.91 + ((i + 3 + j) % 3) * 0.154, i % 2 ? '#ad6a47' : '#e7d4a9')
      }
    })
    const x = s * 1.367
    k.box(x, 0.41, -1.091, 0.97, 0.82, 0.76, '#b9946a')
    k.box(x, 0.852, -1.091, 1.078, 0.065, 0.86, oak)
    k.at(x, 0, -1.213, 0, () => {
      for (const t of both) plant(k, t * 0.238, 0.885, 1.52 + t * s * 0.26, t < 0 ? '#b66743' : '#7f9a8a')
    })
    k.cyl(x, height - 0.399, -1.14, 0.009, 0.009, 0.799, iron, 5)
    k.cyl(x, height - 0.887, -1.14, 0.085, 0.204, 0.192, '#b98352', 10)
    k.ball(x, height - 0.99, -1.14, 0.063, 0.06, 0.063, '!#ffe1af')
  }
}

export default {
  id,
  name: 'The Shopkeeper’s Daughter',
  shopOpenings: [{ from: [94.52, -26.86], to: [92.99, -33.93], span: [0.032, 0.778], head: 2.6 }],
  aliases: ['7 Peas Hill'],
  view: [103.705, -32.548, 93.696, -30.382, 4.79],
  wall: red,
  roof: tile,
  roofRise: 0,
  facade(k, face) {
    const { x, w, h } = face
    if (x < 71) {
      // This wall is also the edge of the hostel polygon. Its automatic
      // openings are suppressed because the two maps share an edge.
      for (const u of [-1.97, 0.018, 2.061])
        for (const y of [1.78, 5.072, 8.053]) {
          plainSash(k, u, y, 0.013, 1.042, y > 7 ? 1.222 : 1.583)
          sill(k, u, y - (y > 7 ? 0.611 : 0.792), 1.042, chalk)
        }
      k.box(0, h - 0.156, 0.064, w, 0.186, 0.214, iron)
      k.cyl(-3.25, h / 2, 0.09, 0.051, 0.051, h, iron, 8)
      return true
    }
    if (x < 93) return true
    // The cut hostel shell shares this wall. Keep a single visible coat
    // ahead of the coincident upper backing and behind the gauged arches.
    panel(k, 0, (h + 3.6) / 2, 0.005, w, h - 3.6, red)
    ridges(k, w, h)
    shop(k, face)
    // Rust-red brickwork with paired brackets under every sash.
    for (const [base, height, rows] of [
      [4.273, 1.922, 6],
      [7.294, 1.554, 4],
    ]) {
      for (const u of [-2.409, -0.809, 0.741, 2.299]) {
        lights(k, u, base + height / 2, 0.902, height, 3, rows)
        sill(k, u, base, 0.902, chalk)
        gauged(k, u, base + height, 0.902, '#9f5440', '#c89e82')
        for (const s of both) k.box(u + s * 0.398, base - 0.263, 0.061, 0.144, 0.261, 0.163, chalk)
      }
    }
    for (const [y, d, t] of [
      [9.417, 0.139, 0.079],
      [9.593, 0.099, 0.281],
      [9.756, 0.252, 0.106],
      [h, 0.167, 0.083],
    ])
      k.box(0, y, d / 2 - 0.032, w, t, d, chalk)
    for (const s of both) {
      const pipe = s * (w / 2 - 0.082)
      k.cyl(pipe, 6.649, 0.135, 0.044, 0.044, 5.782, iron, 8)
      for (const y of [4.689, 7.518, 9.289]) k.box(pipe, y, 0.095, 0.154, 0.048, 0.201, iron)
      stack(k, s * 3.07, -2.889, h, 12.628, s < 0 ? 'brick:#c48067' : 'brick:#b07f68')
    }
    return true
  },
} satisfies BuildingDetail
