import type { StreetStudy } from '../streetStudies'

// Magna, north side of Harrison Drive and both sides of the turn. BPTW,
// 8 June 2018, gives the red brick, covered doors, garages, first-floor
// terraces, west winter gardens and balconies towards the green.
// https://architecturetoday.co.uk/right-track/
// https://www.conisbee.co.uk/project/magna-housing-cambridge/
// The OSM outlines at b4224293 and EA 2022 composite put 9.2 and 9.1 m
// flat roofs in line here. Split the eight houses 6 + 2 as an estimate.
// The survey puts the detached end pavilion at 14.3–15.4 m. There is
// no whole-building fit for Scholars Court. The front range returns
// about 12 m. Keep the higher west and rear estimates separate.
// Mr Ignavy, Harrison Drive, 17 April 2022, Geograph 7172071.
// places/harrisonFronts uses these same garden, doorway and roof plans.
const red = 'brick:#a66750:#c6b299:0.82'
const charcoal = '#423f40'

export default {
  homes: [
    {
      type: 'cubeTown',
      edge: 0,
      eaves: 8.82,
      ridge: 8.82,
      parapet: 0.38,
      depth: 17.4,
      wall: red,
      paint: charcoal,
      trim: '#876653',
      drive: 'full',
      garden: 'open',
      paving: 'block',
      upperWindows: [
        [0.22, 1.05, 1],
        [0.68, 2.79, 3, 5.33, 2.22],
      ],
      heads: [2.39, 5.33],
      flatBacks: true,
      doorStyle: 'tall',
      homes: [
        [
          'w598831851',
          'RLRLRL',
          { each: { 1: { paint: '#765745' }, 3: { wall: 'brick:#a76854' }, 4: { paint: '#62463d' } } },
        ],
        [
          'w598831852',
          'RL',
          {
            depth: 15.9,
            eaves: 8.72,
            ridge: 8.72,
            upperWindows: [
              [0.22, 0.78, 1],
              [0.69, 1.84, 2, 5.33, 2.22],
            ],
          },
        ],
      ],
    },
  ],
  blocks: [
    [
      'w486148001',
      'cityFlats',
      {
        front: 2,
        floors: 6,
        eaves: 17.9,
        wall: red,
        frame: charcoal,
        parapet: 0.36,
        pitch: 3.1,
        panel: 'zinc:#7b7069',
        bars: [
          { edge: 15, deep: 17.5, eaves: 17.9 },
          { edge: 2, deep: 17, eaves: 12.05, more: [12, 15] },
          { edge: 6, deep: 22, eaves: 12.05, more: [0.5, 0.5] },
          { edge: 11, deep: 20, eaves: 17.9, more: [0.5, 0.5] },
        ],
        walls: {
          0: ['FBFJ', 'FDFJ'],
          2: ['FBPggPBF', 'FFPDXPFF'],
          3: ['F.BFF', 'Fd..F'],
          5: ['B', 'F'],
          6: ['FJFJPF', 'FJFdPF'],
          7: ['FBPBF', 'FFPFF'],
          9: ['BFPF', 'FFPF'],
          11: ['FBFP', 'FDFP'],
          15: ['XXFPXXFFPXXFFPXXFFPX', 'FFPPFFPPFFPPFFPPFFPP'],
        },
        widths: { 3: [2, 2, 2, 1, 1] },
        balcony: [1.1],
        rail: '#62443b',
        slab: '#77574a',
        usual: ['FPJ'],
      },
    ],
    [
      'w598831853',
      'cityFlats',
      {
        front: 0,
        eaves: 14.3,
        floors: 5,
        wall: 'brick:#985d48',
        parapet: 0.55,
        frame: charcoal,
        panel: 'zinc:#817168',
        rail: 'glass',
        balcony: [1.16],
        walls: {
          0: ['FBgBF', 'FFDFF'],
          1: ['PFFJPF'],
          2: ['XXFPX', 'FFFPF'],
          3: ['FJFBPF', 'FJFFPF'],
        },
        plant: [[7.4, 10.3, 5.9, 4.2, 1.1]],
      },
    ],
  ],
} satisfies StreetStudy
