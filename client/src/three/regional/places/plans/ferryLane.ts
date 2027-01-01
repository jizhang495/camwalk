import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, type Yard } from '../../yardPlan'

// The paired gault houses and takeaway run down to Ferry Lane.
// The TL4555 surface gives a ridge 4.45 m behind the mapped line,
// with two lower returns dropping towards the yards.
export const rowYaw = Math.atan2(-6.3, -10.9)
const mapped = frameAt([1820.7, -1580.9], rowYaw)
export const rowPoint = frameAt(mapped(0, -0.942), rowYaw)
export const cuts = [0, 3.892, 8.374, 12.59]
export const eaves = 5.672
export const ridge = 7.968
export const depth = 6.93
export const slate = 'slate:#625d57'
export const wingDepth = 2.713
export const wings = [
  [1.826, cuts[1]],
  [0, 2.137],
  [1.876, cuts[3] - cuts[2]],
]

const highStreet = (i: number) => {
  const x = cuts[i],
    y = cuts[i + 1]
  const [start, end] = wings[i],
    l = x + start,
    r = x + end
  return {
    corners: 4,
    ring: [
      rowPoint(x, 0),
      rowPoint(y, 0),
      rowPoint(y, -depth),
      ...(end < y - x ? [rowPoint(r, -depth)] : []),
      rowPoint(r, -depth - wingDepth),
      rowPoint(l, -depth - wingDepth),
      ...(start > 0 ? [rowPoint(l, -depth)] : []),
      rowPoint(x, -depth),
    ].flat(),
  }
}

// Positive v runs behind the street front. Keep the shop and the
// adjoining cottages clear of the 1.48 m footway on w4008085.
export const corner: Vec2[] = [
  [-6.682, 6.951],
  [-4.384, 2.694],
  [-2.822, 1.5],
  [0, 0],
]
const [a] = corner
export const laneYaw = rowYaw + Math.atan2(-13.31, 0.907)
export const laneLength = Math.hypot(0.907, 13.31)
export const lanePoint = frameAt(rowPoint(a[0] - 0.907, -a[1] - 13.31), laneYaw)
export const laneDepth = (-a[0] * laneLength) / 13.31
export const rearCorner: Vec2 = [0, a[1] - (a[0] * 0.907) / 13.31]
export const returnWidth = 4.642
export const returnSetback = 2.296
export const setback = 0.957
export const breakAt = 9.266

const shopRing = [...corner.map(([u, v]) => rowPoint(u, -v)), rowPoint(0, -rearCorner[1])]
const rowRing = [
  lanePoint(0, -setback),
  lanePoint(breakAt, -setback),
  lanePoint(breakAt, 0),
  lanePoint(laneLength, 0),
  lanePoint(laneLength, -laneDepth),
  lanePoint(breakAt, -laneDepth),
  lanePoint(breakAt, -laneDepth - setback),
  lanePoint(0, -laneDepth - setback),
]
const endRing = [
  lanePoint(-returnWidth, -returnSetback),
  lanePoint(0, -returnSetback),
  lanePoint(0, -laneDepth - setback),
  lanePoint(-returnWidth, -laneDepth - setback),
]

// The small gabled cottage sits behind the splay of an older wall.
// The long range ends at a lower building across the rear of the plot.
export const cottage = {
  left: -10.047,
  right: -5.717,
  front: 2.477,
  end: 18.684,
  back: 24.478,
  west: -13.73,
  east: -4.881,
}
const { left, right, front, end, back, west, east } = cottage
const cottageRing = [
  lanePoint(left, -front),
  lanePoint(right, -front),
  lanePoint(right, -end),
  lanePoint(east, -end),
  lanePoint(east, -back),
  lanePoint(west, -back),
  lanePoint(west, -end),
  lanePoint(left, -end),
]
export const gate: Vec2[] = [lanePoint(-12.74, -1.058), lanePoint(-8.969, -1.058)]

export const ferryWalls = {
  w135760619: highStreet(2),
  w135760628: highStreet(1),
  w135760622: highStreet(0),
  w135760627: { corners: 6, ring: shopRing.flat() },
  w135760631: { corners: 4, ring: rowRing.flat() },
  w135760633: { corners: 4, ring: endRing.flat() },
  w135977499: { corners: 6, ring: cottageRing.flat() },
}

// The short garden walls stop short of both front paths.
export const ferryYards: Yard = {
  edges: [
    {
      kind: 'rails',
      height: 1.123,
      line: [lanePoint(1.174, -0.045), lanePoint(7.367, -0.045)],
      tint: 'gault:#83765b',
      coping: '#746e61',
    },
    {
      kind: 'wall',
      height: 1.128,
      line: [gate[1], lanePoint(-6.087, -0.322), lanePoint(-0.817, -0.322)],
      tint: 'brick:#985a45:#af906e:.81',
      coping: 'brick:#934e38',
    },
    {
      kind: 'leaves',
      height: 1.511,
      line: [lanePoint(-8.884, -1.436), lanePoint(-6.053, -0.792), lanePoint(-3.737, -0.796)],
      tint: '#3b4b2f',
      depth: 0.452,
    },
  ],
  paving: [
    {
      ring: [
        lanePoint(-8.969, 1.746),
        lanePoint(laneLength, 1.684),
        lanePoint(laneLength, -0.987),
        lanePoint(-8.969, -0.987),
      ],
      finish: 'flags:#918478',
      y: 0.02,
    },
    {
      ring: [
        lanePoint(laneLength, 1.684),
        lanePoint(23.622, 1.641),
        rowPoint(-3.467, 2.812),
        rowPoint(cuts[3], 2.707),
        rowPoint(cuts[3], -0.057),
        shopRing[2],
        shopRing[1],
        shopRing[0],
      ],
      finish: 'asphalt:#998d80',
      y: 0.023,
    },
    {
      ring: [
        rowPoint(cuts[3], 2.707),
        rowPoint(18.324, 2.706),
        rowPoint(17.734, -16.297),
        rowPoint(cuts[3], -16.297),
      ],
      finish: 'asphalt:#8b8376',
      y: 0.024,
    },
  ],
  bins: [
    [...lanePoint(7.823, -0.561), laneYaw, '#222a35'],
    [...lanePoint(8.582, -0.553), laneYaw, '#2a3241'],
  ],
}
const { walls, solids } = guards(ferryYards)
// Keep the green service box on the shop side of the footway.
const boxFront = frameAt(shopRing[0], rowYaw + Math.atan2(corner[1][1] - a[1], corner[1][0] - a[0]))
export default {
  homes: ['w135760619', 'w135760628', 'w135760631', 'w135760633', 'w135977499'],
  bounds: [1803, -1588, 1845, -1554],
  trees: [
    [...lanePoint(-2.431, -1.358), 3.444, 2.616],
    [...lanePoint(3.441, -0.525), 2.816, 1.341],
    [...lanePoint(5.553, -0.518), 2.631, 1.349],
  ],
  solids,
  walls: [
    ...walls,
    ['cabinet', [boxFront(0.776, 0.118), boxFront(1.486, 0.118)], 0.236, 0.943],
    ['iron-gate', gate, 0.624, 0.841],
  ],
} satisfies PlacePlan
