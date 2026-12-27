import type { HomeOptions } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Gwydir Street north of Hooper Street: the west side from No. 1 to No. 123,
// Nos. 2 to 12 at the north end and the end house of Perowne Street. The east
// side from No. 26 is in w3128387.ts.
//
// Measured: eaves, ridges, the rooms behind the houses, loft boxes and most
// chimneys, from the Environment Agency 1 m height survey flown on 11 December
// 2019. It is about 0.2 m rough, so houses of one build share one value.
//
// Seen in photographs, https://www.geograph.org.uk/photo/<n>:
//   1606658, 1606598 (5 December 2009): Nos. 10 to 17a and the painted fronts
//   5688018 (22 February 2018), 5293470 (25 February 2017): Nos. 2 and 4
//   858071 (24 June 2008): Nos. 27 to 43, looking south
//   854144 (22 June 2008): Nos. 27 to 47, looking north
//   854154 (22 June 2008): Nos. 87 to 105, looking north
//   4829543 (16 February 2016): Nos. 57 to 61
//   5369307 (22 April 2017): Nos. 65 to 75
//   7258821 (17 August 2022): Nos. 75 to 87
//   8292949 (9 April 2026): No. 17a and the pavement in front of Nos. 17 to 21
// The street tour https://theedkins.co.uk/jo/gwydir/tour.htm (undated) shows
// the doors of Nos. 19 and 21. The heritage assessment of 2024, section 4.100,
// names gault brick, slate, painted lintels and the only bay, at No. 12:
// https://greatercambridgeplanning.org/media/seqfhqfu/cd240a-heritage-assessment-part-1.pdf
//
// Estimates: brick and door colours read by eye, panes, pots, and the fronts of
// Nos. 3 to 11, 6 to 10, 49 to 55, 63, 111 to 123 and 27 Perowne Street, which
// no photograph shows well enough. Their doors stand where the measured
// chimneys and rear rooms put them.

const white = 'render:#e9e7df'
const south = 'w3128387'
/** Bricks from the clean yellow fronts to the sooty ones. */
const clean = 'gault:#bda878',
  plain = 'gault:#a5966f',
  sooty = 'gault:#90846a'

/** What the houses of both rows have in common. */
const row: HomeOptions = {
  depth: 7.4,
  rear: false,
  wall: plain,
  arch: 'gauged',
  lintel: white,
  sill: '#e4e1d6',
  panes: [2, 1],
  heads: [2.38, 4.95],
  tall: [1.72, 1.6],
  gutter: '#25282b',
  trim: '#3b3a37',
  yard: { deep: 15, kind: 'fence', high: 1.6, gate: 'none' },
  stackWall: 'gault:#94876a',
  stackRows: 1,
  pots: 3,
  lower: [[0.7, 0.95, 1]],
  upperWindows: [
    [0.24, 0.84, 1],
    [0.72, 0.9, 1],
  ],
}
/** One bedroom window, over the window below. */
const single: HomeOptions = { upperWindows: [[0.66, 0.92, 1]] }
/** Long roof over a kitchen behind, which goes on below the rear eaves. */
const lean = { two: 2.3, eaves: 3.6, ridge: 5.1, roof: 'lean' } as const
const arched: HomeOptions = { porch: 'round', keystone: true }

