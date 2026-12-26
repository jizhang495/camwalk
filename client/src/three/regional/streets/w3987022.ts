import type { StreetStudy } from '../streetStudies'

// St Matthew's Court. 1 to 3 belong to the estate of the 1980s in Geldart Street and
// stand behind high hedges with a drive between them.
//
// Seen on a photograph: https://www.geograph.org.uk/photo/5913742 (hedges, drives, bins
// and lamp, 2 September 2018). It hides the houses.
// Measured: eaves, ridge and depth, Environment Agency 1 m height survey flown on
// 11 December 2019. Estimated: all windows and doors, by the houses round the corner.
export default {
  tarmac: true,
  homes: [
    {
      type: 'lowSemi',
      edge: 3,
      depth: 7.9,
      levels: [10.8, 12.3],
      wall: 'gault:#aa8b6b',
      cover: 'concrete:#6b5a4e',
      crest: '#5d4e44',
      trim: '#54463b',
      gutter: '#2b2623',
      frame: '#f0efea',
      sill: '#8b4a3c',
      band: 'brick:#8b4a3c',
      bandAt: [2.55],
      bandHigh: 0.12,
      heads: [2.1, 4.6],
      tall: [1.2, 1.1],
      porch: 'lean',
      porchSize: [1.4, 0.8],
      hood: 'concrete:#6b5a4e',
      paint: '#4a3a30',
      lower: [[0.68, 1.6, 2]],
      upperWindows: [
        [0.24, 0.85, 2],
        [0.7, 1.25, 2],
      ],
      rear: false,
      garden: 'hedge',
      drive: 'front',
      paving: 'concrete',
      homes: [
        ['w52116783', 'R', { paint: '#33413c' }],
        ['w52116782', 'L'],
        ['w52116781', 'R', { paint: '#6b3530', walls: { right: { lower: [], upper: [[0.5, 0.6, 1]] } } }],
      ],
    },
  ],
} satisfies StreetStudy
