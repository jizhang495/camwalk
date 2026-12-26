import type { StreetStudy } from '../streetStudies'

// South bank at Riverside Place. OSM 16 December 2026, EA 2022 1 m
// composite. The five-level, saltbox range has five projecting stacks
// along its service side. The opposite front addresses Riverside Place.
// The Riverside appraisal (2012, p. 21) records cream cladding and
// recessed render. The Savills photographs show glass-fronted balconies
// paired with broad roof projections on the side facing the river.
// https://files.cambridge.gov.uk/public/ldf/coredocs/RD-NE/RD-NE-150/RIVERSIDE%20CAA.pdf#page=21
// https://assets.savills.com/properties/GBCARSCAS190281/CAS190281_CAS20000889.PDF
// The appraisal describes The Mallards opposite as three storeys in
// yellow brick with red sills, full-height bays and artificial slate.
// Roof pitch, balcony arrangement, court doors, window spacing and the
// use of the L-shaped retail unit near the cycle path are estimates.
export default {
  blocks: [
    [
      'w26629955',
      'slopeFlats',
      {
        front: 52,
        floors: 5,
        eaves: 13.7,
        ridge: 18.8,
        roof: 'gable',
        cover: 'zinc:#787d7f',
        wall: 'board:#dfd4b8',
        base: 'render:#c6b99b',
        panel: 'render:#9e9583',
        frame: '#474d4d',
        trim: '#585f62',
        balcony: [1.12],
        rail: 'glass',
        pitch: 3.63,
        overhang: 0.45,
        // The long axis wanders a little. Allow the street side of the roof
        // to reach past the two elbows. Cap each rear projection separately.
        bars: [
          { at: [-5.05, 19.53, -0.16, 109.85], ridges: 'across', ridgeAt: 8.9, rearEaves: 14.85 },
          { edge: 4, deep: 7.2, more: [0.5, 0.5], roof: 'flat', eaves: 15.23 },
          { edge: 10, deep: 7.74, more: [0.5, 0.5], roof: 'flat', eaves: 15.23 },
          { edge: 14, deep: 7.86, more: [0.53, 0.55], roof: 'flat', eaves: 15.23 },
          { edge: 18, deep: 8.15, more: [0.59, 0.52], roof: 'flat', eaves: 15.23 },
          { edge: 24, deep: 8.31, more: [0.6, 0.59], roof: 'flat', eaves: 15.23 },
        ],
        walls: {
          4: ['gP', 'wL'],
          10: ['Pg', 'Lw'],
          14: ['gP', 'wL'],
          18: ['Pg', 'Lw'],
          24: ['gP', 'wL'],
          8: ['wWw'],
          12: ['FwPwF'],
          16: ['FwPwF'],
          27: ['wFwJF', 'wFwFF'],
          30: ['BF', 'FF'],
          32: ['Fw'],
          33: ['J', 'w'],
          37: ['RF', 'wD'],
          39: ['BFwB', 'FFwF'],
          41: ['FR', 'Dw'],
          43: ['BFwRwFwB', 'FFwDwFwF'],
          45: ['F'],
          47: ['J', 'w'],
          49: ['BFwB', 'FFwF'],
          52: ['wFwFw'],
        },
        usual: ['w'],
        clad: { 4: ['ta'], 10: ['at'], 14: ['ta'], 18: ['at'], 24: ['ta'], 43: ['.tt..tt.', '........'] },
        finishes: { a: 'render:#ad9e8b', t: 'board:#e8dfc9' },
        sizes: { F: [1.61, 1.94, 2] },
        head: 2.19,
      },
    ],
    [
      'w137122623',
      'courtFlats',
      {
        front: 11,
        eaves: 7.4,
        ridge: 10.9,
        floors: 3,
        roof: 'hip',
        cover: 'slate:#605e60',
        sill: '#a65d42',
        bay: [2.69, 0.55],
        wall: 'gault:#bea87c',
        door: '#2c585a',
        head: 2.06,
        trim: '#ece7dd',
        walls: {
          0: ['Ww'],
          2: ['wWw'],
          3: ['Www'],
          4: ['ww'],
          6: ['wWw'],
          7: ['w', 'd'],
          9: ['WwwWwwW', 'WwwDwwW'],
          10: ['wwWw'],
          11: ['wCwwWwwCw'],
          13: ['s'],
          14: ['wWwwW'],
        },
        gablets: [
          [9, 0.5, 3.5, 1.59],
          [11, 0.2, 3.89, 1.51],
          [11, 0.8, 3.89, 1.51],
        ],
        bands: [
          [2.56, 0.15, 'brick:#9c5f4e'],
          [4.98, 0.12, 'brick:#9c5f4e'],
        ],
        paths: false,
      },
    ],
    [
      'w259091291',
      'store',
      {
        front: 5,
        floors: 2,
        eaves: 6.6,
        ridge: 8.1,
        roof: 'hip',
        wall: 'gault:#c5a67c',
        trim: '#464943',
        frame: '#425043',
        door: '#424843',
        cover: 'slate:#505258',
        canopy: 'slab',
        walls: {
          5: ['wWw', 'FDF'],
          4: ['w', 'F'],
          3: ['s'],
          2: ['w', 's'],
          1: ['ww', '.L'],
          0: ['wWw', 'ww.'],
        },
        bands: [[2.74, 0.48, 'board:#335044']],
        sizes: { F: [2.74, 2.3, 3] },
        head: 2.51,
      },
    ],
  ],
} satisfies StreetStudy
