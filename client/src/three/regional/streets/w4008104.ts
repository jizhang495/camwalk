import type { StreetStudy } from '../streetStudies'

// Alan Percival Court. Keep the front on the footway, including the
// cross-path from the end of the access road. The council places the
// flats behind the High Street houses in the April 2021 report, §1.3.
// https://democracy.cambridge.gov.uk/documents/g4089/Public%20reports%20pack%2028th-Apr-2021%2010.00%20Planning.pdf?T=10#page=22
// Two floors in OSM, heights from the EA composite. Two stair bays,
// shallow hips and pale brick estimated. No public entrance or signage.
export default {
  blocks: [
    [
      'w131311036',
      'councilFlats',
      {
        front: 2,
        floors: 2,
        eaves: 5.9,
        ridge: 8,
        wall: 'gault:#bfa879',
        cover: 'concrete:#675449',
        roof: 'hip',
        ridges: 'along',
        overhang: 0.4,
        glazing: 'top',
        door: '#43584e',
        frame: '#f0eee3',
        gutter: '#48433b',
        trim: '#dfd9cb',
        canopy: 'slab',
        bands: [[2.8, 0.16, 'brick:#975f46']],
        sizes: { W: [2.32, 1.37, 3], w: [1.45, 1.32, 2], n: [0.79, 1.23, 1] },
        walls: { 2: ['WwgwnWWnwgW', 'WwDwnWWnwDW'], 3: ['.wnW.'], 0: ['WnwWWwWnwWW'], 1: ['.wnw.'] },
        paths: [
          [
            [7.21, 0],
            [7.21, -1.49],
          ],
          [
            [27.34, 0],
            [27.34, -1.32],
          ],
        ],
      },
    ],
  ],
} satisfies StreetStudy
