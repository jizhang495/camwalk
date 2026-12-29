import { rng } from '../art/pixel'
import type { Vec2 } from '../geo'
import type { Kit } from './kit'
import { foliage, leafCard, leafyShrub } from './plants'
import type { Tree } from './regional/castleEndTrees'

// West of St Andrew the Great, looking north. Mr Ignavy, 25 October 2021.
// https://www.geograph.org.uk/photo/7023928
// Sebastian Ballard's view out of the Ballare passage, 11 April 2008,
// locates the birch by the west branch. https://www.geograph.org.uk/photo/766718
// The tree sizes, block widths and furniture positions are estimates.
export const birch: Vec2 = [272.48, -116.57]
const lamp: Vec2 = [273.18, -114.85]
const cabinet: Vec2 = [276.56, -118.88]
export const churchTree: Tree = {
  at: [279.95, -122.31],
  h: 14.2,
  r: 6.8,
  clear: 3.3,
  girth: 0.36,
  stems: 3,
  lean: [-1.8, 0.65],
  limbs: 16,
  sprays: 74,
  size: 0.97,
  tight: 0.94,
  bark: '#61564b',
  tints: ['#819648', '#697e43', '#789647', '#92a554'],
}
export const walkFurniture = [
  { pos: birch, r: 0.134, h: 3 },
  { pos: lamp, r: 0.073, h: 7.02 },
  { pos: cabinet, r: 0.47, h: 1.52 },
  { pos: churchTree.at, r: churchTree.girth, h: churchTree.clear },
]

// Through path w137152218, south to north. The light herringbone
// narrows beside the churchyard. The two outer fields follow Lion Yard
// and the west door of the church independently, including w1455814630.
type Row = [z: number, west: number, east: number]
const rows: Row[] = [
  [-95.19, 272.28, 277.87],
  [-97.38, 271.34, 277.87],
  [-101.69, 269.39, 276.56],
  [-102.7, 269.74, 276.25],
  [-104.01, 270.2, 280.56],
  [-107.03, 271.24, 279.64],
  [-110.28, 272.37, 278.65],
  [-115.69, 270.06, 277.01],
  [-116.41, 269.75, 277.05],
  [-117.38, 269.36, 277.1],
  [-118.64, 268.86, 277.29],
  [-124.74, 266.41, 278.18],
  [-127.34, 273.28, 278.57],
  [-130.7, 274.98, 279.06],
]
// Worn brick around the tree, pale grey blocks on the path and a warmer
// return below the west window. The shared herringbone scan is reddish.
const westBlocks = 'pavers:#b9bbaf'
const layingLine = (z: number) => 274.015 - 0.064 * (z + 110.28)

// The pale course runs straight past the doorway, stepping in squarely
// at the rail. Only the end beyond the arcade fans out to the old slabs.
function slice([z, west, east]: Row, width: number) {
  const t = Math.max(0, (-z - 124.74) / (130.7 - 124.74))
  const left = (1 - t) * layingLine(z) + t * 276.46
  const right = left + (1 - t) * width + t * 1.68
  return [west, left, left + 0.1, right - 0.1, right, east]
}

type Point = [number, number, number]

