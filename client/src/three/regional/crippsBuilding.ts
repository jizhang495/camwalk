import type { Kit } from '../kit'
import {
  concrete,
  glazedWall,
  inArm,
  range,
  roofRails,
  roofTowers,
  shortEnds,
  slabs,
  stand,
  stone,
  white,
} from './crippsBays'
import {
  beams,
  cloisterFloor,
  commonRoom,
  courtPlanting,
  kerb,
  openStairs,
  rooms,
  roundStair,
} from './crippsGround'
import { mertonCourt } from './crippsLodge'
import { arms, inner, levels, type ArmName } from './crippsPlan'

// The two map buildings of the Cripps Building at St John's, put together from
// the shared bays. Each is drawn on its own, as they load by district.

/** Storeys, ends and roof of one map building. */
export function crippsParts(k: Kit, site: string) {
  const names = (Object.keys(arms) as ArmName[]).filter((name) => arms[name].site === site)
  for (const name of names) {
    range(k, name)
    roofRails(k, name)
  }
  shortEnds(k, site)
  roofTowers(k, names)
  cloisterFloor(k, site)
  openStairs(k, site)
}

export function eastGround(k: Kit) {
  // The long penthouse over the river arm ends in one glazed room towards the Cam.
  const roof = levels.deck
  inArm(k, 'river', () => {
    stand(k, [15.9, 21.9, -6.1, -3.5], roof, slabs.low, stone)
    stand(k, [15.9, 21.9, -6.3, -3.3], slabs.low - 0.05, 13.67, concrete)
    stand(k, [21.8, 25.2, -8, -1.7], roof, slabs.low, stone)
    stand(k, [24.8, 29.8, -8.9, -0.6], roof, slabs.low - 0.02, 'glass:#1f2728')
    stand(k, [21.75, 31.7, -9.6, 0], slabs.low, slabs.high, concrete)
    stand(k, [29.9, 31.3, -5.9, -3.9], roof, slabs.low, stone)
    k.at(0, 0, -0.58, 0, () => glazedWall(k, 25.2, 29.86, 0))
    k.at(0, 0, -8.92, Math.PI, () => glazedWall(k, -29.86, -25.2, 0))
    k.at(29.82, 0, 0, Math.PI / 2, () => glazedWall(k, 0.6, 8.9, 0))
    for (const z of [-1.5, -8.1])
      k.cyl(28.8, (roof + slabs.low) / 2, z, 0.13, 0.13, slabs.low - roof, stone, 10)
  })
  rooms(k, 'long', [2.6, 48.25], inner.long, -9.05, {
    stairs: [
      { at: [10.85, 12], up: -1 },
      { at: [31.1, 32.35], up: 1 },
      { at: [39.85, 40.7], up: 1 },
    ],
    doors: [20.4, 24.9],
  })
  commonRoom(k)
  // Rooms of the middle range, with a stair behind the notch at their east end.
  rooms(k, 'middle', [-3.9, 0], inner.middle, -2.25, { doors: [-1.2] })
  rooms(k, 'middle', [0, 19], inner.middle, -0.62, { doors: [11.2] })
  rooms(k, 'middle', [19, 21.45], -5.15, -0.62)
  inArm(k, 'middle', () => {
    for (let i = 0; i < 3; i++)
      stand(k, [19 + i * 0.05, 20.3 - i * 0.3, -6.35, -5.2], -1, -0.38 + (i + 1) * 0.17, white)
  })
  // The edge stone of the hall, above the slope to the Fisher Building.
  inArm(k, 'middle', () => stand(k, [31.65, 31.95, -6.2, -1.8], -1.4, -0.39, concrete))
  roundStair(k)
  beams(k, 'river', 'front', 5.4, 30.1)
  beams(k, 'river', 'back', 6.7, 34)
  beams(k, 'link', 'back', -2.9, 10.2)
  beams(k, 'middle', 'back', 0.8, 21.9, false)
  beams(k, 'middle', 'back', 25.7, 28.3, false)
  kerb(k, 'long', 'front', 0.4, 14.1)
  kerb(k, 'long', 'front', 18.4, 25)
  kerb(k, 'long', 'front', 29, 41.7)
  kerb(k, 'link', 'front', 0.9, 6.4)
  courtPlanting(k, 'w158932407')
}

export function westGround(k: Kit) {
  // A glazed sitting room over the garden end of the brook arm, with a terrace round it.
  const roof = levels.deck
  inArm(k, 'brook', () => {
    stand(k, [1.8, 7.6, -9, -2.1], roof, slabs.low, 'glass:#1f2728')
    stand(k, [1.8, 6.25, -13.35, -9], roof, slabs.low, stone)
    stand(k, [5.9, 7.65, -7, -6.1], roof, slabs.low, stone)
    stand(k, [6.4, 7.65, -4.1, -2], roof, slabs.low, stone)
    stand(k, [0.6, 7.75, -13.5, -1.75], slabs.low, slabs.high, concrete)
    stand(k, [7.5, 9.2, -6.3, -3.4], slabs.low - 0.05, 13.67, concrete)
    k.at(0, 0, -2.08, 0, () => glazedWall(k, 1.8, 6.4, 0))
    k.at(1.78, 0, 0, -Math.PI / 2, () => glazedWall(k, -9, -2.1, 0))
    k.at(7.62, 0, 0, Math.PI / 2, () => glazedWall(k, 7, 9, 0))
    for (const z of [-2.7, -8]) k.cyl(1.35, (roof + slabs.low) / 2, z, 0.13, 0.13, slabs.low - roof, stone, 10)
  })
  rooms(k, 'garden', [-5.2, 54.05], inner.garden, -9.9, {
    stairs: [
      { at: [7.3, 9.2], up: 1 },
      { at: [35.8, 37.7], up: 1 },
    ],
    doors: [17.1, 45.4],
  })
  beams(k, 'brook', 'front', 4.4, 42.2)
  courtPlanting(k, 'w158932420')
  mertonCourt(k)
}
