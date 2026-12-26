import type { Vec2 } from '../../geo'
import { boards, gutter, hood, pipe, side, type Look } from '../regional/conistonHouses'
import { eightA } from '../regional/places/plans/conistonEnd'
import { alongEdge, box, coat, inPlan, paintRoofs, pitched, placeOn, type Roof } from '../regional/vineryWork'
import type { BuildingDetail } from './types'

// 8a Coniston Road, a low house of one and a half storeys behind No. 8. No photograph
// was found. The outline is mapped, and the Environment Agency survey of 11 December
// 2019 gives the roofs: a ridge at 6.3 m along the house, whose rear slope comes down
// to 3.2 m in the east part, a gabled wing to the south and a lower gabled end to the
// west with its ridge at 5.4 m. Estimates: the use of that end as a garage, the brick,
// the tiles, the front door and all windows.
const look: Look = {
  brick: coat('brick:#8f624e'),
  frame: '#e8e6de',
  gutter: '#33302e',
  cover: 'concrete:#5f463b',
  crest: '#553e35',
}
const crown = 6.3,
  ridge = 5.3
const rear: [number, number, number] = [0, -0.51, crown + 0.51 * ridge],
  south: [number, number, number] = [0, 0.5, crown - 0.5 * ridge]
const part = (u: Vec2, v: Vec2, ridged = true): Roof => ({
  ring: box(u, v),
  planes: [south, rear],
  cover: look.cover,
  crest: ridged ? look.crest : undefined,
})
const roofs = [
  part([4.11, 9.9], [2.45, 9.55]),
  part([9.9, 14.6], [2.45, 11.65]),
  part([14.6, 16.29], [5, 11.65]),
]
const wing = pitched({
  u: [4.2, 9.6],
  v: [0, 5.29],
  along: 'v',
  eaves: 5,
  ridge: 6.27,
  out: 0.25,
  verge: [0.09, 0],
  cover: look.cover,
  crest: look.crest,
})
const end = pitched({
  u: [0, 4.2],
  v: [5, 9.3],
  along: 'u',
  eaves: 4.26,
  ridge: 5.43,
  out: 0.25,
  verge: [0.09, -0.09],
  cover: look.cover,
  crest: look.crest,
})

const house: BuildingDetail = {
  id: 'w171783438',
  name: '8a Coniston Road',
  view: [2033.2, 1677.3, 2039.6, 1674.9, 2.8],
  wall: 'brick:#8f624e',
  roof: 'slate:#5f463b',
  mass(k, b) {
    const place = placeOn(k, b, eightA.a, eightA.b)
    inPlan(k, place, () => {
      paintRoofs(k, place, [...roofs, wing, end], 0.09)
      const wall = (p: Vec2, q: Vec2, gaps?: Parameters<typeof side>[5], over?: Parameters<typeof side>[6]) =>
        side(k, place, p, q, look, gaps, over)
      // South wing
      wall(
        [4.2, 0],
        [9.6, 0],
        [
          ['window', 2.7, 2.3, 0.85, 2.15, 4],
          ['window', 2.7, 1.75, 3.6, 4.8, 3],
        ],
        { under: wing.planes }
      )
      boards(k, [4.2, 0], [9.6, 0], wing.planes, look.frame, 0.26)
      wall([9.6, 0], [9.6, 2.7], [], { top: 5 })
      gutter(k, [9.6, 0], [9.6, 2.45], wing.planes[1], look, 0.25, [0.09, 0])
      // Front door in the west wall, beside the garage.
      wall(
        [4.2, 5],
        [4.2, 0],
        [
          ['door', 1.15, 1, '#2f4a5a'],
          ['window', 3.3, 1.7, 0.95, 2.15, 3],
          ['window', 1.15, 0.9, 3.75, 4.75, 1],
          ['window', 3.3, 1.2, 3.75, 4.75, 2],
        ],
        { top: 5 }
      )
      alongEdge(k, [4.2, 5], [4.2, 0], () => hood(k, 1.15, 2.72, 1.7, look))
      gutter(k, [4.2, 2.45], [4.2, 0], wing.planes[0], look, 0.25, [0, 0.09])
      pipe(k, place, [4.2, 5], [4.2, 0], 4.8, 4.62, look.gutter)
      // The gable of the main roof over the wing and the lower end
      wall([4.2, 9.3], [4.2, 5], [], { under: [south, rear] })
      wall([4.2, 5], [4.2, 2.7], [], { under: [south, rear], base: 5 })
      boards(k, [4.2, 9.3], [4.2, 2.7], [south, rear], look.frame, 0.24)
      // Lower end towards the street
      wall(
        [0, 9.3],
        [0, 5],
        [
          ['garage', 2.15, 2.4, '#e3e1d8'],
          ['window', 2.15, 1.15, 3.35, 4.35, 2],
        ],
        { under: end.planes }
      )
      boards(k, [0, 9.3], [0, 5], end.planes, look.frame, 0.26)
      wall([0, 5], [4.2, 5], [], { top: 4.26 })
      gutter(k, [0, 5], [3.95, 5], end.planes[0], look, 0.25, [0.09, 0])
      // Garden side of the main range and its cut corner.
      wall(
        [9.6, 2.7],
        [14.6, 2.7],
        [
          ['glazed', 2.5, 2.4, 3],
          ['window', 2.5, 1.75, 3.65, 4.8, 3],
        ],
        { top: 5 }
      )
      gutter(k, [9.6, 2.7], [14.6, 2.7], south, look, 0.25)
      wall([14.6, 2.7], [14.6, 5.1], [], { under: [south] })
      wall([14.6, 5.1], [16.2, 5.1], [], { under: [south] })
      wall(
        [16.2, 5.1],
        [16.2, 11.4],
        [
          ['window', 1.9, 1.2, 3.7, 4.8, 2],
          ['window', 3.2, 1.75, 0.95, 2.15, 3],
        ],
        { under: [south, rear] }
      )
      boards(k, [16.2, 5.1], [16.2, 11.4], [south, rear], look.frame, 0.26)
      // Rear walls under the long slope
      wall(
        [16.2, 11.4],
        [9.9, 11.4],
        [
          ['window', 1.9, 1.75, 1, 2.15, 3],
          ['window', 4.6, 1.2, 1, 2.15, 2],
        ],
        { under: [rear] }
      )
      gutter(k, [16.2, 11.4], [9.9, 11.4], rear, look, 0.25, [0.09, 0])
      wall([9.9, 11.4], [9.9, 9.3], [['door', 1.05, 0.9, '#e6e4dc']], { under: [rear] })
      wall([9.9, 9.3], [0, 9.3], [['window', 2.6, 1.75, 1, 2.15, 3]], { top: 4.26 })
      gutter(k, [9.9, 9.3], [0, 9.3], rear, look, 0.25, [0, 0.09])
    })
    return true
  },
}
export default house
