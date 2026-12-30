import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  apron,
  black,
  casements,
  cut,
  downpipe,
  frontage,
  leaves,
  onWall,
  plane,
  rake,
  reveal,
  ring,
  type Hole,
} from '../regional/tenisonMasonry'
import { counter, shelves } from './displayJoinery'
import { cornerRoom } from './petersfieldBars'
import { displayCase, mannequin } from './shopDisplays'
import type { BuildingDetail } from './types'

// Sally Ann’s, the Salvation Army shop at 5 Tenison Road. It opened in
// February 2019 in a former furniture showroom. The two-storey shop has its
// ridge along the street and a gable to the yard. Behind it is one storey
// under pale metal sheeting, with the shop entrance on the yard side.
// https://capturingcambridge.org/petersfield/tenison-road/tenison-road-salvation-army-hall-site/
// https://www.geograph.org.uk/photo/4816102
// https://commons.wikimedia.org/wiki/File:Salvation_Army_church_in_Tenison_Road_-_geograph.org.uk_-_6309235.jpg
// https://www.salvationarmy.org.uk/news/cambridge-salvation-army-opens-new-charity-shop-next-its-church-and-community-centre
//
// Heights and depths are scaled from the 2020 oblique photograph. The rear
// range behind the first bay and all of its south side are estimates.
const paint = 'paintedStock:#f1eee6',
  navy = '#232c49',
  blue = '#3c5f8f',
  scarlet = '#b3202e',
  slate = 'slate:#a8a19f',
  sheeting = 'metal:#c3c6c4'
const w = 5.35,
  half = w / 2,
  deep = 4.7,
  eaves = 4.25,
  ridge = 6.05,
  length = 16.42
const low = 3.35,
  top = 4.5
const both = [-1, 1]

// The shield is a plain painted shape with three lines of lettering.
function shield(k: Kit, x: number, y: number, scale: number) {
  const side: Vec2[] = [
    [0, 0.86],
    [0.16, 0.77],
    [0.36, 0.735],
    [0.58, 0.77],
    [0.8, 0.84],
    [0.765, 0.6],
    [0.775, 0.3],
    [0.8, -0.06],
    [0.77, -0.3],
    [0.64, -0.53],
    [0.4, -0.71],
    [0, -0.86],
  ]
  const outline = (s: number): Vec2[] => [
    ...side.map(([u, v]): Vec2 => [x + u * s * scale, y + v * s * scale]),
    ...side
      .slice(1, -1)
      .reverse()
      .map(([u, v]): Vec2 => [x - u * s * scale, y + v * s * scale]),
  ]
  cut(k, outline(1.05), [], scarlet, 0.012)
  cut(k, outline(1), [], '#f6f2ec', 0.018)
  cut(k, outline(0.95), [], scarlet, 0.024)
  if (scale < 0.5) return
  const style = {
    font: "'Trebuchet MS','Gill Sans',Arial,sans-serif",
    weight: 600,
    height: 0.92,
    border: false,
  }
  for (const [text, u, v, wide] of [
    ['THE', -0.2, 0.42, 0.55],
    ['SALVATION', 0.02, -0.02, 1.32],
    ['ARMY', 0.2, -0.42, 0.78],
  ] as const) {
    // Step each line up to the right like the painted original.
    k.sign(x + u * scale, y + v * scale, 0.034, wide * scale, 0.36 * scale, text, 'transparent', '#f8f4ee', 0, {
      ...style,
      pixelsPerMetre: 300,
    })
  }
}

