import type { Vec2 } from '../../geo'
import { walkHeight } from '../walkHeight'
import { coat, flat, panel, sheet } from '../regional/homeFinish'
import { ground as paving } from '../regional/defrevilleParts'
import { casement } from '../regional/homeFronts'
import type { Plane } from '../regional/homePlan'
import { barge, crest, eaves } from '../regional/perneHouses'
import { facing, frameOn, heightAt, onPlan, slope, toWorld, wall, type Bed } from '../regional/planBlocks'
import type { BuildingDetail } from './types'

// 49 Belvoir Road, a single-storey house in three joined ranges at the end of
// the pebbled lane behind No. 43. No photograph or description of it was found.
// The outline, the low eaves and all roof slopes come from the 2019 survey of
// the Environment Agency. Buff brick, brown tiles, windows and doors are a quiet
// guess after the 1960s homes beside it, and the door stands where the mapped
// lane arrives. The map ends the lane four metres short of the house, so a plain
// forecourt joins it to the door and the garage. Nothing here is meant as a
// likeness of the real joinery.
//
// U runs along the south wall from its west end, V to the north.
const brick = coat('gault:#bfa27a'),
  tiles = 'concrete:#5b4b43',
  frame = '#4a3a30',
  board = '#d9d6cb',
  gutter = '#2c2b2a',
  ridgeTile = '#4d4039'
const ground = { wide: 6.26, long: 17.8, wing: 12.1, west: -5.15, south: 13.1, deep: 4.7 }
const { wide, long, wing, west, south, deep } = ground
/** The middle range has its ridge nearer to the lane. Its east slope runs on over the south range. */
const W: Plane = [0.38, 0, 2.64],
  E: Plane = [-0.4, 0, 5.84],
  N: Plane = [0, -0.44, 10.282],
  S: Plane = [0, 0.44, -2.874]
const top = (W[2] - E[2]) / (E[0] - W[0]),
  high = heightAt(W, [top, 0]),
  /** Where the hip starts on the ridge, and the ridge of the west range. */
  hip = (N[2] - high) / 0.44,
  cross = (N[2] - S[2]) / 0.88,
  meet = (heightAt(N, [0, cross]) - W[2]) / W[0]
/** The slope ends on the flat roof here. */
const low = 2.2,
  join = (E[2] - low) / 0.4

type Opening = [x: number, w: number, low: number, top: number, lights: number]
const heads = 2.1
function face(
  bed: Bed,
  p: Vec2,
  q: Vec2,
  under: Plane[] | number,
  windows: Opening[] = [],
  more?: (w: number) => void
) {
  const { k } = bed
  wall(bed, p, q, {
    brick,
    under,
    openings: windows.map(([x, w, low, top]) => ({ x, w, low, top, deep: 0.08 })),
    phase: p[0] * 0.6 + p[1] * 0.4,
    detail: (w) => {
      for (const [x, wide, low, top, lights] of windows) {
        casement(k, x, low, wide, top - low, -0.08, lights, 'plain', frame, Math.round(x * 3))
        k.box(x, low - 0.03, 0.02, wide + 0.1, 0.06, 0.13, '#8a7258')
      }
      more?.(w)
    },
  })
}
/** Plain boarded door with a slot of glass. */
function door(bed: Bed, x: number, step: number, tint: string) {
  const { k } = bed
  k.box(x, step + 1.04, 0.01, 1, 2.08, 0.08, frame)
  k.box(x, step + 1.02, 0.04, 0.86, 1.98, 0.05, tint)
  sheet(k, x - 0.3, x - 0.14, step + 0.9, step + 1.8, 0.07, 'glass:#6f7a7d')
  k.box(x + 0.32, step + 1.02, 0.08, 0.04, 0.14, 0.05, '#b8b9b5')
}

