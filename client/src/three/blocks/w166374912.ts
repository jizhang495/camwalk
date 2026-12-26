import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  black,
  coat,
  flat,
  mullioned,
  on,
  panel,
  sheet,
  slope,
  stack,
  valley,
  white,
  type Look,
  type Point,
} from '../regional/defrevilleParts'
import { grounds, onSite, pave } from '../regional/hamiltonParts'
import { dormerWall } from '../regional/hamiltonPlan'
import { metalWall } from '../regional/modernParts'
import { downpipe, leaves } from '../regional/tenisonMasonry'
import type { BuildingDetail } from './types'

// 37 Pretoria Road, a house of the 1920s or 30s beside the passage to Ferry Path. One slope
// of red clay tiles falls from the ridge to the head of the door and runs on over the
// garage, with a gabled dormer in roughcast and a flat one near the ridge.
// https://www.rightmove.co.uk/properties/49441521 (agent's photograph, 2017)
// Heights follow the survey of 2022, which also gives the shape of the back. The
// windows at the back and on the north side are estimates.
const red = coat('brick:#97634a'),
  render = coat('dash:#d6c094'),
  tiles = coat('tile:#824e3c')
const paint = '#efede6'
const brickLook: Look = { brick: red, red, stone: '#b9a58c', frame: paint }
const cream: Look = { brick: render, red: render, stone: paint, frame: paint }
const split = 4.15,
  { end, rear } = dormerWall
const low = 3.45,
  out = 0.35,
  crown = 6,
  ridge = 8.6
const pitch = (ridge - low) / (crown + out)
/** Height of the long front slope. */
const slopeAt = (v: number) => low + (v + out) * pitch
const garage = 3.1
const back = (ridge - 5) / (rear - crown)

function front(k: Kit) {
  const top = slopeAt(0) - 0.12
  // Garage and side door under a band of black boards.
  metalWall(
    k,
    [0, 0],
    [split, 0],
    2.25,
    brickLook,
    [
      { x: 1.75, w: 2.42, low: 0.03, top: 2.12 },
      { x: 3.62, w: 0.88, low: 0.05, top: 2.08 },
    ],
    {
      head: false,
      frame: paint,
      more: (w) => {
        sheet(k, 0.54, 2.96, 0.03, 2.12, -0.06, paint)
        // Four panels across and three up, with bevelled edges.
        for (let i = 0; i < 4; i++)
          for (let j = 0; j < 4; j++) {
            const [x, y] = [0.88 + i * 0.58, 0.34 + j * 0.49]
            k.box(x, y, -0.05, 0.42, 0.36, 0.02, '#c9c7bf')
            k.box(x, y, -0.042, 0.35, 0.29, 0.02, paint)
          }
        k.box(1.75, 1.05, -0.03, 0.14, 0.05, 0.05, '#8f8f8b')
        leaves(k, 3.62, 0.07, 0.8, 1.98, -0.05, 1, paint, [[0.14, 1.84, true]])
        k.box(3.62, 1.06, -0.03, 0.56, 1.74, 0.02, '#e6e4dc')
        for (let i = 0; i < 6; i++)
          k.box(w / 2, 2.34 + i * 0.19, 0.03 + (i % 2) * 0.006, w, 0.185, 0.05, i % 2 ? '#2a2a2b' : '#242526')
        // Up to the tiles, behind the gutter.
        panel(k, 0, w, 3.3, slopeAt(0) - 0.01, 0.02, flat('#242526'))
        k.box(3.05, 1.28, 0.06, 0.2, 0.28, 0.12, '#1f2021')
      },
    }
  )
  // Brick pier beside the entrance, with a black pipe.
  k.box(split + 0.12, top / 2 - 0.05, 0.12, 0.42, top + 0.1, 0.3, red.tint)
  on(k, [split - 0.18, 0], [split + 1, 0], () => downpipe(k, 0, top, 0, black, 0.1))
  // House wall, a step behind the garage.
  const { set, side: a } = dormerWall
  const at = (u: number) => u - a
  metalWall(
    k,
    [a, set],
    [end, set],
    slopeAt(set) - 0.1,
    brickLook,
    [
      { x: at(4.98), w: 0.92, low: 0.12, top: 2.3 },
      { x: at(6.75), w: 1.1, low: 1.5, top: 2.25, lights: 1 },
      { x: at(9.6), w: 2.4, low: 0.85, top: 2.25, lights: 4, transom: 0.68 },
      { x: at(11.55), w: 0.5, low: 1.2, top: 2.2 },
    ],
    {
      head: false,
      frame: paint,
      more: () => {
        // Glazed door with a white frame.
        const x = at(4.98)
        sheet(k, x - 0.46, x + 0.46, 0.12, 2.3, -0.08, paint)
        for (const [y, h] of [
          [0.72, 0.9],
          [1.72, 0.92],
        ])
          k.box(x + 0.06, y, -0.06, 0.62, h, 0.03, 'glass:#2e3a44')
        k.box(x, 0.06, 0.32, 1.1, 0.16, 0.6, '#9a8c7a')
      },
    }
  )
  // Brick returns at both ends of the recess, and the end of the wall beside the north one.
  const [side, over] = [dormerWall.pier, slopeAt(0) - 0.12]
  for (const [p, q] of [
    [
      [a, 0],
      [a, set],
    ],
    [
      [end - side, set],
      [end - side, 0],
    ],
  ] as [Vec2, Vec2][])
    on(k, p, q, (w) => {
      panel(k, 0, w, -0.16, over, 0, red)
      const [l, r] = [p, q].map(([, v]) => slopeAt(v) - 0.12)
      k.tri([0, over, 0], [w, over, 0], l > r ? [0, l, 0] : [w, r, 0], red.tint)
    })
  on(k, [end - side, 0], [end, 0], (w) => panel(k, 0, w, -0.16, over, 0, red))
  // Red tiled step along the wall.
  k.box((a + end) / 2, 0.02, -set + 0.55, end - a, 0.12, 1.1, '#9b6a55')
}

