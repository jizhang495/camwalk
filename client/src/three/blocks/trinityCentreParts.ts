import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { length, yawOf } from '../streetPlan'
import { panel } from '../wallPanel'

// +X follows the frontage to the right, +Z faces out of the room.
export function along(k: Kit, a: Vec2, b: Vec2, paint: (w: number) => void) {
  k.at(a[0], 0, a[1], yawOf(a, b), () => paint(length(a, b)))
}

export const chalk = 'concreteBlock:#eee7d6',
  coping = 'metal:#707679',
  frame = 'metal:#a1a09a',
  glass = 'plateGlass:#759698',
  buff = 'stock:#ffe8bb',
  plinth = 'brick:#4e4742'

export function letters(k: Kit, x: number, y: number, w: number, h: number) {
  k.sign(x, y, 0.076, w, h, 'TRINITY CENTRE', 'transparent', '#1d3797', 0, {
    font: 'Arial,sans-serif',
    height: 0.92,
    weight: 500,
    tracking: 0.22,
    raised: true,
  })
}

// One glass plane for each room, with the metal cover strips standing proud.
export function glazing(k: Kit, w: number, h: number, n: number, tint = glass, trim = frame) {
  panel(k, w / 2, h / 2, 0, w, h, tint)
  for (let i = 0; i <= n; i++) k.box((i * w) / n, h / 2, 0.009, 0.052, h, 0.087, trim)
  for (const y of [0.037, h - 0.037]) k.box(w / 2, y, 0.01, w, 0.074, 0.088, trim)
}

/** Stainless-steel guard shared by the two decks. */
export function guard(k: Kit, line: Vec2[], floor: number) {
  line.slice(1).forEach((b, j) =>
    along(k, line[j], b, (w) => {
      const count = Math.ceil(w / 1.86)
      for (let i = j ? 1 : 0; i <= count; i++)
        k.box((i * w) / count, floor + 0.52, 0, 0.055, 1.159, 0.061, frame)
      for (const y of [0.227, 0.443, 0.659, 0.875, 1.091]) {
        const gauge = y > 1 ? 0.059 : 0.033
        k.box(w / 2, floor + y, 0, w, gauge, gauge, 'metal:#cecfcc')
      }
    })
  )
}