const block: BuildingDetail = {
  id: 'w166374879',
  name: '49 Belvoir Road',
  view: [1017.5, -845.6, 1007, -845.2, 2],
  mass(k, b) {
    onPlan(k, b, frameOn([999.6, -832.4], [1012.7, -831.4]), low, (bed) => {
      const { frame: plan, level } = bed
      const middle = [W, E, N]
      const lip = 0.28,
        side = 0.12
      face(
        bed,
        [0, 0],
        [join, 0],
        [W, E],
        [
          [2, 1.8, 0.9, heads, 3],
          [5.3, 1.8, 0.9, heads, 3],
        ]
      )
      face(bed, [join, 0], [south, 0], low, [[2, 1.5, 0.95, 1.9, 2]])
      face(bed, [south, 0], [south, deep], low)
      face(bed, [south, deep], [join, deep], low, [], (w) => {
        // Garage door towards the yard.
        k.box(w / 2, 1, 0, 2.5, 2.02, 0.08, frame)
        panel(k, w / 2 - 1.17, w / 2 + 1.17, 0, 1.96, 0.045, flat('#77705f'))
        for (let y = 0.25; y < 1.9; y += 0.25) k.box(w / 2, y, 0.05, 2.34, 0.015, 0.016, '#5b5548')
      })
      face(bed, [join, deep], [wide, deep], [E], [[1.6, 1, 0.95, 1.9, 1]])
      const step =
        k.scope === 'building' ? 0.05 : walkHeight(...toWorld(plan, [wide + 0.6, 13.9])) - level + 0.06
      face(
        bed,
        [wide, deep],
        [wide, long],
        middle,
        [
          [1.8, 1.8, 0.9, heads, 3],
          [5.2, 1.2, 0.9, heads, 2],
          [7.6, 0.6, 1.2, heads, 1],
          [11.6, 1.2, 0.9, heads, 2],
        ],
        () => {
          door(bed, 9.2, step, '#3f4c45')
          k.box(9.2, step + 2.32, 0.42, 1.7, 0.09, 0.84, board)
          k.box(9.2, step - 0.09, 0.45, 1.4, 0.18, 0.9, '#a9a498')
        }
      )
      const eave = heightAt(N, [0, long])
      face(bed, [wide, long], [west, long], eave, [
        [2.2, 1.8, 0.9, heads, 3],
        [5.9, 0.6, 1.3, heads, 1],
        [8.7, 1.8, 0.9, heads, 3],
      ])
      face(bed, [west, long], [west, wing], [N, S], [[2.85, 1.2, 0.9, heads, 2]])
      face(bed, [west, wing], [0, wing], eave, [[2.4, 2.2, 0.15, heads, 3]])
      face(bed, [0, wing], [0, 0], W[2], [
        [2.4, 1.8, 0.9, heads, 3],
        [6, 2.4, 0.15, heads, 3],
        [9.8, 1.8, 0.9, heads, 3],
      ])

      if (k.scope === 'district')
        for (const [l, r, near, far] of [
          [wide - 0.05, 12.6, 12.5, 15.2],
          [9.6, 12.6, deep - 0.05, 12.5],
        ])
          paving(
            k,
            [
              [l, near],
              [r, near],
              [r, far],
              [l, far],
            ],
            'asphalt:#c2bdb3'
          )

      // Tiles. The two ridges meet in valleys, and the north slope is common to both ranges.
      const [l, r] = [-lip, wide + lip],
        end = long + lip,
        v = (u: number) => (heightAt(W, [u, 0]) - S[2]) / 0.44
      const g = west - side
      slope(
        bed,
        [
          [l, -side],
          [top, -side],
          [top, hip],
          [meet, cross],
          [l, v(l)],
        ],
        W,
        tiles
      )
      slope(
        bed,
        [
          [top, -side],
          [r, -side],
          [r, (N[2] - heightAt(E, [r, 0])) / 0.44],
          [top, hip],
        ],
        E,
        tiles
      )
      slope(
        bed,
        [
          [r, -side],
          [join, -side],
          [join, deep + side],
          [r, deep + side],
        ],
        E,
        tiles
      )
      slope(
        bed,
        [
          [g, wing - lip],
          [l, wing - lip],
          [l, cross],
          [g, cross],
        ],
        S,
        tiles
      )
      slope(
        bed,
        [
          [l, v(l)],
          [meet, cross],
          [l, cross],
        ],
        S,
        tiles
      )
      slope(
        bed,
        [
          [g, cross],
          [meet, cross],
          [meet, end],
          [g, end],
        ],
        N,
        tiles
      )
      slope(
        bed,
        [
          [meet, cross],
          [top, hip],
          [r, (N[2] - heightAt(E, [r, 0])) / 0.44],
          [r, end],
          [meet, end],
        ],
        N,
        tiles
      )
      crest(k, [top, high, -side], [top, high, hip], ridgeTile, 0.09)
      crest(k, [g, heightAt(N, [0, cross]), cross], [meet, heightAt(N, [0, cross]), cross], ridgeTile, 0.09)
      const corner: Vec2 = [r, (N[2] - heightAt(E, [r, 0])) / 0.44]
      crest(k, [top, high, hip], [corner[0], heightAt(E, corner), corner[1]], ridgeTile, 0.08)
      barge(k, [0 - lip, -side], [join, -side], [W, E], 0.17, board)
      barge(k, [g, end], [g, wing - lip], [N, S], 0.17, board)
      barge(k, [join, deep + side], [r, deep + side], [E], 0.17, board)
      const y = (plane: Plane, p: Vec2) => heightAt(plane, p)
      eaves(k, [r, deep], [r, corner[1]], y(E, [r, 0]), lip, board, gutter)
      eaves(k, [r, end], [g, end], y(N, [0, end]), lip, board, gutter)
      eaves(k, [g, wing - lip], [l, wing - lip], y(S, [0, wing - lip]), lip, board, gutter)
      eaves(k, [l, v(l)], [l, -side], y(W, [l, 0]), lip, board, gutter)
      // Felt roof of the south range behind a white board.
      facing(bed, [join, 0], [south, 0], (w) => {
        k.box(w / 2, low + 0.02, -deep / 2, w + 0.18, 0.05, deep + 0.2, '#5d5c59')
        k.box(w / 2 + 0.05, low - 0.07, 0.1, w + 0.12, 0.2, 0.04, board)
        k.box(w / 2 + 0.05, low - 0.07, -deep - 0.1, w + 0.12, 0.2, 0.04, board)
        k.box(w + 0.1, low - 0.07, -deep / 2, 0.04, 0.2, deep + 0.24, board)
      })
      facing(bed, [wide, deep], [wide, long], () => k.cyl(12.7, 1.4, 0.07, 0.04, 0.04, 2.8, gutter, 8))
      facing(bed, [0, wing], [0, 0], () => k.cyl(0.3, 1.25, 0.07, 0.04, 0.04, 2.5, gutter, 8))
      // One plain stack on the ridge.
      k.box(top, high + 0.15, -5.6, 0.62, 1.3, 0.5, brick.tint)
      k.box(top, high + 0.82, -5.6, 0.72, 0.08, 0.6, '#8d8577')
      k.cyl(top, high + 1, -5.6, 0.1, 0.12, 0.3, '#a5674a', 10)
    })
    return true
  },
}
export default block
