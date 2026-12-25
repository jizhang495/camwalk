import type { Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import { brick, concrete, hood, slate } from '../regional/buckinghamCourt'
import { upper } from '../regional/buckinghamDecks'
import {
  carParkFront,
  door,
  flat,
  passageFront,
  soldier,
  stairTower,
  type Level,
} from '../regional/buckinghamRanges'
import { opening, wall } from '../regional/magdaleneVillage'
import type { BuildingDetail } from './types'

// The higher south-west range of Buckingham Court. The view of May 2008 across
// the car park shows this whole front: balconies in handed pairs, strips below
// the eaves and a square tower over the joint with the next range. Heights and
// the second tower at the north-west end follow the 2022 surface.
// https://www.geograph.org.uk/photo/795466
export const eaves = 7.26,
  ridge = 9.3,
  towers = [10.65, 10.8]
const first: Level = { sill: 3.25, head: 4.65, floor: 2.3, drip: 2.25 },
  top: Level = { sill: 5.93, head: eaves, floor: 4.88, drip: 4.92 }

const model: BuildingDetail = {
  id: 'w26216870',
  name: 'Buckingham Court south-west range',
  partOf: 'w137992302',
  view: [-243, -661, -228, -660.5, 4],
  wall: brick,
  roof: slate,
  eaves,
  roofRise: ridge - eaves,
  mass(k, site) {
    const [notch, west, south, joint, north, porch] = site.points
    const length = Math.hypot(south[0] - west[0], south[1] - west[1]),
      u: Vec2 = [(south[0] - west[0]) / length, (south[1] - west[1]) / length]
    /** The point t metres along the car park front and d metres in from it. */
    const at = (t: number, d: number): Vec2 => [west[0] + u[0] * t + u[1] * d, west[1] + u[1] * t - u[0] * d]
    // The front stops short of the next range. A door stands in the gap,
    // at the foot of the stair tower.
    const front = length - 1.2,
      inner = 1.9
    carParkFront(k, site, west, at(front, 0), { eaves, first, strip: [6.1, 7.02] })
    wall(k, site, at(front, 0), at(front, inner), eaves, brick)
    const sill = k.scope === 'building' ? 0 : -0.75
    wall(
      k,
      site,
      at(front, inner),
      at(length, inner),
      eaves,
      brick,
      [opening(0.6, 0.95, sill, sill + 2.1, 0.25)],
      ([o]) => door(k, o)
    )
    wall(k, site, at(length, inner), joint, eaves, brick)
    const back = 32.8 / 35.15,
      end: Vec2 = [joint[0] + (north[0] - joint[0]) * back, joint[1] + (north[1] - joint[1]) * back]
    const deck = upper - foundationLevel(site)
    passageFront(k, site, joint, end, eaves, {
      deck,
      doors: [6.2, 15.9, 25.6],
      strips: [2.4, 9.4, 12.6, 19.2, 22.4, 29.4].map((x) => ({ x, w: 2.8 })),
      high: [4.2, 4.82],
      balconies: [
        { x: 2.6, s: 1 },
        { x: 9.2, s: -1 },
        { x: 12.6, s: 1 },
        { x: 19.2, s: -1 },
        { x: 22.6, s: 1 },
        { x: 29.4, s: -1 },
      ],
      upperLevel: top,
    })
    wall(k, site, end, west, eaves, brick, [], (_, w) => {
      soldier(k, -w / 2, w / 2, first.drip - 0.27)
      soldier(k, -w / 2, w / 2, top.drip - 0.27)
    })
    hood(k, [west, at(length - 0.7, 0), at(length - 0.7, 8.4), end], eaves, ridge, 0.8)

    // Entrance porch and stair at the north-west end
    const lid = 3.3
    wall(k, site, porch, notch, lid, brick, [], (_, w) => k.box(0, lid + 0.02, -0.1, w, 0.07, 0.3, concrete))
    wall(k, site, north, porch, lid, brick, [opening(3.6, 1.6, 0.18, 2.35, 0.5)], ([o], w) => {
      door(k, o)
      k.box(0, lid + 0.02, -0.1, w, 0.07, 0.3, concrete)
    })
    wall(k, site, end, north, lid, brick, [], (_, w) => k.box(0, lid + 0.02, -0.1, w, 0.07, 0.3, concrete))
    flat(k, [porch, notch, end, north], lid - 0.04)
    stairTower(k, site, [at(-2.27, 4), at(0.5, 4), at(0.5, 7.1), at(-2.27, 7.1)], lid - 0.04, towers[1], 3)
    stairTower(
      k,
      site,
      [at(length - 2.7, inner), at(length, inner), at(length, 7.1), at(length - 2.7, 7.1)],
      eaves,
      towers[0],
      0
    )
    // Soil pipe on the side of the tower that faces up the car park
    const [x, z] = at(length - 2.78, 3.2)
    k.cyl(x, 9.9, z, 0.05, 0.05, 1.5, 'metal:#25272a', 8)
    k.cyl(x, 10.7, z, 0.09, 0.05, 0.14, 'metal:#25272a', 8)
    return true
  },
}
export default model
