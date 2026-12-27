// Shared by the physics mesh and the walking map. The display kits and
// moving geometry remain in the separately loaded interior.
import { escalator } from './courtFixtures'
import { escalatorDeck } from './escalators'
import { jlApproach } from './jlApproach'
import { jlDeck } from './jlDeck'
import { jlEscalators, jlLift } from './jlPlan'
import { jlStreetDeck } from './jlStreetPlan'
import { emptyDeck } from './levels'
import { lionEscalator } from './lionFixtures'
import { stairDeck } from './stairs'
import { churchDeck, churchLift } from './upperChurch'
import { castleEscalator, courtDeck } from './upperCourt'
import { galleryDeck } from './upperGalleries'
import { northDeck, northEscalator, northLift } from './upperNorth'
import { southDeck, southLift } from './upperSouth'
import { yardDeck } from './upperYard'

export const escalators = [escalator, castleEscalator, northEscalator, lionEscalator, ...jlEscalators]
export const shafts = [southLift, northLift, churchLift, jlLift]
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
  ...escalators.map(escalatorDeck),
]) {
  arcadeDeck.slabs.push(...deck.slabs)
  arcadeDeck.walls.push(...deck.walls)
  arcadeDeck.fixtures.push(...deck.fixtures)
}
