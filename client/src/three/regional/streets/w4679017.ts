import type { WallPlan } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Barton Close, a loop of brick houses of the 1930s behind the hedges of Barton Road.
//
// Measured: eaves, ridges, hips and low garages, from the Environment Agency 1 m height
// survey flown on 11 December 2019.
//
// The college house at 1 Barton Close is the pale house immediately south of Barton House.
// Wolfson College, Accommodation Guide 2026–27 p. 8 and Cambridge report 26/00797/FUL.
// The report concerns other elevations. Proposed solar panels on the south are unconfirmed.
// https://www.wolfson.cam.ac.uk/sites/default/files/2026-11/accommodation_guide_2026-2027_new_version_0.pdf#page=8
// https://democracy.cambridge.gov.uk/documents/s72988/26-00797-FUL%201%20Barton%20Close%20Committee%20final.pdf
//
// The red house behind the black fence is 38 Barton Road. See the appeal, paragraph 10,
// and David Howard, 2 May 2021. Door, hidden ground floor and rear elevations estimated.
// https://democracy.cambridge.gov.uk/documents/s12366/11-1587-FUL%20Appendix%20A.pdf#page=3
// https://www.geograph.org.uk/photo/6829486
// The other three houses in the loop retain estimated joinery and colours.
const brick = 'brick:#935d4a'
/** Long wall towards the sun. */
const south: WallPlan = {
  lower: [
    [0.16, 1.8, 4],
    [0.5, 1.2, 2],
    [0.84, 2.2, 5],
  ],
  upper: [
    [0.16, 1.7, 4],
    [0.5, 0.9, 2],
    [0.84, 1.7, 4],
  ],
}

