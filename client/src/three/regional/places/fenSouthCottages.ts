import { rigid, type Kit } from '../../kit'
import { panel, windowGlass } from '../../wallPanel'
import type { Place } from '../placePainters'
import { along, glazed, houseDoor, pitched, sheet } from '../placeParts'
import { downpipe } from '../quaysideParts'
import { paintYard } from '../yardParts'
import { pair, pairYaw, rail, single, singleYaw, yard } from './plans/fenSouthCottages'

// On Church Street the gap between the rendered pair and the red brick
// bungalow gives a long view down a side drive. The footway is flush
// against the pair, with separate gates in the narrow passages.
// https://www.onthemarket.com/details/15397962/
const ivory = '#f0ede4'
const pipe = 'metal:#2b2925'
const slate = 'slate:#716c68'
const turn = Math.PI / 2

// The ridge is near the street, with a much longer slope to the rear.
function roof(k: Kit, left: number, right: number, wall: string) {
  const w = right - left,
    x = (left + right) / 2
  const ridge = 6.462,
    r = -2.218
  const front = 0.147,
    back = -6.413,
    eave = 4.862,
    low = 4.553
  sheet(
    k,
    [
      [left, eave, front],
      [right, eave, front],
      [right, ridge, r],
      [left, ridge, r],
    ],
    slate
  )
  sheet(
    k,
    [
      [right, low, back],
      [left, low, back],
      [left, ridge, r],
      [right, ridge, r],
    ],
    slate
  )
  k.rod(left, ridge + 0.018, r, right, ridge + 0.018, r, 0.054, slate, 6)
  for (const [y, z] of [
    [eave, front],
    [low, back],
  ]) {
    k.box(x, y - 0.033, z, w, 0.151, 0.098, '#4c4845')
    k.box(x, y - 0.049, z + (z < 0 ? -0.072 : 0.072), w, 0.106, 0.103, pipe)
  }
  const s = left === 0 ? -1 : 1
  k.at(s < 0 ? left : right, 0, 0, s * turn, () => {
    const a = -front * s,
      b = -r * s,
      c = -back * s
    const leftEnd = s > 0 ? a : c,
      rightEnd = s > 0 ? c : a
    const leftHeight = s > 0 ? eave : low,
      rightHeight = s > 0 ? low : eave
    k.tri([leftEnd, leftHeight, 0], [rightEnd, rightHeight, 0], [b, ridge, 0], wall)
    sheet(
      k,
      [
        [leftEnd, 4.537, 0],
        [rightEnd, 4.537, 0],
        [rightEnd, rightHeight, 0],
        [leftEnd, leftHeight, 0],
      ],
      wall
    )
    for (const [u, y] of [
      [a, eave],
      [c, low],
    ]) {
      const mid = (u + b) / 2,
        dx = b - u,
        dy = ridge - y
      k.box(
        mid,
        (ridge + y) / 2 - 0.044,
        0.016,
        Math.hypot(dx, dy),
        0.124,
        0.087,
        slate,
        0,
        0,
        Math.atan2(dy, dx)
      )
    }
  })
}

function greyWindow(k: Kit, y: number, upper: boolean) {
  const x = 3.257,
    high = y + 1.328
  k.box(x, y + 0.666, 0.012, 1.755, 1.387, 0.069, '#8d8272')
  panel(k, x, y + 0.661, 0.052, 1.69, 1.331, ivory)
  windowGlass(k, x - 0.536, y + 0.667, 0.064, 0.477, 1.214, upper ? 23 : 19)
  windowGlass(k, x + 0.287, y + 0.505, 0.064, 0.998, 0.881, upper ? 81 : 13)
  // The top light over the large upper pane projects at its foot.
  if (upper) {
    k.at(x + 0.287, high - 0.059, 0.092, 0, () => {
      k.box(0, -0.145, 0.068, 1.078, 0.319, 0.057, ivory, -0.47)
      k.box(0, -0.13, 0.103, 0.985, 0.218, 0.018, 'glass:#4f5a60', -0.47)
    })
  } else windowGlass(k, x + 0.287, y + 1.121, 0.066, 0.998, 0.246, 32)
  k.box(x - 0.264, y + 0.656, 0.082, 0.067, 1.282, 0.068, ivory)
  k.box(x + 0.283, y + 0.984, 0.087, 1.054, 0.073, 0.077, ivory)
  k.box(x, y - 0.053, 0.054, 1.847, 0.093, 0.209, 'stone:#d5c9b1')
}

