import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  coat,
  dim,
  on,
  panel,
  roof,
  rooflight,
  slope,
  type Look,
  type Point,
} from '../regional/defrevilleParts'
import { beam, grounds, onSite, planks } from '../regional/kimberleyCornerParts'
import { workshopWalls } from '../regional/kimberleyCorners'
import { graphite, metalWall, type Pane } from '../regional/modernParts'
import { downpipe } from '../regional/tenisonMasonry'
import type { BuildingDetail } from './types'

// 21 Aylestone Road, a studio house behind the shop on the corner of Kimberley Road. The
// De Freville Conservation Area Appraisal of May 2020 says that it took the place of an
// earlier commercial building:
// https://www.greatercambridgeplanning.org/media/etxlayzq/de-freville-2020.pdf
// The height survey of 2019 shows two storeys on the east side with a ridge along the road,
// a lower part which rises from west to east, and a single storey in front of both.
// No photograph was found. Brick, boarding, doors and windows are estimates.
const brick = coat('gault:#b9a47c'),
  slate = coat('slate:#6a6c70'),
  board = '#4b5458'
const look: Look = { brick, red: brick, stone: graphite }
const about = { head: true }
const { west, step, east, front, main, back } = workshopWalls
const eaves = 5.35,
  ridge = 6.95
/** Height of the lower roof, which climbs towards the two-storey part. */
const low = (u: number) => 2.9 + ((u - west) / (step - west)) * 0.85
const pane = (x: number, w: number, sill: number, head: number, lights = 1, transom = 0): Pane => ({
  x,
  w,
  low: sill,
  top: head,
  lights,
  transom,
})

function lower(k: Kit) {
  // Street wall of the single storey, with a wide studio window and the door.
  metalWall(
    k,
    [west, front],
    [east, front],
    3,
    look,
    [pane(1.9, 2.5, 0.95, 2.5, 4), pane(7, 2.3, 0.95, 2.5, 3)],
    {
      ...about,
      more: () => {
        k.box(4.3, 1.12, 0.01, 1.14, 2.24, 0.07, graphite)
        planks(k, [3.79, 4.81], [0.05, 2.18], 0.05, '#7b4a35', { pitch: 0.17, dark: 0.66 })
        k.box(4.66, 1.08, 0.08, 0.035, 0.42, 0.04, '#c5c8c7')
        k.box(4.3, 2.5, 0.35, 1.9, 0.09, 0.76, graphite)
        k.box(4.3, 0.02, 0.35, 1.5, 0.12, 0.7, '#b0a998')
      },
    }
  )
  metalWall(k, [east, front], [east, main], 3.1, look, [], about)
  metalWall(k, [west, back], [west, front], 2.95, look, [pane(3.4, 1.4, 1.2, 2.3, 2)], about)
  metalWall(
    k,
    [step, back],
    [west, back],
    [
      [0, low(step)],
      [step - west, low(west)],
    ],
    look,
    [pane(2.1, 2.6, 0.12, 2.4, 3)],
    about
  )
  const P = (u: number, v: number, y: number): Point => [u, y, -v]
  // Roof of the front strip leans on the walls behind it.
  slope(
    k,
    [
      P(west - 0.2, front - 0.25, 3.02),
      P(east + 0.15, front - 0.25, 3.02),
      P(east + 0.15, main, 3.55),
      P(west - 0.2, main, 3.55),
    ],
    slate
  )
  slope(
    k,
    [
      P(west - 0.2, main - 0.6, low(west - 0.2) + 0.1),
      P(step, main - 0.6, low(step) + 0.1),
      P(step, back + 0.2, low(step) + 0.1),
      P(west - 0.2, back + 0.2, low(west - 0.2) + 0.1),
    ],
    slate
  )
  k.box((west + east) / 2, 2.98, 0.3 - front, east - west + 0.4, 0.13, 0.1, graphite)
  beam(k, P(west - 0.2, back + 0.2, 2.95), P(west - 0.2, front - 0.25, 2.98), 0.14, 0.08, graphite)
  for (const v of [5.2, 7.4]) rooflight(k, 3.6, low(3.6) + 0.12, v, Math.PI / 2, -0.21, 1, 1.4)
}

