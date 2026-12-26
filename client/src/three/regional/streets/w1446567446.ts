import type { BlockOptions } from '../homeBlocks'
import type { StreetStudy } from '../streetStudies'

// Galton back lane, either side of the walking link to Crick Road. Match
// the coach houses on w1446567450. The two mapped two-storey volumes have
// a skillion roof and 13.48 m to the garage court. Pitch, handedness,
// garage count, materials and windows estimated from the BDW4 report
// (21 Dec 2022) and L&Q plan (Dec 2025). No EA heights on these plots.
// https://democracy.cambridge.gov.uk/documents/s61360/BDW4%20committee%20report.pdf
// https://lqhomes.com/darwingreen/wp-content/uploads/sites/191/2025/12/5467-LQ-Darwin-Green-Phase-4B-Brochure_V3.pdf#page=3
const coach: BlockOptions = {
  front: 0,
  floors: 2,
  roof: 'lean',
  eaves: 5.7,
  ridge: 7.08,
  ridges: 'along',
  overhang: 0.22,
  cover: 'zinc:#66696a',
  wall: 'gault:#d4be99',
  base: 'gault:#bda384',
  frame: '#404448',
  door: '#435353',
  canopy: 'none',
  garageDoor: '#605c57',
  head: 2.33,
  panel: 'zinc:#655f57',
  sizes: { G: [2.48, 2.2, 0], d: [1, 2.2, 1], J: [1.55, 2.04, 2] },
  bands: [[2.86, 0.13, 'gault:#b29878']],
}
export default {
  blocks: [
    [
      'w1300725131',
      'slopeFlats',
      {
        ...coach,
        widths: { 0: [3, 3, 3, 1.5, 3] },
        walls: { 0: ['WwJnP', 'GGGdG'], 1: ['Fs', '..'], 2: ['wsww', '..s.'], 3: ['sF', '..'] },
      },
    ],
    [
      'w1566454262',
      'slopeFlats',
      {
        ...coach,
        wall: 'gault:#cbb68c',
        garageDoor: '#4c5253',
        widths: { 0: [3, 1.5, 3, 3, 3] },
        walls: { 0: ['PnJwW', 'GdGGG'], 1: ['sw', '..'], 2: ['wwsw', '.s..'], 3: ['Fs', '..'] },
      },
    ],
  ],
} satisfies StreetStudy
