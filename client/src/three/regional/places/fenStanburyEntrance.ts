import { rigid, type Kit } from '../../kit'
import { dish } from '../matthewsVillaParts'
import type { Place } from '../placePainters'
import { glazed, houseDoor, pitched, sheet } from '../placeParts'
import { downpipe } from '../quaysideParts'
import { paintYard, stand } from '../yardParts'
import { gate, pair, pairYaw, row, rowYaw, yard } from './plans/fenStanburyEntrance'

// The three houses at the entrance to Stanbury Close stand behind
// little open lawns. The lower northern end steps back and its
// porch stands on brick piers instead of timber brackets.
// https://www.onthemarket.com/details/19215839/
const turn = Math.PI / 2
const buff = 'stock:#d4bf97'
const cream = 'render:#e8dfca'
const frame = '#eae7da'
const oak = '#392f28'
const roof = 'concreteTile:#635c50'
const pipe = 'metal:#3b3632'

function porch(k: Kit, x: number, end: boolean, narrow: boolean) {
  houseDoor(k, x, 0.165, end ? '#412f2b' : '#38302d', frame, false)
  k.box(x, 1.161, 0.111, 0.264, 0.062, 0.034, 'metal:#a58e5e')
  k.box(x, 1.778, 0.103, 0.128, 0.386, 0.031, 'glass:#736f69')
  const w = end ? 0.877 : narrow ? 0.649 : 0.778
  const bottom = end ? 2.372 : 2.537
  const top = bottom + 0.722
  sheet(
    k,
    [
      [x - w, bottom, 1.066],
      [x + w, bottom, 1.066],
      [x + w, top, 0.006],
      [x - w, top, 0.006],
    ],
    roof
  )
  k.box(x, bottom - 0.042, 1.041, 2 * w, 0.143, 0.116, oak)
  for (const side of [-1, 1]) {
    const u = x + side * (w - 0.11)
    k.box(u, bottom + 0.269, 0.503, 0.091, 0.127, 1.237, oak, 0.598)
    if (end) k.box(u, bottom / 2 - 0.121, 0.734, 0.272, bottom + 0.153, 0.322, buff)
    else {
      k.box(u, bottom - 0.621, 0.112, 0.084, 1.236, 0.121, oak)
      k.rod(u, bottom - 0.959, 0.116, u, bottom - 0.091, 0.889, 0.041, oak, 5)
    }
  }
  const meter = x + (narrow ? 0.724 : 0.837)
  k.box(meter, 0.935, 0.068, narrow ? 0.264 : 0.392, 0.616, 0.121, '#d7d4c4')
  k.box(meter, 0.399, 0.091, 0.054, 0.591, 0.061, '#a4a18e')
}

function upstairs(k: Kit, x: number, end: boolean) {
  const y = end ? 3.458 : 3.892
  const half = end ? 0.901 : 0.854
  if (end) {
    k.at(x, 0, -1.137, turn, () =>
      pitched(k, {
        w: 1.268,
        d: half,
        eaves: 4.846,
        ridge: 5.977,
        finish: roof,
        wall: cream,
        over: 0.077,
        verge: 0.091,
        trim: pipe,
      })
    )
    k.box(x, 4.126, 0.045, half * 2, 1.448, 0.177, cream)
  }
  k.at(x, 0, end ? 0.137 : 0.005, 0, () => {
    glazed(k, 0, y, 2 * half - 0.094, 1.126, { frame, lights: 3 })
    for (let i = -8; i <= 8; i++)
      k.box(0.099 * i, y - 0.183, 0.025, 0.094, 0.182, 0.112, i % 4 ? buff : 'stock:#bdac84')
    if (end)
      for (const u of [-0.533, 0, 0.533]) {
        k.box(u, y + 0.563, 0.053, 0.021, 1.037, 0.016, frame)
        k.box(u, y + 0.534, 0.052, 0.505, 0.023, 0.022, frame)
      }
  })
}

