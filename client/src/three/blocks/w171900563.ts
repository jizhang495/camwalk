import type { Kit } from '../kit'
import {
  coat,
  dim,
  door,
  front,
  iron,
  onWall,
  panel,
  placed,
  porthole,
  range,
  roof,
  smallPanes,
  type Door,
  type Look,
  type Sash,
  type Vec2,
  stack,
} from '../regional/causewayParts'
import { yardWalls, zebra } from '../regional/causewayPlan'
import { climber } from '../regional/defrevilleParts'
import { downpipe } from '../regional/tenisonMasonry'
import type { BuildingDetail } from './types'

// The former Zebra at 80 Maids' Causeway, a pub rebuilt in the 1930s. The draft Kite
// Conservation Area Appraisal of 26 November 2013 calls it vacant and boarded up.
//
// Seen: https://capturingcambridge.org/barnwell/maids-causeway/80-maids-causeway/ (read on 25 December 2026),
// a recent undated colour picture from the north-west, one of the 1960s from the north-east, and one by
// Roy Hammans of the 1980s from Fitzroy Lane with the stack, the bracketed eaves and the yard wall.
// https://www.geograph.org.uk/photo/3911325 (11 January 2014), front and James Street side.
// Measured: eaves and ridge in the Environment Agency survey of 11 December 2019.
// Estimates: the rear, the doors on Fitzroy Lane beyond the arched one, and the gate to the yard.
// The signs are gone, so the fascia is blank.
const brick = coat('brick:#71483b'),
  render = coat('render:#ead3b4'),
  tiles = coat('plain:#4d3d34'),
  orange = 'brick:#a65a3e'
const green = '#24403a',
  white = '#ebe8dd',
  tar = 'matte:#232224'
const lower: Look = { brick, red: coat('brick:#93523d'), stone: '#8c8170', frame: white },
  upper: Look = { brick: render, red: render, stone: '#6d5f4c', frame: white }
const [W, D] = [15, 7.5]
const band = 3.12,
  eaves = 6.35,
  bay = { l: 3, r: 12, pier: 0.9, out: 0.12 }

/** Small-pane window in an opening: middle, width, foot and head, then lights, panes across and up. */
type Panes = [x: number, w: number, low: number, top: number, lights: number, cols: number, rows: number]
const hole = ([x, w, low, top]: Panes): Door => ({ x, w, foot: low, top, deep: 0.14 })
const glazing = (k: Kit, all: Panes[]) => {
  for (const [x, w, low, top, lights, cols, rows] of all) {
    smallPanes(k, x, w, low, top, lights, cols, rows, -0.1, white)
    k.box(x, low - 0.04, 0.03, w + 0.1, 0.09, 0.16, '#5b5246')
  }
}

/** Black plinth and the projecting course under the render. */
function courses(k: Kit, w: number, gaps: Vec2[] = []) {
  let from = 0
  for (const [a, b] of [...gaps, [w, w] as Vec2]) {
    if (a > from) k.box((from + a) / 2, 0.1, 0.02, a - from, 0.9, 0.06, tar)
    from = b
  }
  k.box(w / 2, band - 0.05, 0.05, w + 0.08, 0.1, 0.12, orange)
  k.box(w / 2, band - 0.13, 0.03, w + 0.04, 0.07, 0.08, brick.tint)
}

function ground(k: Kit) {
  front(k, [0, 0], [bay.l, 0], band, lower, {
    more: (w) => {
      courses(k, w)
      porthole(k, 1.42, 1.98, 0.36, orange)
    },
  })
  front(k, [bay.r, 0], [W, 0], band, lower, {
    more: (w) => {
      courses(k, w)
      porthole(k, w - 1.42, 1.98, 0.36, orange)
      k.box(w - 0.55, 1.2, 0.05, 0.3, 0.32, 0.12, '#c9c6ba')
    },
  })
  // Towards James Street: three lights, one light and the door between two more.
  const side: Panes[] = [
    [3.9, 2.05, 1.05, 2.72, 3, 2, 4],
    [5.75, 0.8, 1.05, 2.72, 1, 2, 4],
    [8.02, 2.5, 1.05, 2.72, 3, 2, 4],
  ]
  const way: Door = { x: 8.02, w: 0.92, foot: 0.1, top: 1.02, deep: 0.14 }
  front(k, [0, 10.25], [0, 0], [[0, band], [2.7, band], [10.25, band]], lower, {
    doors: [...side.map(hole), way],
    more: (w) => {
      courses(k, w, [[way.x - 0.46, way.x + 0.46]])
      glazing(k, side)
      door(k, { x: way.x, w: 0.95, foot: 0.1, top: 2.15, paint: '#4a2f24', style: 'glazed', z: -0.02, frame: white })
      k.box(way.x, 0, 0.2, 1.2, 0.16, 0.4, 'stone:#8f887b')
    },
  }) // prettier-ignore
  // Towards Fitzroy Lane: the arched side door and a plain one.
  const arched: Door = { x: 1.35, w: 1.02, foot: 0.32, top: 2.86, rise: 0.5 },
    plain: Door = { x: 3.75, w: 1.0, foot: 0.12, top: 2.3 }
  front(k, [W, 0], [W, D], band, lower, {
    doors: [arched, plain],
    more: (w) => {
      courses(
        k,
        w,
        [arched, plain].map(({ x, w: wide }): Vec2 => [x - wide / 2, x + wide / 2])
      )
      door(k, { x: 1.35, w: 1.02, foot: 0.32, top: 2.36, paint: '#4b3226', fan: 0.48, style: 'glazed', bars: 4, frame: '#3c2a21' }) // prettier-ignore
      door(k, { x: 3.75, w: 1.0, foot: 0.12, top: 2.28, paint: '#22292b', style: 'four', frame: '#22292b' })
      for (const i of [0, 1])
        k.box(1.35, 0.2 - i * 0.18, 0.2 + i * 0.28, 1.6 + i * 0.5, 0.2, 0.42, 'stone:#8f887b')
      climber(k, [[2.1, 3.1], [3.6, 3.5], [5.4, 3.3], [7.2, 2.7]], 1.5, 190, ['#5d7a3d', '#6d8a45', '#4e6b35', '#7c9450'], 0.24, 0.1) // prettier-ignore
    },
  })
}

