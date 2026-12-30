import type { Vec2 } from '../geo'
import type { ShopOpening } from './blocks/shopBacking'
import { length, yawOf } from './streetPlan'
import { Model } from './Model'
import { buildingLevel } from './foundations'
import { paradeBalcony as balcony, paradeJoinery } from './ParadeShops'
import { paradeRange } from './ParadeRange'
import { campkins } from './Campkins'
import { copperKettle, kettleDining } from './CopperKettle'
import { innerSpace } from './InnerSpace'
import { paradeShoppe } from './ParadeShoppe'
import { wineMerchants } from './WineMerchants'
import { type Kit, rigid } from './kit'

// West-facing edges from the local OSM extract, north to south.
type Wall = [Vec2, Vec2]
type Front = { site: string; wall: Wall }
const innerspace: Vec2 = [15.36, -26.66],
  bend: Vec2 = [10.33, -16.1],
  copper: Vec2 = [9.51, -7.5]
const news: Vec2 = [17.75, -50.81],
  lane: Vec2 = [19.23, -61.04]
const between = ([x, z]: Vec2, [u, v]: Vec2, t: number): Vec2 => [x + (u - x) * t, z + (v - z) * t]
const elbow = between(innerspace, bend, 0.665)
const split = between(lane, news, 0.59)
// Both shops share a shell and foundation, with one party line at the door.
export const campkinsFront: Front = {
  site: 'w134519873',
  wall: [lane, split],
}
export const shoppeFront: Front = {
  site: campkinsFront.site,
  wall: [split, news],
}
export const innerFront: Front = {
  site: 'w134519870',
  wall: [innerspace, elbow],
}
const wine: Vec2 = [9.17, -0.5],
  chopHouse: Vec2 = [8.82, 6.61]
const kettleFront: Front = {
  site: 'w134519859',
  wall: [copper, wine],
}
const wineFront: Front = {
  site: 'w134519864',
  wall: [wine, chopHouse],
}
const cafeFront: Front = { site: 'w134519868', wall: [bend, copper] }
const party: Vec2 = [20.5, -9.83]
// ParadePhoto supplies these glazed frontages in the district only.
export const paradeShopOpenings: Record<string, ShopOpening[]> = {
  [campkinsFront.site]: [{ from: lane, to: news, head: 3.04, span: [0.016, 0.958], districtOnly: true }],
  [innerFront.site]: [
    { from: innerspace, to: bend, head: 2.669, span: [0.034, 0.627], districtOnly: true },
    { from: innerspace, to: bend, head: 3.023, span: [0.682, 0.976], districtOnly: true },
  ],
  // The two halves of the café meet behind the door numbered 4.
  // Cut through both skins of the party wall only within the dining area.
  [kettleFront.site]: [
    { from: copper, to: wine, head: 2.87, span: [0.072, 0.219], districtOnly: true },
    { from: copper, to: wine, head: 2.66, span: [0.247, 0.784], districtOnly: true },
    { from: party, to: copper, head: 2.46, span: [0.61, 0.89], districtOnly: true },
  ],
  [cafeFront.site]: [
    { from: bend, to: copper, head: 2.635, span: [0.049, 0.356], districtOnly: true },
    { from: bend, to: copper, head: 2.995, span: [0.427, 0.971], districtOnly: true },
    { from: copper, to: party, head: 2.46, span: [0.11, 0.39], districtOnly: true },
  ],
  [wineFront.site]: [{ from: wine, to: chopHouse, head: 3.155, span: [0.09, 0.86], districtOnly: true }],
}
// The four-bay range turns at the footprint boundary. The last third
// of No. 6's mapped wall carries the narrower shop and first-floor guard.
const nomadsFront: Front = { site: 'w134519870', wall: [elbow, bend] }
export const paradeFronts = [cafeFront, nomadsFront]

const paradeBuildings = new Set([
  campkinsFront.site,
  innerFront.site,
  kettleFront.site,
  wineFront.site,
  ...paradeFronts.map(({ site }) => site),
])
export function hasParadeFront(id: string) {
  return paradeBuildings.has(id)
}

function onFacade(k: Kit, { wall: [a, b], site }: Front, paint: () => void) {
  rigid(k, buildingLevel(site), () => k.at(a[0], 0, a[1], yawOf(a, b), paint))
}

function details(k: Kit) {
  onFacade(k, campkinsFront, () => campkins(k, length(...campkinsFront.wall)))
  onFacade(k, shoppeFront, () => paradeShoppe(k, length(...shoppeFront.wall)))
  onFacade(k, innerFront, () => {
    const w = length(...innerFront.wall)
    paradeJoinery(k, 6, w)
    innerSpace(k, w)
    for (const v of [0.295, 0.683]) balcony(k, v * w, 3.736, 1.49, 0.986)
  })
  onFacade(k, kettleFront, () => {
    const w = length(...kettleFront.wall)
    paradeJoinery(k, 3, w)
    copperKettle(k, w)
  })
  onFacade(k, wineFront, () => {
    const w = length(...wineFront.wall)
    paradeJoinery(k, 2, w)
    wineMerchants(k, w)
  })
  onFacade(k, cafeFront, () => {
    const w = length(...cafeFront.wall)
    paradeJoinery(k, 4, w)
    paradeRange(k, w, 4)
    k.at(0, buildingLevel(kettleFront.site) - buildingLevel(cafeFront.site), 0, 0, () => kettleDining(k, w))
  })
  onFacade(k, nomadsFront, () => {
    const w = length(...nomadsFront.wall)
    paradeJoinery(k, 5, w)
    // Both shops meet the paving at their own level. The upper string
    // course, windows and coping continue across at the café's level.
    paradeRange(k, w, 5, buildingLevel(cafeFront.site) - buildingLevel(nomadsFront.site))
  })
}

export function ParadePhoto() {
  return <Model paint={details} />
}
