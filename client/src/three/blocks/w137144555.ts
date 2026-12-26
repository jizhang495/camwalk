import type { Kit } from '../kit'
import {
  archedDoor,
  coat,
  cream,
  door,
  front,
  iron,
  onWall,
  panel,
  placed,
  range,
  slates,
  sooty,
  type Look,
  type Sash,
  stack,
} from '../regional/causewayParts'
import { opticians } from '../regional/causewayPlan'
import { downpipe } from '../regional/tenisonMasonry'
import type { BuildingDetail } from './types'

// 28 to 34 Newmarket Road, a low row beside the Cambridge Buddhist Centre. The end house has a white
// gable to the road with a wide arched recess.
//
// Seen: https://www.geograph.org.uk/photo/5364958 (21 April 2017) and https://www.geograph.org.uk/photo/6442456
// (27 October 2018), the gable, its sash and maroon door, the white passage wall and the start of the tan row.
// The sign of an optician in those pictures belonged to a tenant of 2014 to 2019 and is left out.
// Measured: ridges, eaves and stacks in the Environment Agency survey of 11 December 2019.
// Estimates: the doors and windows of the tan row and all of the rear.
const white: Look = {
    brick: coat('painted:#e4e1d7'),
    red: coat('painted:#dedacf'),
    stone: '#d9d5c9',
    frame: cream,
  },
  tan: Look = { brick: coat('gault:#b0986c'), red: coat('gault:#bda87c'), stone: cream, frame: cream }
const two = (x: number, low: number, top: number, w = 0.98): Sash => ({ x, w, low, top, cols: 2, rows: 1 })

export default {
  id: opticians.id,
  name: '28 to 34 Newmarket Road',
  view: [1161.5, -470.6, 1161.9, -456.5, 3],
  eaves: 5.2,
  roofRise: 1.3,
  mass: (k) => {
    placed(k, opticians, () => {
      gable(k)
      row(k)
    })
    return true
  },
} satisfies BuildingDetail

function gable(k: Kit) {
  // Passage wall with a door, between the gable and the theatre house.
  front(k, [0, 0.4], [1.3, 0.4], 3, white, {
    doors: [{ x: 0.62, w: 0.86, foot: 0.05, top: 2.15, deep: 0.12 }],
    more: (w) => {
      door(k, { x: 0.62, w: 0.86, foot: 0.05, top: 2.15, paint: '#dcd8cc', style: 'four', z: -0.1 })
      k.box(w / 2, 3.03, -0.08, w, 0.08, 0.3, '#cbc7ba')
    },
  })
  onWall(k, [1.3, 0.62], [0, 0.62], (w) => panel(k, 0, w, -0.4, 3, 0, white.brick))
  onWall(k, [0, 5.9], [0, 0.4], (w) => panel(k, 0, w, -0.4, 2.7, 0, white.brick))
  onWall(k, [1.3, 5.9], [0, 5.9], (w) => panel(k, 0, w, -0.4, 2.7, 0, white.brick))
  const way = { x: 2.72, w: 0.95, foot: 0.12, top: 2.62 }
  range(k, {
    u: [1.3, 4.9],
    v: [0, 5],
    look: white,
    along: 'v',
    eaves: 5.05,
    ridge: 6.45,
    ends: ['gable', 'plain'],
    over: 0.14,
    skip: ['back'],
    sashes: { front: [two(1.5, 3.05, 4.62, 1.08), { x: 1.1, w: 1.3, low: 1.1, top: 2.55, cols: 2, rows: 1 }] },
    doors: { front: [way] },
    more: {
      front: () => {
        door(k, { x: way.x, w: way.w, foot: way.foot, top: 2.2, paint: '#6a2b33', light: 0.4, style: 'four' })
        k.box(way.x, 0, 0.18, 1.15, 0.22, 0.38, 'stone:#a69c88')
        // The recess: a wide segmental arch and its two piers stand forward of the wall.
        const { x, half } = { x: 1.5, half: 1.12 }
        for (const s of [-1, 1]) k.box(x + s * (half + 0.12), 3.95, 0.03, 0.24, 2.3, 0.1, white.brick.tint)
        const n = 12
        for (let i = 0; i < n; i++) {
          const t = Math.PI * ((i + 0.5) / n)
          k.box(x + (half + 0.12) * Math.cos(t), 5.1 + 0.52 * Math.sin(t), 0.032, 0.2, 0.36, 0.102, white.brick.tint, 0, 0, Math.atan2(0.52 * Math.sin(t), (half + 0.12) * Math.cos(t))) // prettier-ignore
        }
        k.box(1.8, 2.82, 0.03, 3.5, 0.1, 0.08, '#d6d2c6')
        downpipe(k, 3.48, 4.9, 0, iron)
      },
    },
  })
  stack(k, { u: [1.35, 1.95], v: [3.1, 4.3], foot: 5, top: 8.2, brick: sooty, flare: 0.08, pots: 2, high: 0.5 })
  stack(k, {
    u: [4.75, 5.35],
    v: [2.3, 3.5],
    foot: 5.8,
    top: 7.4,
    brick: sooty,
    flare: 0.08,
    pots: 2,
    high: 0.45,
  })
}

