import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import type { Axes } from './quaysidePlan'
import { downpipe } from './quaysideParts'
import { box, doors, eachWall, gabled, gutter, iron, slopes, walling, white, type Light } from './tramYardParts'

// Brandon Court, city council flats of the 1960s or 1970s in short stepped blocks
// round courts: buff-brown brick, low dark roofs with a deep plain verge, blank
// gables and pairs of small white windows almost flush with the brick.
// Description: Kite conservation area appraisal, 4.4.11. The estate is seen in
// https://www.geograph.org.uk/photo/710692 (2008), from the Prospect Row side.
export const brandonBrick = 'gault:#b09c76'
const roof = 'slates:#5f6166',
  verge = '#4c4a47',
  eaves = 5.35,
  ridge = 6.75
export const brandonEaves = eaves

/** A roof as left, near, right and far in the frame of the building, and the way its ridge runs. */
export type Block = [box: [number, number, number, number], run: 's' | 'd']
export type Elevation = {
  /** Pairs of small windows on both floors, metres from the left. */
  pairs?: number[]
  /** Shared or private doors on the ground floor. */
  doors?: number[]
}

const small = (x: number, sill: number): Light => ({
  x,
  sill,
  w: 1.7,
  h: 1.12,
  leaves: 2,
  rails: [0.68],
  paint: white,
  deep: 0.035,
  rim: 0.05,
  ledge: 'brick:#77695a',
})

export function brandon(
  k: Kit,
  site: Feature,
  f: Axes,
  blocks: Block[],
  walls: Record<number, Elevation>,
  /** A lower link between two blocks, with one flat roof. */
  link?: [number, number, number, number]
) {
  eachWall(k, site, site.points, (w, i, base, ground) => {
    const { pairs = [], doors: ways = [] } = walls[i] ?? {}
    const entry = (x: number): Light => ({
      x,
      sill: ground(x) + 0.04,
      w: 0.95,
      h: 2.1,
      deep: 0.08,
      fill: (kit, o) => doors(kit, o, { paint: 'enamel:#3d5a63', glass: 0.55, cols: 1, rows: 1 }),
    })
    walling(k, box(0, base, w, eaves), brandonBrick, [
      ...pairs.flatMap((x) => [
        small(x, 3.6),
        ...(ways.some((d) => Math.abs(d - x) < 1.4) ? [] : [small(x, 0.95)]),
      ]),
      ...ways.map(entry),
    ])
    for (const x of ways) {
      k.box(x, ground(x) + 2.32, 0.4, 1.5, 0.12, 0.8, white)
      k.box(x, ground(x) + 2.4, 0.4, 1.56, 0.05, 0.86, '#55585a')
    }
    if (pairs.length > 1) downpipe(k, pairs[0] - 1.35, ground(w / 2), eaves - 0.2, iron, 0.07)
  })
  for (const [range, run] of blocks)
    gabled(k, f, range, run, eaves, ridge, { roof, brick: brandonBrick, verge, over: 0.32 })
  for (const [[l, near, r, far], run] of blocks) {
    const sides =
      run === 's'
        ? ([
            [
              [l, near],
              [r, near],
            ],
            [
              [r, far],
              [l, far],
            ],
          ] as const)
        : ([
            [
              [l, far],
              [l, near],
            ],
            [
              [r, near],
              [r, far],
            ],
          ] as const)
    for (const [a, b] of sides) {
      const [p, q] = [f.map([...a]), f.map([...b])]
      k.at(p[0], 0, p[1], Math.atan2(p[1] - q[1], q[0] - p[0]), () =>
        gutter(k, Math.hypot(q[0] - p[0], q[1] - p[1]), eaves - 0.12, 0.34, iron, 0.3)
      )
    }
  }
  if (link) {
    const [l, near, r, far] = link
    slopes(
      k,
      f,
      [
        [
          [l, near - 0.1, eaves - 0.02],
          [r, near - 0.1, eaves - 0.02],
          [r, far + 0.1, eaves - 0.02],
          [l, far + 0.1, eaves - 0.02],
        ],
      ],
      'matte:#75787a'
    )
  }
}