function terrace(k: Kit, left: number, right: number, door: number, upper: number, lower: number) {
  const end = left < 0
  const d = end ? 4.034 : 4.08,
    w = right - left,
    x = (left + right) / 2
  const eave = end ? 4.924 : 5.268,
    ridge = end ? 7.992 : 8.396
  const line = end ? 2.049 : 2.46
  k.box(x, (eave - 0.419) / 2, -d, w, eave + 0.419, d * 2, buff)
  k.box(x, (line + eave) / 2, -0.012, w, eave - line, 0.037, cream)
  k.at(x, 0, -d, 0, () =>
    pitched(k, { w: w / 2, d, eaves: eave, ridge, wall: buff, finish: roof, over: 0.213, verge: 0, trim: pipe })
  )
  if (end) {
    k.box(-3.755, 1.031, -10.028, 2.653, 2.978, 3.943, buff)
    k.box(-3.755, 2.594, -10.057, 2.748, 0.192, 4.004, '#686755')
    k.at(-3.755, 0, -12.001, Math.PI, () => glazed(k, 0, 0.902, 1.677, 1.276, { frame, lights: 2 }))
    downpipe(k, -3.088, 0.118, 4.774, pipe)
  } else if (left === 0) downpipe(k, -0.069, 0.063, 5.106, pipe)
  porch(k, door, end, w < 4)
  upstairs(k, upper, end)
  glazed(k, lower, end ? 0.816 : 1.147, end ? 1.553 : 1.16, end ? 1.157 : 1.092, {
    frame,
    lights: end ? 3 : 2,
    transom: end ? 0 : 0.59,
  })
  if (end) {
    for (const u of [-0.49, 0, 0.49]) k.box(lower + u, 1.383, 0.057, 0.022, 1.025, 0.027, frame)
    k.box(lower, 1.431, 0.063, 1.492, 0.028, 0.017, frame)
  }
  const corner = end ? right - 0.135 : left === 0 ? 0.166 : right - 0.139
  for (let i = 0; i < 10; i++)
    k.box(corner, line + 0.136 + i * 0.261, 0.018, i % 2 ? 0.351 : 0.259, 0.257, 0.053, buff)
  k.at(x, 0, -2 * d, Math.PI, () => {
    // Photographs 17 and 18 show brick on the back and render on the front.
    const u = end ? -1.409 : left === 0 ? 0.427 : 0.314
    glazed(k, u, end ? 3.3 : 3.519, 1.691, 1.189, { frame, lights: 3 })
    glazed(k, u, 0.241, 1.704, 1.96, { frame, lights: 2, glass: 'glass:#39403e' })
    for (let i = -8; i <= 8; i++)
      k.box(u + i * 0.1, 2.323, 0.009, 0.094, 0.21, 0.034, i % 3 ? buff : 'stock:#c8a677')
    if (left === 0) {
      dish(k, -0.951, 4.302)
      dish(k, -1.721, 3.376)
      k.rod(-1.721, 0.346, 0.024, -1.721, 3.311, 0.024, 0.009, oak, 4)
    } else if (end) {
      for (let j = 0; j < 5; j++) k.box(x + 0.088, 4.817 - j * 0.103, 0.016, 0.224, 0.073, 0.067, buff)
    } else downpipe(k, -w / 2 + 0.093, 0.067, 5.223, pipe)
  })
}

function part(left: number, right: number, door: number, upper: number, lower: number) {
  return (k: Kit) =>
    rigid(k, 7.553, () =>
      k.at(row[0], 0, row[1], rowYaw, () =>
        k.at(0, 0, left < 0 ? -1.337 : 0, 0, () => terrace(k, left, right, door, upper, lower))
      )
    )
}

