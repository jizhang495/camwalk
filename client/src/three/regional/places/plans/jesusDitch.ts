import type { Feature, Vec2 } from '../../../../geo'
import { boxAt } from '../../laidStreet'
import type { PlacePlan } from '../../places'

// Jesus Green, from Lower Park Street to the bend in w586622949. The ditch
// continues towards Victoria Avenue. Estimate this reach and the leafy college
// bank from Bill Boaden's view of 23 May 2014, not individual surveyed trees.
// https://www.geograph.org.uk/photo/4027559
// https://cambridge.gov.uk/media/1750/jesus-green-site-map.pdf
// Metres NE from the junction, then SE towards Jesus College. The path turns
// slightly away at [276.8, -731.1]. Keep its full width and the grassy verge.
export function at(s: number, across: number): Vec2 {
  const r = across - Math.max(0, s - 51.825) * 0.0456
  return [242.9 + 0.654122 * s + 0.756389 * r, -691.9 - 0.756389 * s + 0.654122 * r]
}

// The service drive w27370199 crosses the line of the ditch at the SW end.
// Set back from it and use the same sections for the water and its banks.
export const sections = Array.from({ length: 27 }, (_, i) => {
  const s = 6 + (86 * i) / 26
  const end = i === 0 || i === 26 ? 0.48 : 0
  return { s, near: 3.32 + 0.06 * Math.sin(s * 0.63) + end, far: 5.65 + 0.1 * Math.cos(s * 0.37) - end }
})

// One outline gives the ditch the usual water guards and landing rules.
// A row of solid blocks would leave a walkable surface above the water.
export const jesusDitch: Feature = {
  id: 'jesusDitch',
  tags: { waterway: 'ditch' },
  points: [
    ...sections.map(({ s, near }) => at(s, near)),
    ...sections.map(({ s, far }) => at(s, far)).reverse(),
  ],
}

const crowns = [
  [10, 10.3, 9, 8.5],
  [16, 8.9, 13, 11.2],
  [22.8, 12.4, 15.5, 12.6],
  [27, 7.6, 8, 8.6],
  [30.5, 11, 9.2, 10.3],
  [33.8, 9.4, 13.4, 11.8],
  [38.3, 7.7, 8.1, 10.6],
  [43.5, 6.9, 9, 12.6],
  [45.5, 11.7, 15, 12.6],
  [49.3, 7.9, 12, 13.8],
  [56.8, 10.5, 14, 11.5],
  [63.5, 7.8, 9, 8.9],
  [70.1, 9.7, 14, 12.5],
  [78.6, 10.5, 12.5, 11],
  [84.5, 8.3, 9.4, 9.2],
  [89.8, 11.2, 12, 9.8],
]

// Project the lantern finial against the path in the SW view, assuming
// the 6.85 m column already used along Lower Park Street.
export const lamp = at(26.7, -2.24)

export default {
  bounds: [246, -765, 310, -689],
  trees: crowns.map(([s, r, h, d]) => [...at(s, r), h, d]),
  solids: [['lamp', boxAt(lamp, 0, 0.28, 0.28), 3]],
} satisfies PlacePlan
