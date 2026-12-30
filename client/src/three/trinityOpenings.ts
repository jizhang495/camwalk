import type { ShopOpening } from './blocks/shopBacking'
import { buildingLevel } from './foundations'

// Trinity Street has separate building outlines for the shops and the
// college ranges behind them. Share a single window head in world space.
const blueBoar = 'w13864467'
const angelCourt = 'w680923107'
const windows: Record<string, ShopOpening[]> = {
  // No. 9 turns the corner onto Rose Crescent.
  w1288730364: [
    { from: [53.02, -265.57], to: [51.14, -258.29], head: 2.93, districtOnly: true },
    { from: [51.14, -258.29], to: [52.37, -256.47], head: 2.93, districtOnly: true },
    { from: [52.37, -256.47], to: [63.76, -255.12], head: 2.93, districtOnly: true },
  ],
  // At No. 14 the Blue Boar footprint crosses the middle of the room.
  [blueBoar]: [
    { from: [54.79, -295.51], to: [54.86, -291.12], span: [0.075, 1], head: 3.16, districtOnly: true },
    { from: [54.86, -291.12], to: [69.14, -293.86], span: [0, 0.64], head: 3.34, districtOnly: true },
  ],
  [angelCourt]: [],
}

function shared(shop: string, range: string, opening: ShopOpening) {
  windows[shop] = [{ ...opening, districtOnly: true }]
  const head = opening.head + buildingLevel(shop) - buildingLevel(range)
  windows[range].push({ ...opening, head, districtOnly: true })
}

// East side, Nos. 16 and 19.
shared('w1288648581', blueBoar, {
  from: [53.78, -310.41],
  to: [54.83, -302.29],
  head: 3.2,
  span: [0.046, 0.95],
})
shared('w1288648573', blueBoar, {
  from: [51.05, -329.47],
  to: [52.65, -322.22],
  head: 3.18,
  span: [0.055, 0.77],
})

// West side, Nos. 27–28, 31, 32, 33–34 and 38.
shared('w1288738591', angelCourt, {
  from: [47.27, -310.77],
  to: [44.54, -319.63],
  head: 3.55,
  span: [0.024, 0.98],
})
shared('w1288738589', angelCourt, {
  from: [48.89, -292.68],
  to: [48.34, -303.9],
  head: 3.02,
  span: [0.027, 0.362],
})
shared('w1288738586', angelCourt, {
  from: [48.25, -283.71],
  to: [48.89, -292.68],
  head: 2.93,
  span: [0.16, 0.98],
})
shared('w1288738595', angelCourt, {
  from: [46.88, -275.33],
  to: [48.25, -283.71],
  head: 3.02,
  span: [0.037, 0.963],
})
shared('w1288738587', angelCourt, {
  from: [41.42, -253.42],
  to: [42.92, -259.35],
  head: 2.35,
  span: [0.026, 0.979],
})

export const trinityOpenings = windows
