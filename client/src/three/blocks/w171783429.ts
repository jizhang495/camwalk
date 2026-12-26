import type { Vec2 } from '../../geo'
import { boards, dormer, gutter, pipe, side, type Look } from '../regional/conistonHouses'
import { nine } from '../regional/places/plans/conistonEnd'
import { box, coat, deck, inPlan, paintRoofs, pitched, placeOn, type Roof } from '../regional/vineryWork'
import type { BuildingDetail } from './types'

// 9 Coniston Road closes the view up the street: a high plain roof which comes down
// low over the ground floor, and beside it a lower range with two small gabled
// dormers over a wide blue garage door.
//
// Seen from about 70 m in October 2009 on https://www.geograph.org.uk/photo/1519368
// (John Sutton, CC BY-SA 2.0): pale red brick, brown tiles, hung dormers with brown
// boards, the garage door and one more dormer near the end of the high roof. Its scale
// agrees with the Environment Agency survey of 11 December 2019, which gives all slopes,
// a second bump on the high roof and the flat-roofed room at the south-west corner. That
// room is not on the map. Estimates: everything on the ground floor except the garage,
// the front door, the sides and the back.
const board = '#4a3a31'
const look: Look = {
  brick: coat('brick:#a16f58'),
  frame: '#e9e7df',
  board,
  gutter: '#33302e',
  cover: 'plain:#6f4f42',
  crest: '#66483c',
}
const hang = coat('tile:#5d4238')
const crown = 6.75,
  back = 10.7
// The front slope runs down from the ridge at 8.25 m to eaves at 2.85 m, the rear one to 5 m.
const front: [number, number, number] = [0, 0.8, 2.85],
  rear: [number, number, number] = [0, -0.823, 8.25 + 0.823 * crown]
const recess = 3.05
const high: Roof[] = [
  {
    ring: box([-0.09, 12.49], [recess - 0.25, back + 0.25]),
    planes: [front, rear],
    cover: look.cover,
    crest: look.crest,
  },
  { ring: box([4.81, 12.49], [-0.28, recess - 0.25]), planes: [front], cover: look.cover },
]
const low = pitched({
  u: [12.4, 19.4],
  v: [3.3, 10.1],
  along: 'u',
  eaves: 3.35,
  ridge: 6.6,
  out: 0.25,
  verge: [-0.09, 0.09],
  cover: look.cover,
  crest: look.crest,
})
/** Flat roof of the room beside the low front. */
const flat = 3.36

const house: BuildingDetail = {
  id: 'w171783429',
  name: '9 Coniston Road',
  view: [2023.4, 1679.5, 2026.4, 1663.4, 3.4],
  wall: 'brick:#a16f58',
  roof: 'slate:#6f4f42',
  mass(k, b) {
    const place = placeOn(k, b, nine.a, nine.b)
    inPlan(k, place, () => {
      paintRoofs(k, place, [...high, low], 0.09)
      const wall = (p: Vec2, q: Vec2, gaps?: Parameters<typeof side>[5], over?: Parameters<typeof side>[6]) =>
        side(k, place, p, q, look, gaps, over)
      const eaves: Vec2[] = [
        [4.9, 0],
        [12.4, 0],
      ]
      // Low front with the door next to the garage range.
      wall(
        eaves[0],
        eaves[1],
        [
          ['window', 1.75, 2.3, 0.85, 2.2, 4],
          ['window', 4.5, 1.7, 0.85, 2.2, 3],
          ['door', 6.55, 1, '#4a2f28'],
        ],
        { top: 2.85 }
      )
      gutter(k, eaves[0], eaves[1], front, look, 0.28, [0.09, 0.09])
      wall([12.4, 0], [12.4, recess + 0.3], [], { under: [front] })
      wall([4.9, recess], [4.9, 0], [], { under: [front] })
      boards(k, [12.4, 0], [12.4, back], [front, rear], board, 0.26)
      // Behind the flat roof the upper floor stands back.
      wall([0, recess], [4.9, recess], [['window', 2.4, 1.75, 3.72, 4.85, 3]], { under: [front] })
      gutter(k, [0, recess], [4.8, recess], front, look, 0.25, [0.09, 0])
      // Flat-roofed room.
      wall([0, 0.3], [4.9, 0.3], [['glazed', 2.45, 3.4, 4]], { top: flat - 0.2 })
      wall([0, recess], [0, 0.3], [], { top: flat - 0.2 })
      deck(k, [-0.06, 4.88], [0.22, recess], flat, coat('felt:#5b5c5b'))
      k.box(2.43, flat - 0.09, -0.21, 5, 0.22, 0.05, board)
      k.box(-0.07, flat - 0.09, -(recess + 0.24) / 2, 0.05, 0.22, recess - 0.24, board)
      // Gable to the west, and the one which stands over the lower range.
      wall(
        [0, back],
        [0, recess],
        [
          ['window', 2.2, 1.2, 0.95, 2.2, 2],
          ['window', 3.9, 1.15, 5.0, 6.15, 2],
        ],
        { under: [front, rear] }
      )
      boards(k, [0, back], [0, recess], [front, rear], board, 0.26)
      wall([12.4, recess + 0.3], [12.4, back], [], { under: [front, rear] })
      // Garden side.
      wall(
        [12.4, back],
        [0, back],
        [
          ['window', 1.9, 1.2, 1.05, 2.2, 2],
          ['glazed', 5, 1.8, 2],
          ['window', 9.4, 2.3, 0.85, 2.2, 4],
          ['window', 2.2, 1.75, 3.6, 4.8, 3],
          ['window', 6.2, 0.9, 3.8, 4.8, 1],
          ['window', 10, 1.75, 3.6, 4.8, 3],
        ],
        { top: 5 }
      )
      gutter(k, [12.4, back], [0, back], rear, look, 0.25, [0.09, 0.09])

      // Garage range.
      wall([12.4, 3.3], [19.4, 3.3], [['garage', 3.85, 4.5, '#24458f']], { top: 3.35 })
      gutter(k, [12.4, 3.3], [19.4, 3.3], low.planes[0], look, 0.25, [0, 0.09])
      wall([19.4, 3.3], [19.4, 10.1], [['window', 3.4, 1.15, 3.9, 5, 2]], { under: low.planes })
      boards(k, [19.4, 3.3], [19.4, 10.1], low.planes, board, 0.26)
      wall(
        [19.4, 10.1],
        [12.4, 10.1],
        [
          ['door', 1.6, 0.9, '#e4e2da'],
          ['window', 4.4, 1.75, 1.0, 2.2, 3],
        ],
        { top: 3.35 }
      )
      gutter(k, [19.4, 10.1], [12.4, 10.1], low.planes[1], look, 0.25, [0.09, 0])
      pipe(k, place, [12.4, 3.3], [19.4, 3.3], 6.75, 2.98, look.gutter)
      pipe(k, place, eaves[0], eaves[1], 7.3, 2.52, look.gutter)

      // Small hung dormers with brown boards: two over the garage door, two in the high roof.
      const small = { w: 1.35, glazed: 0.88, rise: 0.56, hang }
      for (const u of [15.3, 17.75]) dormer(k, place, low.planes[0], look, { u, v: 3.5, plate: 4.78, ...small })
      for (const u of [7.2, 10.2]) dormer(k, place, front, look, { u, v: 1.5, plate: 5.12, ...small })
    })
    return true
  },
}
export default house