function frontDoor(k: Kit, x: number, grey: boolean) {
  k.box(x, 1.248, 0.017, 1.017, 2.364, 0.081, ivory)
  const paint = grey ? '#d7d6d9' : '#eae4d5'
  k.box(x, 1.247, 0.063, 0.844, 2.186, 0.061, paint)
  if (grey) {
    k.box(x, 1.909, 0.115, 0.363, 0.363, 0.061, ivory, 0, 0, Math.PI / 4)
    k.box(x, 1.909, 0.151, 0.277, 0.277, 0.019, 'glass:#38404c', 0, 0, Math.PI / 4)
    for (const y of [1.652, 2.162]) k.box(x, y, 0.124, 0.038, 0.176, 0.048, '#aca499')
  } else {
    for (const side of [-1, 1]) {
      k.box(x + side * 0.191, 1.731, 0.104, 0.223, 1.044, 0.022, 'glass:#50575b')
      k.box(x + side * 0.191, 0.59, 0.107, 0.252, 0.772, 0.029, '#ddd8cc')
    }
  }
  k.box(x, 1.094, 0.122, 0.363, 0.063, 0.059, 'metal:#776f60')
  k.box(x + (grey ? 0.323 : -0.317), 1.341, 0.131, 0.041, 0.182, 0.052, 'metal:#615949')
  k.box(x, 2.469, 0.045, 1.144, 0.1, 0.178, grey ? 'stone:#d2c8b4' : 'stone:#c3aa78')
  k.box(x, 0.043, 0.097, 1.083, 0.132, 0.329, 'stone:#b5a793')
  // The plaque beside each door sits on the window side.
  const u = x + (grey ? 0.717 : -0.74)
  k.sign(u, 1.731, 0.061, 0.218, 0.157, grey ? '40' : '38', '#4d463a', '#e2d5b8', 0, {
    font: 'Georgia,serif',
    weight: 600,
    pixelsPerMetre: 612,
  })
}

function paleWindow(k: Kit, y: number) {
  const x = 6.592
  const w = 1.618,
    h = 1.246
  glazed(k, x, y, w, h, { lights: 3, frame: ivory, glass: 'glass:#3f4950' })
  for (const s of [-1, 0, 1]) k.box(x + s * 0.519, y + 0.626, 0.056, 0.021, h, 0.022, ivory)
  for (const v of [0.317, 0.623, 0.913]) k.box(x, y + v, 0.054, w, 0.024, 0.022, ivory)
}

function brickStack(k: Kit) {
  const dark = 'paintedStock:#817468'
  k.box(4.774, 6.327, -2.166, 0.642, 1.182, 0.917, dark)
  for (const y of [6.674, 6.928]) k.box(4.774, y, -2.166, 0.741, 0.147, 1.009, 'paintedStock:#b8ae9e')
  k.cyl(4.744, 7.177, -2.153, 0.098, 0.116, 0.417, pipe, 9)
  for (const y of [7.265, 7.417]) k.cyl(4.744, y, -2.153, 0.174, 0.173, 0.05, pipe, 9)
}