function upper(k: Kit) {
  const d = back - main
  const gable: Vec2[] = [
    [0, eaves],
    [d / 2, ridge],
    [d, eaves],
  ]
  metalWall(
    k,
    [step, main],
    [east, main],
    eaves,
    look,
    [pane(1.4, 1.3, 3.95, 5, 2), pane(3.7, 1.3, 3.95, 5, 2)],
    {
      ...about,
      base: 3.4,
      more: (w) => downpipe(k, w - 0.2, eaves - 0.2, 3.5, '#2f3335'),
    }
  )
  metalWall(k, [east, main], [east, back], gable, look, [pane(2.7, 0.9, 3.6, 4.8)], about)
  metalWall(
    k,
    [east, back],
    [step, back],
    eaves,
    look,
    [pane(2.5, 3, 0.12, 2.4, 3), pane(1.4, 1.3, 3.7, 5, 2), pane(3.7, 1.3, 3.7, 5, 2)],
    about
  )
  // Dark boards above the lower roof.
  on(k, [step, back], [step, main], (l) => {
    panel(k, 0, l, 2.8, eaves, 0, brick)
    planks(k, [0.05, l - 0.05], [3.8, eaves], 0.04, board, { pitch: 0.15, dark: 0.62 })
    k.tri([0, eaves, 0.02], [l, eaves, 0.02], [l / 2, ridge, 0.02], board)
    k.box(l / 2, 4.6, 0.06, 1.5, 0.9, 0.05, graphite)
    k.box(l / 2, 4.6, 0.08, 1.34, 0.74, 0.04, 'glass:#3b4853')
  })
  roof(k, {
    u: [step, east],
    v: [main, back],
    along: 'u',
    eaves,
    ridge,
    ends: ['gable', 'gable'],
    over: 0.25,
    verge: 0.18,
    cover: slate,
    board: dim('#4b5458', 0.9),
    gutter: '#2f3335',
  })
  k.box((step + east) / 2, ridge + 0.03, -(main + back) / 2, east - step + 0.36, 0.08, 0.2, '#55585b')
  for (const u of [6.9, 9.2])
    rooflight(
      k,
      u,
      eaves + 1.4 * ((ridge - eaves) / (d / 2)),
      main + 1.4,
      0,
      Math.atan((ridge - eaves) / (d / 2)),
      0.8,
      1.1
    )
}

const model: BuildingDetail = {
  id: 'w166374888',
  name: '21 Aylestone Road',
  view: [818.6, -985, 816.8, -995.5, 2.8],
  wall: 'stock:#c2ad84',
  roof: 'slate:#6a6c70',
  eaves: 3,
  mass(k) {
    onSite(k, 'workshop', () => {
      lower(k)
      upper(k)
    })
    grounds(k, 'workshop', {
      brick: coat('gault:#b9a47c'),
      coping: '#8a8171',
      slats: '#7a5b40',
      paving: [
        {
          ring: [
            [1.6, -5.1],
            [10.2, -5.3],
            [10.4, 1.5],
            [1.6, 1.5],
          ],
          finish: 'setts:#aa9f8c',
        },
        // Way in from the pavement.
        {
          ring: [
            [1.6, -5.8],
            [4.1, -5.85],
            [4.1, -5.15],
            [1.6, -5.1],
          ],
          finish: 'setts:#aa9f8c',
        },
      ],
      shrubs: [
        { at: [8.6, 0.7], wide: 1.3, high: 1, tint: '#6d8748' },
        { at: [9.8, 0.5], wide: 1, high: 1.5, tint: '#4f6d3a' },
        { at: [3.2, 0.8], wide: 1.2, high: 0.7, tint: '#8a9a50' },
      ],
    })
    return true
  },
}
export default model
