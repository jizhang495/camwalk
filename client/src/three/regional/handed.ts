import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { side, type Item } from './catharineParts'
import type { Site } from './gwydirParts'

/**
 * Wall for buildings which stand as mirror images. With `turn` 1 it runs from P on the left
 * to Q on the right, seen from outside. With -1 P is on the right. Openings and heights are
 * measured from P in both cases. `fit` gets the length and the place of a distance from P
 * in the space of the wall.
 */
export function handed(
  k: Kit,
  s: Site,
  turn: 1 | -1,
  p: Vec2,
  q: Vec2,
  { items = [], tops, ...rest }: Parameters<typeof side>[4],
  fit?: (w: number, x: (d: number) => number) => void
) {
  if (turn === 1) return side(k, s, p, q, { items, tops, ...rest }, fit && ((w) => fit(w, (d) => d)))
  const long = Math.hypot(q[0] - p[0], q[1] - p[1])
  side(
    k,
    s,
    q,
    p,
    {
      ...rest,
      items: items.map((o): Item => ({ ...o, from: long - o.to, to: long - o.from })),
      tops: typeof tops === 'number' ? tops : tops.map(([d, y]): Vec2 => [long - d, y]).reverse(),
    },
    fit && ((w) => fit(w, (d) => w - d))
  )
}
