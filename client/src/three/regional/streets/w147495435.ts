import type { HomeChange, HomeOptions } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Warkworth Street, built in 1883 to designs of R. R. Rowe by the Gray brothers.
// https://capturingcambridge.org/the-kite/warkworth-street/warkworth-street/
//
// Measured: eaves, ridges, depths and how far the fronts stand behind the mapped outlines, from
// the Environment Agency 1 m height survey (2022 composite).
//
// Seen: three floors over a half basement, white bays, broad white heads, tiled roofs with a red
// course under them, corbelled stacks on the party walls and No. 12 with its gable, on 5 July 2023.
// https://www.geograph.org.uk/photo/7533278
// The row from both ends, on 20 July 2017, 27 August 2019 and 8 May 2024.
// https://www.geograph.org.uk/photo/5469608 /photo/6248583 /photo/7769605
// The west end of 34 to 42 with its two blue doors, on 22 February 2008 and 21 October 2013.
// https://www.geograph.org.uk/photo/710694 /photo/3820956
//
// Estimates: most door colours, and on which side the doors of 1 to 10 and 34 to 40 stand. The
// party walls follow from equal widths. Rooms at the back are read from the survey only.
const doors = ['#1f2326', '#26405e', '#8fa098', '#1f2326', '#5b2a2a', '#d9d4c6', '#2f4a3c', '#24405a'] as const
const painted = (first: number, count: number, more: Record<number, HomeChange> = {}) =>
  Object.fromEntries(
    Array.from({ length: count }, (_, i): [number, HomeChange] => [
      i,
      { paint: doors[(first + i * 3 + (i >> 2)) % doors.length], ...more[i] },
    ])
  )
const red = 'brick:#a8573f'
const rowe: HomeOptions = {
  floors: 3,
  wall: 'gault:#a0977f',
  lintel: 'render:#ece8dc',
  sill: '#ece8dc',
  cover: 'plain:#66483b',
  // The hips of the white bay roofs take this colour too.
  crest: '#cbc4b6',
  dentil: red,
  raise: 1.25,
  // Rendered walls stand beside the steps, see places/warkworthStreet.ts.
  rails: false,
  heads: [4.02, 7.45],
  tall: [1.95, 1.75],
  panes: [2, 1],
  door: 1.4,
  porch: 'none',
  doorStyle: 'panel',
  flatBacks: true,
  cellar: [],
  bay: {
    shape: 'canted',
    storeys: 1,
    wide: 2.9,
    out: 0.8,
    top: 'hip',
    lights: 1,
    pier: 0.16,
    paint: '#efece2',
    at: 0.77,
  },
  hood: 'zinc:#e6e3d9',
  lower: [],
  upperWindows: [
    [0.22, 0.98, 1],
    [0.77, 1.1, 1],
  ],
  stack: 'far',
  stackHead: 'corbel',
  stackWall: 'gault:#a0977f',
  stackHigh: 1.2,
  pots: 4,
  garden: 'rail',
  divider: 'rail',
  flank: 'rail',
  railFoot: 0.4,
  gardenWall: 'render:#e8e4d8',
}

export default {
  // The narrow pavement before 34 to 42. The one before 1 to 21 has the usual width.
  footway: 0.65,
  homes: [
    {
      ...rowe,
      type: 'tallTownRow',
      eaves: 10.7,
      ridge: 14.1,
      setBack: 1.2,
      depth: 9.4,
      footway: 4.68,
      outrigger: { two: 3.2, one: 1.8, eaves: 7.6 },
      homes: [
        [
          'w171285869',
          'R'.repeat(20) + 'L',
          {
            edge: 3,
            each: painted(0, 21, {
              10: { paint: '#8fa098' },
              // The centrepiece opposite Warkworth Terrace
              11: {
                paint: '#1f2326',
                lintel: 'gault:#a0977f',
                sill: '#b3a285',
                gables: [{ wide: 6.2, at: 0.5, top: 13.9 }],
              },
              12: { paint: '#1d3f52' },
              19: { stack: 'both' },
            }),
          },
        ],
      ],
    },
    {
      ...rowe,
      type: 'tallTownRow',
      eaves: 10.8,
      ridge: 14.2,
      setBack: 2.8,
      depth: 9.8,
      footway: 3.7,
      outrigger: { two: 3.2, one: 1.8, eaves: 7.6 },
      homes: [
        [
          'w171285871',
          'R'.repeat(8) + 'L',
          { edge: 1, each: painted(3, 9, { 7: { paint: '#23272b', stack: 'both' }, 8: { paint: '#24508a' } }) },
        ],
      ],
    },
  ],
  blocks: [
    // Garages at the end of the street, with dark red doors.
    [
      'w171465031',
      'store',
      {
        wall: 'gault:#b7a784',
        cover: 'felt:#77726a',
        trim: '#4b4640',
        gutter: '#34322f',
        eaves: 2.4,
        front: 0,
        garageDoor: '#8a2f2b',
        sizes: { G: [2.4, 2.05, 1] },
        walls: { 0: ['GGG'], 1: ['.'], 2: ['.'], 3: ['.'] },
      },
    ],
  ],
} satisfies StreetStudy
