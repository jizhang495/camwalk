import type { Kit } from '../kit'
import {
  archedDoor,
  coat,
  door,
  front,
  iron,
  overcoat,
  sectionRoof,
  slates,
  sooty,
  sootyLook,
  whitewash,
  type Look,
  type Sash,
  type Vec2,
} from './causewayParts'
import { stack } from './defrevilleParts'
import { downpipe } from './tenisonMasonry'

export type Cottage = {
  from: number
  to: number
  /** The door is at the left end of the front unless this is set. */
  flip?: boolean
  paint: string
  white?: boolean
  /** Sashes with one bar in place of six panes. */
  plain?: boolean
}
export type Terrace = {
  homes: Cottage[]
  depth: number
  eaves: number
  ridge: number
  at: number
  back: number
  /** Party lines that carry a stack. */
  stacks: number[]
}

/** Two-storey cottages on the pavement of James Street: a round-headed door, one sash beside it and one or two above. */
export function cottages(k: Kit, { homes, depth, eaves, ridge, at, back, stacks }: Terrace) {
  const [first, last] = [homes[0].from, homes.at(-1)!.to]
  for (const [i, home] of homes.entries()) {
    const { from, to } = home,
      w = to - from,
      flip = (x: number) => (home.flip ? w - x : x)
    const brick = i % 2 ? coat('gault:#a5926c') : sooty,
      look: Look = { ...sootyLook, brick }
    const [cols, rows] = home.plain ? [2, 1] : [3, 2]
    const way = archedDoor(flip(0.82), 0.88, 0.14, 2.06)
    const sashes: Sash[] = [
      { x: flip(w - 1.45), w: 1.02, low: 0.88, top: 2.42, cols, rows },
      { x: flip(0.95), w: 0.88, low: 3.18, top: 4.5, cols, rows },
      { x: flip(w - 1.2), w: 0.88, low: 3.18, top: 4.5, cols, rows },
    ]
    front(k, [from, 0], [to, 0], eaves, look, {
      sashes,
      doors: [way],
      more: () => {
        if (home.white)
          overcoat(k, [0, w], [-0.6, eaves], [...sashes, { ...way, low: way.foot, top: way.top }], whitewash)
        door(k, { x: way.x, w: 0.88, foot: 0.14, top: 2.06, paint: home.paint, fan: 0.42, style: i % 2 ? 'six' : 'four', bars: i % 2 ? 1 : 4 }) // prettier-ignore
        k.box(way.x, 0, 0.12, 1.02, 0.24, 0.26, 'stone:#a69c88')
        k.box(w / 2, eaves - 0.1, 0.04, w, 0.12, 0.08, look.red.tint)
        k.box(w / 2, eaves - 0.02, 0.13, w + 0.01, 0.09, 0.11, iron)
        if (i % 2 === 0) downpipe(k, w - 0.06, eaves - 0.15, 0, iron)
      },
    })
    front(k, [to, depth], [from, depth], back, look, {
      sashes: [
        { x: flip(w - 1.2), w: 0.88, low: 2.75, top: 3.85, cols: 2, rows: 1 },
        { x: flip(1.3), w: 1.1, low: 0.9, top: 2.2, cols: 2, rows: 1 },
      ],
      more: () => k.box(w / 2, back - 0.04, 0.1, w, 0.1, 0.12, iron),
    })
  }
  const line: Vec2[] = [[-0.12, eaves - 0.04], [at, ridge], [depth + 0.1, back - 0.03]] // prettier-ignore
  sectionRoof(k, [first, last], line, slates)
  k.box((first + last) / 2, ridge + 0.03, -at, last - first, 0.09, 0.2, '#6a4a40')
  for (const u of stacks) stack(k, { u: [u - 0.32, u + 0.32], v: [at - 0.6, at + 0.6], foot: ridge - 0.8, top: ridge + 1.05, brick: sooty, flare: 0.08, pots: 4, high: 0.42 }) // prettier-ignore
}