function shopfront(k: Kit, base: number, floor: number) {
  const window: Hole = { x: 0.02, w: 4.62, sill: 0.56 + floor, head: 2.58 }
  cut(
    k,
    [
      [-half, base],
      [half, base],
      [half, eaves],
      [-half, eaves],
    ],
    [ring(window)],
    paint
  )
  reveal(k, ring(window), 0, -0.3, blue)
  k.at(0.02, floor + 0.2, -0.33, 0, () => {
    // In the 2019 view a single blue mullion separates hanging coats
    // from a claret dress and donated lamps. The individual items vary.
    for (const s of both) k.at(s * 1.155, 0, 0, 0, () => displayCase(k, 2.31, 2.38 - floor, blue, 'clear', 5))
    k.box(0, 0.17, -0.18, 4.44, 0.47, 0.57, '#d6ba97')
    k.box(0, 0.388, 0.117, 4.43, 0.05, 0.049, '#986443')
    k.at(-1.48, -0.13, -0.799, 0, () => clothes(k, 1.42))
    k.at(0, 0, -0.46, 0, () => {
      mannequin(k, -0.49, '#394551', false, 0.41)
      mannequin(k, 0.616, '#8a304e', true, 0.41)
    })
    // The felt hat sits just below the head of the window.
    k.cyl(0.636, 2.106, -0.244, 0.18, 0.18, 0.024, '#74203e', 12)
    k.cyl(0.636, 2.168, -0.244, 0.105, 0.122, 0.105, '#8a304e', 10)
    k.cyl(0.636, 2.137, -0.244, 0.124, 0.124, 0.032, navy, 10)
    for (const [x, y] of [
      [1.34, 0.41],
      [1.966, 0.704],
    ]) {
      if (y > 0.41) k.box(x, 0.555, -0.171, 0.424, 0.296, 0.39, '#e2d9be')
      k.cyl(x, y + 0.027, -0.18, 0.094, 0.132, 0.054, navy, 10)
      k.ball(x, y + 0.143, -0.18, 0.084, 0.152, 0.084, '#6e8c88')
      k.cyl(x, y + 0.304, -0.18, 0.021, 0.021, 0.166, 'metal:#c69a54', 7)
      k.cyl(x, y + 0.427, -0.18, 0.156, 0.21, 0.244, '#f0dab1', 10)
      k.cyl(x, y + 0.31, -0.18, 0.205, 0.211, 0.025, '#a1845b', 10)
    }
    for (const [i, c] of [navy, '#8d3333', '#789888', '#d6a868'].entries()) {
      k.at(-1.944, 0.433 + i * 0.056, -0.143, i * 0.051, () => {
        k.box(0, 0, 0, 0.379, 0.054, 0.257, c)
        k.box(0, 0, 0.13, 0.162, 0.016, 0.009, '#f4ddaf')
      })
    }
    for (const [x, tint] of [
      [-1.351, '#995531'],
      [-0.935, '#49565b'],
      [1.626, '#793a35'],
    ] as const) {
      k.box(x, 0.519, 0.007, 0.318, 0.22, 0.144, tint)
      k.box(x, 0.559, 0.083, 0.252, 0.115, 0.016, tint)
      k.box(x, 0.508, 0.098, 0.054, 0.032, 0.018, 'metal:#c69a54')
      for (const s of both) k.rod(x + s * 0.096, 0.613, 0.024, x + s * 0.059, 0.729, 0.024, 0.015, tint, 5)
      k.box(x, 0.733, 0.024, 0.13, 0.029, 0.029, tint)
    }
  })
  for (const s of both) k.box(s * 2.46, (2.62 + base) / 2, 0.03, 0.3, 2.62 - base, 0.12, blue)
  k.box(0.02, 0.53 + floor, 0.05, 4.7, 0.09, 0.2, blue)
  k.box(0, 0.09 + base / 2, 0.015, 4.62, 0.18 - base, 0.05, '#d5d1c8')
  // Fascia, blind box and a weathered lead hood above it.
  k.box(0, 2.84, 0.07, w, 0.5, 0.2, navy)
  k.box(0, 3.1, 0.12, w + 0.06, 0.06, 0.32, blue)
  plane(
    k,
    [
      [-half - 0.05, 3.13, 0.3],
      [half + 0.05, 3.13, 0.3],
      [half + 0.05, 3.28, 0],
      [-half - 0.05, 3.28, 0],
    ],
    'metal:#84857f'
  )
  k.sign(0, 2.84, 0.176, 2.1, 0.32, 'SALLY ANN’S', 'transparent', '#efedf2', 0, {
    font: "'Trebuchet MS','Gill Sans',Arial,sans-serif",
    weight: 500,
    height: 0.72,
    border: false,
    pixelsPerMetre: 260,
  })
  for (const s of both) k.at(s * 2.3, 2.84, 0.172, 0, () => shield(k, 0, 0, 0.2))
  k.box(0, eaves - 0.06, 0.11, w + 0.1, 0.1, 0.12, black)
  k.box(0, eaves - 0.16, 0.03, w, 0.1, 0.08, '#dcd8ce')
}

