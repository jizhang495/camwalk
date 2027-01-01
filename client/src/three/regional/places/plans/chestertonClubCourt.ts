import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, parked, type Yard } from '../../yardPlan'

// High Street w1131185572. The apartment block bridges the entire mapped
// length of service way w273502117. The 1 m EA grid places both eaves
// about a metre behind the imported corners.
export const yaw = Math.atan2(-6.8, -14.7)
export const origin = frameAt([1798.7, -1566.6], yaw)(0, -0.842)
export const courtPoint = frameAt(origin, yaw)
export const width = 16.19
export const depth = 9.74
export const left = 4.954
export const right = 10.387
export const head = 2.723
const strip = (a: number, b: number) =>
  [courtPoint(a, 0), courtPoint(b, 0), courtPoint(b, -depth), courtPoint(a, -depth)].flat()

// The drive continues through the building to w223417014 at the rear.
// Only the ground floor piers and bins obstruct walkers.
export const clubCourtPassage = {
  corners: 4,
  parts: [strip(0, left), strip(right, width)],
  above: [[head, 3.08, strip(left, right)] as [number, number, number[]]],
}

// Six houses occupy the adjoining ring w135762183. The shop on
// Thrifts Walk has its own outline w135762179 and a closed street door.
export const terraceYaw = Math.atan2(-9.3, -20.8)
export const terraceOrigin = frameAt([1784, -1559.8], terraceYaw)(0, -0.84)
export const terraceAt = frameAt(terraceOrigin, terraceYaw)
export const cuts = [0, 3.922, 7.444, 10.928, 14.98, 18.939, 22.78]
export const terraceDepth = 6.73
export const clubCourtTerrace = {
  corners: 4,
  ring: [
    terraceAt(0, 0),
    terraceAt(22.78, 0),
    terraceAt(22.78, -terraceDepth),
    terraceAt(0, -terraceDepth),
  ].flat(),
}

export const shopYaw = Math.atan2(-1.8, -4.1)
export const shopOrigin = frameAt([1763.2, -1550.5], shopYaw)(0, -0.842)
export const shopAt = frameAt(shopOrigin, shopYaw)
export const shopWidth = 4.478
export const clubCourtShop = {
  corners: 4,
  ring: [shopAt(0, 0), shopAt(shopWidth, 0), shopAt(shopWidth, -terraceDepth), shopAt(0, -terraceDepth)].flat(),
}

// The ridge of the lower flats, 5.1 m behind the mapped front line,
// and the crown of the covered stair are visible in the TL4555 survey.
export const yardYaw = Math.atan2(-7.8, -12.8)
export const yardOrigin: [number, number] = [1812.1, -1542.9]
export const yardAt = frameAt(yardOrigin, yardYaw)
export const courtBlock = { left: 0.095, right: 14.968, front: 0.389, rear: 9.811 }
export const stairLeft = 7.813,
  stairRight = 10.685

// The stair and both entrances serve private flats.
export const clubCourtRear = {
  corners: 4,
  ring: [
    yardAt(courtBlock.left, -courtBlock.front),
    yardAt(stairLeft, -courtBlock.front),
    yardAt(stairLeft, 0.18),
    yardAt(stairRight, 0.18),
    yardAt(stairRight, -courtBlock.front),
    yardAt(courtBlock.right, -courtBlock.front),
    yardAt(courtBlock.right, -courtBlock.rear),
    yardAt(courtBlock.left, -courtBlock.rear),
  ].flat(),
}

export const courtYard: Yard = {
  paving: [
    {
      ring: [
        courtPoint(0, -depth + 0.072),
        courtPoint(width, -depth + 0.072),
        yardAt(16.41, -0.418),
        yardAt(0.044, -0.418),
      ],
      finish: 'asphalt:#8b8780',
      y: 0.024,
    },
    {
      ring: [yardAt(0.066, 1.015), yardAt(14.982, 1.015), yardAt(14.982, -0.415), yardAt(0.066, -0.415)],
      finish: 'flags:#a19c91',
      y: 0.039,
    },
    {
      ring: [yardAt(0.04, 1.016), yardAt(5.518, 1.016), yardAt(5.518, 12.377), yardAt(0.04, 12.377)],
      finish: 'aggregate:#a49178',
      y: 0.033,
    },
    {
      ring: [yardAt(11.021, 1.016), yardAt(16.183, 1.016), yardAt(16.183, 12.377), yardAt(11.021, 12.377)],
      finish: 'aggregate:#aa987c',
      y: 0.033,
    },
    {
      ring: [
        terraceAt(0, 2.742),
        shopAt(shopWidth + 0.376, 2.742),
        shopAt(shopWidth + 0.376, -0.018),
        terraceAt(0, -0.018),
      ],
      finish: 'asphalt:#c2ad91',
      y: 0.026,
    },
    {
      ring: [
        courtPoint(0.028, 2.481),
        courtPoint(width, 2.481),
        courtPoint(width, -0.034),
        courtPoint(0.028, -0.034),
      ],
      finish: 'flags:#978f84',
      y: 0.021,
    },
    {
      ring: [
        courtPoint(left, 2.48),
        courtPoint(right, 2.48),
        courtPoint(right, -depth - 0.38),
        courtPoint(left, -depth - 0.38),
      ],
      finish: 'asphalt:#77736c',
      y: 0.036,
    },
  ],
  // Bays flank w223417014. Leave the straight approach to the passage clear.
  cars: [
    parked(yardAt(3.038, 7.063), yardAt(0.632, 7.063), 2, 0.95),
    parked(yardAt(13.578, 2.024), yardAt(15.116, 2.024), 0, 0.842),
    parked(yardAt(13.819, 6.943), yardAt(15.454, 6.943), 6, 0.922),
  ],
  bins: [0, 1, 2, 3].map((i) => [
    ...courtPoint(left + 0.468, -0.83 - i * 0.944),
    yaw + Math.PI / 2,
    i === 2 ? '#423f3b' : '#67625d',
  ]),
}

export default {
  bounds: [1757, -1569, 1813, -1534],
  homes: ['w135762174', 'w135762183', 'w135762185'],
  // High Street limes opposite the court. Council orders 2470 and 2573
  // identify the trees. Heights and centres use the TL4555 first returns.
  trees: [
    [1735.11, -1551.82, 9.55, 5.84, 'Tilia'], // 045484 outside 175
    [1756.61, -1560.51, 6.24, 4.26, 'Tilia'], // 045488 outside 183
    [1790.99, -1576.1, 6.44, 4.82, 'Tilia'], // 045492 near 193, 5.17 m from the street axis
  ],
  solids: guards(courtYard).solids,
} satisfies PlacePlan
