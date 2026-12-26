import type { Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import {
  coat,
  flat,
  ground,
  on,
  panel,
  roof,
  slope,
  stack,
  wall,
  type Light,
  type Look,
  type Point,
} from '../regional/defrevilleParts'
import { casements, downpipe, leaves } from '../regional/tenisonMasonry'
import { dormer, glazing, lowRange, onFront, showroom } from '../regional/trafalgarParts'
import type { BuildingDetail } from './types'

// 52 and 52a Chesterton Road, an old house with a shop which stayed when the
// bank next to it was replaced: the officers' report of 4 July 2018 on
// 17/2157/FUL calls it a neighbour. Photographs of July 2017
// (https://www.geograph.org.uk/photo/5478922) and March 2015
// (https://www.geograph.org.uk/photo/4475549) show the dark front, two white
// dormers and the shop, one of July 2020 its east side. The name over the shop
// may have changed since 2017, so the board is blank. The rear follows the
// Environment Agency survey, its windows are an estimate.
const soot: Look = {
  brick: coat('gault:#8d7f64'),
  red: coat('gault:#8d7f64'),
  stone: '#e6e4dc',
}
const slates = coat('slate:#5f6062'),
  sides = coat('slate:#6d7175')
const east = 11.99,
  west = 18.52
/** Upper wall, ridge and rear wall. */
const face = 0.95,
  crown = 4.5,
  back = 8.3,
  end = 15.6
const eaves = 5.5,
  ridge = 8.35
const pitch = (ridge - eaves) / (crown - face)
/** The rear wing keeps to the west side. */
const wing = 14.9

function shop(k: Kit) {
  const top = 2.62
  const w = west - east
  const hole = (l: number, r: number, low: number): Light => ({
    x: (l + r) / 2,
    w: r - l,
    low,
    top,
    panes: 'open',
    head: 'none',
    deep: 0.08,
  })
  const pale: Look = { ...soot, brick: coat('gault:#b3a07c') }
  wall(k, [east, 0], [west, 0], 2.68, pale, {
    base: -0.3,
    lights: [hole(0.72, 4.75, 0.62), hole(4.75, 5.72, 0.04)],
    more: () => {
      const white = '#e9e7e0'
      showroom(k, 0.72, 4.75, 0.62, top, 1.8, '#65625c', 0.08)
      glazing(k, 0.72, 4.75, 0.62, top, -0.07, {
        posts: [2.06, 3.41],
        rails: [2.02],
        frame: white,
        bar: 0.075,
        glass: 'plateGlass:#a1b7be',
      })
      k.box(2.73, 0.58, 0.05, 4.2, 0.08, 0.2, white)
      // Door with four panels and a light over it.
      glazing(k, 4.75, 5.72, 2.02, top, -0.07, { frame: white, bar: 0.06 })
      leaves(k, 5.235, 0.05, 0.84, 1.95, -0.06, 1, '#3f4a4d', [
        [0.16, 0.8, false],
        [0.94, 1.82, true],
      ])
      for (const x of [4.79, 5.68]) k.box(x, 1.03, -0.02, 0.08, 1.98, 0.1, white)
      k.box(5.235, 0.03, 0.1, 1, 0.08, 0.34, '#a9a294')
      // Board over the shop, with its moulding.
      k.box(w / 2, 3.0, 0.09, w - 0.06, 0.66, 0.16, '#42474a')
      k.box(w / 2, 3.0, 0.176, w - 0.3, 0.46, 0.02, '#4c5255')
      k.box(w / 2, 3.38, 0.14, w, 0.1, 0.34, '#dcdad2')
    },
  })
  // Lead roof of the shop up to the wall of the house.
  slope(
    k,
    [
      [east, 3.4, 0],
      [west, 3.4, 0],
      [west, 3.55, -face],
      [east, 3.55, -face],
    ],
    flat('#7b7f82')
  )
  for (const [a, b] of [
    [
      [east, face],
      [east, 0],
    ],
    [
      [west, 0],
      [west, face],
    ],
  ] as [Vec2, Vec2][])
    on(k, a, b, (l) => panel(k, 0, l, -0.3, 3.42, 0, soot.brick))
}

function house(k: Kit) {
  const w = west - east
  const sash = (x: number): Light => ({ x, w: 1.02, low: 3.72, top: 5.12, panes: [2, 1], head: 'none' })
  wall(k, [east, face], [west, face], eaves, soot, {
    base: 3.3,
    lights: [sash(1.92), sash(4.6)],
    more: () => {
      // Flared white lintels.
      for (const x of [1.92, 4.6])
        for (const [i, [a, b]] of [
          [0.6, 0.63],
          [0.63, 0.67],
          [0.67, 0.72],
        ].entries())
          k.box(x, 5.18 + i * 0.075, 0.014, a + b, 0.076, 0.05, '#e6e4dc')
      downpipe(k, 5.95, eaves - 0.2, 3.45, '#dddbd3')
      k.box(0.55, 4.35, 0.07, 0.16, 0.42, 0.12, '#2b2c2d')
    },
  })
  const gable = (a: Vec2, b: Vec2) => {
    const flip = a[1] > b[1]
    const at = (v: number) => (flip ? back - v : v - face)
    const line: Vec2[] = [
      [at(face), eaves],
      [at(crown), ridge],
      [at(back), eaves],
    ]
    wall(k, a, b, flip ? line.reverse() : line, soot, { base: 2.4 })
  }
  gable([west, face], [west, back])
  gable([east, back], [east, face])
  wall(k, [west, back], [east, back], eaves, soot, {
    lights: [{ x: west - 13.4, w: 0.9, low: 3.5, top: 4.9, panes: [2, 1] }],
  })
  roof(k, {
    u: [east, west],
    v: [face, back],
    along: 'u',
    at: crown,
    eaves: [eaves, eaves],
    ridge,
    ends: ['plain', 'plain'],
    over: 0.2,
    cover: slates,
    board: '#e8e6de',
    gutter: '#dddbd3',
  })
  k.box((east + west) / 2, ridge + 0.02, -crown, w, 0.09, 0.22, '#55524f')
  k.at(east, 0, -face, 0, () => {
    for (const x of [1.72, 4.5])
      dormer(
        k,
        {
          x,
          half: 0.66,
          back: 0.62,
          eaves,
          pitch,
          top: 7.42,
          apex: 7.95,
          cover: slates,
          cheek: sides,
          front: flat('#85898b'),
          over: 0.24,
          verge: 0.3,
        },
        () => {
          k.box(x, 6.78, 0.01, 1.06, 1.14, 0.05, '#eeece4')
          casements(k, { x, w: 0.98, sill: 6.25, head: 7.3 }, 0.04, 2, 1, 2, '#eeece4')
        }
      )
  })
  // The survey shows a wide flat dormer over the rear slope.
  const [l, r] = [13.6, west - 0.25],
    v = back - 0.45,
    top = 8.1
  on(k, [r, v], [l, v], (long) => {
    panel(k, 0, long, eaves + 0.2, top, 0, sides)
    for (const x of [1.1, 3.4]) {
      k.box(x, 7.1, 0.01, 1.36, 1.2, 0.05, '#eeece4')
      casements(k, { x, w: 1.28, sill: 6.55, head: 7.65 }, 0.04, 2, 1, 1, '#eeece4')
    }
    k.box(long / 2, top + 0.02, 0.05, long + 0.1, 0.14, 0.12, '#dddbd3')
  })
  const inside = crown + 0.1
  for (const u of [l, r]) {
    const tri: Point[] = [
      [u, eaves + 0.3, -v],
      [u, top, -v],
      [u, top, -inside],
    ]
    k.tri(tri[0], tri[1], tri[2], '#5b5f62')
    k.tri(tri[0], tri[2], tri[1], '#5b5f62')
  }
  slope(
    k,
    [
      [l, top, -v],
      [r, top, -v],
      [r, top + 0.12, -inside],
      [l, top + 0.12, -inside],
    ],
    flat('#6b6e70')
  )
  stack(k, {
    u: [west - 0.42, west + 0.08],
    v: [crown - 0.55, crown + 0.75],
    foot: ridge - 1,
    top: ridge + 1.15,
    brick: coat('gault:#84765c'),
    pots: 4,
    flare: 0.07,
    high: 0.42,
    tint: '#b3a48a',
  })
}

function rear(k: Kit) {
  const low = 4.8,
    high = 5.55
  // Its door and windows look over the yard on the east side.
  const lights: Light[] = [
    { x: 1.3, w: 0.92, low: 0.04, top: 2.1, panes: 'open', deep: 0.1 },
    { x: 3.6, w: 1.1, low: 0.95, top: 2.2, panes: [2, 1] },
    { x: 2.1, w: 0.7, low: 3.4, top: 4.4, panes: [1, 1] },
    { x: 5.0, w: 0.9, low: 3.2, top: 4.5, panes: [2, 1] },
  ]
  wall(k, [wing, end], [wing, back], low, soot, {
    lights,
    more: (w) => {
      leaves(k, 1.3, 0.05, 0.9, 2.02, -0.08, 1, '#46555e', [
        [0.16, 0.86, false],
        [1.0, 1.88, true],
      ])
      downpipe(k, w - 0.4, low - 0.2, 0.05)
    },
  })
  wall(
    k,
    [19, end],
    [wing, end],
    [
      [0, low],
      [19 - 16.95, high],
      [19 - wing, low],
    ],
    soot,
    { lights: [{ x: 2.05, w: 0.95, low: 3.1, top: 4.4, panes: [2, 1] }] }
  )
  wall(k, [west, back], [19, end], low, soot)
  roof(k, {
    u: [wing, 18.98],
    v: [back - 0.4, end],
    along: 'v',
    at: 16.95,
    eaves: low,
    ridge: high,
    ends: ['plain', 'gable'],
    over: [0.18, 0.04],
    verge: 0.08,
    cover: slates,
    board: '#4a4643',
  })
  stack(k, {
    u: [16.6, 17.3],
    v: [end - 0.75, end - 0.2],
    foot: low,
    top: 6.6,
    brick: coat('gault:#84765c'),
    pots: 2,
    flare: 0.05,
    high: 0.35,
  })
  lowRange(
    k,
    [
      [east, back],
      [wing, back],
      [wing, back + 2.3],
      [east, back + 2.3],
    ],
    2.65,
    { brick: soot.brick, walls: [2, 3] }
  )
  if (k.scope === 'building') return
  terrain(k, () => {
    for (const [a, b] of [
      [
        [wing, end],
        [12, end],
      ],
    ] as [Vec2, Vec2][])
      on(k, a, b, (w) => {
        k.box(w / 2, 0.92, 0, w, 1.86, 0.22, soot.brick.tint)
        k.box(w / 2, 1.88, 0, w, 0.08, 0.28, '#a39a88')
      })
  })
}

const model: BuildingDetail = {
  id: 'w166374902',
  name: '52 Chesterton Road',
  tenantUnverified: true,
  view: [631.8, -1176.6, 626.5, -1163.6, 3.9],
  wall: soot.brick.tint,
  roof: slates.tint,
  eaves,
  mass(k) {
    onFront(k, 'corner', () => {
      shop(k)
      house(k)
      rear(k)
      if (k.scope === 'building') return
      ground(
        k,
        [
          [east, 0.02],
          [west, 0.02],
          [west, -4.3],
          [east, -3.6],
        ],
        'flags:#cfc9bd'
      )
    })
    return true
  },
}
export default model
