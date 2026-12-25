import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  coat,
  dim,
  flat,
  mullioned,
  roof,
  rooflight,
  sheet,
  slope,
  type Look,
  type Point,
} from '../regional/defrevilleParts'
import { grounds, onSite, pave } from '../regional/hamiltonParts'
import { metalWall, type Pane } from '../regional/modernParts'
import { downpipe } from '../regional/tenisonMasonry'
import type { BuildingDetail } from './types'

// 94 Chesterton Road, flats from the 1970s in brown brick below one very steep roof
// of purple-brown slates. On the garden side it falls from the ridge almost to the
// ground, with balconies cut into both ends of the slope.
// Only the west end of the front shows, at the edge of a photograph of The Hamiltons:
// https://www.geograph.org.uk/photo/4020871 (10 June 2014)
// The garden side stands behind Hamilton Court in the agents' views:
// https://www.rightmove.co.uk/properties/96621568
// Roof, wings and balconies follow the height survey of 2022. The rest of the front,
// with its door, is an estimate.
const brown = coat('gault:#8d6c4c'),
  yellow = coat('gault:#bd9a63'),
  slates = coat('slate:#655a5a'),
  wood = '#2f2b28'
const look: Look = { brick: brown, red: brown, stone: '#6d5c4c', frame: wood }
const left = 0.8,
  right = 13.35,
  front = 0.8,
  crown = 5.65,
  foot = 15.1
const eaves = 7.85,
  ridge = 11.75
const fall = 0.775
/** Height of the roof over a point in the plot. */
const height = (v: number) =>
  v < crown ? ridge - ((crown - v) * (ridge - eaves)) / (crown - front) : ridge - (v - crown) * fall

/** Balconies cut into the garden slope: near edge at the top, far edge, and their decks. */
const cuts: [number, number, number][] = [
  [7.2, 8.7, 8.1],
  [10.2, 11.8, 5.45],
  [13.1, 14.55, 2.8],
]
const columns: Vec2[] = [
  [left + 0.45, left + 2.15],
  [right - 2.15, right - 0.45],
]

function shell(k: Kit) {
  const w = right - left
  const row = (x: number, wide: number, lights = 2): Pane[] => [
    { x, w: wide, low: 3.7, top: 5, lights },
    { x, w: wide, low: 6.2, top: 7.45, lights },
  ]
  metalWall(
    k,
    [left, front],
    [right, front],
    eaves,
    look,
    [
      ...row(1.7, 1.7),
      ...row(4.75, 1.2),
      ...row(7.8, 1.2),
      ...row(w - 1.75, 1.7),
      { x: 1.8, w: 2, low: 0.95, top: 2.3, lights: 3 },
      { x: 6.25, w: 1.7, low: 0.05, top: 2.3, lights: 2 },
      { x: w - 1.8, w: 2, low: 0.95, top: 2.3, lights: 3 },
    ],
    {
      frame: wood,
      more: () => {
        // Boarded canopy along the ground floor.
        k.box(w / 2, 2.72, 0.5, w - 0.3, 0.3, 1, dim(wood, 1.15))
        k.box(w / 2, 2.89, 0.5, w - 0.2, 0.05, 1.1, '#74777a')
        for (const x of [4.4, 8.2]) k.box(x, 1.3, 0.92, 0.12, 2.6, 0.12, wood)
        for (const x of [0.22, w - 0.22]) downpipe(k, x, eaves - 0.15, 0, '#2b2827')
      },
    }
  )
  // Both ends rise to the ridge and fall with the long slope.
  const end = foot - front
  const line: Vec2[] = [
    [0, eaves],
    [crown - front, ridge],
    [end, height(foot)],
  ]
  const small = (x: number, low: number): Pane => ({ x, w: 0.6, low, top: low + 1.1 })
  const flank: Look = { ...look, brick: yellow, stone: '#94794f' }
  metalWall(
    k,
    [right, front],
    [right, foot],
    line,
    flank,
    [small(3.2, 3.8), small(3.2, 6.4), small(6.4, 0.95)],
    {
      frame: wood,
    }
  )
  metalWall(
    k,
    [left, foot],
    [left, front],
    line.map(([x, y]): Vec2 => [end - x, y]).reverse(),
    flank,
    [small(end - 3.2, 3.8), small(end - 3.2, 6.4), small(end - 6.4, 0.95)],
    { frame: wood }
  )
  // Low wall under the garden slope between the two wings.
  metalWall(
    k,
    [right, foot],
    [left, foot],
    height(foot),
    flank,
    [
      { x: 4.4, w: 1.8, low: 0.1, top: 2.3, lights: 2 },
      { x: 8, w: 1.8, low: 0.1, top: 2.3, lights: 2 },
    ],
    { frame: wood }
  )
}

