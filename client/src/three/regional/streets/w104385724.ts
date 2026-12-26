import type { StreetStudy } from '../streetStudies'

// Institute of Astronomy, from the western footway to the path over
// towards the telescopes. OSM rings at b4224293 and EA 2022 composite.
// The three small outbuildings have no fitted heights or confirmed use.
// Their materials, doors and rooflines are estimates. See the building
// records for the reception wing, Corfield link and Kavli sunshades.
export default {
  blocks: [
    // The long window wall on the west has a single storey. The
    // Corfield wing to the east meets the elevated link to Kavli.
    [
      'w23439161',
      'store',
      {
        front: 26,
        floors: 2,
        ground: 3.52,
        eaves: 7.63,
        roof: 'flat',
        wall: 'brick:#ad654f',
        cover: 'felt',
        bars: [
          { at: [-37.4, 37.3, -1.98, 16.4], eaves: 3.8 },
          { at: [-37.4, -13.4, -0.4, 15.75], eaves: 7.51 },
          { at: [-14.95, 0.98, -1.95, 42.23], eaves: 8.39 },
          { at: [0.6, 5.65, 13.74, 21.6], eaves: 7.65 },
          { at: [14.1, 34.5, 14.6, 25.7], eaves: 6.53 },
        ],
        walls: {
          2: ['...'],
          3: ['.s..'],
          8: ['XX'],
          10: ['gX'],
          12: ['WWWWWWW', 'WWWWWWW'],
          16: ['s.', '.L'],
          19: ['WWWWWWW', 'WWWWWWW'],
          20: ['WWWgWWW'],
          21: ['WWgWW', 'WWDWW'],
          22: ['WWWWWWW'],
          24: ['XXgX'],
          26: ['WWWWWXDWWWWW'],
          27: ['.W.W.'],
        },
        frame: '#484439',
        glazing: 'top',
        trim: '#463f3b',
        parapet: 0.18,
        piers: 0.095,
        canopy: 'slab',
        sizes: { W: [2.61, 2.18, 3] },
        slab: '#66645f',
        pitch: 3.09,
      },
    ],
    // The first-floor bridge crosses mapped steps w137226467.
    // Align the west opening with that path, leaving the stair on its
    // original line. The link is part of Kavli in this extract.
    [
      'w77049143',
      'store',
      {
        front: 9,
        floors: 2,
        eaves: 7.7,
        ridge: 10.1,
        roof: 'flat',
        cover: 'zinc:#838685',
        wall: 'gault:#d6ac76',
        bars: [
          { at: [-15.4, 19.41, -1.2, 15.74], roof: 'mono', ridge: 9.03, eaves: 7.7 },
          { edge: 7, deep: 14.9, more: [1.4, 9], roof: 'gable', ridge: 10.1 },
          { edge: 11, deep: 3.46, more: [0.65, 0.65], eaves: 7.34 },
        ],
        walls: {
          0: ['gF'],
          1: ['FF'],
          3: ['ggF', 'XDF'],
          4: ['XXX'],
          5: ['WWW'],
          6: ['WWWW'],
          7: ['WWWWW'],
          8: ['WWWgWWW'],
          9: ['WWWWWW'],
          11: ['XX', '..'],
          12: ['.'],
          13: ['XX', 'T.'],
        },
        widths: { 13: [2.75, 6.5] },
        sizes: { W: [2.42, 1.81, 3], T: [2.32, 2.8, 1] },
        frame: '#403d39',
        trim: '#55544c',
        glazing: 'top',
        canopy: 'slab',
        bands: [
          [3.69, 0.21, 'board:#ac7c4c'],
          [7.3, 0.24, 'board:#967147'],
        ],
      },
    ],
    [
      'w137226457',
      'store',
      {
        front: 2,
        eaves: 2.9,
        wall: 'brick:#b07960',
        parapet: 0.12,
        cover: 'felt',
        walls: { 2: ['L.L'], 1: ['ss'], 3: ['.s'] },
        door: '#555b57',
      },
    ],
    [
      'w137226504',
      'store',
      {
        front: 3,
        eaves: 2.38,
        ridge: 2.71,
        roof: 'mono',
        wall: 'zinc:#93988f',
        cover: 'zinc:#737879',
        walls: { 3: ['LLLLL'] },
        door: '#555f61',
      },
    ],
    [
      'w137226505',
      'store',
      {
        front: 0,
        eaves: 2.49,
        ridge: 2.98,
        roof: 'gable',
        wall: 'plank:#876c50',
        cover: 'felt',
        walls: { 0: ['Lsd'], 2: ['ss'] },
        door: '#584731',
      },
    ],
  ],
} satisfies StreetStudy
