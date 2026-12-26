import type { StreetStudy } from '../streetStudies'

// Darwin Green Sports Pavilion. Galton Road's car park w1430844554 faces
// the recess between the two ranges, the pitch path w1428963440 follows
// edge 0. Four changing rooms, social space, striped brick and sedum roof
// from the 13 June 2023 committee report, §§10.11–12, 10.18 and 10.25.
// Heights, door centres and the extent of glazing are estimated. The
// bronze canopies and entrance fascia are in blocks/w1426362200.
// https://democracy.cambridge.gov.uk/documents/g4333/Public%20reports%20pack%2013th-Jun-2023%2010.00%20Planning.pdf?T=10#page=124

export default {
  blocks: [
    [
      'w1426362200',
      'store',
      {
        front: 0,
        eaves: 3.57,
        parapet: 0.21,
        overhang: 0,
        wall: 'gault:#d7c6a9',
        cover: 'felt:#727955',
        trim: '#755945',
        door: '#53473f',
        frame: '#493f37',
        head: 2.68,
        canopy: 'none',
        bands: [
          [0.26, 0.15, 'gault:#b29d82'],
          [2.95, 0.15, 'gault:#bcaa8c'],
          [3.25, 0.15, 'gault:#bcaa8c'],
        ],
        walls: { 0: ['XXX.d.d.d.d'], 1: ['.L..'], 2: ['.L.....'], 3: ['.'], 4: ['.D.'], 5: ['.XX.'] },
        widths: { 0: [2.65, 2.65, 2.65, 2.52, 2.43, 2.43, 2.43, 2.43, 2.43, 2.43, 2.43] },
        sizes: { D: [2.09, 2.62, 2], L: [1.72, 2.24, 0], d: [1.12, 2.27, 1] },
        // Edge 0 already opens onto the park walk. Join the club entrance
        // to the public side of the parking aisle without crossing the pitch.
        paths: [
          [
            [3.17, 11.58],
            [3.17, 19.85],
          ],
        ],
      },
    ],
  ],
} satisfies StreetStudy