function house(k: Kit, grey: boolean) {
  const wall = grey ? 'render:#d3d0ca' : 'render:#f5e3a4'
  const left = grey ? 0 : 4.798,
    right = grey ? 4.798 : 9.436
  const back = grey ? 4.798 : 7.723
  const x = (left + right) / 2,
    w = right - left
  k.box(x, 2.074, -3.125, w, 4.928, 6.25, wall)
  k.box(x, 4.734, -0.018, w, 0.393, 0.036, wall)
  k.box(x, 4.579, -6.237, w, 0.084, 0.026, wall)
  k.box(x, 0.036, 0.015, w, 0.145, 0.036, '#352e28')
  roof(k, left, right, wall)
  frontDoor(k, grey ? 1.234 : 8.324, grey)
  if (grey) {
    greyWindow(k, 1.075, false)
    greyWindow(k, 3.362, true)
    k.box(0.933, 4.557, 0.061, 0.112, 0.115, 0.102, '#746d60')
    brickStack(k)
  } else {
    for (const y of [1.116, 3.381]) paleWindow(k, y)
    k.box(8.852, 4.176, 0.069, 0.109, 0.145, 0.104, '#9b8661')
    downpipe(k, 4.864, 0.093, 4.847, pipe)
  }
  k.box((left + back) / 2, 1.092, -10.854, back - left, 2.746, 9.208, wall)
  k.box((left + back) / 2, 2.463, -10.858, back - left, 0.151, 9.325, '#6b675e')
  k.at(x, 0, -6.25, Math.PI, () => glazed(k, 0, 3.047, 1.273, 1.216, { frame: ivory }))
  k.at((left + back) / 2, 0, -15.458, Math.PI, () => {
    houseDoor(k, -0.723, 0.131, ivory)
    glazed(k, 0.612, 0.999, 1.045, 1.089, { frame: ivory, transom: 0.729 })
  })
}

function bungalow(k: Kit) {
  const brick = 'brick:#bb7c63',
    tile = 'concreteTile:#a65540'
  k.box(4.062, 1.252, -4.199, 8.124, 3.37, 8.398, brick)
  k.at(4.062, 0, -4.199, 0, () =>
    pitched(k, {
      w: 4.062,
      d: 4.199,
      eaves: 2.937,
      ridge: 5.159,
      wall: brick,
      finish: tile,
      hips: [3.047, 2.879],
      over: 0.277,
      trim: '#c5bbaa',
    })
  )
  k.box(4.061, 1.054, -11.29, 8.123, 2.882, 5.784, brick)
  k.box(4.061, 2.482, -11.317, 8.196, 0.181, 5.893, '#686459')
  for (const x of [1.354, 5.928]) {
    const wide = x > 4
    glazed(k, x, 1.195, wide ? 2.013 : 1.598, 1.292, {
      frame: ivory,
      lights: 2,
      transom: 0.704,
      lintel: 'stock:#cca18a',
    })
    if (wide) k.box(x - 0.284, 2.314, 0.059, 0.071, 0.342, 0.047, ivory)
  }
  houseDoor(k, 3.581, 0.21, '#302b2a', ivory)
  k.box(3.545, 2.541, 0.322, 1.884, 0.137, 0.703, '#e2d9c4')
  k.box(3.545, 2.721, 0.291, 1.918, 0.112, 0.82, tile, 0.346)
  for (const x of [2.621, 4.445]) k.box(x, 1.211, 0.288, 0.243, 2.577, 0.592, brick)
  downpipe(k, 4.677, 0.088, 2.818, ivory)
  k.at(8.124, 0, 0, turn, () => {
    for (const x of [2.873, 6.166, 11.644]) glazed(k, x, 1.124, 1.35, 1.24, { frame: ivory, transom: 0.698 })
    houseDoor(k, 9.226, 0.117, ivory, '#ab9884')
    downpipe(k, 7.918, 0.094, 2.74, ivory)
  })
  k.at(4.062, 0, -14.182, Math.PI, () => glazed(k, 0, 0.907, 2.112, 1.158, { frame: ivory, lights: 3 }))
}

export default {
  *paint(k) {
    yield* paintYard(k, yard)
    along(k, rail, 2, (span) => {
      for (let i = -4; i <= 4; i++) k.box((i * span) / 9, 0.887, 0, 0.015, 1.786, 0.019, pipe)
      for (const y of [0.141, 0.856, 1.64]) k.box(0, y, 0, span, 0.022, 0.022, pipe)
    })
  },
  homes: {
    w800526299: (k) => rigid(k, 7.283, () => k.at(pair[0], 0, pair[1], pairYaw, () => house(k, true))),
    w800526300: (k) => rigid(k, 7.283, () => k.at(pair[0], 0, pair[1], pairYaw, () => house(k, false))),
    w211724200: (k) => rigid(k, 7.518, () => k.at(single[0], 0, single[1], singleYaw, () => bungalow(k))),
  },
} satisfies Place
