import { ShapeUtils, Vector2 } from 'three'
import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { length, yawOf } from '../streetPlan'
import { bistro, counter } from './displayJoinery'

// Public rooms along Tenison Road and the side streets of Mill Road.
// Furniture layouts are estimates. The dimensions below include the
// working space between the hand pumps and the back bar.
export const glass = 'plateGlass:#a1b7be'
const oak = '#835334',
  brass = 'metal:#c99b54',
  dark = '#342524',
  cream = '#f7e5ba',
  iron = '#262329'
const labels = ['#c05845', '#d6a644', '#a6c1b8', '#efe4c9', '#88a168']
const bottles = ['#476044', '#784226', '#934822', '#496368']

// Origin at the rear wall. Two rows of spirits flank a framed chalkboard.
// The rounded pump clips, brass collars and tall handles face the drinkers.
export function bar(k: Kit, w: number, wood: string, ales: number, title: string) {
  k.box(0, 1.16, 0.056, w, 2.32, 0.1, wood)
  k.box(0, 1.63, 0.112, w - 0.14, 1.2, 0.02, dark)
  k.box(0, 0.54, 0.28, w, 1.08, 0.42, wood)
  for (const y of [1.08, 2.24]) k.box(0, y, 0.31, w + 0.06, 0.06, 0.45, oak)
  const board = w * 0.39
  k.box(0, 1.67, 0.145, board, 1.02, 0.052, oak)
  k.box(0, 1.67, 0.176, board - 0.065, 0.95, 0.014, '#24302d')
  k.sign(0, 1.98, 0.19, board * 0.86, 0.22, title, 'transparent', cream, 0, {
    border: false,
    font: 'Georgia,serif',
  })
  for (let i = 0; i < 4; i++) {
    k.box(-0.08 * board, 1.79 - i * 0.14, 0.187, board * (0.51 + 0.06 * (i % 3)), 0.021, 0.005, '#cabca2')
    k.box(0.32 * board, 1.79 - i * 0.14, 0.187, board * 0.09, 0.031, 0.005, labels[i])
  }
  for (const s of [-1, 1]) {
    const span = (w - board) / 2 - 0.1
    const centre = s * (board / 2 + span / 2)
    k.box(centre, 1.64, 0.246, span, 0.046, 0.25, oak)
    k.box(centre, 2.2, 0.25, span, 0.025, 0.075, 'light:#ffd590')
    for (const row of [0, 1]) {
      const n = Math.min(7, Math.floor(span / 0.135))
      for (let i = 0; i < n; i++) {
        const x = centre + ((i + 0.5 - n / 2) * span) / n,
          y = row ? 1.663 : 1.11,
          h = 0.17 + ((i + row) % 3) * 0.04,
          tint = bottles[(i + row + s + 1) % bottles.length]
        k.box(x, y + h / 2, 0.246, 0.097, h, 0.093, tint)
        k.box(x, y + h + 0.05, 0.246, 0.039, 0.1, 0.038, tint)
        k.box(x, y + h * 0.54, 0.295, 0.079, 0.092, 0.006, labels[(i * 2 + row) % labels.length])
      }
    }
  }
  k.at(0, 0, 1.73, 0, () => {
    counter(k, w, wood, oak)
    k.box(-w * 0.105, 0.975, 0.18, ales * 0.235, 0.07, 0.18, dark)
    for (let i = 0; i < ales; i++) {
      const x = (i + 0.5 - ales / 2) * 0.235 - w * 0.105
      k.cyl(x, 1.115, 0.18, 0.028, 0.047, 0.21, brass, 6)
      k.cyl(x, 1.32, 0.18, 0.046, 0.03, 0.21, i % 2 ? dark : cream, 6)
      k.cyl(x, 1.18, 0.244, 0.094, 0.094, 0.061, brass, 9, Math.PI / 2)
      k.cyl(x, 1.18, 0.278, 0.078, 0.078, 0.012, labels[i % labels.length], 9, Math.PI / 2)
    }
    for (const side of [-1, 1]) {
      const x = side * w * 0.343
      k.cyl(x, 0.04, 0.78, 0.15, 0.19, 0.08, iron, 8)
      k.cyl(x, 0.38, 0.78, 0.035, 0.05, 0.61, brass, 6)
      k.cyl(x, 0.72, 0.78, 0.193, 0.177, 0.08, wood, 10)
    }
  })
}

// A settle along the wall with a high divided back. Front at +0.58 m.
export function settle(k: Kit, w: number, upholstery: string) {
  k.box(0, 0.22, 0.3, w, 0.44, 0.54, dark)
  k.box(0, 0.76, 0.075, w, 0.73, 0.15, oak)
  const n = Math.round(w / 0.56)
  for (let i = 0; i < n; i++) {
    const x = ((i + 0.5 - n / 2) * w) / n
    k.box(x, 0.48, 0.37, w / n - 0.012, 0.08, 0.42, upholstery)
    k.box(x, 0.801, 0.178, w / n - 0.012, 0.56, 0.096, upholstery, -0.087)
    k.box(x, 0.83, 0.228, 0.032, 0.032, 0.019, dark, 0, 0, 0.78)
  }
}

