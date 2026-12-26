import type { StreetStudy } from '../streetStudies'

// Stanley Road and the gravel access parallel to Newmarket Road.
// Late C19 road layout: Cambridge City Council, Cambridge Suburbs and
// Approaches, Newmarket Road (2011), pp 23-24.
// https://www.greatercambridgeplanning.org/media/zexlm0tk/suburbs-and-approaches-newmarket-road.pdf
// Dec 2026 mapped footprints and uses, EA 2022 heights except the
// corner return (interpolated). Splits, colours, openings and gardens
// estimated. Omit workshop names as occupation isn't confirmed.
export default {
  homes: [
    {
      type: 'bandedRow',
      edge: 0,
      road: 'w4322882',
      garden: 'open',
      plot: 2.6,
      eaves: 5.7,
      ridge: 6.9,
      homes: [
        [
          'w137332132',
          'RLRLRLR',
          {
            each: {
              0: { coat: 'painted:#ded5c0', paint: '#365459' },
              2: { paint: '#803939', garden: 'paved' },
              3: { panes: [2, 1] },
              5: { coat: 'painted:#eae6dc' },
              6: { paint: '#353f50' },
            },
          },
        ],
      ],
    },
    // More distant parallel row. No mapped boundary through the gap.
    {
      type: 'redArchRow',
      edge: 0,
      plot: 3.2,
      road: 'w4322882',
      garden: 'open',
      eaves: 5.8,
      ridge: 7.7,
      homes: [
        [
          'w137332146',
          'RLRL',
          {
            wall: 'gault:#b5a07b',
            each: { 1: { paint: '#2e5360' }, 2: { paint: '#654a42', coat: 'render:#dad2b7' } },
          },
        ],
      ],
    },
    {
      type: 'lintelRow',
      edge: 1,
      garden: 'none',
      eaves: 5.7,
      ridge: 7.5,
      homes: [
        [
          'w137332141',
          'LRL',
          {
            each: {
              0: { paint: '#536964' },
              1: { coat: 'painted:#ede2c7', paint: '#36455c' },
              2: { paint: '#6f2f2b' },
            },
          },
        ],
      ],
    },
    {
      type: 'redArchRow',
      edge: 3,
      plot: 1.2,
      eaves: 6.1,
      ridge: 7.6,
      homes: [
        [
          'w137340966',
          'RLRLRL',
          {
            each: {
              1: { coat: 'painted:#dbdfd4' },
              2: { paint: '#7a3633' },
              3: { paint: '#435c51', panes: [2, 1] },
              5: { coat: 'render:#e6e1cc', paint: '#353f4b' },
            },
          },
        ],
      ],
    },
    {
      type: 'plainRow',
      edge: 5,
      garden: 'none',
      eaves: 5.9,
      ridge: 7.5,
      outrigger: false,
      homes: [['w137340964', 'R', { paint: '#486053', wall: 'gault:#b69e7d' }]],
    },
  ],
  blocks: [
    // Meeting hall. A pitched roof well below its neighbours, high
    // lights on the sides and a glazed lobby set into the long wall.
    [
      'w137332145',
      'store',
      {
        front: 1,
        eaves: 3,
        ridge: 4.3,
        roof: 'hip',
        overhang: 0.44,
        wall: 'brick:#a16d50',
        cover: 'concrete:#5b5453',
        frame: '#e3e1d4',
        door: '#354a54',
        bands: [[2.64, 0.14, 'brick:#724433']],
        walls: { 1: ['.sssXDXsss.'], 2: ['s.s..d.'], 3: ['..ss...ss.'], 0: ['.s.s.Ld'] },
        canopy: 'slab',
        paths: undefined,
      },
    ],
    // Mirrored light-industrial bays reached from the short access road.
    [
      'w137339607',
      'store',
      {
        front: 0,
        eaves: 4.5,
        ridge: 5.8,
        roof: 'gable',
        ridges: 'across',
        wall: 'brick:#98644a',
        cover: 'zinc:#777876',
        frame: '#d2d4cb',
        garageDoor: '#47616d',
        door: '#335364',
        bands: [[3.86, 0.38, 'zinc:#4a616d']],
        walls: { 0: ['WWdGG'], 2: ['.ss.ss.'], 3: ['.ss.WW'] },
        sizes: { G: [3.5, 3.25, 0] },
        widths: { 0: [1, 1, 0.7, 1.5, 1.5] },
        roofLights: 5,
        paths: undefined,
      },
    ],
    [
      'w137340961',
      'store',
      {
        front: 0,
        eaves: 4.5,
        ridge: 5.8,
        roof: 'gable',
        ridges: 'across',
        wall: 'brick:#a06d53',
        cover: 'zinc:#777876',
        frame: '#4d555a',
        garageDoor: '#bbbcb6',
        door: '#713b3b',
        bands: [[3.65, 0.62, 'zinc:#933d3e']],
        walls: { 0: ['G.XDXW'], 1: ['WW.s.s'], 2: ['Ls..ss'] },
        sizes: { G: [3.5, 3.25, 0] },
        widths: { 0: [1.8, 0.4, 1.1, 0.9, 1.1, 1] },
        paths: undefined,
        canopy: 'slab',
      },
    ],
  ],
} satisfies StreetStudy
