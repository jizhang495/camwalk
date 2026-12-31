import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, type Yard } from '../../yardPlan'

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

export const courtYard: Yard = {
  paving: [
    {
      ring: [
        terraceAt(0, 2.742),
        shopAt(shopWidth + 0.376, 2.742),
        shopAt(shopWidth + 0.376, -0.018),
        terraceAt(0, -0.018),
      ],
      finish: 'asphalt:#8d8580',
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
  bins: [0, 1, 2, 3].map((i) => [
    ...courtPoint(left + 0.468, -0.83 - i * 0.944),
    yaw + Math.PI / 2,
    i === 2 ? '#423f3b' : '#67625d',
  ]),
}

export default {
  bounds: [1757, -1569, 1800, -1547],
  homes: ['w135762174', 'w135762183'],
  solids: guards(courtYard).solids,
} satisfies PlacePlan