// A separate, older pair behind the boarded return. The wider
// southern house has an extra bay at the back.
function semi(k: Kit, north: boolean) {
  const left = north ? 0 : 5.966,
    right = north ? 5.966 : 14.876
  const middle = (left + right) / 2,
    depth = north ? 12.456 : 11.15
  const rear = north ? 3.244 : right
  const bricks = north ? 'mixedStock:#c5af89:#e1c696:0.314' : 'stock:#c9b386'
  const tile = north ? 'pantile:#b67150' : 'concreteTile:#82594b'
  k.box(middle, 2.511, -3.848, right - left, 5.918, 7.696, bricks)
  k.at(middle, 0, -3.848, 0, () =>
    pitched(k, {
      w: (right - left) / 2,
      d: 3.848,
      eaves: 5.47,
      ridge: 7.824,
      wall: bricks,
      finish: tile,
      over: 0.246,
      verge: 0,
      hips: north ? [3.665, 0] : [0, 3.665],
      trim: '#ece2d7',
    })
  )
  k.box((left + rear) / 2, 1.103, -(depth + 7.696) / 2, rear - left, 3.114, depth - 7.696, bricks)
  k.box((left + rear) / 2, 2.698, -(depth + 7.76) / 2, rear - left, 0.14, depth - 7.696, '#6f695d')
  const x = north ? 1.12 : 12.905
  for (const u of north ? [3.651] : [7.586, 10.074]) {
    glazed(k, u, 1.024, 1.901, 1.363, { frame, lights: 3, transom: 0.672, lintel: 'stock:#ad9279' })
    glazed(k, u, 3.622, 1.827, 1.255, { frame, lights: 3, transom: 0.691 })
  }
  houseDoor(k, x, 0.184, north ? '#695344' : '#435554', frame)
  glazed(k, x, 3.778, 1.09, 1.113, { frame, lights: 2, transom: 0.681 })
  k.box(x, 2.522, 0.325, 1.789, 0.137, 0.771, '#dbceb0')
  for (const y of [2.992, 3.093]) k.box(middle, y, 0.011, right - left, 0.067, 0.041, 'stock:#ae8464')
  k.at((left + rear) / 2, 0, -depth, Math.PI, () => {
    glazed(k, 0.774, 0.969, 1.149, 1.268, { frame, lights: 2 })
    houseDoor(k, -0.693, 0.156, frame)
  })
  downpipe(k, north ? 0.18 : 14.62, 0.079, 5.277, pipe)
  if (north)
    k.at(0, 0, 0, -turn, () => {
      glazed(k, -2.968, 3.673, 1.578, 1.279, { frame, lights: 3, transom: 0.686 })
      glazed(k, -8.791, 1.249, 1.456, 1.084, { frame, lights: 2 })
    })
}

export default {
  *paint(k) {
    yield* paintYard(k, yard)
    stand(k, gate, rowYaw, () => {
      k.box(0.68, 0.902, 0, 0.289, 1.983, 0.293, buff)
      k.box(0.68, 1.909, 0, 0.316, 0.106, 0.313, 'stock:#9b6041')
      for (const h of [0.267, 1.446]) k.box(0, h, 0.071, 1.03, 0.117, 0.046, oak)
      for (const s of [-1, 1]) k.box(0.008, 0.862 + s * 0.279, 0.071, 1.055, 0.087, 0.041, oak, 0, 0, s * 0.548)
    })
  },
  homes: {
    w800526296: part(-5.097, 0, -4.073, -1.957, -1.897),
    w800526297: part(0, 4.151, 1.006, 2.548, 2.685),
    w800526298: part(4.151, 7.394, 4.82, 6.266, 6.309),
    w211724264: (k) => rigid(k, 7.625, () => k.at(pair[0], 0, pair[1], pairYaw, () => semi(k, true))),
    w211724226: (k) => rigid(k, 7.625, () => k.at(pair[0], 0, pair[1], pairYaw, () => semi(k, false))),
  },
} satisfies Place
