// Shared by the physics mesh and the walking map. The display kits and
// moving geometry remain in the separately loaded interior.
import { arcadeFloor, hallLocal, hallPoint } from '../arcadePlan'
import { liftDepth, liftLocal, liftPoint, liftWidth } from './liftPlan'
import { escalator } from './courtFixtures'
import { escalatorDeck } from './escalators'
import { jlApproach } from './jlApproach'
import { jlDeck } from './jlDeck'
import { jlEscalators, jlLift } from './jlPlan'
import { jlStreetDeck } from './jlStreetPlan'
import { emptyDeck } from './levels'
import { libraryDeck } from './libraryDeck'
import { libraryEscalators, libraryLift } from './libraryPlan'
import { libraryShaft } from './libraryShaft'
import { libraryStairDeck } from './libraryStairDeck'
import { lionEscalator } from './lionFixtures'
import { addShopRooms } from './retailCollision'
import { stairDeck } from './stairs'
import { churchDeck, churchLift } from './upperChurch'
import { castleEscalator, courtDeck } from './upperCourt'
import { galleryDeck } from './upperGalleries'
import { northDeck, northEscalator, northLift } from './upperNorth'
import { southDeck, southLift } from './upperSouth'
import { yardDeck } from './upperYard'

export const escalators = [
  escalator,
  castleEscalator,
  northEscalator,
  lionEscalator,
  ...jlEscalators,
  ...libraryEscalators,
]
export const shafts = [southLift, northLift, churchLift, jlLift, libraryLift]
// A moving cabin has no fixed floor triangle. Share its footprint with
// the sound, map and location label without making it a landing target.
export const cabins = shafts.map((lift) => ({ lift, pos: hallPoint(...liftPoint(lift, 0, -liftDepth / 2)) }))
export function cabinAt(x: number, z: number, y?: number) {
  for (const { lift, pos } of cabins) {
    if (Math.abs(x - pos[0]) > 1.55 || Math.abs(z - pos[1]) > 1.55) continue
    if (y !== undefined && (y < arcadeFloor + lift.stops[0] - 1 || y > arcadeFloor + lift.stops.at(-1)! + 3))
      continue
    const [u, v] = liftLocal(lift, ...hallLocal(x, z))
    if (Math.abs(u) < liftWidth / 2 && v <= 0 && v >= -liftDepth) return lift
  }
}

export const arcadeDeck = emptyDeck()
for (const deck of [
  galleryDeck,
  courtDeck,
  yardDeck,
  churchDeck,
  northDeck,
  southDeck,
  stairDeck,
  jlApproach,
  jlStreetDeck,
  jlDeck,
  libraryDeck,
  libraryShaft,
  libraryStairDeck,
  ...escalators.map(escalatorDeck),
]) {
  arcadeDeck.slabs.push(...deck.slabs)
  arcadeDeck.walls.push(...deck.walls)
  arcadeDeck.fixtures.push(...deck.fixtures)
}
addShopRooms(arcadeDeck)
