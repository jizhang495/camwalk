import type { StreetStudy } from '../streetStudies'

// Newmarket Road either side of Godesdone Road. OSM levels and plot
// divisions, local EA profiles. Cambridge Riverside appraisal (2012),
// pp 19–22 and 2009 committee report on the opposite development site
// describe this mix of two-storey housing, conversions and shops.
// https://democracy.cambridge.gov.uk/Data/Planning/20090624/Agenda/Item%204.1%20-%20Land%20At%20180%20-%20190%20Newmarket%20Road%20Cambridge.pdf#page=2
// Exact openings and finishes inferred. No tenant claims or advertising.
export default {
  homes: [
    // Two matching returns of 5.5 / 7.7 m. Clip the lean-tos to their
    // unequal mapped tails. The western member's ring starts at the rear.
    {
      type: 'lintelRow',
      edge: 0,
      eaves: 5.5,
      ridge: 7.7,
      depth: 8.25,
      rear: [2.55, 3.6, 'lean'],
      outrigger: false,
      panes: [2, 1],
      homes: [
        ['w257258875', 'R', { edge: 2, paint: '#30544a', coat: 'painted:#dedacc' }],
        ['w171931877', 'L', { paint: '#633d38', keys: true }],
      ],
    },
    // The recessed back walls reduce the useful depth of the street range.
    {
      type: 'lintelRow',
      edge: 0,
      eaves: 6.1,
      ridge: 7.7,
      outrigger: false,
      rear: [2.75, 3.45, 'lean'],
      wall: 'gault:#b09e7c',
      homes: [
        ['w257259940', 'R', { depth: 4.6, paint: '#464043', scraper: true }],
        [
          'w257259938',
          'L',
          {
            depth: 6.05,
            paint: '#3d5257',
            lower: [
              [0.48, 1.2, 1],
              [0.77, 1.2, 1],
            ],
            upperWindows: [
              [0.15, 0.9, 1],
              [0.48, 1.2, 1],
              [0.77, 1.2, 1],
            ],
            stack: 'door',
          },
        ],
      ],
    },
  ],
  parade: [
    [
      'w171931906',
      {
        edge: 0,
        wall: 'stock:#bda483',
        floors: 3,
        casements: true,
        heights: [8.8, 8.8],
        shops: ['slate', 'pine'],
      },
    ],
    ['w278035731', { edge: 0, wall: 'stock:#dbc79d', heights: [6.3, 8.5], shops: ['pearl', 'gallery'] }],
    ['w257259939', { edge: 0, wall: 'paintedStock:#dcd6c8', heights: [5, 6], shops: ['black'] }],
    ['w257259941', { edge: 0, wall: 'stock:#e0cfaf', heights: [4.9, 5.9], casements: true, shops: ['blue'] }],
    ['w783338285', { edge: 0, wall: 'brick:#92614e', heights: [5.4, 5.4], shops: ['plum'] }],
    ['w171931868', { edge: 0, wall: 'paintedStock:#d6d0c5', heights: [5.6, 7.1], shops: ['pine', 'pearl'] }],
  ],
  blocks: [
    // The narrow shed behind the shops has no reliable roof sample.
    [
      'w171931905',
      'store',
      {
        front: 0,
        roof: 'gable',
        eaves: 3.1,
        ridge: 4.25,
        wall: 'brick:#96654c',
        cover: 'zinc:#717777',
        walls: { 0: ['G'], 1: ['ss.s'], 3: ['sLs.'] },
        garageDoor: '#334552',
      },
    ],
    [
      'w783338286',
      'councilFlats',
      {
        front: 0,
        floors: 2,
        eaves: 6.6,
        ridge: 8.7,
        ridges: 'along',
        wall: 'gault:#b7a17d',
        cover: 'slate:#5c6366',
        glazing: 'top',
        walls: { 0: ['wnww', 'wDww'] },
        usual: ['w'],
        canopy: 'none',
        door: '#434848',
        bands: [[3.25, 0.18, 'brick:#935847']],
        paths: false,
      },
    ],
    [
      'w171931908',
      'store',
      {
        front: 0,
        roof: 'gable',
        eaves: 3.3,
        ridge: 4.7,
        wall: 'brick:#995b44',
        cover: 'slate:#656364',
        walls: { 0: ['Ld'], 2: ['ss'] },
      },
    ],
    // Low furniture showroom. Turn the display round both chamfers. A low
    // parapet hides the shallow change of level on the deep back wing.
    [
      'w257259936',
      'store',
      {
        front: 1,
        eaves: 3.8,
        ridge: 3.8,
        parapet: 0.35,
        wall: 'brick:#92614c',
        frame: '#373b3f',
        bands: [[3.2, 0.55, 'board:#485050']],
        walls: {
          0: ['XX'],
          1: ['XXXDXXX'],
          2: ['XXXX'],
          3: ['.s'],
          8: ['Ls.G'],
          14: ['sL'],
          15: ['X'],
          17: ['XX'],
        },
        plant: [[23, 9, 4, 2.4, 0.85]],
      },
    ],
    // 217 Newmarket Road, Anglia House. Brick, metal dormers and standing
    // seams in the O'Connell East Architects scheme (2019 photograph).
    // https://www.alamy.com/detailed-front-view-with-bike-shed-and-brick-facade-anglia-house-cambridge-united-kingdom-architect-oconnell-east-architects-2019-image333246854.html
    [
      'w449836968',
      'studentRooms',
      {
        front: 0,
        eaves: 11.1,
        ridge: 14.8,
        roof: 'mansard',
        knee: [2.95, 1.2],
        parapet: 0,
        cover: 'zinc:#676e74',
        dormers: [3.02, 1.12, 1.55],
        dormerWall: 'zinc:#646c70',
        wall: 'gault:#b49c7e',
        panel: 'zinc:#535b5e',
        piers: 0.11,
        walls: { 0: ['PPPPgPPPPPPgPPPP', 'PPXXDXXXPPPXPPPP'], 1: ['.gg.', 'XXDX'], 3: ['w..w'] },
        glazing: 'plain',
        paths: false,
      },
    ],
    // Eastern Gate hotel. The curved east nose is in the footprint.
    // The 2010 presentation shows three brick and two cedar floors and
    // rooftop plant. The accessible entrance is on Harvest Way. Steps
    // rise inside the projecting bay on Newmarket Road (edge 18).
    // https://democracy.cambridge.gov.uk/mgAi.aspx?ID=1470
    // https://www.cambridge2000.com/cambridge2000/html/2013/P70618918.html
    // https://www.travelodge.co.uk/hotels/577/Cambridge-Newmarket-Road-hotel
    // https://www.geograph.org.uk/photo/5219958
    // N Chadwick, 15 March 2014. Silvered upright boards on the upper
    // street faces. Between the paired brick fins, warmer horizontal
    // cedar runs up three floors to the underside of the top room.
    // https://www.geograph.org.uk/photo/3964237
    [
      'w238100179',
      'cityFlats',
      {
        front: 16,
        floors: 5,
        ground: 3.45,
        eaves: 15.4,
        ridge: 15.4,
        parapet: 0.42,
        wall: 'gault:#c0a682',
        frame: '#454749',
        usual: ['F'],
        pitch: 3.15,
        sizes: { F: [1.05, 1.98, 1] },
        finishes: {
          c: 'board:#976e52',
          m: 'board:#454749',
          p: 'plank:#e1d5cf',
          h: 'board:#ad795a',
          f: 'board:#647489',
        },
        usualClad: ['c', 'c', '.', '.', '.'],
        streetClad: ['c', 'c', '.', '.', '.'],
        // Each of the four inset rooms per wing has its light on the
        // right. The extra cells on the left give the timber its width.
        clad: {
          16: [
            'pppppppppppppppppp.',
            'pppppppphhhhhhhhpp.',
            '........hhhhhhhh...',
            '........hhhhhhhh...',
            '.......mmmmmmmmmmm.',
          ],
          18: ['f'],
          20: ['pppppppppppcccc', 'ppphhhhhhhhcccc', '...hhhhhhhh....', '...hhhhhhhh....', '.mmmmmmmmmm....'],
        },
        widths: {
          16: [
            3.1, 3.1, 3.1, 3.1, 3.1, 3.1, 3.1, 3.1, 1.35, 1.82, 1.35, 1.82, 1.35, 1.82, 1.35, 1.82, 3.25, 3.25,
            2.42,
          ],
          18: [0.22, 5.74, 0.22],
          20: [3.19, 3.19, 3.19, 1.4, 1.81, 1.4, 1.81, 1.4, 1.81, 1.4, 1.81, 3.29, 3.29, 3.29, 3.29],
        },
        recesses: {
          16: {
            deep: 0.13,
            sill: 0.04,
            screen: { deep: 0.25, frame: 'enamel:#545f6b', glass: 'glass:#829eae' },
          },
          18: {
            deep: 0.1,
            sill: 0,
            screen: { deep: 2.2, frame: '#41464b', glass: 'lamplitGlass:#a2acaf', fullHeight: true },
          },
          20: {
            deep: 0.13,
            sill: 0.04,
            screen: { deep: 0.25, frame: 'enamel:#5b6469', glass: 'glass:#b9c5c6' },
          },
        },
        bands: [[9.4, 0.17, 'zinc:#6e6f70']],
        walls: {
          0: ['FFFg', 'XXXg'],
          1: ['FFF', 'XXX'],
          6: ['FFgF', 'XXDX'],
          8: ['FFF', 'XXX'],
          10: ['FFFFFFFFFFFFF', 'XXFFFFFFFFFFF'],
          16: ['FFFFFFFF.F.F.F.FFF.', 'FFFXXXFXXXXXXXXXXX.'],
          18: ['...', '.X.'],
          20: ['FFF.F.F.F.FgFFF', 'FXXXXXXXXXXgFFF'],
        },
        plant: [
          [17, 6.2, 12, 5, 2.3],
          [59, 11.5, 9, 4, 1.8],
        ],
        paths: false,
      },
    ],
  ],
} satisfies StreetStudy