// Second-hand coats in mixed sizes. Offset the sleeves and leave
// space between the hanging hems and the folded woollens.
function clothes(k: Kit, width: number) {
  const metal = 'metal:#939497'
  const tints = ['#802d38', '#547584', '#dfb782', navy, '#99a997', '#bc764b', '#e8d3ba']
  for (const s of both) {
    k.box(s * (width / 2 - 0.03), 0.94, 0, 0.044, 1.88, 0.044, metal)
    k.box(s * (width / 2 - 0.03), 0.025, 0, 0.08, 0.05, 0.6, metal)
  }
  k.box(0, 1.86, 0, width, 0.043, 0.04, metal)
  const n = Math.floor(width / 0.22)
  for (let i = 0; i < n; i++) {
    const x = ((i + 0.5 - n / 2) * (width - 0.24)) / n,
      tint = tints[i % tints.length],
      h = 0.7 + (i % 4) * 0.095
    k.box(x, 1.765, 0, 0.019, 0.18, 0.019, metal)
    k.box(x, 1.69 - h / 2, 0, 0.145, h, 0.4, tint, 0, ((i % 3) - 1) * 0.07)
    k.box(x, 1.42, 0.212, 0.115, 0.49, 0.088, tint, -0.12)
    if (i % 3 === 0) k.box(x, 1.52, 0.26, 0.071, 0.094, 0.01, '#f7eacf')
  }
  k.box(0, 0.25, 0, width - 0.1, 0.08, 0.47, '#8a6c46')
  for (const x of [-0.29, 0, 0.29])
    for (let j = 0; j < 3; j++) k.box(x * width, 0.329 + j * 0.078, 0, width * 0.245, 0.075, 0.38, tints[j + 2])
}

