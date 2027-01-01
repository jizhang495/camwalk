import type { Kit } from '../../kit'
import { clump } from '../../plants'
import { length, yawOf } from '../../streetPlan'
import { brickWall, onGround, pier } from '../brickWalls'
import { coat } from '../homeFinish'
import type { Place } from '../placePainters'
import { pave, pitched } from '../placeParts'
import { table } from '../prospectParts'
import { boards, tent, boxes, pickets, pubAt, pubYaw, shopAt, tables, walls } from './plans/carlton'

// The Carlton Arms entrance and the adjoining colonnade. Stonegate's
// photograph 24 looks through the forecourt opening towards the two bars.
// https://www.stonegatepubpartners.co.uk/find-a-pub/carlton-arms_022074
// https://www.geograph.org.uk/photo/52415
const brick = coat('gault:#c6ab85:#977e60:0.49')
const coping = 'stone:#aea690'

function thresholds(k: Kit) {
  onGround(k, pubAt(23.155, 0), pubYaw, () => {
    for (let i = 0; i < 3; i++) {
      const depth = 1.12 - i * 0.267
      k.box(0, i * 0.135 + 0.05, depth / 2, 1.59, 0.17, depth, coping)
    }
    for (const [d, h] of [
      [0.27, 1.278],
      [0.961, 1.052],
    ])
      k.cyl(-0.73, h / 2, d, 0.028, 0.028, h, 'metal:#374653', 6)
    k.rod(-0.73, 1.346, 0.063, -0.73, 1.002, 1.113, 0.031, 'metal:#374653', 7)
  })
  onGround(k, pubAt(3.53, 0), pubYaw, () => {
    k.box(0, 0.144, 1.153, 1.486, 0.165, 2.349, coping, 0.17)
    k.box(0, 0.032, 0.448, 1.442, 0.326, 0.89, coping)
    for (const [d, h] of [
      [0.187, 1.269],
      [2.109, 0.971],
    ])
      k.cyl(0.689, h / 2, d, 0.026, 0.026, h, 'metal:#778088', 7)
    k.rod(0.689, 1.287, 0.075, 0.689, 0.949, 2.251, 0.032, 'metal:#778088', 7)
  })
}

function pubBoard(k: Kit, w: number, right: boolean) {
  for (const s of [-1, 1]) k.box(s * (w / 2 - 0.17), 1.37, 0, 0.091, 0.831, 0.094, 'metal:#272e32')
  k.box(0, 1.896, 0, w, 1.413, 0.112, '#193040')
  k.box(0, 1.896, 0.058, w - 0.093, 1.326, 0.019, '#cfc8b8')
  k.box(0, 1.896, 0.073, w - 0.12, 1.301, 0.017, '#1d222b')
  k.sign(0, 2.357, 0.089, 0.65, 0.132, 'THE', 'transparent', '#f9f5ee', 0, {
    border: false,
    tracking: 0.11,
    weight: 500,
  })
  k.sign(0, 2.164, 0.089, w - 0.31, 0.218, 'CARLTON ARMS', 'transparent', '#f9f5ee', 0, {
    border: false,
    tracking: 0.057,
    weight: 500,
  })
  k.sign(
    0,
    1.777,
    0.089,
    w - 0.42,
    0.165,
    right ? 'RESTAURANT' : 'POOL  ·  DARTS',
    'transparent',
    '#eae8e3',
    0,
    { border: false, font: 'Arial,sans-serif', weight: 500 }
  )
  k.sign(0, 1.525, 0.089, w - 0.42, 0.165, right ? 'PUBLIC BAR' : 'BEER GARDEN', 'transparent', '#eae8e3', 0, {
    border: false,
    font: 'Arial,sans-serif',
    weight: 500,
  })
}

function planter(k: Kit, i: number) {
  for (const s of [-1, 1]) {
    k.box(s * 0.591, 0.245, 0, 0.093, 0.511, 0.431, '#713622', 0, 0, -0.143 * s)
    for (let j = 0; j < 4; j++) k.box(0, 0.129 + 0.098 * j, s * 0.19, 1.273, 0.092, 0.043, '#a5523a')
  }
  k.box(0, 0.42, 0, 1.177, 0.071, 0.345, '#46362b')
  for (let j = 0; j < 6; j++) {
    const x = (j - 2.5) * 0.193
    clump(k, [x, 0.448, 0], 0.238, 0.313, j % 2 ? '#829143' : '#496a32', { cards: 6, seed: i + j })
    if (i > 1)
      for (const s of [-1, 1])
        clump(k, [x, 0.488, s * 0.092], 0.193, 0.197, j % 3 ? '#da5a3f' : '#f1a486', {
          cards: 4,
          seed: i + j + s,
          spikes: true,
        })
  }
  if (i < 2) clump(k, [i ? 0.21 : -0.24, 0.439, 0], 0.752, 0.795, '#b5ab57', { cards: 15 })
}

