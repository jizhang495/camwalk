import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { chair } from './girtonReading'
import { coat, panel, sheet } from './homeFinish'
import { sheet as surface, type P3 } from './placeParts'

// Chesterton Methodist Church. The windows wrap round the corners of
// the brick octagon. Two adjacent leaves are the closed emergency exit.
// https://www.eangliamethodist.org.uk/chesterton
// https://www.chestertonmethodist.org.uk/octagon.htm
const brick = coat('brick:#966544:#a99272:0.49')
const liner = coat('render:#f1dfbd')
const frame = '#e8e6da'
const fascia = '#383133'
const oak = 'weatheredOak:#7c4823'
const white = 'plateGlass:#bdc7bf'
const copper = 'metal:#8fc6b9'
const dark = 'metal:#467568'
const centre: Vec2 = [3.11, -7.08]
const top = 7.676

function light(k: Kit, x: number, width: number, door: boolean) {
  const a = x - width / 2,
    b = x + width / 2
  sheet(k, a, b, 0.836, 2.987, -0.081, white)
  for (const dx of [a + 0.028, b - 0.028]) k.box(dx, 1.545, -0.058, 0.065, 2.916, 0.128, frame)
  k.box(x, 0.481, -0.051, width - 0.081, 0.781, 0.074, frame)
  for (const y of [0.159, 0.862, 2.017, 2.948]) k.box(x, y, -0.041, width, 0.073, 0.129, frame)
  k.box(x, 3.077, -0.036, width, 0.219, 0.132, frame)
  if (door) k.box(x, 1.144, -0.144, width - 0.133, 0.042, 0.078, 'metal:#aab0ae')
  for (const [u, l] of [
    [a, -1],
    [b, 1],
  ]) {
    k.box(u + l * 0.073, 1.58, -0.267, 0.143, 2.851, 0.157, '#ae8a64')
    k.box(u + l * 0.117, 1.58, -0.341, 0.04, 2.851, 0.037, '#8d6e51')
  }
}

function wall(k: Kit, w: number, i: number) {
  const fixed = i === 7
  const left = -w / 2,
    right = w / 2
  const a = left + (fixed ? 0 : 0.859),
    b = right - (fixed || i === 6 ? 0 : 0.859)
  panel(k, a, b, -0.277, 3.4, 0, brick, i * 0.31)
  k.at(0, 0, -0.198, Math.PI, () => {
    panel(k, -b, -a, 0.111, 3.412, 0, liner)
    k.box(-(a + b) / 2, 0.576, 0.033, b - a, 1.064, 0.075, '#d2bb97')
    k.box(-(a + b) / 2, 1.127, 0.063, b - a, 0.034, 0.051, '#ac8f69')
  })
  if (a > left) light(k, left + 0.43, 0.86, i === 5)
  if (b < right) light(k, right - 0.43, 0.86, i === 4)
  k.box(0, 3.342, -0.045, w + 0.082, 0.371, 0.297, fascia)
  for (const y of [3.196, 3.331, 3.476, 3.588]) k.box(0, y, 0.014, w + 0.115, 0.024, 0.216, '#54403a')
  k.box(0, 3.611, -0.027, w + 0.187, 0.101, 0.394, dark)
  // The district photograph faces the lawn. The sign in Geograph
  // 4958059 sits two faces further round towards Green End Road.
  if (i === 1 || i === 3) {
    const label = { font: 'Arial,sans-serif', weight: 600, height: 0.85, tracking: 0.012 }
    for (const [j, word] of ['CHESTERTON', 'METHODIST', 'CHURCH'].entries())
      k.sign(
        0,
        2.956 - 0.246 * j,
        0.013,
        j === 2 ? 1.081 : 1.743,
        0.247,
        word,
        'transparent',
        '#ece9d9',
        0,
        label
      )
  }
  if (i === 0) {
    k.box(0.395, 1.571, 0.067, 1.379, 0.972, 0.116, '#22437b')
    for (let j = 0; j < 3; j++)
      k.box(0.039 + j * 0.374, 1.576, 0.133, 0.316, 0.649, 0.023, j === 1 ? '#eddfb7' : '#e8e5dc')
  }
  if (i === 3)
    k.at(0, 1.862, -0.31, Math.PI, () => {
      k.box(0, 0, 0, 0.078, 1.508, 0.111, oak)
      k.box(0, 0.287, 0, 0.912, 0.085, 0.106, oak)
    })
  if (i === 6 || i === 7) {
    k.box(0, 1.898, -0.255, 1.719, 1.266, 0.103, oak)
    k.box(0, 1.901, -0.317, 1.611, 1.166, 0.045, '#8c3525')
    for (let j = 0; j < 3; j++)
      k.box((j - 1) * 0.416, 1.886 - 0.055 * j, -0.344, 0.365, 0.579, 0.018, '#eadfcb')
  }
}