export function andrewWalk(k: Kit) {
  // Lay out full fields against shared edges. Keep the darker laying
  // pattern below the birch at 45 degrees to the through blocks.
  function patch(a: Vec2, b: Vec2, c: Vec2, d: Vec2, finish: string, across = false, farLift = 0.004) {
    const corners = [a, b, c, d]
    const p = corners.map(([x, z], i): Point => [x, i < 2 ? 0.004 : farLift, z])
    const uv = corners.map(([x, z]): Vec2 => {
      if (finish.startsWith('pavement')) return [x, -z]
      const along = -(z + 110.28)
      if (finish.startsWith('flags')) return [along * 3, (x - (z === a[1] ? a[0] : d[0])) * 4.5]
      const u = x - layingLine(z)
      if (!across) return [u, along]
      const scale = 1.14 * Math.SQRT1_2
      return [(u - along) * scale, (u + along) * scale]
    })
    k.tri(p[0], p[1], p[2], finish, [uv[0], uv[1], uv[2]])
    k.tri(p[0], p[2], p[3], finish, [uv[0], uv[2], uv[3]])
  }
  for (let i = 1; i < rows.length; i++) {
    const a = rows[i - 1],
      b = rows[i]
    const width = a[0] > -117.38 ? 2.57 : 1.23
    const near = slice(a, width),
      far = slice(b, width)
    const border = 'flags:#bcbeb5'
    const church = a[0] > -115.69 ? 'herringbone:#f7efbb' : 'pavers:#b7b6ab'
    const finishes = [westBlocks, border, 'herringbone:#e1fdff', border, church]
    for (let j = 0; j < finishes.length; j++) {
      if (j === 0 && a[0] > lamp[1] && b[0] < lamp[1]) {
        // The small pale repair runs from the lamp foot to the straight
        // edging. Split only this part of the west field at the two cuts.
        const cut = (z: number, inset: number): [Vec2, Vec2, Vec2] => {
          const t = (z - a[0]) / (b[0] - a[0])
          return [
            [near[0] + t * (far[0] - near[0]), z],
            [lamp[0] + inset, z],
            [layingLine(z), z],
          ]
        }
        const [s, p, q] = cut(lamp[1] + 0.16, -0.22)
        const [n, u, v] = cut(lamp[1] - 0.61, 0.34)
        patch([near[0], a[0]], [near[1], a[0]], q, s, westBlocks)
        patch(s, p, u, n, westBlocks)
        patch(p, q, v, u, 'aggregate:#cec5b0')
        patch(n, v, [far[1], b[0]], [far[0], b[0]], westBlocks)
        continue
      }
      patch(
        [near[j], a[0]],
        [near[j + 1], a[0]],
        [far[j + 1], b[0]],
        [far[j], b[0]],
        finishes[j],
        j === 2 || j === 4
      )
    }
  }
  // Ballare branch w139888688 from the stair to the opening in the
  // west field. The two halves of its mouth follow the wall corner.
  const south: Vec2 = [259.38, -111.86],
    north: Vec2 = [258.8, -113.46],
    corner: Vec2 = [269.75, -116.41]
  patch(south, [270.06, -115.69], corner, [259.09, -112.66], westBlocks)
  patch([259.09, -112.66], corner, [269.36, -117.38], north, westBlocks)
  // The northern leg beyond service road w1430545687 retains the old
  // slabs. Stay flush at the join here, running under Sidney Street.
  patch(
    [276.46, -130.7],
    [278.14, -130.7],
    [282.05, -149.45],
    [280.37, -149.45],
    'pavement:#ded6c9',
    false,
    -0.026
  )
}

// Combine the original fence profile and collision line with the closer
// pickets, end posts and capped low plinth beside the gabled west bay.
export function andrewRail(k: Kit, w: number) {
  const iron = 'enamel:#252a27'
  const bays = Math.ceil(w / 2.5)
  const bars = Math.round(w / bays / 0.124)
  for (let i = 0; i < bays; i++) {
    const width = w / bays
    const centre = width * (i + 0.5) - w / 2
    k.box(centre, 0.108, 0, width, 0.34, 0.315, 'honedStone:#71695b')
    k.box(centre, 0.322, 0, width - 0.009, 0.097, 0.367, 'honedStone:#aea78f')
    for (const y of [0.465, 1.356]) k.box(centre, y, 0, width, 0.031, 0.045, iron)
    for (let j = 0; j < bars; j++) {
      const x = centre + (j / bars - 0.5) * width
      const d = j === 0 ? 0.06 : 0.021
      k.box(x, 0.934, 0, d, 1.135, d, iron)
      if (j === 0) k.cyl(x, 1.543, 0, 0.027, 0.055, 0.08, iron, 8)
    }
  }
}

function walkLamp(k: Kit) {
  const grey = 'enamel:#b6c9d8'
  k.cyl(0, 0.45, 0, 0.058, 0.073, 0.94, grey)
  k.cyl(0, 0.951, 0, 0.035, 0.059, 0.07, grey)
  k.cyl(0, 3.595, 0, 0.035, 0.037, 5.22, grey)
  k.cyl(0, 6.35, 0, 0.081, 0.038, 0.3, grey)
  for (const y of [6.435, 6.471, 6.51]) k.cyl(0, y, 0, 0.089, 0.089, 0.024, grey)
  k.cyl(0, 6.702, 0, 0.148, 0.085, 0.365, 'glass:#b8cfd2', 16)
  k.cyl(0, 6.91, 0, 0.181, 0.144, 0.054, 'metal:#585954', 16)
  k.cyl(0, 6.957, 0, 0.424, 0.424, 0.041, 'enamel:#999c97', 24)
  k.cyl(0, 7.001, 0, 0.138, 0.426, 0.05, grey, 24)
}