function beerGarden(k: Kit) {
  for (const [x, d] of tent)
    onGround(k, pubAt(x, d), pubYaw, () => {
      k.box(0, 1.094, 0, 0.086, 2.242, 0.086, 'metal:#ddd6c8')
    })
  onGround(k, pubAt(-1.38, 2.31), pubYaw, () => {
    pitched(k, {
      w: 1.567,
      d: 1.65,
      eaves: 2.206,
      ridge: 2.946,
      finish: '#eee8d9',
      wall: '#ded9cf',
      over: 0.068,
      verge: 0.12,
      trim: '#e1dbd0',
    })
  })
  // Short sprays from the garden over the south coping. Keep them
  // below the sign and finish before the opening for the drive.
  const [a, b] = walls[0]
  onGround(k, b, yawOf(a, b), () => {
    for (let i = 0; i < 10; i++) {
      const x = -0.52 - i * 0.328
      clump(k, [x, 0.914, -0.093], 0.413 + 0.069 * (i % 3), 0.67, i % 3 ? '#667833' : '#9fa651', {
        cards: 10,
        seed: i,
      })
      if (i < 2) clump(k, [x, 1.046, -0.114], 0.38, 0.42, '#c78879', { cards: 5, seed: i, spikes: true })
    }
  })
  for (const i of [4, 7, 9]) {
    onGround(k, pubAt(...tables[i]), pubYaw, () => {
      k.cyl(0, 1.601, 0, 0.028, 0.028, 1.802, '#907451', 7)
      k.cyl(0, 2.36, 0, 0.068, 1.151, 0.381, '#296043', 8)
      k.cyl(0, 2.108, 0, 1.151, 1.151, 0.126, '#487558', 8)
    })
  }
}

export default {
  *paint(k) {
    pave(
      k,
      [pubAt(-6.87, 0), pubAt(35.91, 0), pubAt(35.91, 15.59), pubAt(17.48, 15.51), pubAt(-6.87, 11.19)],
      -0.029,
      'aggregate:#d0b994'
    )
    // Both segments of w121179139 are paved by these polygons. The
    // darker entrance drops below the asphalt of Carlton Way at its lip.
    pave(
      k,
      [
        pubAt(-6.87, 11.19),
        pubAt(17.48, 15.51),
        pubAt(27.28, 15.51),
        pubAt(35.91, 15.59),
        pubAt(35.91, 18.511),
        pubAt(-6.87, 17.383),
      ],
      -0.034,
      'asphalt:#b9b3ab'
    )
    pave(
      k,
      [
        pubAt(17.48, 15.51),
        pubAt(27.28, 15.51),
        pubAt(26.81, 22.61),
        pubAt(22.28, 22.59),
        pubAt(18.31, 19.614),
      ],
      -0.014,
      'asphalt:#aca59a'
    )
    pave(k, [shopAt(0, 0), shopAt(24.29, 0), shopAt(24.29, 6.91), shopAt(0, 6.91)], -0.026, 'flags:#b9b0a0')
    // Short apron between the northern pub boundary and the arcade.
    pave(k, [pubAt(35.91, 10.748), shopAt(0, 0), shopAt(0, 6.91), pubAt(35.91, 18.511)], -0.03, 'flags:#b9b0a0')
    thresholds(k)
    yield
    for (const [i, line] of walls.entries()) brickWall(k, line, { high: i < 2 ? 0.94 : 0.65, brick, coping })
    for (const u of [17.48, 27.28])
      onGround(k, pubAt(u, 15.51), pubYaw, () => {
        pier(k, 0.52, 0.52, -0.148, 1.333, brick)
        k.box(0, 1.371, 0, 0.581, 0.114, 0.581, coping)
      })
    yield
    for (const [x, d] of tables) onGround(k, pubAt(x, d), pubYaw, () => table(k, '#896046'))
    beerGarden(k)
    for (const [i, [a, b]] of boards.entries())
      onGround(k, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], yawOf(a, b), () => pubBoard(k, length(a, b), i === 1))
    yield
    for (const [i, [x, d]] of boxes.entries()) onGround(k, pubAt(x, d), pubYaw, () => planter(k, i))
    for (const [a, b] of pickets)
      onGround(k, a, yawOf(a, b), () => {
        const w = length(a, b),
          n = Math.round(w / 0.133)
        for (const y of [0.18, 0.648]) k.box(w / 2, y, 0, w, 0.072, 0.064, '#815636')
        for (let i = 0; i < n; i++) k.box(((i + 0.5) * w) / n, 0.405, 0.039, 0.101, 0.797, 0.036, '#a48056')
      })
  },
} satisfies Place
