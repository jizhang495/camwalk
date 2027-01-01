import { climber } from '../climber'
import type { Kit } from '../kit'
import { panel, windowGlass } from '../wallPanel'
import { masonry } from './ansteyOutbuildings'
import { glazed, pitched, sheet, type P3 } from './placeParts'
import { returns, stock } from './places/plans/sloaneCourt'

const buff = 'mixedStock:#fff5d7:#af9e82:0.83'
const frame = '#eeeae2'
const shadow = '#403b33'
const slate = 'slate:#838382'

// Deeper corbelling and two bands below the necks of the tall paired stacks.
function partyWall(k: Kit, x: number, aerial: boolean) {
  const wall = 'stock:#bbac8f'
  const z = -1.338
  k.box(x, 6.658, z, 0.832, 2.822, 0.919, wall)
  for (const [y, w] of [
    [6.067, 0.157],
    [6.179, 0.104],
    [7.683, 0.101],
    [7.778, 0.176],
    [7.855, 0.231],
  ]) {
    k.box(x, y, z, 0.832 + w, 0.093, 0.919 + w, wall)
  }
  for (const s of [-1, 1]) {
    k.box(x + s * 0.214, 8.117, z, 0.361, 0.416, 0.579, 'stock:#b7ad95')
    k.box(x + s * 0.214, 8.342, z, 0.388, 0.081, 0.61, 'stone:#9f9682')
    k.box(x + s * 0.214, 6.971, z + 0.474, 0.203, 1.308, 0.109, wall)
  }
  if (aerial) {
    const u = x + 0.813,
      metal = 'metal:#5a5852'
    k.rod(u, 5.788, z, u, 8.829, z, 0.026, metal, 5)
    k.rod(x + 0.425, 7.359, z, u, 7.359, z, 0.021, metal, 5)
    k.rod(u - 0.641, 8.802, z, u + 0.266, 8.802, z, 0.011, metal, 4)
  }
}

// Slight splay to the brick heads, with a straight line at the soffit.
function lintel(k: Kit, x: number, y: number, w: number) {
  const point = (u: number, h: number): P3 => [x + u * (w + 0.586 * h), y + h, 0.021]
  const count = 2 * Math.floor(4.62 * w) + 1
  for (let j = 0; j < count; j++) {
    const a = (j + 0.052) / count - 0.5,
      b = (j + 0.948) / count - 0.5
    sheet(
      k,
      [point(a, 0), point(b, 0), point(b, 0.234), point(a, 0.234)],
      ['#ad9978', '#b1a485', '#9d8d73', '#bdb292'][j % 4]
    )
  }
}

function pane(k: Kit, x: number, id: number, ground = false) {
  const w = ground ? 1.743 : 1.277,
    h = ground ? 1.477 : 1.17,
    y = ground ? 1.533 : 3.867
  const n = ground ? 3 : 2
  panel(k, x, y, 0.007, w + 0.071, h + 0.07, shadow)
  windowGlass(k, x, y, 0.014, w, h, id, ground, ground ? 'glass:#434a45' : 'glass:#6c726f')
  if (id === 3 || id === 4 || id === 5 || id === 7) {
    for (const s of [-1, 1]) {
      panel(k, x + s * w * 0.253, y, 0.024, w * 0.462, h - 0.128, '#b0afab')
      for (let j = 0; j < 5; j++)
        panel(k, x + s * w * (0.082 + j * 0.084), y, 0.028, 0.029, h - 0.147, '#9f9c9a')
    }
  }
  for (let j = 0; j <= n; j++) k.box(x + (w - 0.068) * (j / n - 0.5), y, 0.051, 0.073, h, 0.073, frame)
  for (const s of [-1, 1]) k.box(x, y + s * (h / 2 - 0.032), 0.051, w, 0.068, 0.072, frame)
  if (ground || id % 2 === 0)
    k.box(x + (ground ? 0 : w / 4), y + h / 2 - 0.354, 0.047, w / n, 0.064, 0.068, frame)
  k.box(x, y - h / 2 - 0.047, 0.079, w + 0.113, 0.085, 0.206, 'stone:#cbc4af')
  if (ground) lintel(k, x, y + h / 2 + 0.042, w + 0.041)
}