// Yard side. Local x runs from the back of the shop to the street corner.
function yardSide(k: Kit, width: number, base: number, ground: (x: number) => number) {
  const street = width / 2,
    step = street - deep
  const door: Hole = { x: step - 2.1, w: 1.7, sill: base, head: 2.35 }
  const lower = [door.x - 4.1, door.x - 7.2].map((x) => ({ x, w: 1.5, sill: 1.15, head: 2.25 }))
  cut(
    k,
    [
      [step, base],
      [street, base],
      [street, eaves],
      [street - deep / 2, ridge],
      [step, eaves],
    ],
    [],
    paint
  )
  cut(
    k,
    [
      [-width / 2, base],
      [step, base],
      [step, low],
      [-width / 2, low],
    ],
    [ring(door), ...lower.map((o) => ring(o))],
    paint
  )
  reveal(k, ring(door), 0, -0.14, '#d8d5cc')
  const floor = ground(door.x)
  for (const s of both)
    k.box(door.x + s * 0.825, (base + door.head) / 2, -0.105, 0.05, door.head - base, 0.076, navy)
  k.box(door.x, (floor + 2.05 + door.head) / 2, -0.105, 1.6, door.head - floor - 2.05, 0.076, navy)
  k.box(door.x, (floor + base) / 2, -0.105, 1.6, floor - base, 0.076, navy)
  leaves(
    k,
    door.x,
    floor,
    1.6,
    2.05,
    -0.1,
    2,
    navy,
    [
      [0.2, 0.85, true],
      [1, 1.92, true],
    ],
    true
  )
  for (const s of both) k.box(door.x + s * 0.086, floor + 0.962, -0.058, 0.029, 0.31, 0.063, 'metal:#aba9a0')
  k.box(door.x, floor + 0.02, 0.05, 1.8, 0.08, 0.34, 'stone:#a9a295')
  k.box(door.x, 2.86, 0.03, 2.6, 0.36, 0.05, '#8f1f33')
  k.sign(door.x, 2.86, 0.062, 2.45, 0.3, 'Shop Entrance', 'transparent', '#f3ece8', 0, {
    font: "'Trebuchet MS','Gill Sans',Arial,sans-serif",
    smallCaps: true,
    weight: 500,
    height: 0.8,
    border: false,
    pixelsPerMetre: 260,
  })
  for (const o of lower) {
    casements(k, o, 0.001, 2, 1, 1, '#e9e6de', 'plateGlass:#a1b7be')
    k.box(o.x, 1.12, 0.05, o.w + 0.12, 0.07, 0.16, '#d8d4c9')
  }
  k.at(0, floor + 0.07, 0, 0, () => {
    cornerRoom(
      k,
      [
        [-8.02, -0.025],
        [street - 0.04, -0.025],
        [street - 0.17, -5.19],
        [-8.02, -5.19],
      ],
      2,
      2.95,
      '#e5dfcf',
      '#9c8b75'
    )
    for (const x of [-5.98, -2.16, 4.85]) {
      k.at(x, 0, -4.53, 0, () => clothes(k, 3.3))
      k.box(x, 2.915, -2.63, 0.135, 0.07, 3.75, 'light:#fff4da')
    }
    // Shallow hatboxes and folded knitwear on the high wall shelf.
    k.box(4.85, 2.042, -4.827, 3.28, 0.061, 0.63, '#876245')
    for (const [i, c] of [navy, '#c29972', '#96514b', '#8a6240'].entries()) {
      const x = 3.629 + i * 0.646
      k.cyl(x, 2.198, -4.791, 0.219, 0.219, 0.25, c, 10)
      k.cyl(x, 2.324, -4.791, 0.229, 0.229, 0.033, '#e6d4ad', 10)
    }
    for (const [i, c] of ['#b96e47', navy, '#719188'].entries())
      k.box(6.176, 2.125 + i * 0.104, -4.791, 0.448, 0.104, 0.421, c)
    k.at(1.29, 0, -4.83, 0, () => shelves(k, 3.12, '#876245', [navy, '#b8623b', '#71634f', blue, '#b09c62'], 5))
    for (const x of [-5.91, -2.47]) k.at(x, 0, -2.2, 0, () => clothes(k, 1.87))
    k.at(3.67, 0, -2.01, 0, () => counter(k, 1.89, blue, '#dfccac'))
    // Keep the sightline behind the mannequins open across the shoe stand.
    k.at(6.03, 0, -2.5, Math.PI / 2, () => {
      for (const s of both) k.box(s * 0.91, 0.389, 0, 0.058, 0.778, 0.59, navy)
      for (const y of [0.31, 0.79]) {
        k.box(0, y, 0, 1.99, 0.049, 0.61, '#b78663')
        for (const [i, tint] of [navy, '#874b38', '#beb19b', '#694a33'].entries())
          for (const s of both) {
            const x = (i - 1.5) * 0.426 + s * 0.069
            k.box(x, y + 0.042, 0.09, 0.105, 0.035, 0.275, '#eadbc7')
            k.box(x, y + 0.094, 0.09, 0.104, 0.084, 0.265, tint, 0.1)
            k.box(x, y + 0.148, 0.012, 0.1, 0.079, 0.106, tint)
          }
      }
    })
  })
  shield(k, street - 2.5, 3.83, 1)
  // The painted board points back to the entrance in the yard.
  const board = street - 2.28
  k.box(board, 2.44, 0.02, 3.15, 0.44, 0.045, '#262338')
  k.sign(board + 0.3, 2.44, 0.05, 2.3, 0.36, 'Sally Ann’s', 'transparent', '#f4f1ee', 0, {
    font: "'Trebuchet MS','Gill Sans',Arial,sans-serif",
    smallCaps: true,
    weight: 500,
    height: 0.86,
    border: false,
    pixelsPerMetre: 260,
  })
  k.tri([board - 1.42, 2.4, 0.052], [board - 1.24, 2.31, 0.052], [board - 1.2, 2.53, 0.052], '#f4f1ee')
  k.box(board - 1.12, 2.445, 0.05, 0.24, 0.07, 0.008, '#f4f1ee', 0, 0, 0.2)
  // A notice case and the white pier which carries the yard gate.
  k.box(street - 1.35, 1.48, 0.03, 1.36, 1.02, 0.07, navy)
  k.box(street - 1.35, 1.48, 0.06, 1.24, 0.9, 0.03, '#2f3a5c')
  for (const [u, v, a, b, tint] of [
    [-0.38, 0.12, 0.3, 0.42, '#e6e2da'],
    [0.02, 0.05, 0.28, 0.4, '#a9c0d8'],
    [0.4, 0.14, 0.26, 0.36, '#eee7d4'],
    [-0.2, -0.32, 0.3, 0.18, '#d7b34a'],
  ] as const)
    k.box(street - 1.35 + u, 1.48 + v, 0.079, a, b, 0.008, tint)
  k.box(street - 2.95, 0.95 + base / 2, 0.16, 0.42, 1.9 - base, 0.34, paint)
  k.box(street - 2.95, 1.93, 0.16, 0.48, 0.07, 0.4, '#55524d')
  for (const s of both) {
    const foot: Vec2 = [street - deep / 2 + s * (deep / 2 + 0.14), eaves - 0.1]
    rake(k, [street - deep / 2, ridge], foot, 0.04, 0.12, 0.1, '#5a5a5a', -0.05)
  }
  downpipe(k, street - 0.12, eaves - 0.1, ground(street) + 0.02)
  k.box((step - width / 2) / 2, low - 0.04, 0.1, step + width / 2, 0.13, 0.14, '#d5d7d6')
  k.box(street - 2.2, 3, 0.09, 0.2, 0.08, 0.2, '#33343a')
}