function gables(k: Kit) {
  // South wall along the passage, rendered above a darker foot.
  const foot = 1.75
  const lean = 7.4
  const line: Vec2[] = [
    [0, slopeAt(garage) - (lean - garage) * 0.75],
    [lean - garage, slopeAt(garage)],
    [lean, slopeAt(0)],
  ]
  metalWall(k, [0, lean], [0, 0], line, cream, [{ x: 1.3, w: 0.8, low: 1.5, top: 2.3 }], {
    head: false,
    frame: paint,
    more: (w) => panel(k, 0, w, -0.16, foot, 0.006, coat('dash:#c89c5a')),
  })
  // The house above the garage.
  metalWall(
    k,
    [split, rear],
    [split, 0],
    [
      [0, 5],
      [rear - crown, ridge],
      [rear, slopeAt(0)],
    ],
    cream,
    [
      { x: 2.05, w: 0.95, low: 5.6, top: 6.7, lights: 2 },
      { x: 2.4, w: 0.9, low: 3.2, top: 4.2, lights: 2 },
    ],
    { head: false, frame: paint }
  )
  metalWall(
    k,
    [end, 0],
    [end, rear],
    [
      [0, slopeAt(0)],
      [crown, ridge],
      [rear, 5],
    ],
    cream,
    [
      { x: 6.4, w: 1, low: 5.4, top: 6.6, lights: 2 },
      { x: 3.6, w: 0.7, low: 1.3, top: 2.3 },
    ],
    { head: false, frame: paint }
  )
  metalWall(
    k,
    [end, rear],
    [split, rear],
    5,
    cream,
    [
      { x: 1.8, w: 1.7, low: 3.35, top: 4.6, lights: 3 },
      { x: 5.9, w: 1.7, low: 3.35, top: 4.6, lights: 3 },
      { x: 2, w: 2.2, low: 0.1, top: 2.2, lights: 3 },
      { x: 6, w: 1.6, low: 0.95, top: 2.2, lights: 3 },
    ],
    { head: false, frame: paint, more: (w) => downpipe(k, w - 0.3, 4.8, 0) }
  )
  // Render under the foot of the tiles behind the garage, over the flat roof of the store.
  on(k, [split, lean], [0, lean], (w) => panel(k, 0, w, 2.4, line[0][1], 0, render))
  // Store behind the garage.
  metalWall(
    k,
    [split, rear - 0.1],
    [0.1, rear - 0.1],
    2.5,
    brickLook,
    [{ x: 1.2, w: 0.9, low: 0.05, top: 2.05 }],
    { frame: paint }
  )
  metalWall(k, [0.1, rear - 0.1], [0.1, lean], 2.5, brickLook, [], { frame: paint })
  slope(
    k,
    [
      [0, 2.55, -lean + 0.1],
      [split, 2.55, -lean + 0.1],
      [split, 2.5, -rear],
      [0, 2.5, -rear],
    ],
    flat('#6e6d6a')
  )
  k.box(split / 2, 2.53, -rear, split, 0.14, 0.1, '#5a5552')
}

