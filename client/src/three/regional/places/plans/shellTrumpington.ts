import type { OpenFloor } from '../../homePlan'
import type { PlacePlan } from '../../places'
import { plot, post } from '../../yardPlan'
import { axis, type Range } from './ansteyFarm'

// +X runs up High Street. The mapped commercial outline includes the
// open drive and the roof linking the pump islands to the shop.
export const forecourt = axis([-337.2, 3430.2], 1.504)
const p = forecourt.at
export const shop: Range = [16.763, 24.42, -22.874, -10.066]
export const bank: Range = [16.526, 20.425, -11.483, -8.448]
export const roof: Range = [0, 10.212, -18.142, -1.126]
export const wing: Range = [roof[1], 18.092, roof[2], -11.042]
export const soffit = 4.445
export const column = 3.221,
  pump = 4.346
export const islandLength = 5.432,
  islandWidth = 1.014
export const rows = [-16.217, -13.033, -9.849, -6.665]
export const racks = [-21.21, -16.571, -15.334]
export const bollards = [-19.21, -17.464, -15.959, -14.752, -13.172, -11.785]

function quad([l, r, b, f]: Range) {
  return plot(p((l + r) / 2, (b + f) / 2), forecourt.yaw, r - l, f - b)
}

export const shellTrumpingtonGround = new Map<string, OpenFloor>([
  [
    'w150899993',
    {
      solid: [shop, bank].map(quad),
      ceilings: [roof, wing].map(quad),
      walks: [],
    },
  ],
])

// The hurdles stop beside the tree at the opening in the rear boundary.
// The thinner wall on the other side separates the drive from High Street.
export const hurdles = [p(-31.631, -6.141), p(-23.742, -6.141), p(-17.681, -6.441)]
export const stem = p(-17.528, -7.851)
export const planter: Range = [-26.866, -18.214, 0.542, 1.584]
export const cup = p(-21.763, 1.137)
export const advert = p(-1.728, 0.551)
export const verge = [p(planter[1], 1.015), advert, p(25.993, 0.052)]
const solids: NonNullable<PlacePlan['solids']> = [
  ['tree', post(stem, 0.602), 3.17],
  ['planter', quad(planter), 0.401],
  ['cup', post(cup, 0.817), 1.782],
  ['sign', plot(advert, forecourt.yaw, 0.357, 1.386), 5.61],
]
// Keep the whole surveyed service way clear. The two supporting posts
// on each island flank the dispenser.
for (const [i, z] of rows.entries()) {
  const at = p(pump, z)
  solids.push(
    ['island-' + i, plot(at, forecourt.yaw, islandLength, islandWidth), 0.142],
    ['pump-' + i, plot(at, forecourt.yaw, 2 * (pump - column) + 0.275, 0.934), soffit],
    ['rail-' + i, plot(p(pump - islandLength / 2, z), forecourt.yaw, 0.231, 0.834), 1.172]
  )
}
racks.forEach((z, i) =>
  solids.push(['papers-' + i, plot(p(shop[0] - 0.389, z), forecourt.yaw, 0.521, 1.103), 1.161])
)
bollards.forEach((z, i) => solids.push(['post-' + i, post(p(shop[0] - 0.963, z), 0.178), 0.946]))

export default {
  bounds: [-361, 3402, -333, 3469],
  ways: ['w4079897'],
  walls: [
    ['willow', hurdles, 0.331, 1.356],
    ['edge', verge, 0.353, 0.403],
  ],
  solids,
} satisfies PlacePlan
