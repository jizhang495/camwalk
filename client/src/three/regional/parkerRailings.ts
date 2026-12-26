import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { brick, iron, moulded } from './parkerBrick'
import { railLine } from './parkerCollegePlan'

// Brick dwarf wall with spear-headed railings along the footway in front of
// both college buildings. Heights and spacing are scaled from photographs of
// 26 June 2021 and 29 August 2018. Call these parts inside terrain().
// https://www.geograph.org.uk/photo/7176440
// https://www.geograph.org.uk/photo/6027807
const coping = 'portland:#b3ac9e'
export const dwarf = 0.68
const both = [-1, 1]

/** Coping with a sloping face on either side, in lengths that follow the pavement. */
export function dwarfWall(k: Kit, x0: number, x1: number, z: number) {
  const n = Math.max(1, Math.round((x1 - x0) / 3.6)),
    w = (x1 - x0) / n
  for (let i = 0; i < n; i++) {
    const x = x0 + (i + 0.5) * w
    k.box(x, dwarf - 0.36, z, w, 0.88, 0.3, brick)
    k.box(x, dwarf - 0.075, z, w + 0.003, 0.09, 0.37, coping)
    k.box(x, dwarf - 0.015, z, w + 0.002, 0.05, 0.28, coping)
    k.box(x, dwarf + 0.022, z, w + 0.001, 0.035, 0.18, coping)
  }
}

/** Spear-headed bars between two rails. `foot` is the lower rail. */
export function spears(k: Kit, x0: number, x1: number, z: number, foot: number, top = 2.16) {
  const n = Math.max(1, Math.round((x1 - x0) / 3.6))
  for (let i = 0; i < n; i++) {
    const w = (x1 - x0) / n
    for (const y of [foot, top]) k.box(x0 + (i + 0.5) * w, y, z, w + 0.01, 0.016, 0.05, iron)
  }
  const bars = Math.round((x1 - x0) / 0.135)
  for (let i = 0; i < bars; i++) {
    const x = x0 + ((i + 0.5) * (x1 - x0)) / bars
    k.box(x, (foot + top + 0.06) / 2, z, 0.02, top + 0.06 - foot, 0.02, iron)
    k.cyl(x, top + 0.14, z, 0, 0.022, 0.17, iron, 4)
  }
}

/** Dwarf wall and railings from x0 to x1 along the front, with shut gates in the gaps. */
export function streetRailings(k: Kit, x0: number, x1: number, gates: Vec2[] = [], top = 2.16) {
  const z = -railLine
  let left = x0
  const bay = (right: number) => {
    if (right - left < 0.2) return
    dwarfWall(k, left, right, z)
    spears(k, left, right, z, dwarf + 0.12, top)
    const n = Math.max(1, Math.round((right - left) / 2.7))
    for (let i = 0; i <= n; i++) {
      const x = left + 0.05 + ((right - left - 0.1) * i) / n
      // Stouter standard with a knob, tied back to the ground by a raking stay.
      k.box(x, (0.66 + top + 0.08) / 2, z, 0.042, top - 0.58, 0.042, iron)
      k.ball(x, top + 0.14, z, 0.035, 0.06, 0.035, iron)
      if (i && i < n) {
        k.box(x, 1.62, z - 0.2, 0.03, 0.03, 1.02, iron, 1.16)
        k.box(x, 0.62, z - 0.41, 0.03, 1.2, 0.035, iron)
      }
    }
  }
  for (const [a, b] of gates) {
    bay(a)
    left = b
    const mid = (a + b) / 2
    for (const [l, r] of b - a > 1.4
      ? [
          [a, mid],
          [mid, b],
        ]
      : [[a, b]]) {
      spears(k, l + 0.03, r - 0.03, z, 0.14)
      k.box((l + r) / 2, 1.05, z, r - l - 0.06, 0.05, 0.03, iron)
      for (const s of both) k.box((l + r) / 2 + s * ((r - l) / 2 - 0.04), 1.15, z, 0.045, 2.06, 0.045, iron)
    }
    k.box(mid, 0.02, z, b - a, 0.1, 0.42, coping)
  }
  bay(x1)
}

/** Square pier under a brick ball, on a moulded cap. */
export function ballPier(k: Kit, x: number, z: number, w: number, h: number) {
  k.box(x, h / 2 - 0.2, z, w, h - 0.05, w, brick)
  k.box(x, 0.2, z, w + 0.1, 0.9, w + 0.1, brick)
  k.box(x, 0.68, z, w + 0.05, 0.08, w + 0.05, moulded)
  // Sunk panel on each face.
  for (let i = 0; i < 4; i++)
    k.at(x, 0, z, (i * Math.PI) / 2, () => {
      for (const s of both)
        k.box(s * (w / 2 - 0.1), (h + 0.7) / 2 - 0.16, w / 2 + 0.01, 0.16, h - 1.2, 0.05, brick)
      k.box(0, (h + 0.7) / 2 - 0.16, w / 2, w - 0.36, h - 1.2, 0.01, moulded)
    })
  k.box(x, h - 0.34, z, w + 0.1, 0.08, w + 0.1, moulded)
  k.box(x, h - 0.2, z, w + 0.2, 0.12, w + 0.2, moulded)
  k.box(x, h - 0.09, z, w + 0.3, 0.1, w + 0.3, moulded)
  k.cyl(x, h + 0.13, z, 0.2, (w + 0.24) * Math.SQRT1_2, 0.34, moulded, 4, 0, Math.PI / 4)
  k.cyl(x, h + 0.33, z, 0.17, 0.2, 0.08, moulded, 12)
  const r = 0.36
  k.ball(x, h + 0.35 + r, z, r, r, r, brick)
}