function row(k: Kit) {
  const eaves = 5.2,
    ridge = 6.55
  // White house, a little behind the others.
  range(k, {
    u: [4.9, 8.55],
    v: [0.18, 5.4],
    look: white,
    eaves,
    ridge,
    at: 2.95,
    ends: ['plain', 'plain'],
    over: 0.16,
    skip: ['left', 'right', 'back'],
    sashes: { front: [two(1.05, 3.2, 4.65), two(2.7, 3.2, 4.65), two(2.55, 0.95, 2.45, 1.05)] },
    doors: { front: [archedDoor(1.05, 0.88, 0.14, 2.1)] },
    more: {
      front: () => {
        door(k, { x: 1.05, w: 0.88, foot: 0.14, top: 2.1, paint: '#38506a', fan: 0.42, style: 'four', bars: 1 })
        k.box(1.05, 0, 0.15, 1.05, 0.24, 0.34, 'stone:#a69c88')
      },
    },
  })
  const cells = [0, 1, 2].map((i) => i * 3.78)
  const sashes = cells.flatMap((u) => [two(u + 1.1, 3.2, 4.65), two(u + 2.8, 3.2, 4.65), two(u + 2.75, 0.95, 2.45, 1.08)]) // prettier-ignore
  const doors = cells.map((u) => archedDoor(u + 1.1, 0.9, 0.14, 2.1))
  range(k, {
    u: [8.55, 19.9],
    v: [0, 6.8],
    look: tan,
    eaves: [eaves, 4.75],
    ridge,
    at: 2.9,
    ends: ['plain', 'gable'],
    over: 0.18,
    sashes: { front: sashes },
    doors: { front: doors },
    more: {
      front: (w) => {
        cells.forEach((u, i) => {
          door(k, { x: u + 1.1, w: 0.9, foot: 0.14, top: 2.1, paint: ['#2f4a3b', '#5b2c2a', '#e3dfd3'][i], fan: 0.43, style: 'four', bars: 1 }) // prettier-ignore
          k.box(u + 1.1, 0, 0.15, 1.05, 0.24, 0.34, 'stone:#a69c88')
        })
        k.box(w / 2, 2.98, 0.015, w, 0.1, 0.06, tan.red.tint)
        for (const x of [0.12, 7.56, w - 0.12]) downpipe(k, x, eaves - 0.2, 0, iron)
      },
    },
  })
  // Second roof behind, over the whole row.
  range(k, {
    u: [1.3, 17.65],
    v: [5, 9.2],
    look: tan,
    eaves: 4.9,
    ridge: 6.05,
    over: [0, 0.18],
    skip: ['front'],
    sashes: { back: [1.8, 5.2, 8.9, 12.6, 15.2].flatMap((x) => [two(x, 3.1, 4.4), two(x, 0.95, 2.4)]) },
  })
  for (const u of [8.3, 12.1, 15.9]) stack(k, { u: [u, u + 0.6], v: [2.3, 3.5], foot: 5.8, top: 7.5, brick: sooty, flare: 0.08, pots: 4, high: 0.45 }) // prettier-ignore
}