function slates2(k: Kit) {
  const P = (u: number, v: number, lift = 0): Point => [u, height(v) + lift, -v]
  const patch = (u0: number, u1: number, v0: number, v1: number) =>
    slope(k, [P(u0, v0), P(u1, v0), P(u1, v1), P(u0, v1)], slates)
  const [a, b] = [left - 0.12, right + 0.12]
  const low = foot + 0.3
  patch(a, b, front - 0.32, crown)
  // Between the balconies the garden slope runs on in strips.
  const [[l0, l1], [r0, r1]] = columns
  patch(a, l0, crown, low)
  patch(l1, r0, crown, low)
  patch(r1, b, crown, low)
  for (const [u0, u1] of columns) {
    let from = crown
    for (const [near, far] of cuts) {
      patch(u0, u1, from, near)
      from = far
    }
    patch(u0, u1, from, low)
    for (const [near, far, deck] of cuts) {
      const top = height(near)
      // Glazed doors at the back, a deck, two cheeks and a timber rail with plants.
      k.at(u1, 0, -near, Math.PI, () => {
        sheet(k, 0, u1 - u0, deck, top, 0, '#2c2a29')
        k.at(0.08, 0, 0.07, 0, () =>
          mullioned(k, u1 - u0 - 0.16, deck + 0.08, top - 0.16, 2, { transom: 0, frame: wood })
        )
      })
      for (const [u, s] of [
        [u0, 1],
        [u1, -1],
      ]) {
        const ring: Point[] = [
          [u, deck, -near],
          [u, deck, -far],
          [u, height(far), -far],
          [u, top, -near],
        ]
        const order = s > 0 ? ring.slice().reverse() : ring
        const tint = '#c9b9a0'
        k.tri(order[0], order[1], order[2], tint)
        k.tri(order[0], order[2], order[3], tint)
        k.box(
          u + s * 0.02,
          (height(far) + top) / 2 + 0.05,
          -(near + far) / 2,
          0.1,
          0.09,
          Math.hypot(far - near, top - height(far)),
          '#e4ded0',
          Math.atan2(fall, 1) * -1
        )
      }
      slope(
        k,
        [
          [u0, deck, -near],
          [u1, deck, -near],
          [u1, deck, -far],
          [u0, deck, -far],
        ],
        flat('#8a857c')
      )
      k.at(u1, 0, -far, Math.PI, () => {
        const w = u1 - u0
        // Inner face of the brick front, then the rail outside.
        sheet(k, 0, w, deck, height(far), -0.02, '#5b4636')
        k.box(w / 2, height(far) + 0.1, 0.02, w + 0.1, 0.26, 0.14, '#7a4a35')
        k.box(w / 2, height(far) + 0.27, 0, w, 0.12, 0.2, '#54693c')
      })
      k.at(u0, 0, -far, 0, () => sheet(k, 0, u1 - u0, deck, height(far), 0.02, '#5b4636'))
      k.box((u0 + u1) / 2, top + 0.02, -near, u1 - u0 + 0.12, 0.1, 0.12, '#e4ded0')
    }
  }
  // Ridge tiles, gutters and dark verges.
  k.box((a + b) / 2, ridge + 0.02, -crown, b - a, 0.09, 0.26, '#4d4140')
  k.box((a + b) / 2, height(front - 0.32) - 0.04, -(front - 0.37), b - a, 0.14, 0.12, '#262423')
  k.box((a + b) / 2, height(front) - 0.2, -front + 0.14, b - a - 0.1, 0.22, 0.3, wood)
  k.box((a + b) / 2, height(low) - 0.04, -low - 0.05, b - a, 0.12, 0.12, '#262423')
  for (const u of [a, b])
    for (const [p, q] of [
      [front - 0.32, crown],
      [crown, low],
    ]) {
      const long = Math.hypot(q - p, height(q) - height(p))
      k.box(
        u,
        (height(p) + height(q)) / 2 - 0.09,
        -(p + q) / 2,
        0.05,
        0.2,
        long,
        wood,
        Math.atan2(height(q) - height(p), q - p)
      )
    }
  const back = Math.atan(fall)
  for (const [v, w, h] of [
    [7.7, 0.8, 1],
    [10.8, 1.15, 0.9],
  ])
    for (const u of [4.2, 5.7, 8, 9.5]) rooflight(k, u, height(v) + 0.03, v, Math.PI, back, w, h)
  const pitch = Math.atan((ridge - eaves) / (crown - front))
  for (const u of [3, 7, 11.4]) rooflight(k, u, height(2.9) + 0.03, 2.9, 0, pitch, 1.15, 0.75)
}

/** Low brick stores at both ends of the garden side. */
function wings(k: Kit) {
  for (const [u0, u1, v1] of [
    [1.1, 5, 18.3],
    [9.9, 13.35, 17.8],
  ]) {
    metalWall(k, [u1, foot], [u1, v1], 2.7, { ...look, brick: yellow }, [], { frame: wood })
    metalWall(
      k,
      [u1, v1],
      [u0, v1],
      2.7,
      { ...look, brick: yellow },
      [{ x: (u1 - u0) / 2, w: 1.6, low: 0.95, top: 2.2, lights: 2 }],
      {
        frame: wood,
      }
    )
    metalWall(k, [u0, v1], [u0, foot], 2.7, { ...look, brick: yellow }, [], { frame: wood })
    roof(k, {
      u: [u0, u1],
      v: [foot - 0.4, v1],
      along: 'v',
      eaves: 2.7,
      ridge: 3.95,
      ends: ['plain', 'hip'],
      hip: 1.8,
      over: 0.2,
      cover: slates,
      board: wood,
      gutter: '#262423',
    })
  }
}

const model: BuildingDetail = {
  id: 'w166369122',
  name: '94 Chesterton Road',
  view: [809.8, -1235.2, 813, -1222.8, 5],
  wall: 'stock:#9a7d5e',
  roof: 'slate:#8a7372',
  eaves,
  mass(k) {
    onSite(k, 'slated', () => {
      shell(k)
      slates2(k)
      wings(k)
      pave(
        k,
        [
          [0, -11.2],
          [13.2, -11.2],
          [13.2, front],
          [0, front],
        ],
        'asphalt:#a8a29a'
      )
    })
    grounds(k, 'slated', {
      brick: coat('gault:#8d6c4c'),
      coping: '#7a5f47',
      shrubs: [
        { at: [2.2, -0.6], wide: 1.6, high: 1.2, tint: '#5f7a3f' },
        { at: [11.3, -0.7], wide: 1.7, high: 1.3, tint: '#6b8047' },
        { at: [3.5, -7.6], wide: 2.2, high: 2.4, tint: '#4f6a34' },
      ],
    })
    return true
  },
}
export default model