function roof(k: Kit, [x, z]: Vec2, [a, b]: Vec2, i: number) {
  const [cx, cz] = centre
  const tip: P3 = [cx, top, cz]
  const edge = (t: number, h: number): P3 => [x + (a - x) * t, h, z + (b - z) * t]
  const A = edge(0, 3.622),
    B = edge(1, 3.622)
  k.tri(A, B, tip, copper)
  const apex: P3 = [cx, top - 0.127, cz]
  surface(k, [edge(1, 3.494), edge(0, 3.494), apex], i % 2 ? 'weatheredOak:#a26837' : 'weatheredOak:#ae7042')
  for (let j = 0; j < 9; j++) k.rod(...edge(j / 9, 3.633), ...tip, 0.018, dark, 4)
  for (let j = 0; j < 3; j++) {
    const pad = edge(j / 3, 3.362)
    k.rod(...pad, cx, top - 0.253, cz, 0.09, oak, 5)
    const mid = edge((j + 0.5) / 3, 3.462)
    k.rod(...pad, (mid[0] + cx) / 2, 5.417, (mid[2] + cz) / 2, 0.043, oak, 5)
  }
  k.tri([cx, 0.105, cz], edge(0, 0.105), edge(1, 0.105), '#817972')
}

/** Local X follows the small hall. The centre is the mean of the eight
 * mapped corners, to within a few centimetres. */
export function octagon(k: Kit, ring: Vec2[]) {
  for (let i = 0; i < 8; i++) {
    const p = ring[i],
      q = ring[(i + 1) % 8]
    const dx = q[0] - p[0],
      dz = q[1] - p[1]
    k.at((p[0] + q[0]) / 2, 0, (p[1] + q[1]) / 2, Math.atan2(-dz, dx), () => wall(k, Math.hypot(dx, dz), i))
    roof(k, p, q, i)
  }
  const [x, z] = centre
  k.at(x, 0, z, 0, () => {
    k.box(0, 8.267, 0, 0.102, 1.241, 0.133, dark)
    k.box(0, 8.569, 0, 0.801, 0.102, 0.135, dark)
    k.box(0, 8.569, 0, 0.095, 0.104, 0.799, dark)
    k.cyl(0, 7.642, 0, 0.099, 0.322, 0.117, dark, 8)
    // Timber roof and long white pendants over the circle of chairs.
    for (let i = 0; i < 8; i++)
      k.at(0, 0, 0, (i * Math.PI) / 4, () => {
        k.rod(0, 5.659, 2.941, 0, 4.391, 2.941, 0.014, fascia, 4)
        k.cyl(0, 3.827, 2.941, 0.092, 0.092, 1.162, '#fff3c5', 8)
      })
    for (let i = 0; i < 18; i++) {
      const t = (i * Math.PI) / 9,
        r = 4.25 + 0.143 * Math.sin(i * 5.48)
      k.at(r * Math.sin(t), 0.106, r * Math.cos(t), Math.PI + t, () =>
        chair(k, i % 3 ? '#244670' : '#284361', 'metal:#4f5459')
      )
    }
  })
}