export default {
  // Cars stood along the east side from the hedge of No. 12 to the north in 1606598.
  parking: [
    [1, 25.4, 1.93, 4],
    [1, 30.9, 1.9, 0],
    [1, 36.2, 1.95, 2],
    [1, 41.6, 1.92, 5],
  ],
  homes: [
    // Nos. 2 to 8. Eaves and roof run through. Roof lights and chimneys as photographed.
    {
      type: 'lintelRow',
      ...row,
      footway: 4.35,
      ...arched,
      depth: 7.4,
      eaves: 5.4,
      ridge: 7.6,
      wall: clean,
      stack: 'far',
      homes: [
        [
          'w52114054',
          'R',
          {
            // The street bends here, so the slates part from those of No. 4.
            eaves: 5.43,
            ridge: 7.63,
            wall: 'brick:#8f654c',
            sides: 'gault:#94876a',
            paint: '#eeece4',
            stack: 'both',
            pots: 2,
            loft: ['light'],
            roofLights: [0.42],
            outrigger: [
              { side: 'left', one: 4.5, low: 2.8 },
              { side: 'right', two: 3.8 },
            ],
          },
        ],
        [
          'w52114053',
          'R',
          {
            wall: 'gault:#b3a47c',
            paint: '#23533a',
            stack: 'door',
            loft: ['light'],
            roofLights: [0.7],
            outrigger: false,
            add: [{ at: [0, 4.98, 7.4, 11.8], wing: [4.9, 5.8, 'gable'] }],
          },
        ],
        [
          'w52114033',
          'R',
          {
            porch: 'none',
            paint: '#5b2f2f',
            stack: 'none',
            loft: ['box'],
            outrigger: [
              { side: 'left', two: 4.2 },
              { side: 'right', two: 5, one: 3.5 },
            ],
          },
        ],
        [
          'w52114049',
          'L',
          {
            porch: 'none',
            paint: '#2f3f55',
            outrigger: [
              { side: 'left', two: 4.5, one: 1.5 },
              { side: 'right', two: 4 },
            ],
          },
        ],
      ],
    },
    // No. 10 stands under a steeper roof with a tall brick gable to the south.
    {
      type: 'lintelRow',
      ...row,
      footway: 4.35,
      depth: 7.5,
      eaves: 5.4,
      ridge: 8.2,
      wall: 'gault:#a08c64',
      stack: 'door',
      pots: 5,
      rear: [2.4, 3.1, 'lean'],
      homes: [['w52114048', 'R', { paint: '#40433f' }]],
    },
    // No. 12, set back behind a tall hedge. 1606598 shows the edge of the bay close to No. 10.
    {
      type: 'tallBayRow',
      ...row,
      depth: 7.6,
      eaves: 6,
      ridge: 8.7,
      lower: [],
      upperWindows: [[0.2, 0.84, 1]],
      garden: 'hedge',
      gardenWall: plain,
      stack: 'none',
      loft: ['box'],
      homes: [
        [
          'w52114047',
          'R',
          {
            trim: '#e9e7df',
            bay: { wide: 2.4, out: 0.7, paint: '#eceae2' },
            outrigger: [
              { side: 'left', two: 4, one: 2.5 },
              { side: 'right', one: 4.4, low: 2.7 },
            ],
          },
        ],
      ],
    },
    // Nos. 1 and 3 stand 1.3 m behind the others. No. 1 was built after 1979 in the old manner.
    {
      type: 'lintelRow',
      ...row,
      depth: 7.7,
      eaves: 5.6,
      ridge: 7.9,
      stack: 'none',
      homes: [
        ['w52114040', 'R', { stack: 'far', outrigger: { two: 5.2, one: 3.5 }, paint: '#56646b' }],
        [
          'w52114031',
          'R',
          { ...arched, wall: clean, paint: '#eeece4', outrigger: { side: 'far', two: 4, one: 1.6 } },
        ],
      ],
    },
    // Nos. 5 to 15a. White fronts stand between Nos. 15a and 9 in 1606598. Nos. 15 and 15a are painted
    // on the ground floor only.
    {
      type: 'lintelRow',
      ...row,
      eaves: 5.4,
      ridge: 7.5,
      stack: 'none',
      homes: [
        [
          'w52114035',
          'R',
          {
            ...single,
            wall: 'painted:#e8e6df',
            upper: 'gault:#988b6b',
            split: 2.9,
            sides: plain,
            arch: 'flat',
            lower: [[0.69, 0.92, 1]],
            upperWindows: [[0.44, 0.92, 1]],
            paint: '#2a5790',
            panes: [1, 1],
            outrigger: { side: 'far', one: 2.6, low: 2.6 },
          },
        ],
        [
          'w52114046',
          'L',
          {
            ...single,
            wall: 'painted:#e6e3da',
            upper: 'gault:#988b6b',
            split: 2.9,
            sides: plain,
            paint: '#9b2c2a',
            outrigger: false,
          },
        ],
        [
          'w52114045',
          'R',
          {
            coat: 'painted:#e8e6df',
            stack: 'far',
            paint: '#e6e4dc',
            loft: ['box'],
            outrigger: [
              { side: 'left', two: 3 },
              { side: 'right', two: 2.2, one: 2.6 },
            ],
          },
        ],
        [
          'w52114044',
          'L',
          {
            coat: 'painted:#e4e0d3',
            stack: 'far',
            paint: '#6a2f2f',
            outrigger: { side: 'right', two: 4, eaves: 2.6, ridge: 5, roof: 'lean' },
          },
        ],
        ['w52114043', 'R', { ...single, stack: 'far', paint: '#2f4d43', outrigger: { ...lean, side: 'both' } }],
        [
          'w52114042',
          'L',
          {
            ...single,
            paint: '#dcd8cc',
            stack: 'far',
            outrigger: [
              { side: 'left', ...lean },
              { side: 'right', one: 2.2, low: 2 },
            ],
          },
        ],
        [
          'w52114041',
          'R',
          {
            stack: 'far',
            paint: '#33424f',
            upperWindows: [
              [0.22, 0.74, 1],
              [0.72, 0.86, 1],
            ],
            outrigger: { side: 'both', two: 2.6, eaves: 3.4, ridge: 5.1, roof: 'lean', one: 4, low: 2.4 },
          },
        ],
      ],
    },
    // No. 17a: dark brick, a course of labels over the bedroom window and an attic window under a
    // small gable of its own, which stands on the front wall.
    {
      type: 'lintelRow',
      ...row,
      eaves: 6.4,
      ridge: 8.3,
      wall: 'gault:#7f7863',
      lintel: 'gault:#7a735f',
      sill: '#8b6a55',
      trim: '#e9e7df',
      pipe: '#e4e2da',
      gutter: '#e4e2da',
      stack: 'both',
      pots: 1,
      door: 1.15,
      doorStyle: 'half',
      paint: '#8c6b4c',
      panes: [1, 1],
      heads: [2.1, 4.84],
      tall: [1.5, 1.8],
      lower: [[0.76, 1.12, 1]],
      upperWindows: [
        [0.49, 1.12, 1],
        [0.49, 1.05, 1, 6.22, 0.65],
      ],
      gables: [{ at: 0.49, wide: 2.1, low: 6.68, top: 7.75, window: [1, 1, 0.58, 0.04] }],
      patches: [[0.49, 1.05, 6.2, 6.46, 'board:#eceae3']],
      band: 'gault:#5f5a4c',
      bandAt: [4.78],
      bandHigh: 0.12,
      bandOn: 'front',
      homes: [
        [
          'w52114036',
          'R',
          {
            outrigger: [
              { side: 'left', two: 2.6, eaves: 7.4, ridge: 7.4, roof: 'flat', one: 2.4 },
              { side: 'right', two: 4, eaves: 5.2, ridge: 6.2 },
            ],
          },
        ],
      ],
    },
    // Nos. 17 to 21, lower than the rest. The gable of No. 21 closes the row at the gate of the yard.
    // The bricks of the closure reach the walls of Nos. 17a and 19, which have no ground of their own.
    // ../places/gwydirYards.ts draws their back fences.
    {
      type: 'lintelRow',
      ...row,
      eaves: 5.4,
      ridge: 7.3,
      wall: sooty,
      stack: 'none',
      yard: undefined,
      homes: [
        [
          'w52114039',
          'R',
          {
            ...arched,
            garden: 'none',
            paint: '#2c4a80',
            lintel: white,
            outrigger: [
              { side: 'left', one: 3.5, low: 2 },
              { side: 'right', two: 3.5, one: 2 },
            ],
          },
        ],
        [
          'w52114038',
          'L',
          {
            ...arched,
            garden: 'none',
            keystone: false,
            stack: 'both',
            pots: 2,
            paint: '#3a68a8',
            frame: '#8db4d6',
            outrigger: { side: 'left', two: 3, one: 2 },
          },
        ],
        [
          'w52114037',
          'R',
          {
            yard: row.yard,
            coat: 'render:#e3d9bd',
            lintel: 'render:#e3d9bd',
            arch: 'flat',
            cover: 'concrete:#77746a',
            paint: '#2b3f73',
            doorStyle: 'tall',
            panes: [1, 1],
            outrigger: [
              { side: 'left', two: 2, eaves: 3.4, ridge: 4.8, roof: 'lean' },
              { side: 'right', two: 2.2, one: 2.6 },
            ],
          },
        ],
      ],
    },
    // Nos. 27 to 43, seen well in 2008. A chimney stands on every party wall.
    {
      type: 'lintelRow',
      road: south,
      ...row,
      eaves: 5.4,
      ridge: 7.6,
      stack: 'far',
      homes: [
        [
          'w860363308',
          'L',
          {
            ...single,
            footway: 2.75,
            wall: sooty,
            arch: 'flat',
            paint: '#e2ddcb',
            outrigger: false,
            add: [
              { at: [0, 3.93, 7.4, 12.4], wing: [4.9, 5.8, 'gable'] },
              { at: [0, 3.93, 12.4, 16.4], wing: [2.3, 3.1, 'lean'] },
            ],
          },
        ],
        [
          'w860363307',
          'L',
          {
            footway: 2.75,
            ...single,
            wall: sooty,
            arch: 'flat',
            stack: 'both',
            frame: '#5a4030',
            paint: '#4c3527',
            pots: 2,
            outrigger: { side: 'right', one: 2, low: 2.9 },
            add: [{ at: [0, 2.1, 7.4, 10.4], wing: [4.8, 5.6, 'shed'] }],
          },
        ],
        [
          'w860363306',
          'R',
          {
            footway: 2.95,
            coat: 'painted:#ebe5d3',
            lintel: 'painted:#ebe5d3',
            arch: 'flat',
            lower: [[0.68, 1.05, 1]],
            upperWindows: [[0.6, 0.74, 1]],
            panes: [2, 2],
            stack: 'far',
            pots: 2,
            paint: '#40433f',
            outrigger: [
              { side: 'left', one: 2.6 },
              { side: 'right', two: 2.6, one: 4 },
            ],
          },
        ],
        // The passage between Nos. 37 and 35 under a round arch of pale stone.
        [
          'w860363305',
          'R',
          {
            footway: 3.1,
            keys: true,
            arch: 'flat',
            passage: [0.115, 1.04, 'arch'],
            door: 1.75,
            lower: [[0.77, 0.86, 1]],
            stack: 'both',
            paint: '#b9b3c4',
            outrigger: { side: 'far', two: 3.6 },
          },
        ],
        [
          'w860363304',
          'L',
          {
            footway: 3.3,
            keys: true,
            arch: 'flat',
            door: 0.85,
            lower: [[0.62, 0.9, 1]],
            upperWindows: [
              [0.3, 0.84, 1],
              [0.62, 0.84, 1],
            ],
            stack: 'far',
            paint: '#8c94a4',
            loft: ['box'],
            outrigger: { side: 'left', one: 1.2 },
            add: [{ at: [2.4, 5.2, 7.4, 10.4], wing: [3.7, 5.2, 'lean'] }],
          },
        ],
        // Pale blue shutters beside the window.
        [
          'w860363303',
          'L',
          {
            footway: 3.55,
            arch: 'flat',
            door: 0.7,
            lower: [[0.63, 0.92, 1]],
            patches: [
              [0.485, 0.36, 0.62, 2.42, 'board:#9db9c6'],
              [0.775, 0.36, 0.62, 2.42, 'board:#9db9c6'],
            ],
            upperWindows: [
              [0.26, 0.8, 1],
              [0.7, 0.8, 1],
            ],
            frame: '#c9d6da',
            paint: '#7f9fae',
            outrigger: { side: 'left', two: 3.2 },
          },
        ],
        [
          'w860363302',
          'R',
          {
            footway: 3.75,
            ...arched,
            wall: sooty,
            door: 0.74,
            stack: 'none',
            paint: '#5a2329',
            outrigger: { two: 3, one: 1.2 },
          },
        ],
        // Former shop: the front with its window and white door stays beside the arched house door.
        [
          'w860363301',
          'L',
          {
            footway: 3.95,
            ...arched,
            wall: sooty,
            door: 0.74,
            stack: 'both',
            paint: '#9db3a6',
            lower: [],
            shop: { paint: '#94ab9d', fascia: '#94ab9d', door: 'left', stall: 0.75, high: 2.72 },
            outrigger: [
              { side: 'left', two: 2.8 },
              { side: 'right', two: 2.6, eaves: 3.4, ridge: 4.8, roof: 'lean' },
            ],
          },
        ],
      ],
    },
    // No. 27: clean yellow brick with maroon paint, a little taller, with its gable at the yard gate.
    // ../places/gwydirLife.ts paints its reveals and the wedge over the cellar light.
    {
      type: 'lintelRow',
      road: south,
      ...row,
      eaves: 5.7,
      ridge: 7.8,
      wall: clean,
      stack: 'far',
      stackHigh: 1.7,
      pots: 5,
      sill: '#5e2430',
      paint: '#6b1f2b',
      lower: [[0.68, 1.3, 1]],
      loft: ['box'],
      homes: [['w860363300', 'L', { footway: 4.15, outrigger: { side: 'both', two: 3, one: 1 } }]],
    },
    // Nos. 47 to 57 share the roof of No. 45. The lofts of Nos. 51 and 53 have boxes at the back.
    {
      type: 'lintelRow',
      road: south,
      ...row,
      footway: 2.8,
      eaves: 5.4,
      ridge: 7.6,
      wall: sooty,
      stack: 'none',
      homes: [
        // The arched passage beside No. 59 goes through to the yards. The tall roof of No. 59 runs on
        // over it. The rest is a newer front without painted lintels.
        [
          'w860363296',
          'L',
          {
            wall: 'gault:#b7a67c',
            lintel: 'gault:#ad9c72',
            sill: '#a3936c',
            passage: [0.151, 1.5, 'arch'],
            door: 5.4,
            paint: '#40433f',
            lower: [[0.48, 0.98, 1]],
            upperWindows: [
              [0.48, 0.9, 1],
              [0.8, 0.9, 1],
            ],
            outrigger: false,
            add: [
              {
                at: [0, 1.9, -0.04, 7.4],
                wing: {
                  eaves: 5.9,
                  ridge: 8.1,
                  roof: 'gable',
                  open: 3,
                  wall: 'gault:#a5966f',
                  walls: { front: {}, right: {}, rear: {} },
                },
              },
              { at: [2.1, 6.3, 7.4, 11.6], wing: [2.6, 3.6, 'lean'] },
            ],
          },
        ],
        ['w860363295', 'L', { ...single, stack: 'far', paint: '#e6e4dc', outrigger: { two: 5 } }],
        [
          'w860363294',
          'R',
          { loft: ['box'], paint: '#2b3a52', outrigger: { side: 'far', one: 5.5, low: 2.2 } },
        ],
        [
          'w860363293',
          'L',
          {
            loft: ['box'],
            paint: '#6a2f2f',
            outrigger: [
              { side: 'left', one: 6.5, low: 2.2 },
              { side: 'right', one: 4, low: 2.9 },
            ],
          },
        ],
        ['w860363292', 'R', { ...single, stack: 'far', paint: '#dcd8cc', outrigger: { side: 'far', one: 4 } }],
        // Broad sash in three parts under one beam of bare stone.
        [
          'w860363291',
          'R',
          {
            arch: 'flat',
            lintel: 'render:#b39a78',
            wall: 'gault:#9b8c69',
            door: 0.8,
            lower: [[0.66, 1.75, 3]],
            upperWindows: [[0.64, 0.98, 1]],
            stack: 'door',
            pots: 2,
            frame: '#eceae4',
            sill: '#e6e4dc',
            paint: '#1f4a34',
            outrigger: false,
            add: [{ at: [0, 3.9, 7.4, 9.5], wing: [1.95, 2.6, 'lean'] }],
          },
        ],
      ],
    },
    // No. 59 rises above both neighbours on corbelled eaves.
    {
      type: 'lintelRow',
      road: south,
      ...row,
      footway: 3,
      ...arched,
      keystone: false,
      eaves: 5.9,
      ridge: 8.1,
      dentil: 'gault:#8f8260',
      cogged: 'none',
      heads: [2.42, 5.1],
      stack: 'far',
      pots: 5,
      frame: '#a5b0a6',
      paint: '#7f8f86',
      homes: [['w860363297', 'L', { outrigger: { two: 7.5, one: 2.5 } }]],
    },
    // Nos. 61 to 65. The gable of No. 65 stands free beside a gate.
    {
      type: 'lintelRow',
      road: south,
      ...row,
      footway: 3,
      eaves: 5.6,
      ridge: 7.8,
      stack: 'none',
      homes: [
        [
          'w134417225',
          'R',
          {
            sides: 'painted:#d9d7ce',
            stack: 'door',
            paint: '#3a3f45',
            loft: ['box'],
            outrigger: [
              { side: 'left', two: 4.2, one: 2.5 },
              { side: 'right', two: 3.5, eaves: 4, ridge: 5, one: 2.6 },
            ],
          },
        ],
        [
          'w860363299',
          'R',
          {
            ...single,
            paint: '#40433f',
            loft: ['box'],
            outrigger: { side: 'both', one: 2.8, low: 2.5 },
          },
        ],
        [
          'w860363298',
          'L',
          {
            ...single,
            wall: 'painted:#e6e3da',
            upper: plain,
            split: 2.75,
            sides: plain,
            paint: '#dcd8cc',
            outrigger: { side: 'both', one: 3.3, low: 2.7 },
          },
        ],
      ],
    },
    // Nos. 67 and 69, painted. No. 69 is lower and its bare flank stands out beside No. 71.
    {
      type: 'lintelRow',
      road: south,
      ...row,
      eaves: 5.6,
      ridge: 7.7,
      homes: [
        [
          'w860363256',
          'R',
          {
            footway: 3.35,
            coat: 'painted:#e9e7e0',
            lintel: 'painted:#e9e7e0',
            arch: 'flat',
            stack: 'far',
            paint: '#40433f',
            outrigger: [
              { side: 'left', two: 5, eaves: 4.6, ridge: 5.8 },
              { side: 'right', two: 7.5, one: 1.2 },
            ],
          },
        ],
      ],
    },
    {
      type: 'lintelRow',
      road: south,
      ...row,
      eaves: 5.2,
      ridge: 7.4,
      homes: [
        [
          'w860363257',
          'L',
          {
            footway: 3.45,
            coat: 'render:#b4cdbd',
            lintel: 'render:#b4cdbd',
            sides: 'render:#a0967f',
            arch: 'flat',
            door: 0.75,
            doorStyle: 'half',
            lower: [[0.64, 1.7, 1]],
            panes: [6, 2],
            stack: 'both',
            pots: 2,
            paint: '#e6e4dc',
            outrigger: { side: 'right', one: 3.4, low: 3 },
            add: [
              { at: [0, 2.3, 7.4, 10.8], wing: [4.2, 5, 'lean'] },
              { at: [0, 2.3, 10.8, 12.8], wing: [2.35, 2.9, 'lean'] },
            ],
          },
        ],
      ],
    },
    // Nos. 71 and 73 stand a metre back behind the low wall in places/gwydirWest.ts. The lintels are
    // cut to a curve.
    {
      type: 'lintelRow',
      road: south,
      ...row,
      eaves: 5,
      ridge: 7.2,
      wall: clean,
      heads: [2.35, 4.65],
      tall: [1.66, 1.5],
      stack: 'none',
      footway: 3.5,
      homes: [
        [
          'w860363259',
          'R',
          {
            upperWindows: [[0.27, 0.9, 1]],
            paint: '#7f9f8c',
            doorStyle: 'plank',
            loft: ['box'],
            outrigger: { side: 'both', one: 6.5, low: 2.4 },
          },
        ],
        [
          'w860363258',
          'L',
          {
            ...single,
            paint: '#6d78b0',
            outrigger: { side: 'both', two: 2, eaves: 3.8, ridge: 5, roof: 'lean', one: 2.2 },
          },
        ],
      ],
    },
    // Nos. 75 and 77.
    {
      type: 'lintelRow',
      road: south,
      ...row,
      footway: 3.75,
      ...single,
      keys: true,
      eaves: 5.4,
      ridge: 7.6,
      homes: [
        [
          'w860363261',
          'L',
          {
            coat: 'painted:#b4c3cc',
            stack: 'far',
            paint: '#dfe2e0',
            loft: ['box'],
            outrigger: [
              { side: 'left', two: 4 },
              { side: 'right', one: 4, low: 2.9 },
            ],
          },
        ],
        [
          'w860363260',
          'R',
          {
            sides: 'render:#a29c8e',
            stack: 'both',
            pots: 2,
            frame: '#9ec0cf',
            sill: '#8fb2c2',
            panes: [1, 1],
            paint: '#8fc0d3',
            outrigger: [
              { side: 'left', one: 2.5 },
              { side: 'right', two: 2.7, one: 3 },
            ],
          },
        ],
      ],
    },
    // Nos. 79 to 83, a little lower. No. 79 has a second narrow door to its passage.
    {
      type: 'lintelRow',
      road: south,
      ...row,
      footway: 4,
      ...single,
      eaves: 5.2,
      ridge: 7.3,
      homes: [
        [
          'w134417229',
          'R',
          {
            coat: 'painted:#bcc6b9',
            stack: 'none',
            paint: '#e8e6df',
            outrigger: false,
            add: [
              { at: [0, 4.22, 7.4, 10], wing: [3.6, 4.9, 'lean'] },
              { at: [0, 4.22, 10, 14], wing: [2.1, 2.8, 'lean'] },
            ],
          },
        ],
        [
          'w860363263',
          'L',
          {
            wall: 'gault:#988868',
            stack: 'far',
            pots: 2,
            paint: '#dcd8cc',
            outrigger: { side: 'both', two: 2.6, eaves: 3.4, ridge: 4.8, roof: 'lean' },
          },
        ],
        [
          'w860363262',
          'L',
          {
            coat: 'painted:#e6e4dd',
            lintel: 'painted:#e6e4dd',
            arch: 'flat',
            door: 1.42,
            lower: [
              [0.105, 0.66],
              [0.74, 0.86, 1],
            ],
            upperWindows: [[0.6, 0.8, 1]],
            stack: 'far',
            pots: 2,
            paint: '#ddd9cd',
            outrigger: [
              { side: 'left', two: 3.4, eaves: 3.2, ridge: 4.9, roof: 'lean' },
              { side: 'right', two: 4, eaves: 3.7, ridge: 4.5, roof: 'lean' },
            ],
          },
        ],
      ],
    },
    // Nos. 87 to 91. A low red course runs over the ground floor of Nos. 89 and 91.
    {
      type: 'lintelRow',
      road: south,
      ...row,
      footway: 4.4,
      eaves: 5.1,
      ridge: 7.2,
      heads: [2.35, 4.75],
      stack: 'none',
      homes: [
        [
          'w860363285',
          'L',
          {
            band: 'brick:#8d5a48',
            bandAt: [2.86],
            bandHigh: 0.15,
            bandOn: 'front',
            stack: 'far',
            pots: 4,
            paint: '#dcd8cc',
            outrigger: { side: 'both', two: 3 },
          },
        ],
        [
          'w860363286',
          'R',
          {
            band: 'brick:#8d5a48',
            bandAt: [2.86],
            bandHigh: 0.15,
            bandOn: 'front',
            stack: 'far',
            pots: 4,
            paint: '#e6e4dc',
            loft: ['box'],
            outrigger: [
              { side: 'left', two: 3.3, eaves: 5, ridge: 6, roof: 'lean' },
              { side: 'right', one: 3.4, low: 2.7 },
            ],
          },
        ],
        [
          'w860363264',
          'R',
          {
            wall: clean,
            stack: 'far',
            pots: 4,
            paint: '#8e3a35',
            doorStyle: 'long',
            outrigger: { one: 5.5, low: 2.5 },
          },
        ],
      ],
    },
    // Nos. 93 and 95, a step higher on both sides.
    {
      type: 'lintelRow',
      road: south,
      ...row,
      footway: 4.25,
      porch: 'round',
      eaves: 5.7,
      ridge: 7.9,
      wall: sooty,
      homes: [
        [
          'w860363267',
          'L',
          {
            ...single,
            stack: 'far',
            pots: 0,
            keystone: true,
            paint: '#dcd9cf',
            outrigger: [
              { side: 'left', two: 3.5, ridge: 6.2 },
              { side: 'right', two: 3.2, eaves: 4.4, ridge: 5.6, roof: 'lean' },
            ],
          },
        ],
        [
          'w860363284',
          'L',
          {
            lintel: 'gault:#8d8063',
            stack: 'far',
            pots: 2,
            sill: '#7c6a5c',
            paint: '#8f8f8a',
            outrigger: { side: 'far', one: 5.5, low: 2.5 },
          },
        ],
      ],
    },
    // No. 97 under one roof of concrete tiles with the former Brewers Arms at No. 103.
    {
      type: 'lintelRow',
      road: south,
      ...row,
      footway: 4.15,
      eaves: 5.4,
      ridge: 7.6,
      cover: 'concrete:#5d544c',
      crest: '#564e47',
      stack: 'door',
      pots: 3,
      homes: [
        [
          'w860363265',
          'R',
          {
            coat: 'painted:#e6e3da',
            plinth: 'render:#33353a',
            door: 0.62,
            lower: [
              [0.265, 0.76, 1],
              [0.62, 0.82, 1],
              [0.84, 0.82, 1],
            ],
            upperWindows: [
              [0.25, 0.78, 1],
              [0.83, 0.86, 1],
            ],
            paint: '#40433f',
            outrigger: { side: 'both', one: 2.2, low: 2.4 },
          },
        ],
      ],
    },
    // Nos. 105 to 111, low and narrow.
    {
      type: 'lintelRow',
      road: south,
      ...row,
      footway: 3.75,
      ...single,
      eaves: 5.2,
      ridge: 7.3,
      wall: sooty,
      stack: 'none',
      homes: [
        [
          'w860363280',
          'L',
          { stack: 'far', paint: '#dcd8cc', outrigger: { two: 3.4, eaves: 4.7, ridge: 5.6 } },
        ],
        ['w860363281', 'R', { stack: 'none', paint: '#e6e4dc', outrigger: { one: 3.2, low: 2.9 } }],
        ['w860363282', 'L', { stack: 'far', paint: '#dcd8cc', outrigger: { two: 3.3 } }],
        [
          'w860363283',
          'R',
          {
            // No. 105, upper sash in Geograph 854154. Estimated clay and
            // weathered pointing relative to the white joinery.
            wall: 'gault:#a79b86:#968a7a:0.77',
            paint: '#232f4d',
            doorStyle: 'half',
            outrigger: [
              { side: 'left', two: 2.4, eaves: 3.7, ridge: 5, roof: 'lean' },
              { side: 'right', one: 2.3, low: 2.7 },
            ],
          },
        ],
      ],
    },
    // Nos. 113 and 115, taller, with boxes on the rear slope.
    {
      type: 'lintelRow',
      road: south,
      ...row,
      footway: 3.6,
      eaves: 5.9,
      ridge: 8.1,
      heads: [2.42, 5.15],
      wall: sooty,
      stack: 'far',
      pots: 5,
      loft: ['box'],
      homes: [
        ['w860363278', 'L', { paint: '#40433f', outrigger: { two: 3.8, one: 2.5 } }],
        ['w860363279', 'R', { paint: '#8a9a92', outrigger: { side: 'both', one: 5.5, low: 2.7 } }],
      ],
    },
    // Nos. 117 to 121.
    {
      type: 'lintelRow',
      road: south,
      ...row,
      footway: 3.35,
      ...single,
      eaves: 5.6,
      ridge: 7.7,
      wall: sooty,
      stack: 'none',
      homes: [
        [
          'w860363275',
          'R',
          { stack: 'door', paint: '#2b3a52', outrigger: { side: 'both', one: 6.5, low: 2.7 } },
        ],
        [
          'w860363276',
          'L',
          {
            stack: 'far',
            pots: 5,
            paint: '#6a2f2f',
            outrigger: [
              { side: 'left', two: 4, eaves: 4.5, ridge: 5.4, one: 3 },
              { side: 'right', one: 6 },
            ],
          },
        ],
        [
          'w860363277',
          'R',
          {
            stack: 'far',
            pots: 5,
            paint: '#2f4d43',
            outrigger: [
              { side: 'left', two: 3, eaves: 3.9, ridge: 5.3, roof: 'lean', one: 3, low: 3 },
              { side: 'right', two: 4.5, eaves: 5.6, ridge: 6.8, one: 1 },
            ],
          },
        ],
      ],
    },
    {
      type: 'lintelRow',
      road: south,
      ...row,
      footway: 3.25,
      ...single,
      eaves: 5.2,
      ridge: 7.3,
      wall: sooty,
      stack: 'none',
      homes: [
        [
          'w860363274',
          'L',
          {
            paint: '#e6e4dc',
            outrigger: [
              { side: 'left', one: 2.8, low: 3 },
              { side: 'right', one: 4.2, low: 2.2 },
            ],
          },
        ],
      ],
    },
    // 27 Perowne Street, the end house beside the old cemetery. Only its place and its roof are known:
    // the ridge runs along the street far behind the front.
    {
      type: 'lintelRow',
      road: 'w3987078',
      ...row,
      edge: 2,
      depth: 12.6,
      ridgeAt: 8,
      eaves: 5.7,
      ridge: 9,
      rearEaves: 6.2,
      wall: 'gault:#a89a78',
      stack: 'far',
      stackRows: 2,
      pots: 6,
      outrigger: false,
      homes: [['w134560244', 'L', { paint: '#2c3f36' }]],
    },
  ],
  blocks: [
    // The public house has a model of its own. Its row only keeps the pavement across the street open
    // for routes, between the doors of Nos. 19 and 21 and the bed of the closure.
    [
      'w50928339',
      'store',
      {
        front: 5,
        eaves: 6.1,
        ridge: 7.5,
        paths: [
          [
            [-0.6, -8.2],
            [12, -8.05],
          ],
        ],
      },
    ],
  ],
} satisfies StreetStudy
