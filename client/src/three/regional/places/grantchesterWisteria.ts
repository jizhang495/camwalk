import { rng } from '../../../art/pixel'
import type { Feature, Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { foliage, leafCard } from '../../plants'
import { clippedHedge } from '../clippedHedge'
import { climber } from '../defrevilleParts'
import { coat } from '../homeFinish'
import { casement, paintWall, type Hole } from '../homeFronts'
import type { Place } from '../placePainters'
import { alongParts, houseDoor, pave, sheet, shrub, threshold, walls } from '../placeParts'
import { sapling } from '../ruralParts'
import { angle, at, bay, centre, gate, north, south, wing, yaw } from './plans/grantchesterWisteria'

// No. 44, from the road on 11 August 2023 and from the north on 2 May 2021.
// https://www.geograph.org.uk/photo/7565275 and /photo/6829490.
// Match the mapped external walls. The EA 1 m surface shows a short flat
// return behind the south end, and the north roof runs down a storey lower.
const render = coat('render:#ede8d9')
const joinery = 'enamel:#ebe9e2'
const iron = 'enamel:#3a3937'
const tile = 'plainClay:#3c3634'
const sill = '#714f3d'
const length = 15.73,
  high = 7.25,
  eaves = 4.54,
  ridge = 3.12
const rear = (v: number) => high - (v - ridge)
const left = wing.x - wing.half,
  right = wing.x + wing.half
const outline = [
  at(0, -9.1),
  at(0, 0),
  at(left, 0),
  at(left, wing.out),
  at(right, wing.out),
  at(right, 0),
  at(length, 0),
  at(length, -7.63),
  at(7.4, -7.63),
  at(7.4, -5.75),
  at(3.98, -5.75),
  at(3.98, -9.1),
]

function lights(k: Kit, x: number, low: number, w: number, h: number, n: number, deep: number) {
  casement(
    k,
    x,
    low,
    w,
    h,
    -deep,
    n,
    'mixed',
    joinery,
    1,
    undefined,
    low > 2 ? 'glass:#758084' : 'glass:#566151'
  )
  k.box(x, low - 0.029, -0.032, w + 0.133, 0.066, 0.241, sill)
}

function shell(k: Kit, site: Feature) {
  walls(
    k,
    site,
    eaves,
    (face, base, i) => {
      const { w } = face
      const holes: Hole[] = []
      const window = (x: number, low: number, width: number, n = 2, h = 1.29) =>
        holes.push({ x, w: width, kind: 'window', lights: n, low, top: low + h, deep: 0.123 })
      let tops: Vec2[] = [
        [0, eaves],
        [w, eaves],
      ]
      // Walk round from the south gable. The porch cuts through the
      // plaster behind the bay, with its own recessed door and soffit.
      switch (i) {
        case 0:
          tops = [
            [0, 5.17],
            [3.9, 5.17],
            [w - ridge, high],
            [w, eaves],
          ]
          window(2.13, 0.89, 1.47)
          window(5.98, 3.08, 1.34)
          break
        case 1: {
          const low = threshold(k, site, face, 6.89 - w / 2) + 0.07
          holes.push({ kind: 'recess', x: 6.89, w: 1.66, low, top: low + 2.32, lights: 0, deep: 0.77 })
          break
        }
        case 3:
          tops = [
            [0, eaves],
            [w / 2, high],
            [w, eaves],
          ]
          window(w / 2, 0.84, 2.08, 4, 1.4)
          window(w / 2, 3.48, 2.08, 4, 1.09)
          break
        case 6:
          tops = [
            [0, eaves],
            [ridge, high],
            [w, rear(7.63)],
          ]
          window(2.85, 3.21, 2.16, 4)
          window(1.36, 0.94, 0.97, 1)
          break
        case 7:
          tops = [
            [0, rear(7.63)],
            [w, rear(7.63)],
          ]
          for (const x of [1.65, 5.81]) window(x, 0.86, 1.39)
          break
        case 8:
          tops = [
            [0, rear(7.63)],
            [w, rear(5.75)],
          ]
          break
        case 9:
          tops = [
            [0, rear(5.75)],
            [w, rear(5.75)],
          ]
          window(1.71, 0.95, 1.15)
          break
        case 10:
        case 11:
          tops = [
            [0, 5.17],
            [w, 5.17],
          ]
          if (i === 11) for (const low of [0.87, 3.24]) window(w / 2, low, 1.93, 3)
      }
      k.at(-w / 2, 0, 0, 0, () => {
        paintWall(k, { w, base, tops, holes, paint: () => render })
        for (const { kind, x, low, top, w: span, deep, lights: n } of holes) {
          if (kind === 'window') lights(k, x, low, span, top - low, n, deep)
          else
            k.at(x, low, -deep, 0, () => {
              k.box(0, 1.16, -0.048, span, 2.32, 0.084, 'render:#afa994')
              houseDoor(k, 0, 0, 'enamel:#313835', '#d0cdbd')
              k.box(0, 0.94, 0.094, 0.24, 0.064, 0.023, 'metal:#9e8053')
            })
        }
        if (i === 3) {
          k.box(0.38, 1.91, 0.019, 0.314, 0.112, 0.038, 'enamel:#403731')
          k.sign(0.38, 1.91, 0.041, 0.285, 0.096, '44', '#403731', '#e6dcc5', 0, {
            font: 'Georgia,serif',
            pixelsPerMetre: 680,
          })
        }
      })
    },
    outline
  )
}

function boxBay(k: Kit) {
  const { x, w, out } = bay
  k.box(x, 0.024, out / 2, w, 1.56, out, 'render:#e7dfce')
  k.box(x, 2.298, out / 2, w + 0.14, 0.111, out + 0.12, iron)
  k.at(x, 0, out, 0, () => {
    lights(k, 0, 0.793, w - 0.04, 1.45, 4, 0.083)
    // The blind seen through the low bay is almost closed.
    for (let i = 0; i < 16; i++) k.box(0, 0.894 + i * 0.079, -0.069, w - 0.156, 0.031, 0.011, '#847e6d')
  })
  for (const s of [-1, 1])
    k.at(x + (s * w) / 2, 0, out / 2, (s * Math.PI) / 2, () => {
      casement(k, 0, 0.793, out, 1.45, -0.084, 1, 'mixed', joinery)
      k.box(0, 0.752, -0.027, out, 0.071, 0.155, sill)
    })
}

function roof(k: Kit) {
  const z = 0.145,
    lip = eaves - ((high - eaves) * z) / ridge
  const a = -0.051,
    b = length + 0.051
  sheet(
    k,
    [
      [a, lip, z],
      [b, lip, z],
      [b, high, -ridge],
      [a, high, -ridge],
    ],
    tile
  )
  for (const [l, r, d] of [
    [a, 3.98, 5.23],
    [3.98, 7.4, 5.82],
    [7.4, b, 7.78],
  ]) {
    sheet(
      k,
      [
        [r, rear(d), -d],
        [l, rear(d), -d],
        [l, high, -ridge],
        [r, high, -ridge],
      ],
      tile
    )
    k.box((l + r) / 2, rear(d) - 0.035, -d, r - l, 0.113, 0.114, iron)
  }
  sheet(
    k,
    [
      [3.98, rear(5.75), -5.75],
      [3.98, 5.17, -5.75],
      [3.98, 5.17, -5.2],
    ],
    'render:#ede8d9'
  )
  k.box(1.99, 5.119, -7.17, 4.08, 0.108, 4.01, 'slate:#756e68')
  k.rod(a, high, -ridge, b, high, -ridge, 0.084, tile, 7)
  for (const [l, r] of [
    [a, left],
    [right, b],
  ]) {
    k.box((l + r) / 2, lip - 0.02, z / 2, r - l, 0.095, z, '#aea08e')
    k.rod(l, lip, z + 0.034, r, lip, z + 0.034, 0.062, iron, 7)
  }
  // The tiles of the cross gable meet the long roof in two valleys.
  const front = wing.out + 0.063
  for (const s of [-1, 1]) {
    const x = wing.x + s * (wing.half + 0.066),
      y = eaves - ((high - eaves) * 0.066) / wing.half
    const z0 = s > 0 ? front : -ridge,
      z1 = s > 0 ? -ridge : front
    sheet(
      k,
      [
        [x, y, z0],
        [x, y, z1],
        [wing.x, high, z1],
        [wing.x, high, z0],
      ],
      tile
    )
    k.rod(x, y, front, x, y, 0.11, 0.054, iron, 6)
    k.rod(x, y, front, wing.x, high, front, 0.043, tile, 6)
    k.rod(x, y, 0.02, wing.x, high, -ridge, 0.057, 'metal:#71696a', 6)
  }
  k.rod(wing.x, high, front, wing.x, high, -ridge, 0.071, tile, 7)
  for (const x of [4.91, 13.91]) {
    k.rod(x, -0.65, 0.054, x, lip - 0.27, 0.054, 0.04, iron, 7)
    k.rod(x, lip - 0.27, 0.054, x, lip, 0.174, 0.04, iron, 7)
  }
  const stock = 'mixedStock:#bd917d:#877567:0.88'
  k.box(13.58, 7.04, -2.44, 0.85, 1.94, 0.94, stock)
  for (const y of [7.76, 7.98]) k.box(13.58, y, -2.44, 0.958, 0.092, 1.051, stock)
  k.cyl(3.57, 6.15, -4.31, 0.105, 0.116, 2.14, '#63524b', 8)
  k.cyl(3.57, 7.22, -4.31, 0.15, 0.146, 0.09, '#574337', 8)
}

// Train the vine along the eaves and over the projecting bay. A few
// tapered clusters of lilac flowers hang free of the leafy stems.
function dressing(k: Kit) {
  const rand = rng(44),
    buds = foliage('#9882ae')
  const leaves = ['#99b290', '#93b294', '#748f75', '#b5c392']
  function flowers(x: number, y: number, z: number) {
    const h = 0.22 + rand(0.37)
    for (let i = 0; i < 4; i++) {
      const r = 0.085 - 0.013 * i,
        dx = rand(0.068) - 0.034,
        out = z + 0.228 + rand(0.066)
      leafCard(
        k,
        (u, v) => [x + dx - u * r, y - 0.02 - h * (i * 0.15 + 0.55 * v), out + v * 0.053],
        buds.tints[i],
        [0.86 * (buds.light ?? 1), 1.13 * (buds.light ?? 1)]
      )
    }
  }
  const branch = (start: number, end: number, y: number, z: number) => {
    climber(
      k,
      [
        [start, y],
        [end, y - 0.025],
      ],
      0.167,
      Math.round((end - start) * 17),
      leaves,
      0.232,
      z
    )
    for (let x = start + 0.22; x < end; x += 0.17 + rand(0.35)) flowers(x, y - rand(0.13), z)
  }
  branch(0.1, left - 0.06, 4.39, 0.186)
  branch(right + 0.08, length, 4.39, 0.186)
  branch(2.32, 4.97, 2.32, 0.691)
  branch(4.97, 7.97, 2.32, 0.13)
  for (const x of [5.14, 13.22]) {
    const stem: Vec2[] = [
      [x, 0.02],
      [x + 0.12, 1.6],
      [x - 0.15, 3.14],
      [x + 0.09, 4.47],
    ]
    for (let i = 1; i < stem.length; i++) k.rod(...stem[i - 1], 0.091, ...stem[i], 0.091, 0.032, '#5b4836', 5)
    climber(k, stem, 0.28, 97, leaves, 0.24, 0.095)
    for (let y = 1.3; y < 4.36; y += 0.21 + rand(0.29)) flowers(x + rand(0.55) - 0.27, y, 0.106)
  }
}

function house(k: Kit, site: Feature) {
  shell(k, site)
  const [x, z] = at(0, 0)
  k.at(x, 0, z, yaw, () => {
    roof(k)
    boxBay(k)
    dressing(k)
  })
}

export default {
  homes: { w179316474: house },
  *paint(k) {
    for (const [i, line] of [south, north].entries()) {
      clippedHedge(k, line, i ? 1.19 : 1.16, i ? 0.69 : 0.67, i ? '#80945b' : '#768b50')
      yield* alongParts(k, line, 2.4, (w) => {
        k.box(0, 0.012, 0, w, 0.345, 0.751, 'mixedStock:#d3baa3:#ae9977:0.88')
        k.box(0, 0.19, 0, w, 0.078, 0.777, 'stone:#bbac96')
      })
    }
    const [x, z] = centre
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, angle, () => {
        const timber = 'weatheredOak:#564736'
        for (const s of [-1, 1]) k.box(s * 0.676, 0.53, 0, 0.119, 1.41, 0.136, timber)
        for (const y of [0.22, 0.96]) k.box(0, y, -0.047, 1.25, 0.099, 0.058, timber)
        k.box(0, 0.591, -0.047, 1.372, 0.095, 0.051, timber, 0, 0, 0.58)
        for (let i = 0; i < 9; i++) {
          const u = (i - 4) * 0.135
          k.box(u, 0.627, 0, 0.093, 1.09, 0.045, timber)
          k.cyl(u, 1.208, 0, 0.004, 0.062, 0.074, timber, 4, 0, Math.PI / 4)
        }
      })
    )
    pave(k, [...gate, at(7.56, 0), at(6.23, 0)], 0.018, 'aggregate:#a79b8b')
    sapling(k, ...at(1.38, 3.41), 3.81, 2.43, ['#8a915a', '#b1ae6d', '#94a466'])
    for (const [u, v, h] of [
      [-1.28, 3.11, 2.54],
      [1.37, 2.52, 1.94],
      [5.09, 1.28, 1.11],
      [13.54, 2.83, 1.29],
      [14.54, 2.92, 0.91],
    ])
      shrub(k, ...at(u, v), h)
  },
} satisfies Place