function churchCabinet(k: Kit) {
  const paint = 'enamel:#3b4742'
  k.box(0, 0.043, 0, 0.522, 0.084, 0.816, 'honedStone:#9a9280')
  k.box(0, 0.733, 0, 0.493, 1.3, 0.792, paint)
  k.box(0, 0.733, 0.401, 0.437, 1.221, 0.021, 'enamel:#48534d')
  k.box(-0.241, 0.709, 0, 0.032, 1.22, 0.71, 'enamel:#25312b')
  for (const s of [-1, 1]) k.box(0.131 * s, 1.422, 0, 0.296, 0.035, 0.827, paint, 0, 0, -s * 0.358)
  k.box(-0.123, 1.452, 0.205, 0.244, 0.015, 0.344, 'metal:#dbdacf', 0, 0, 0.358)
}

// The churchyard tree has a low spreading bough that turns south past
// the gable. Keep its lower twigs and the birch sprays above head height.
function overhang(k: Kit) {
  const random = rng(7023928)
  const spray = ([x, y, z]: Point, reach: number, count: number) => {
    for (let i = 0; i < count; i++) {
      const turn = i * 2.39996
      const c = Math.cos(turn),
        s = Math.sin(turn)
      const out = reach * Math.sqrt(random())
      const drop = reach * (random(1.12) - 0.56)
      const length = 0.46 + random(0.38)
      const fall = random(1.5) - 0.5
      const width = 0.24 * length
      // Keep the southward sprays on the street side of the west lights.
      const tipX = x + c * (out + length),
        tipZ = z + s * (out + length)
      if (tipZ > -115.92 && tipX > 276.72 + 0.304 * (tipZ + 115.69)) continue
      leafCard(
        k,
        (u, v) => [
          x + c * (out + length * v) - s * width * u,
          y - drop - fall * length * v + width * 0.65 * u,
          z + s * (out + length * v) + c * width * u,
        ],
        churchTree.tints[i % churchTree.tints.length],
        [0.58, 0.94]
      )
    }
  }
  const [x, z] = churchTree.at
  k.place(k.ground(x, z), () => {
    const main: Point[] = [
      [x - 0.08, 3.11, z + 0.03],
      [278.54, 3.86, -119.35],
      [276.65, 4.33, -117.25],
      [276.57, 4.75, -115.21],
      [276.94, 5.16, -113.46],
      [276.61, 6.22, -112.8],
    ]
    for (let i = 1; i < main.length; i++)
      k.rod(...main[i - 1], ...main[i], 0.17 - i * 0.024, churchTree.bark, 7)
    const arms: [number, Point][] = [
      [1, [276.97, 4.2, -119.86]],
      [2, [275.12, 4.04, -117.71]],
      [2, [275.33, 5.39, -116.25]],
      [3, [274.72, 4.76, -114.69]],
      [3, [275.62, 6.47, -114.03]],
      [4, [277.09, 4.57, -112.17]],
      [4, [277.43, 5.34, -111.72]],
      [5, [275.28, 6.18, -112.61]],
      [5, [277.31, 6.83, -111.89]],
    ]
    for (const [i, tip] of arms) {
      k.rod(...main[i], ...tip, 0.055 - i * 0.006, churchTree.bark, 5)
      spray(tip, 1.04, 78)
    }
  })
  k.place(k.ground(...birch), () => {
    const [x, z] = birch
    for (let i = 0; i < 7; i++)
      spray([x + 1.35 * Math.cos(i * 2.4), 4.33 + 0.55 * i, z + Math.sin(i * 2.4)], 0.91, 54)
  })
}

export function andrewFittings(k: Kit) {
  const at = ([x, z]: Vec2, angle: number, paint: () => void) =>
    k.place(k.ground(x, z), () => k.at(x, 0.004, z, angle, paint))
  at(lamp, 0, () => walkLamp(k))
  at(cabinet, -0.146, () => churchCabinet(k))
  overhang(k)
  at(birch, 0, () => {
    k.cyl(0, 0.001, 0, 0.563, 0.563, 0.016, 'grate:#41413a', 24)
    k.cyl(0, 0.011, 0, 0.206, 0.206, 0.012, '#41372f', 16)
  })
  // Low leaf cover behind the western length of the churchyard railing.
  for (let i = 0; i < 9; i++) {
    const x = 278.07 + 0.19 * i,
      z = -117.72 - 1.31 * i
    at([x, z], 0, () =>
      leafyShrub(k, [0, 0, 0], 1.86, 1.74 + 0.21 * Math.cos(i), foliage('#42522b'), { cards: 24, seed: i })
    )
  }
}
