import type { StreetStudy } from '../streetStudies'

// South of Cherry Hinton Road at the private lane between the hotel
// and the Blinco Grove houses. Council reports place the hotel opposite
// the Rock and describe the eastern shop fronts, the storage behind
// them, the pub car park and the low building north of the Blinco pair.
// https://democracy.cambridge.gov.uk/Data/Planning/20060301/Agenda/Item%205.6%20-%20051329FUL%20Sorrento%20Hotel%20190%20-%20196%20Cherry%20Hinton%20Road.pdf
// https://democracy.cambridge.gov.uk/documents/g4173/Public%20reports%20pack%2007th-Feb-2023%2010.00%20Planning.pdf#page=40
// EA 1 m composite of 2022, shared across adjoining pairs.
// Division of the terraces, door positions, garden edges and additions
// behind the street are estimates from the wings. Keep the lane open.
const cherry = 'w436110096'
const blinco = 'w58073483'
const stock = 'gault:#bda980'
const red = 'brick:#a4634b'
const grey = 'slate:#595c62'
export default {
  homes: [
    // Looking south, from the side of the hotel towards Hartington Grove.
    // The local histories identify Grove Stores at the west end and
    // several named houses through to The Limes at the hotel end. Allow
    // display glass in the old shop fronts, with no modern names.
    // https://capturingcambridge.org/coleridge/cherry-hinton-road/grove-stores-160-cherry-hinton-road/
    // https://capturingcambridge.org/projects/coleridge/cherry-hinton-road/
    {
      type: 'redBayRow',
      edge: 9,
      road: cherry,
      eaves: 6.5,
      ridge: 8.5,
      depth: 8.06,
      wall: stock,
      bay: { wide: 2.22, lights: 2 },
      cover: grey,
      heads: [2.61, 5.62],
      paving: 'tiles',
      outrigger: false,
      rear: [
        [4.02, [5.27, 6.15, 'gable']],
        [4.35, [2.6, 3.06, 'lean']],
      ],
      homes: [
        [
          'w172294713',
          'RLRL',
          {
            at: [5.18, 10.68, 15.95],
            each: {
              0: { paint: '#774438', garden: 'beds' },
              1: { paint: '#344742', garden: 'rail', doorStyle: 'fan' },
              2: { paint: '#3c4958', garden: 'wall', loft: ['light'] },
              3: { paint: '#3c4535', garden: 'privet' },
            },
          },
        ],
      ],
    },
    {
      type: 'stoneBayRow',
      road: cherry,
      depth: 8.92,
      eaves: 6.15,
      ridge: 8.45,
      wall: 'gault:#b5a27e',
      bay: { wide: 2.34, lights: 2 },
      paving: 'tiles',
      heads: [2.58, 5.38],
      rear: [5.18, 6.07, 'gable'],
      homes: [
        ['w173467242', 'R', { edge: 1, garden: 'rail', paint: '#384549' }],
        ['w172294699', 'L', { edge: 3, paint: '#613d32', garden: 'wall' }],
      ],
    },
    {
      type: 'redBayRow',
      road: cherry,
      edge: 17,
      eaves: 6.4,
      ridge: 8.9,
      depth: 8.06,
      wall: stock,
      cover: grey,
      heads: [2.55, 5.47],
      bay: { wide: 2.14 },
      paving: 'tiles',
      garden: 'wall',
      outrigger: false,
      rear: [
        [5.03, [5.24, 6.12, 'gable']],
        [4.83, [2.64, 3.1, 'lean']],
        [5.67, 2.81],
      ],
      homes: [
        [
          'w172294567',
          'RLRLRLRLR',
          {
            at: [4.85, 9.91, 14.77, 19.81, 24.73, 29.62, 34.74, 39.76],
            each: {
              0: { paint: '#32433d', garden: 'beds' },
              1: { paint: '#6e3c31', garden: 'rail', doorStyle: 'fan' },
              2: { paint: '#394c53', loft: ['lights'] },
              3: { paint: '#43473c', garden: 'privet' },
              4: { paint: '#5b3c34', coat: 'painted:#e6dfcd', garden: 'rail' },
              5: {
                paint: '#2c4851',
                garden: 'open',
                bay: false,
                shop: { paint: '#444c43', door: 'left', stall: 0.42 },
              },
              6: { paint: '#473e36', garden: 'beds', loft: ['light'] },
              7: { paint: '#734234', garden: 'wall', doorStyle: 'stained' },
              8: {
                paint: '#30434a',
                garden: 'open',
                bay: false,
                shop: { paint: '#354b50', door: 'right', stall: 0.38, round: 1.78 },
              },
            },
          },
        ],
      ],
    },
    // Nos 202 and 206 retain the doors to their flats. Geograph 7720955
    // shows the royal blue shop beside the pub and the store's red joinery.
    {
      type: 'shopRow',
      road: cherry,
      eaves: 6.53,
      ridge: 8.56,
      depth: 8.74,
      wall: red,
      heads: [2.58, 5.55],
      cover: grey,
      rear: [5.16, 6.04, 'gable'],
      garden: 'open',
      outrigger: false,
      homes: [
        [
          'w1156932097',
          'L',
          {
            edge: 1,
            paint: '#17448a',
            shop: { paint: '#154996', door: 'middle', stall: 0.31, high: 3.12, text: "FISH 'N' CHICKN" },
          },
        ],
        [
          'w172294556',
          'R',
          {
            edge: 3,
            paint: '#ad332c',
            upperWindows: [[0.5, 1.62, 2]],
            shop: {
              paint: '#bd352e',
              door: 'left',
              stall: 0.34,
              fascia: '#efece0',
              ink: '#244883',
              text: 'LOCAL STORE',
              high: 3.02,
            },
          },
        ],
      ],
    },

    // Blinco Grove, west. The near pair share a central stack line.
    // South of them a long footprint steps round a much smaller flat roof.
    // https://friendsofrockroadlibrary.wordpress.com/wp-content/uploads/2021/11/coleridge_frrl_kyp_quiz_4.pdf#page=5
    {
      type: 'stoneBayRow',
      road: blinco,
      edge: 0,
      eaves: 5.8,
      ridge: 8.3,
      depth: 8.02,
      wall: stock,
      bay: { wide: 2.36, lights: 2 },
      heads: [2.43, 5.05],
      paving: 'tiles',
      rear: [
        [3.43, [4.98, 5.94, 'gable']],
        [2.71, 2.6],
      ],
      homes: [
        ['w176967312', 'L', { paint: '#614034', garden: 'wall', loft: ['light'] }],
        ['w176967310', 'R', { paint: '#2d4c4f', garden: 'privet' }],
      ],
    },
    {
      type: 'redBayRow',
      road: blinco,
      edge: 2,
      depth: 7.61,
      eaves: 5.4,
      ridge: 7.9,
      wall: 'gault:#b4a178',
      bay: { wide: 2.13 },
      heads: [2.27, 4.81],
      garden: 'beds',
      paint: '#4a3431',
      rear: [4.65, 5.32, 'gable'],
      homes: [['w176966062', 'R']],
    },
    // East. The west ends are only 3.7 to 4.6 m wide. Keep them flat
    // behind a shallow threshold, with a second roof over the rear rooms.
    {
      type: 'lintelRow',
      road: blinco,
      edge: 2,
      eaves: 5.75,
      ridge: 8.15,
      depth: 7.87,
      wall: stock,
      cover: grey,
      lower: [[0.69, 1.05, 1]],
      upperWindows: [
        [0.23, 0.73, 1],
        [0.69, 0.93, 1],
      ],
      rear: [
        [4.11, [4.85, 5.62, 'gable']],
        [4.3, [2.44, 3.01, 'lean']],
      ],
      homes: [
        ['w176967985', 'R', { paint: '#315250', garden: 'rail' }],
        ['w176967990', 'L', { paint: '#713f34', garden: 'wall', loft: ['light'] }],
      ],
    },
    {
      type: 'redArchRow',
      road: blinco,
      edge: 2,
      eaves: 5.2,
      ridge: 7.8,
      depth: 7.83,
      wall: 'gault:#b29e77',
      heads: [2.26, 4.71],
      garden: 'beds',
      paint: '#34464b',
      rear: [
        [4.35, [4.64, 5.43, 'gable']],
        [3.68, 2.61],
      ],
      homes: [['w172265134', 'L']],
    },
  ],
  blocks: [
    // Hotel and pub. Their public records and the items above the doors
    // live in blocks/w172294635 and blocks/w172294607. Distinguish the
    // tall front rooms from the lower ranges by the service entrances.
    [
      'w172294635',
      'councilFlats',
      {
        front: 7,
        floors: 2,
        eaves: 6,
        ridge: 7.9,
        roof: 'gable',
        wall: 'render:#f8f7f0',
        finishes: { A: 'render:#ede2c7' },
        clad: { 7: ['AAAAAAAAA', 'AAAAAAAAA'] },
        cover: grey,
        bars: [
          { at: [-0.02, 20.94, 0, 8.06] },
          { at: [0, 19.52, 7.86, 20.76], roof: 'hip', eaves: 5.66, ridge: 7.43 },
          { at: [0, 16.77, 20.4, 27.92], roof: 'hip', eaves: 5.45, ridge: 6.65 },
          { at: [5.16, 11.25, 25.15, 29.1], roof: 'flat', eaves: 3.2, ridge: 3.2, cover: 'felt:#605e56' },
        ],
        frame: '#f6f1e7',
        door: '#eae7df',
        glazing: 'top',
        head: 2.48,
        sizes: { w: [1.03, 1.55, 2], D: [2.17, 2.34, 2] },
        bands: [
          [2.97, 0.14, 'render:#f6ecda'],
          [5.69, 0.13, 'render:#f4e8d2'],
        ],
        widths: { 7: [3.24, 1.42, 3.4, 1.15, 2.48, 1.15, 3.4, 1.42, 3.24] },
        walls: {
          7: ['CwCw.wWwW', 'CwC.D.CwC'],
          6: ['.wwwwnwwnww', '..wwwnwWdWw'],
          10: ['wnwnw', 'Www.w'],
          1: ['ww', 'wd'],
          3: ['..', 'Ls'],
          5: ['wn', 'wd'],
        },
        usual: ['.'],
        canopy: 'none',
        bay: [2.98, 0.61],
        stackWall: stock,
        stacks: [
          [5.08, 4.03, 4],
          [15.82, 4.03, 4],
        ],
        paths: false,
      },
    ],
    // EA eaves of 4.9 m include the lower Blinco return. Allow two
    // storeys under the gables on the 13.4 m street front.
    [
      'w172294607',
      'councilFlats',
      {
        front: 3,
        floors: 2,
        eaves: 5.78,
        ridge: 8.7,
        ground: 3.13,
        roof: 'gable',
        bars: [
          { at: [0, 13.49, 0, 8.91] },
          { at: [5.45, 13.52, 8.62, 21.91], eaves: 4.9, ridge: 7.09 },
          { at: [5.45, 13.55, 21.85, 33.56], roof: 'hip', eaves: 2.96, ridge: 4.06 },
        ],
        gablets: [
          [3, 0.14, 3.74, 2.07],
          [3, 0.5, 3.74, 2.07],
          [3, 0.86, 3.74, 2.07],
        ],
        wall: 'painted:#f1eee5',
        clad: { 3: ['BBBBB', '.....'] },
        finishes: { B: 'dash:#3a4b63' },
        cover: 'agedClay:#614c40',
        frame: '#f5f1e7',
        trim: '#24272b',
        gutter: '#252727',
        door: '#a0372f',
        bands: [
          [0, 0.39, 'painted:#302f2e'],
          [2.97, 0.16, 'board:#243043'],
        ],
        glazing: 'top',
        head: 2.53,
        sizes: { w: [1.08, 1.35, 2], W: [2.13, 1.91, 3] },
        walls: {
          // Projecting bays and the name on the middle gable are in w172294607.
          3: ['.n.n.', '.d.d.'],
          4: ['....wnww.....', 'n..WdWwws.d.w'],
          5: ['...', 'sLd'],
          0: ['.....ww.w', 's.d.w.wsw'],
          1: ['ww', 'Wd'],
        },
        widths: { 3: [3.67, 1.54, 3, 1.54, 3.67] },
        usual: ['.'],
        canopy: 'none',
        stackWall: red,
        stacks: [
          [0.66, 4.4, 3],
          [12.82, 4.4, 3],
          [9.5, 17.55, 3],
        ],
        paths: false,
      },
    ],
    // The retail footprint continues 44 m into the block. The 2023
    // report documents two levels by the street and storage behind.
    [
      'w172294581',
      'councilFlats',
      {
        front: 2,
        floors: 2,
        eaves: 6.49,
        ridge: 8.5,
        roof: 'gable',
        wall: stock,
        cover: grey,
        bars: [
          { at: [-0.25, 5.45, 0, 8.8], ridges: 'along' },
          { at: [-0.64, 4.03, 8.56, 16.56], eaves: 5.36, ridge: 6.26 },
          { at: [-2.21, 4.92, 16.06, 44.06], roof: 'flat', eaves: 3.22, ridge: 3.22, cover: 'felt:#595855' },
        ],
        ground: 3.35,
        displayWindows: { 2: [0.03, 2.72] },
        walls: { 2: ['.Cw', '...'], 8: ['...', 'dLs'] },
        widths: { 2: [0.6, 3.36, 1.45] },
        bay: [3.03, 0.58],
        finishes: { R: 'brick:#99563c' },
        clad: { 2: ['RRR', '...'] },
        glazing: 'top',
        usual: ['.'],
        frame: '#2c4267',
        door: '#273958',
        paths: false,
        canopy: 'none',
      },
    ],
    // The low store between the car park and the access to the shop yards.
    [
      'w172294702',
      'store',
      {
        front: 2,
        wall: 'brick:#9d6c57',
        eaves: 2.88,
        ridge: 2.88,
        cover: 'felt:#565756',
        parapet: 0.16,
        walls: { 2: ['Ls'], 3: ['.s.s.d'], 0: ['L'] },
        door: '#596460',
      },
    ],
    // Harshel Court and the two deeper plots on the west of Blinco.
    [
      'w172294602',
      'store',
      {
        front: 5,
        wall: 'gault:#bbaa83',
        eaves: 3.3,
        ridge: 3.3,
        cover: 'felt:#64635e',
        parapet: 0.19,
        walls: { 5: ['Gd'], 3: ['Ls'], 0: ['ss'], 7: ['.w..ws.'] },
        door: '#595043',
        garageDoor: '#5d6863',
      },
    ],
    [
      'w172265133',
      'councilFlats',
      {
        front: 0,
        eaves: 6,
        ridge: 6,
        floors: 2,
        roof: 'flat',
        parapet: 0.18,
        wall: 'gault:#b39e7c',
        cover: 'felt:#575750',
        upper: 'board:#797465',
        walls: { 0: ['Ww', 'Wd'], 2: ['ww', 'Wd'] },
        usual: ['.'],
        door: '#42514c',
        glazing: 'top',
        paths: false,
      },
    ],
    [
      'w172265166',
      'councilFlats',
      {
        front: 2,
        eaves: 6.3,
        ridge: 7.4,
        floors: 2,
        roof: 'hip',
        wall: stock,
        cover: grey,
        bars: [
          { at: [-0.05, 11.24, 0, 9.81] },
          { at: [2.06, 9.65, 9.65, 15.53], eaves: 5.38, ridge: 6.55 },
          { at: [2.06, 5.87, 15.37, 20.1], eaves: 2.65, ridge: 3.42 },
        ],
        walls: { 2: ['WnwnW', 'WwdwW'], 3: ['.ww.'], 8: ['..', 'wd'] },
        usual: ['.'],
        bands: [[3.14, 0.17, red]],
        lintel: red,
        door: '#3c4748',
        frame: '#ece9e0',
        stacks: [
          [2.1, 4.9, 3],
          [9.1, 4.91, 3],
        ],
        paths: false,
      },
    ],
  ],
} satisfies StreetStudy
