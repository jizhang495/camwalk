import type { StreetStudy } from '../streetStudies'

// North bank, Logan's Way. EA regional 1 m survey (2022), OSM 16 Dec
// 2026. Combined Colleges, 2016. Four boat bays and one workshop, brick
// lower storey, oak cladding, folded roof above the glass balustrade.
// https://www.ribaj.com/buildings/combined-colleges-boathouse-cambridge-rh-partnership-riba-awards-2017-east
// https://www.e-architect.com/cambridge/combined-colleges-boathouse-in-cambridge
// Camrowers and CRA share the smaller building (opened spring 2017).
// https://www.camrowers.com/history/
// https://democracy.cambridge.gov.uk/documents/s24882/140969FUL%20-%20Report.pdf
// Use mapped dimensions for both. The planning report also identifies
// the neighbouring bowls hall. Openings, slope breaks, rear structures
// and colours estimated. No path through the private yard.
export default {
  blocks: [
    [
      'w14022162',
      'store',
      {
        front: 0,
        eaves: 6.89,
        ridge: 9,
        floors: 2,
        ground: 3.64,
        roof: 'gable',
        wall: 'plank:#694830',
        base: 'gault:#a29688:#c1b7aa:0.49',
        frame: '#283034',
        trim: '#52595a',
        cover: 'zinc:#767e80',
        garageDoor: '#303b43',
        door: '#444e53',
        head: 3.08,
        bands: [[3.52, 0.12, 'zinc:#929391']],
        bars: [
          { at: [-1.1, 29.03, -0.12, 11.47], roof: 'lean', ridge: 8.79 },
          { at: [-1.1, 29.03, 11.47, 24.29], roof: 'mono', ridge: 8.52 },
          { at: [-1.12, 23.94, 24.05, 35.58], roof: 'lean', ridge: 9 },
        ],
        walls: {
          // Four boat doors and a workshop, below two long lights and
          // a short return light. David Smith, Geograph 7659637, 2023.
          0: ['.XXX.XXX.X.', '.G.G.G.G.G.'],
          1: ['WwWwWwW', 'ss.s..L'],
          2: ['F', 'd'],
          3: ['www', 's.s'],
          4: ['WwPwwW', 'd.L.s.'],
          5: ['.wWwWwWwwW', 's..s..ss.s'],
        },
        widths: { 0: [1.06, 3.52, 0.98, 5.54, 0.83, 3.44, 0.83, 5.56, 1.76, 3.44, 1.75] },
        recesses: {
          0: {
            deep: 0.16,
            sill: 0.02,
            screen: { deep: 0.26, frame: '#182528', glass: 'glass:#415d6a', fullHeight: true },
          },
        },
        panel: 'zinc:#606565',
        sizes: { G: [3.12, 2.64, 0], W: [2.42, 1.57, 3], s: [1.86, 0.54, 3] },
      },
    ],
    [
      'w737399089',
      'store',
      {
        front: 0,
        eaves: 4.1,
        ridge: 5.6,
        roof: 'gable',
        ridges: 'across',
        ridgeAt: 6.7,
        cover: 'zinc:#777d7f',
        wall: 'plank:#977c5c',
        frame: '#abb3ad',
        door: '#3e5257',
        garageDoor: '#535956',
        trim: '#50595e',
        head: 3.58,
        overhang: 0.28,
        walls: { 0: ['GdGd'], 1: ['WWWWWW'], 2: ['wL.s.d'], 3: ['WWWWWW'] },
        widths: { 0: [3, 1, 3, 1] },
        sizes: { G: [5.21, 3.26, 0], W: [3.41, 1.7, 4] },
        bands: [
          [0.64, 1.32, 'brick:#935d44'],
          [3.66, 0.13, 'board:#645549'],
        ],
      },
    ],
    [
      'w121119739',
      'store',
      {
        front: 3,
        eaves: 5.2,
        ridge: 6.8,
        roof: 'gable',
        ridges: 'across',
        cover: 'zinc:#81908f',
        wall: 'brick:#a4684d',
        frame: '#d8dbd6',
        trim: '#555f5f',
        door: '#2e504c',
        head: 2.75,
        canopy: 'slab',
        bars: [
          { at: [-0.2, 48.5, -0.1, 52.62], ridges: 'across' },
          { at: [48.2, 58.92, 19.4, 42.86], roof: 'flat', eaves: 3.49 },
          { at: [48.2, 54.38, 12.87, 47.85], roof: 'flat', eaves: 3.49 },
        ],
        walls: {
          1: ['.s.sL'],
          2: ['.s...s...s...s.'],
          3: ['.s..s..s..FWDF'],
          4: ['sww'],
          6: ['ww'],
          8: ['WwWwWwW'],
          10: ['L'],
          11: ['s..s..s..L'],
        },
        sizes: { W: [2.46, 1.61, 3], s: [2.36, 0.78, 3] },
        bands: [[3.41, 1.59, 'zinc:#7d8a86']],
      },
    ],
  ],
} satisfies StreetStudy