/** Main slopes, both dormers and the stack. */
function roofs(k: Kit) {
  const verge = 0.12
  const P = (u: number, v: number): Point => [u, slopeAt(v), -v]
  slope(k, [P(-verge, -out), P(split + 0.02, -out), P(split + 0.02, garage), P(-verge, garage)], tiles)
  slope(
    k,
    [
      P(split, -out),
      P(end + verge, -out),
      P(end + verge, crown),
      P(split - verge, crown),
      P(split - verge, garage),
    ],
    tiles
  )
  const rearOf = (v: number) => ridge - (v - crown) * back
  slope(
    k,
    [
      [split - verge, ridge, -crown],
      [end + verge, ridge, -crown],
      [end + verge, rearOf(rear + 0.25), -rear - 0.25],
      [split - verge, rearOf(rear + 0.25), -rear - 0.25],
    ],
    tiles
  )
  const top = slopeAt(garage)
  slope(
    k,
    [
      [-verge, top, -garage],
      [split, top, -garage],
      [split, top - 4.4 * 0.75, -garage - 4.4],
      [-verge, top - 4.4 * 0.75, -garage - 4.4],
    ],
    tiles
  )
  // Ridges in clay, thin verges and a white gutter line.
  const clay = '#85503e'
  k.box((split + end) / 2, ridge + 0.03, -crown, end - split + 2 * verge, 0.09, 0.24, clay)
  k.box(split / 2 - verge / 2, top + 0.03, -garage, split + verge, 0.09, 0.24, clay)
  k.box(split / 2, low - 0.06, out + 0.05, split + 0.2, 0.1, 0.11, '#4b4e50')
  k.box((split + end) / 2, low - 0.06, out + 0.05, end - split + 0.2, 0.1, 0.11, '#4b4e50')
  k.box((split + end) / 2, rearOf(rear + 0.25) - 0.05, -rear - 0.3, end - split + 0.2, 0.1, 0.11, '#4b4e50')
  // Gabled dormer towards the street.
  const [d0, d1, face] = [8, 11.55, 0.45]
  const eaves = 5.75,
    apex = 7.25,
    mid = (d0 + d1) / 2
  const w = d1 - d0
  metalWall(
    k,
    [d0, face],
    [d1, face],
    [
      [0, eaves],
      [w / 2, apex],
      [w, eaves],
    ],
    cream,
    [{ x: w / 2, w: 1.95, low: 4.55, top: 5.85, lights: 3, transom: 0.66 }],
    {
      base: slopeAt(face) - 0.05,
      head: false,
      frame: paint,
      more: () => {
        // Small panes in the top lights, and a clay cross in the gable.
        for (let i = 0; i < 3; i++)
          for (const s of [-1, 1]) k.box(w / 2 + (i - 1) * 0.65 + s * 0.1, 5.63, -0.06, 0.02, 0.4, 0.03, paint)
        k.box(w / 2, 5.63, -0.06, 1.9, 0.02, 0.03, paint)
        k.box(w / 2, 6.55, 0.012, 0.07, 0.34, 0.03, '#8a4a38')
        k.box(w / 2, 6.58, 0.012, 0.2, 0.07, 0.03, '#8a4a38')
        k.box(w / 2, slopeAt(face) + 0.02, 0.05, w, 0.05, 0.14, '#d9d8d0')
        k.box(0.5, 5.5, 0.09, 0.26, 0.32, 0.14, '#e4e1d6')
      },
    }
  )
  const reach = (y: number) => (y - low) / pitch - out
  for (const s of [-1, 1]) {
    const u = s < 0 ? d0 : d1
    // Cheek from the face back into the slope.
    const ring: Point[] = [
      [u, slopeAt(face), -face],
      [u, eaves, -face],
      [u, eaves, -reach(eaves)],
    ]
    const [p, q, r] = s < 0 ? [ring[2], ring[0], ring[1]] : [ring[0], ring[2], ring[1]]
    k.tri(p, q, r, render.tint)
    slope(
      k,
      [
        [u + s * 0.22, eaves - 0.19, -face + 0.2],
        [mid, apex, -face + 0.2],
        [mid, apex, -reach(apex)],
        [u + s * 0.22, eaves - 0.19, -reach(eaves - 0.19)],
      ],
      tiles
    )
    valley(k, [u, eaves, -reach(eaves)], [mid, apex, -reach(apex)], [s, 0], [-s * 0.02, 0.02], 0.12, '#b9bdbd')
    const l = Math.hypot(w / 2 + 0.22, apex - eaves + 0.19)
    k.box(
      (mid + u + s * 0.22) / 2,
      (apex + eaves - 0.19) / 2 - 0.1,
      -face + 0.18,
      l,
      0.14,
      0.06,
      '#8a5140',
      0,
      0,
      -s * Math.atan2(apex - eaves + 0.19, w / 2 + 0.22)
    )
  }
  k.box(mid, apex + 0.03, -(face - 0.2 + reach(apex)) / 2, 0.22, 0.08, reach(apex) - face + 0.2, clay)

  // Long low dormer near the ridge, under a flatter lift of the tiles.
  const [b0, b1, near] = [4.75, 7.45, 3.95]
  const head = slopeAt(near) + 0.85
  k.at(b0, 0, -near + 0.02, 0, () => {
    panel(k, 0, b1 - b0, slopeAt(near) - 0.1, head, 0, flat(paint))
    k.at(0.1, 0, 0.08, 0, () =>
      mullioned(k, b1 - b0 - 0.2, slopeAt(near) + 0.2, head - 0.08, 2, { transom: 0, frame: paint })
    )
  })
  for (const s of [-1, 1]) {
    const u = s < 0 ? b0 : b1
    const ring: Point[] = [
      [u, slopeAt(near), -near],
      [u, head, -near],
      [u, ridge - 0.02, -crown],
    ]
    const [p, q, r] = s < 0 ? [ring[2], ring[0], ring[1]] : [ring[0], ring[2], ring[1]]
    k.tri(p, q, r, '#c9ccca')
  }
  slope(
    k,
    [
      [b0 - 0.12, head - 0.02, -near + 0.22],
      [b1 + 0.12, head - 0.02, -near + 0.22],
      [b1 + 0.12, ridge + 0.02, -crown],
      [b0 - 0.12, ridge + 0.02, -crown],
    ],
    tiles
  )
  k.box((b0 + b1) / 2, head - 0.05, -near + 0.22, b1 - b0 + 0.24, 0.08, 0.05, white)
  stack(k, {
    u: [9.3, 10.5],
    v: [crown + 0.5, crown + 1.2],
    foot: 7,
    top: 9.9,
    brick: red,
    red: coat('brick:#8c5340'),
    bands: [9.1],
    flare: 0.12,
    pots: 4,
    high: 0.5,
  })
}

const model: BuildingDetail = {
  id: 'w166374912',
  name: '37 Pretoria Road',
  view: [762.9, -1026.9, 756.2, -1026.6, 3.6],
  wall: 'brick:#c58a72',
  roof: 'slate:#a5644b',
  eaves: 3.45,
  mass(k) {
    onSite(k, 'dormer', () => {
      front(k)
      gables(k)
      roofs(k)
      pave(
        k,
        [
          [0.1, -5],
          [5.5, -5],
          [5.5, 0],
          [0.1, 0],
        ],
        'pavers:#a08070'
      )
      pave(
        k,
        [
          [5.5, -1.7],
          [end, -1.7],
          [end, 0.5],
          [5.5, 0.5],
        ],
        'pavers:#a58674'
      )
    })
    grounds(k, 'dormer', {
      brick: coat('brick:#855a49'),
      coping: '#7c4c3b',
      leaves: ['#a3bb52', '#8fae4f', '#b5c962', '#7d9c43'],
      core: ['#86a04a', '#7a9443'],
    })
    return true
  },
}
export default model
