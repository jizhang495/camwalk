import type { StreetStudy } from '../streetStudies'

// The east end of Wellington Passage. The Severn Place blocks occupy
// adjoining outlines. Each keeps a separate roof and its own street door.
// 10 January 2018 planning report on Florian and Roman Houses:
// https://democracy.cambridge.gov.uk/documents/s41213/EN008817%20and%20EN008717%20-%20Report.pdf
// The 2024 particulars show Roman House's buff brick, dark garage,
// glazed entrance bay and metal decks towards the court.
// https://www.onthemarket.com/details/16201818/
// https://www.onthemarket.com/details/16027798/
// Eaves and peaks follow the EA survey. Roof shapes, projected balconies
// and infill on inner elevations are estimates. No new pavement across
// the steps down from the passage.
export default {
  blocks: [
    [
      'w172136034',
      'cityFlats',
      {
        front: 6,
        floors: 4,
        eaves: 11,
        ridge: 12.52,
        roof: 'hip',
        parapet: 0,
        overhang: 0.19,
        wall: 'gault:#c3ae8d',
        base: 'brick:#945f4c',
        cover: 'zinc:#64696b',
        panel: 'board:#604b40',
        frame: '#454747',
        walls: {
          6: ['wgw', 'wDw'],
          7: ['PFPFPF', 'PwPFPF'],
          8: ['FJJ', 'FFF'],
          1: ['JFw', 'FFw'],
          3: ['wn'],
          4: ['PF'],
        },
        bars: [{ at: [0.03, 9.76, -0.14, 23.94] }, { at: [-5.36, 3, 1.94, 11.51] }],
        usual: ['n'],
        pitch: 3.4,
      },
    ],
    [
      'w653203590',
      'councilFlats',
      {
        front: 0,
        floors: 4,
        eaves: 12.1,
        ridge: 14.56,
        roof: 'hip',
        overhang: 0.19,
        wall: 'brick:#a87458',
        trim: '#45484a',
        cover: 'slate:#51585e',
        frame: '#4c5152',
        gutter: '#383a3d',
        walls: { 0: ['wJJw', 'wDDw'], 1: ['WnW', 'wnw'], 3: ['n'], 4: ['wn'] },
        canopy: 'none',
        usual: ['.'],
        rail: '#45484a',
        bars: [{ at: [-0.2, 12.1, -0.1, 9.1] }, { at: [-0.24, 5.95, 3.82, 13.97] }],
      },
    ],
    [
      'w137144565',
      'gardenCourt',
      {
        front: 1,
        floors: 4,
        eaves: 10.9,
        ridge: 14.74,
        roof: 'hip',
        overhang: 0.23,
        wall: 'gault:#c6b18d',
        cover: 'slate:#51585e',
        frame: '#484d4e',
        trim: '#45484a',
        gutter: '#383a3d',
        walls: { 1: ['Wwgw', 'GWDw'], 0: ['wJFw', 'wFFw'], 3: ['wBFw', 'wFFw'] },
        widths: { 1: [3.35, 3.1, 2.67, 2.98] },
        door: '#385779',
        garageDoor: '#393d40',
        usual: ['.'],
        rail: '#41474a',
        balcony: [1.16],
        canopy: 'slab',
      },
    ],
    // Deep west wall opposite the apartment doors and short northern return.
    [
      'w78188676',
      'councilFlats',
      {
        front: 9,
        floors: 2,
        eaves: 6.18,
        ridge: 8.91,
        roof: 'gable',
        ridges: 'along',
        crown: 4.1,
        wall: 'brick:#9f745d',
        cover: 'slate:#56595e',
        frame: '#dfdcd4',
        gutter: '#383839',
        base: 'brick:#8f614e',
        walls: {
          9: ['WwnWwnWwnWwn', 'WwDXWnWwnWwn'],
          0: ['WwnWwnW', 'wWnWwWw'],
          3: ['.wWnwwnW.', '..nWn.wW.'],
        },
        bars: [{ at: [-0.43, 36.25, -0.1, 23] }, { at: [-13.3, 4.5, 2.38, 21.74], crown: 3.8 }],
        canopy: 'slab',
        usual: ['wn'],
        pitch: 3.45,
      },
    ],
    [
      'w137144576',
      'councilFlats',
      {
        front: 0,
        floors: 2,
        eaves: 5.94,
        ridge: 8.28,
        roof: 'gable',
        ridges: 'along',
        wall: 'gault:#b19c78',
        cover: 'slate:#606164',
        frame: '#e2ded3',
        gutter: '#393939',
        walls: { 0: ['wnw', 'wdw'] },
        pitch: 3.42,
        usual: ['nw'],
      },
    ],
  ],
} satisfies StreetStudy