/** Brick bay in the middle of the front, with its windows, blank fascia and parapet. */
function middle(k: Kit) {
  const { l, r, pier, out } = bay,
    w = r - l,
    inner: Vec2 = [pier, w - pier]
  const low: Panes[] = [
    [2.12, 2.0, 1.12, 3.0, 3, 2, 4],
    [4.5, 2.05, 1.12, 3.0, 3, 2, 4],
    [6.88, 2.0, 1.12, 3.0, 3, 2, 4],
  ]
  const high: Panes[] = [
    [1.95, 1.05, 4.12, 5.62, 2, 2, 4],
    [4.5, 1.6, 4.12, 5.62, 3, 2, 4],
    [7.05, 1.05, 4.12, 5.62, 2, 2, 4],
  ]
  front(k, [l, -out], [r, -out], 7.3, lower, {
    doors: [...[...low, ...high].map(hole), { x: 4.5, w: 0.95, foot: 0.12, top: 1.1, deep: 0.14 }],
    more: () => {
      glazing(k, [...low, ...high])
      // Render between the upper windows, brick on end over them.
      const at = high.map(([x, wide]): Vec2 => [x - wide / 2, x + wide / 2])
      let from = inner[0]
      for (const [a, b] of [...at, [inner[1], inner[1]] as Vec2]) {
        panel(k, from, a, 3.92, 5.72, 0.014, render)
        from = b
      }
      for (const [a, b] of at) {
        panel(k, a, b, 3.92, 4.06, 0.014, render)
        k.box((a + b) / 2, 5.8, 0.012, b - a + 0.1, 0.24, 0.04, orange)
      }
      // Dark green fascia without its letters, the sill band and the plinth.
      k.box(w / 2, 3.5, 0.07, inner[1] - inner[0], 0.56, 0.14, green)
      k.box(w / 2, 3.83, 0.13, inner[1] - inner[0] + 0.08, 0.1, 0.28, '#1c302c')
      k.box(w / 2, 3.2, 0.09, inner[1] - inner[0], 0.06, 0.2, '#1c302c')
      for (const [a, b] of [
        [inner[0], 4.02],
        [4.98, inner[1]],
      ])
        k.box((a + b) / 2, 1.04, 0.05, b - a, 0.09, 0.14, green)
      for (const [a, b] of [
        [0, 4.02],
        [4.98, w],
      ])
        k.box((a + b) / 2, 0.1, 0.02, b - a, 0.9, 0.06, tar)
      door(k, {
        x: 4.5,
        w: 0.95,
        foot: 0.12,
        top: 2.3,
        paint: green,
        style: 'glazed',
        z: -0.02,
        frame: dim(green, 0.8),
      })
      k.box(4.5, 0.02, 0.2, 1.3, 0.18, 0.42, 'stone:#8f887b')
      // Two boards with an animal's head in relief hung between the windows.
      for (const x of [3.3, 5.7]) k.box(x, 2.1, 0.03, 0.3, 0.62, 0.05, '#2b2c2c')
      // Piers at the ends run up as buttresses, and the parapet steps down on them.
      for (const s of [-1, 1]) {
        const x = w / 2 + s * (w / 2 - pier / 2)
        k.box(x, 3.2, 0.03, pier, 7.7, 0.1, brick.tint)
        k.box(x, 7.12, -0.12, pier + 0.12, 0.12, 0.5, 'stone:#7d7264')
        k.box(x, band - 0.05, 0.1, pier + 0.05, 0.1, 0.12, orange)
        k.box(x, 6.0, 0.09, pier + 0.02, 0.24, 0.02, orange)
        k.box(x, 0.1, 0.09, pier + 0.03, 0.9, 0.05, tar)
      }
      k.box(w / 2, 6.95, -0.16, inner[1] - inner[0], 1.0, 0.3, brick.tint)
      k.box(w / 2, 7.48, -0.12, inner[1] - inner[0] + 0.12, 0.1, 0.5, 'stone:#7d7264')
      k.box(w / 2, 7.37, 0.0, inner[1] - inner[0], 0.14, 0.06, brick.tint)
      // Iron arm of the former hanging sign.
      k.rod(4.5, 6.35, 0.05, 4.5, 6.5, 0.95, 0.025, iron, 6)
      for (const x of [0.45, w - 0.45]) {
        k.rod(x, 3.3, 0.1, x, 3.3, 0.45, 0.02, iron, 6)
        k.ball(x, 3.36, 0.5, 0.17, 0.17, 0.17, 'glass:#c7bfa2')
      }
      downpipe(k, 0.02, 6.0, 0, iron, 0.16)
    },
  })
  for (const [a, b] of [
    [[l, 0], [l, -out]],
    [[r, -out], [r, 0]],
  ] as [Vec2, Vec2][])
    onWall(k, a, b, (d) => panel(k, 0, d, -0.4, 7.05, 0, brick)) // prettier-ignore
  // Back of the parapet over the tiles.
  onWall(k, [r, 0.4], [l, 0.4], (d) => panel(k, 0, d, 5.8, 7.4, 0, brick))
}