export default {
  blocks: [
    [
      'w175664020',
      'councilFlats',
      {
        front: 0,
        floors: 2,
        eaves: 5.7,
        ridge: 7.2,
        roof: 'hip',
        bars: [
          { at: [-0.04, 9.32, -0.02, 12.1], ridges: 'across' },
          // The low wing's coping passes above the full brick arch.
          { at: [9.28, 13.68, -0.35, 7.14], roof: 'flat', eaves: 2.96, parapet: 0.06 },
        ],
        wall: 'gault:#c6a777:#ae966f:0.29',
        trim: '#c5b08e',
        gutter: '#493d31',
        cover: 'pantile:#8e5139',
        crest: '#995942',
        overhang: 0.33,
        head: 2.37,
        glazing: 'bars',
        frame: '#f0eee7',
        door: '#eeeae3',
        garageDoor: '#465246',
        canopy: 'none',
        displayWindows: { 0: [0.79, 2.39] },
        // The blind bay beside the garage carries the arched timber gate.
        widths: { 0: [4.02, 1.29, 4.01, 1.52, 2.79] },
        walls: {
          0: ['W.W..', 'WdW.G'],
          1: ['..', '.w'],
          2: ['..', '.w'],
          3: ['.w', '.w'],
          4: ['w.w.w', 'W.w.W'],
          5: ['W.w.W', 'W.w.W'],
        },
        sizes: {
          W: [1.55, 1.24, 3],
          w: [1.06, 1.18, 2],
          d: [1.1, 2.58, 0],
          G: [2.29, 2.06, 0],
        },
        fences: [
          ['hedge', [-1.44, -13.6], [-1.44, -0.9], 1.16],
          ['fence', [-3.94, 2.66], [-1.25, 2.66], 1.91, '#775237'],
          ['hedge', [14.12, -3.96], [14.12, -0.9], 1.16],
        ],
        paths: [
          [
            [4.665, 0],
            [4.665, -3.35],
            [8.33, -5.31],
            [8.33, -9.4],
          ],
        ],
        mitrePaths: true,
      },
    ],
  ],
  homes: [
    {
      type: 'detached',
      wall: brick,
      upper: brick,
      cover: 'pantile:#7b4a3a',
      crest: '#7b4a3a',
      trim: '#ebe8de',
      gutter: '#e4e2da',
      stackWall: brick,
      frame: '#eeece4',
      glazing: 'bars',
      roof: 'hip',
      eaves: 5.7,
      overhang: 0.4,
      bay: false,
      tall: [1.35, 1.2],
      flatBacks: true,
      porch: 'hood',
      doorStyle: 'panel',
      garden: 'hedge',
      drive: 'side',
      paving: 'gravel',
      bins: false,
      homes: [
        [
          'w175664023',
          'C',
          {
            edge: 0,
            wall: 'brick:#77483f:#936d5e:0.75',
            upper: 'brick:#77483f:#936d5e:0.75',
            cover: 'plain:#4b4140',
            crest: '#50423f',
            gutter: '#393634',
            eaves: 6.1,
            ridge: 8.2,
            depth: 9.35,
            roof: 'hip',
            door: 8.4,
            paint: '#2d3b38',
            glazing: 'top',
            heads: [2.43, 5.48],
            tall: [1.4, 1.47],
            lower: [
              [0.13, 2, 4],
              [0.32, 1.2, 2],
              [0.62, 1.2, 2],
              [0.85, 2, 4],
            ],
            // Tall stair light, paired roof lights and a small gable on
            // the short return to Barton Road (see bartonCornerParts).
            upperWindows: [
              [0.126, 1.09, 2],
              [0.286, 1.04, 2, 5.48, 2.34],
              [0.48, 1.45, 2],
              [0.75, 1.52, 2],
            ],
            walls: {
              left: {
                lower: [[0.5, 2.6, 5]],
                upper: [
                  [0.244, 1.72, 3],
                  [0.706, 3.11, 5],
                ],
              },
            },
            loft: ['lights'],
            roofLights: [0.222, 0.442, 0.493],
            stack: 'left',
            stackIn: 4.65,
            stackHigh: 1.16,
            stackWall: 'brick:#5f4b43',
            potColour: '#965944',
            pots: 2,
            garden: 'open',
            leaves: '#747345',
            drive: 'none',
            // The black fence turns the corner in front of a clipped
            // hedge. Leave the original path and gate clear.
            fences: [
              ['hedge', [-11, -5.5], [7.4, -5.65], 2.45],
              ['hedge', [9.44, -5.65], [19.82, -6.04], 2.24],
              ['hedge', [19.82, -6.04], [19.82, 7.6], 1.49],
              ['hedge', [-11, -5.5], [-11, 2], 2.45],
              ['hedge', [-11, 2], [-9.4, 9], 2.45],
              ['fence', [-11.6, -6.1], [7.58, -6.25], 1.16, '#1b2121'],
              ['fence', [9.22, -6.25], [19.9, -6.64], 1.16, '#1b2121'],
              ['fence', [-11.6, -6.1], [-11.6, 2.1], 1.16, '#1b2121'],
              ['fence', [-11.6, 2.1], [-10, 9], 1.16, '#1b2121'],
            ],
          },
        ],
        [
          'w175664013',
          'R',
          {
            edge: 4,
            ridge: 7,
            door: 6.2,
            rear: [5.7, 6.9, 'hip'],
            paint: '#5b2f2b',
            lower: [
              [0.13, 1.8, 4],
              [0.61, 1.2, 2],
              [0.86, 1.8, 4],
            ],
            upperWindows: [
              [0.13, 1.7, 3],
              [0.38, 0.9, 2],
              [0.61, 1.2, 2],
              [0.86, 1.7, 3],
            ],
          },
        ],
        [
          'w175664012',
          'R',
          {
            edge: 4,
            ridges: 'across',
            ridge: 7.1,
            side: 2.8,
            door: 6.47,
            paint: '#e3e0d5',
            walls: { right: south },
          },
        ],
        [
          'w175664015',
          'L',
          {
            edge: 2,
            ridges: 'across',
            ridge: 8,
            eaves: 5.8,
            paint: '#2d3b38',
            drive: 'front',
            walls: { right: south },
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