const model: BuildingDetail = {
  id: 'w134708381',
  name: 'Sally Ann’s',
  aliases: ['Salvation Army shop, Tenison Road', '5 Tenison Road'],
  view: [1301.6, 474.6, 1308.9, 481.2, 3],
  wall: paint,
  roof: slate,
  eaves,
  roofRise: ridge - eaves,
  mass(k, site) {
    onWall(k, site, 2, (_w, base, ground) => {
      shopfront(k, base, ground(0))
      if (k.scope === 'district')
        apron(k, -half - 0.62, half + 0.45, 0, frontage(site, 2).reach, 'flags:#c3b9aa')
      const l = half + 0.09,
        foot = eaves - 0.09
      plane(
        k,
        [
          [-l, foot, 0.14],
          [l, foot, 0.14],
          [l, ridge, -deep / 2],
          [-l, ridge, -deep / 2],
        ],
        slate
      )
      plane(
        k,
        [
          [l, foot, -deep - 0.14],
          [-l, foot, -deep - 0.14],
          [-l, ridge, -deep / 2],
          [l, ridge, -deep / 2],
        ],
        slate
      )
      k.box(0, ridge + 0.02, -deep / 2, 2 * l, 0.07, 0.2, 'slate:#8b8685')
      // The upper back wall stands clear of the low metal roof.
      k.at(0, 0, -deep, Math.PI, () =>
        cut(
          k,
          [
            [-half, low - 0.2],
            [half, low - 0.2],
            [half, eaves],
            [-half, eaves],
          ],
          [],
          paint
        )
      )
      const r = half + 0.12,
        gutter = low - 0.05,
        end = -length
      plane(
        k,
        [
          [r, gutter, -deep],
          [r, gutter, end],
          [0, top, end],
          [0, top, -deep],
        ],
        sheeting
      )
      plane(
        k,
        [
          [-r, gutter, end],
          [-r, gutter, -deep],
          [0, top, -deep],
          [0, top, end],
        ],
        sheeting
      )
      k.box(0, top + 0.02, (end - deep) / 2, 0.36, 0.05, length - deep, sheeting)
      const pitch = Math.atan2(top - gutter, r),
        run = Math.hypot(top - gutter, r)
      const n = Math.round((length - deep) / 0.5)
      for (let i = 1; i < n; i++)
        for (const s of both)
          k.box(
            (s * r) / 2,
            (top + gutter) / 2 + 0.018,
            -deep + ((end + deep) * i) / n,
            run,
            0.035,
            0.05,
            sheeting,
            0,
            0,
            -s * pitch
          )
    })
    onWall(k, site, 1, (width, base, ground) => yardSide(k, width, base, (x) => ground(x)))
    onWall(k, site, 3, (width, base) => {
      // The south gable is bare gault brick, half a metre from the warehouse.
      const street = -width / 2,
        step = street + deep
      cut(
        k,
        [
          [street, base],
          [width / 2, base],
          [width / 2, low],
          [step, low],
          [step, eaves],
          [street + deep / 2, ridge],
          [street, eaves],
        ],
        [],
        'stock:#cdbfa4'
      )
      for (const s of both)
        rake(
          k,
          [street + deep / 2, ridge],
          [street + deep / 2 + s * (deep / 2 + 0.14), eaves - 0.1],
          0.04,
          0.12,
          0.1,
          '#5a5a5a',
          -0.05
        )
    })
    onWall(k, site, 0, (width, base) =>
      cut(
        k,
        [
          [-width / 2, base],
          [width / 2, base],
          [width / 2, low],
          [0, top],
          [-width / 2, low],
        ],
        [],
        paint
      )
    )
    return true
  },
}
export default model