function first(k: Kit) {
  const g = 0.04
  const small = (x: number, w = 1.05): Sash => ({ x, w, low: 4.05, top: 5.55, cols: 4, rows: 2, head: 'none' })
  front(k, [-g, -g], [bay.l, -g], eaves, upper, { base: band, sashes: [] })
  front(k, [bay.r, -g], [W + g, -g], eaves, upper, { base: band })
  front(k, [-g, D + g], [-g, -g], eaves, upper, { base: band, sashes: [small(1.5), small(5.2)] })
  front(k, [W + g, -g], [W + g, D + g], eaves, upper, { base: band })
  front(k, [W + g, D + g], [-g, D + g], eaves, upper, {
    base: band - 0.2,
    sashes: [small(4), small(8), small(12)],
  })
  roof(k, { u: [-g, W + g], v: [0, D], along: 'u', eaves, ridge: 9.15, ends: ['hip', 'hip'], hip: 3.9, over: 0.5, cover: tiles, board: '#e4dfd2', gutter: iron.split(':')[1] }) // prettier-ignore
  // Brackets under the eaves.
  const under = eaves - 0.3
  const row = (a: Vec2, b: Vec2) =>
    onWall(k, a, b, (w) => {
      const n = Math.round(w / 0.5)
      for (let i = 0; i < n; i++) k.box(((i + 0.5) / n) * w, under, 0.2, 0.09, 0.13, 0.36, '#ddd6c4')
    })
  row([0, 0], [bay.l, 0])
  row([bay.r, 0], [W, 0])
  row([0, D], [0, 0])
  row([W, 0], [W, D])
  row([W, D], [0, D])
  const paint = { brick: coat('brick:#64392c'), flare: 0.06, pots: 3, high: 0.22, tint: '#7d5644' }
  stack(k, { ...paint, u: [13.75, 14.45], v: [4.3, 5.5], foot: 5.8, top: 10.45 })
  stack(k, { ...paint, u: [0.7, 1.4], v: [3.0, 4.3], foot: 5.8, top: 10.2 })
}

function rear(k: Kit) {
  range(k, { u: [0, 10.1], v: [D, 10.25], look: lower, eaves: 3.15, skip: ['front', 'left'], sashes: { back: [{ x: 2.2, w: 1, low: 1.2, top: 2.2, cols: 2 }, { x: 7, w: 1, low: 1.2, top: 2.2, cols: 2 }] } }) // prettier-ignore
  onWall(k, [W, D], [10.1, D], (w) => panel(k, 0, w, -0.5, band, 0, brick))
  // Yard wall along Fitzroy Lane, patched in several bricks, with stepped piers.
  for (const line of yardWalls)
    for (let i = 1; i < line.length; i++)
      onWall(k, line[i - 1], line[i], (w) => {
        const high = 2.65
        k.box(w / 2, high / 2 - 0.3, 0, w, high + 0.6, 0.24, 'stock:#a98d72')
        k.box(w / 2, 0.55, 0, w, 0.24, 0.26, 'brick:#7a4636')
        k.box(w / 2, high + 0.05, 0, w + 0.04, 0.1, 0.3, 'brick:#8c5a47')
        for (let x = 1.2; x < w - 0.4; x += 2.5) {
          k.box(x, high / 2 - 0.35, 0.03, 0.44, high + 0.3, 0.34, 'stock:#a58a70')
          k.box(x, high - 0.16, 0.03, 0.48, 0.1, 0.38, 'brick:#7a4636')
        }
      })
}

export default {
  id: zebra.id,
  name: 'Former Zebra',
  view: [974.2, -458.2, 979.4, -445.2, 4],
  eaves,
  roofRise: 2.8,
  mass: (k) => {
    placed(k, zebra, () => {
      ground(k)
      middle(k)
      first(k)
      rear(k)
    })
    return true
  },
} satisfies BuildingDetail