export function pendant(k: Kit, x: number, z: number, ceiling: number, shade: string) {
  k.cyl(x, (ceiling + 2.02) / 2, z, 0.012, 0.012, ceiling - 2.02, iron, 5)
  k.cyl(x, 1.99, z, 0.06, 0.232, 0.16, shade, 10)
  k.cyl(x, 1.907, z, 0.22, 0.204, 0.015, 'light:#ffe7a7', 10)
  k.cyl(x, 1.877, z, 0.06, 0.04, 0.06, 'light:#fff1bd', 7)
}

export function roundTable(k: Kit, seat: string) {
  bistro(k, oak, seat)
  k.cyl(-0.12, 0.833, 0.036, 0.05, 0.034, 0.166, '#c17b29', 8)
  k.cyl(-0.12, 0.926, 0.036, 0.05, 0.05, 0.02, cream, 8)
  k.box(0, 0.868, -0.15, 0.145, 0.236, 0.018, '#d7bb83', -0.1)
  k.box(0, 0.9, -0.142, 0.122, 0.102, 0.005, '#853830', -0.1)
}

export function hearth(k: Kit, h: number, surround: string) {
  k.box(0, h / 2, 0.125, 1.62, h, 0.25, surround)
  k.box(0, 0.5, 0.26, 1.02, 1, 0.03, iron)
  for (const s of [-1, 1]) k.box(s * 0.58, 0.54, 0.32, 0.14, 1.08, 0.16, dark)
  k.box(0, 1.06, 0.37, 1.49, 0.12, 0.27, oak)
  for (let i = -2; i <= 2; i++)
    k.cyl(i * 0.146, 0.28, 0.34, 0.015, 0.109, 0.32 + 0.12 * (i % 2), 'light:#ed873c', 6)
  k.box(0, 0.16, 0.44, 1, 0.12, 0.05, iron)
  k.cyl(0, 1.86, 0.285, 0.43, 0.43, 0.08, brass, 16, Math.PI / 2)
  k.cyl(0, 1.86, 0.33, 0.38, 0.38, 0.02, '#94a6a6', 16, Math.PI / 2)
}

// Begin with the glazed fronts, clockwise in the X/Z plane. Line the
// other sides with plaster and a timber dado. Follow the surveyed
// corners so the floors never show outside a splayed or stepped pub.
export function cornerRoom(
  k: Kit,
  plan: Vec2[],
  fronts: number,
  height: number,
  plaster: string,
  floor: string
) {
  const at = (i: number, y: number): [number, number, number] => [plan[i][0], y, plan[i][1]]
  for (const [a, b, c] of ShapeUtils.triangulateShape(
    plan.map((p) => new Vector2(...p)),
    []
  )) {
    k.tri(at(c, 0), at(b, 0), at(a, 0), floor)
    k.tri(at(a, height), at(b, height), at(c, height), '#e1cead')
  }
  for (let i = fronts; i < plan.length; i++) {
    const a = plan[i],
      b = plan[(i + 1) % plan.length],
      span = length(a, b)
    k.at(a[0], 0, a[1], yawOf(a, b), () => {
      k.box(span / 2, height / 2, -0.026, span, height, 0.052, plaster)
      k.box(span / 2, 0.49, -0.067, span, 0.98, 0.03, '#634432')
      k.box(span / 2, 1, -0.085, span, 0.054, 0.075, oak)
    })
  }
}

// Gold edging around a brewery mirror. Set the silvering back from
// the moulding and keep the old lettering legible across the room.
export function breweryMirror(k: Kit, width: number, text: string) {
  k.box(0, 0, 0.035, width, 0.914, 0.07, dark)
  k.box(0, 0, 0.076, width - 0.078, 0.835, 0.024, brass)
  k.box(0, 0, 0.091, width - 0.131, 0.782, 0.022, '#819395')
  k.box(0, 0, 0.106, width - 0.238, 0.426, 0.013, '#314749')
  for (const s of [-1, 1]) {
    k.box(0, s * 0.212, 0.117, width - 0.238, 0.022, 0.009, cream)
    k.box(0, s * 0.442, 0.071, width + 0.055, 0.061, 0.069, oak)
  }
  k.sign(0, 0, 0.122, width - 0.33, 0.262, text, 'transparent', cream, 0, {
    font: 'Georgia,serif',
    border: false,
    height: 0.9,
    tracking: 0.056,
  })
}
