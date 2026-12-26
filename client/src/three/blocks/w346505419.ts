import type { Vec2 } from '../../geo'
import { garageLeaf, type Look } from '../regional/conistonHouses'
import { garage, garageAt } from '../regional/places/plans/hintonYard'
import { door } from '../regional/perneHouses'
import { alongEdge, coat, deck, groundAt, hole, inPlan, placeOn, wall } from '../regional/vineryWork'
import type { BuildingDetail } from './types'

// The map has one large block of garages here. The Environment Agency survey of 11 December
// 2019 shows open ground in its place and only one flat roof, 5.2 by 4.5 m and 2.9 m high,
// near its south edge. That fits a permission of 2016 (16/0809/NMA) to pull down part of an
// existing building and keep a garage for the house in the yard. The lock-ups themselves
// stood in rows on both sides of the yard and made room for four houses, see hintonYard.ts.
// Estimates: the brick, the side of its door and all details. No photograph was found.
const look: Pick<Look, 'brick' | 'frame' | 'gutter'> = {
  brick: coat('gault:#bfab84'),
  frame: '#dedcd4',
  gutter: '#3b3a38',
}
const { wide: W, deep: D, high } = garage

const house: BuildingDetail = {
  id: 'w346505419',
  name: 'Garage in the yard off Cherry Hinton Road',
  view: [1962.6, 1735.6, 1956.6, 1734.8, 1.6],
  wall: 'gault:#bfab84',
  roof: 'felt:#5b5c5b',
  mass(k, b) {
    const place = placeOn(k, b, garageAt(0, 0), garageAt(W, 0))
    inPlan(k, place, () => {
      const top = high - 0.12
      const paint = () => look.brick
      wall(k, place, [0, 0], [W, 0], { paint, top })
      wall(k, place, [W, D], [0, D], { paint, top })
      wall(k, place, [0, D], [0, 0], { paint, top })
      // Up-and-over door and a side door to the drive.
      const low = groundAt(place, W + 0.4, 1.9) + 0.03
      const near = groundAt(place, W + 0.4, 3.8) + 0.06
      wall(
        k,
        place,
        [W, 0],
        [W, D],
        {
          paint,
          top,
          holes: [hole(1.75, 2.7, low, low + 2.12, 0.2), hole(3.85, 0.85, near, near + 2.03, 0.09)],
        },
        () => {
          garageLeaf(k, 1.75, low, 2.7, 2.12, -0.2, '#5d6a66', look.frame)
          k.box(1.75, low + 2.2, 0.01, 3, 0.16, 0.05, '#cbc6ba')
          door(k, 3.85, near, 0.85, 2.03, -0.09, { paint: '#56625e', frame: look.frame })
          k.box(3.85, near + 2.11, 0.01, 1.1, 0.16, 0.05, '#cbc6ba')
        }
      )
      // Felt roof inside a trim, with a fall to the back.
      deck(k, [-0.05, W + 0.05], [-0.05, D + 0.05], high - 0.03, coat('felt:#5b5c5b'))
      const corners: Vec2[] = [
        [0, 0],
        [W, 0],
        [W, D],
        [0, D],
      ]
      corners.forEach((p, i) =>
        alongEdge(k, p, corners[(i + 1) % 4], (w) =>
          k.box(w / 2, high - 0.1, 0.045, w + 0.13, 0.2, 0.045, look.frame)
        )
      )
      alongEdge(k, [0, D], [0, 0], () => {
        const foot = groundAt(place, -0.1, 0.4)
        k.cyl(D - 0.4, (foot + high - 0.2) / 2, 0.1, 0.036, 0.036, high - 0.2 - foot, look.gutter, 7)
      })
    })
    return true
  },
}
export default house
