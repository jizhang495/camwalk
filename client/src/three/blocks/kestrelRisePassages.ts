import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { at, panel, sheet } from './botolphMasonry'
import { edge } from './kestrelRiseFlats'

// The same four jambs also define the ground cuts in drawnWalls.
// Leave the mapped path continuous, including its slope under the flats.
export function coveredWalk(k: Kit, [a, b, c, d]: readonly Vec2[], h: number, finish: string) {
  sheet(k, at(a, h), at(d, h), at(c, h), at(b, h), 'render:#ded9c9')
  for (const [p, q] of [
    [a, d],
    [c, b],
  ])
    edge(k, p, q, (w) => {
      panel(k, w / 2, (h - 0.34) / 2, 0, w, h + 0.34, finish)
      k.box(w / 2, 0.151, 0.012, w, 0.664, 0.045, 'stock:#887569')
      for (const x of [2.256, w - 2.191]) {
        k.box(x, h - 0.31, 0.046, 0.348, 0.154, 0.094, 'metal:#484747')
        panel(k, x, h - 0.312, 0.097, 0.263, 0.085, 'light:#f8edcc')
      }
    })
}