function threshold(k: Kit, x: number, finish: string) {
  k.box(x, 1.131, 0.012, 0.936, 2.236, 0.031, shadow)
  k.box(x, 1.161, 0.036, 0.828, 2.087, 0.064, finish)
  for (const s of [-1, 1]) {
    k.box(x + s * 0.444, 1.133, 0.082, 0.064, 2.218, 0.085, 'stone:#aea58d')
    k.box(x + s * 0.181, 0.559, 0.073, 0.257, 0.723, 0.032, '#dad5c9')
  }
  k.box(x, 1.668, 0.082, 0.637, 0.869, 0.021, 'glass:#5a635d')
  k.box(x, 1.091, 0.092, 0.247, 0.062, 0.024, 'metal:#716146')
  lintel(k, x, 2.239, 1.002)
}

function additions(k: Kit) {
  const [l, r, b, f] = returns,
    mid = -23.076
  masonry(k, [l, mid, b, f], 2.718, buff)
  sheet(
    k,
    [
      [l, 4.567, f],
      [mid, 4.567, f],
      [mid, 2.734, b],
      [l, 2.734, b],
    ],
    slate
  )
  for (const x of [l, mid]) {
    k.at(x, 0, f, x === l ? -Math.PI / 2 : Math.PI / 2, () => {
      const span = (f - b) * (x === l ? -1 : 1)
      sheet(
        k,
        [
          [Math.min(0, span), 2.717, 0],
          [Math.max(0, span), 2.717, 0],
          [0, 4.555, 0],
        ],
        buff
      )
    })
  }
  masonry(k, [mid, r, b, f], 4.842, buff)
  k.box((mid + r) / 2, 4.858, (b + f) / 2, r - mid + 0.131, 0.142, f - b + 0.199, '#554e46')
  k.at(0, 0, b, Math.PI, () => {
    for (const x of [32.329, 27.438, 20.774]) glazed(k, x, 0.967, 1.356, 1.183)
    glazed(k, 20.774, 3.126, 1.425, 1.172)
  })
}

export function cottages(k: Kit) {
  const [l, r, b, f] = stock
  masonry(k, stock, 4.564, buff)
  k.at((l + r) / 2, 0, (b + f) / 2, 0, () =>
    pitched(k, {
      w: (r - l) / 2,
      d: (f - b) / 2,
      eaves: 4.564,
      ridge: 5.976,
      hips: [1.779, 1.937],
      wall: buff,
      finish: slate,
      trim: '#69584a',
      over: 0.134,
    })
  )
  additions(k)
  partyWall(k, -28.604, false)
  partyWall(k, -23.095, true)
  k.at(0, 0, f, 0, () => {
    for (const [i, x] of [-32.341, -30.149, -27.258, -24.705, -21.877, -19.62].entries()) pane(k, x, i)
    for (const [i, x] of [-31.846, -26.852, -21.541].entries()) pane(k, x, i + 6, true)
    threshold(k, -29.591, 'enamel:#dde0d4')
    threshold(k, -24.042, 'enamel:#c5c7bc')
    threshold(k, -18.622, 'enamel:#e8e3d9')
    for (const x of [-33.603, -26.049]) k.rod(x, -0.11, 0.08, x, 4.452, 0.093, 0.044, 'enamel:#544d40', 6)
    climber(k, [
      [-30.539, 0.044],
      [-30.694, 1.185],
      [-30.436, 2.212],
      [-31.374, 2.568],
      [-32.447, 2.464],
    ])
    climber(k, [
      [-30.69, 1.017],
      [-30.259, 2.276],
      [-29.524, 2.521],
      [-28.977, 2.465],
    ])
  })
}
