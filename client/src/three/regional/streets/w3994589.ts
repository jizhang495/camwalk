import type { StreetStudy } from '../streetStudies'

// Corona Road and the courts behind Milton Road. East block and gallery
// at https://www.studentcastle.co.uk/locations/cambridge/student-castle-cambridge/
// https://www.studentcastle.co.uk/media/2250/2631_milton_road_photography-43.jpg
// (consulted 26 Dec 2026). Pale and brown brick, dark surrounds, tall
// lights, skylights. The west ranges have longer pitched roofs. Use the
// same material family without assigning a tenant to individual wings.
// OSM and EA 1 m return heights at 774e0cc2a. Court doors, stair positions,
// roof intersections, flat roof plant and west colours estimated. Do not
// run automatic paths out across the neighbouring wings or service lanes.
const light = 'gault:#c2af8c'
const brown = 'brick:#82614e'
const slate = 'slate:#52565a'
const steel = 'zinc:#565e61'
export default {
  blocks: [
    // Two unequal arms of the north range. Its wider window faces west
    // down Corona Road, while the long flank turns towards the courtyard.
    [
      'w1033214035',
      'studentRooms',
      {
        front: 5,
        paths: false,
        floors: 3,
        eaves: 9.7,
        ridge: 12,
        roof: 'hip',
        parapet: 0,
        wall: light,
        cover: slate,
        panel: steel,
        roofLights: 5.9,
        bars: [
          { edge: 4, deep: 9.26 },
          { edge: 5, deep: 9.4, ridge: 11.8 },
        ],
        walls: {
          5: ['PPWgPP', 'PWWDPP'],
          4: ['PPPwPPPPwPPPP', 'PPPwPFFPwPPPP'],
          3: ['wwn'],
          2: ['wPPPgPPPw', 'wPPPDPPPw'],
          6: ['.'],
        },
        clad: { 5: ['...b..'], 2: ['....b....'] },
        finishes: { b: brown },
      },
    ],
    [
      'w1033214036',
      'studentRooms',
      {
        front: 0,
        paths: false,
        floors: 3,
        eaves: 10.2,
        ridge: 11.6,
        roof: 'hip',
        parapet: 0,
        crown: 4.9,
        wall: brown,
        panel: 'zinc:#6f7573',
        cover: 'zinc:#595e61',
        frame: '#363e42',
        walls: {
          0: ['PPgPP', 'WFDWW'],
          1: ['PPwwPPPw', 'PPwwPFFw'],
          2: ['PPw'],
          4: ['wPw'],
          5: ['PwgPwwP', 'PwDPwwP'],
        },
        widths: { 0: [1.12, 1, 0.93, 1, 1.12] },
        canopy: 'slab',
        slab: '#4e5151',
      },
    ],
    [
      'w162295181',
      'studentRooms',
      {
        front: 6,
        paths: false,
        floors: 3,
        eaves: 10.4,
        ridge: 12.4,
        roof: 'gable',
        parapet: 0,
        wall: 'gault:#bbab88',
        panel: 'zinc:#595c5b',
        cover: slate,
        bars: [
          { edge: 6, deep: 8.42 },
          { edge: 2, deep: 8.2, roof: 'hip', ridge: 11.58 },
        ],
        roofLights: 5.54,
        glazing: 'top',
        sizes: { w: [1.27, 1.9, 2], n: [0.75, 1.75, 1] },
        pitch: 3.08,
        walls: {
          6: ['wwwwwwnwwwwww', 'wwwwwWnWwwwww'],
          0: ['wwwwww', 'wdwwww'],
          2: ['g', 'D'],
          4: ['wwwww', 'wwwdw'],
          5: ['.'],
          7: ['nw'],
        },
        bands: [
          [3.34, 0.16, 'brick:#90604f'],
          [9.87, 0.11, 'brick:#90604f'],
        ],
      },
    ],
    [
      'w1033214037',
      'studentRooms',
      {
        front: 0,
        paths: false,
        floors: 3,
        eaves: 11.6,
        ground: 4.04,
        wall: light,
        panel: steel,
        parapet: 0.36,
        plant: [[8.3, 9, 4.4, 3.1, 1.23]],
        base: brown,
        walls: {
          0: ['PPgPP', 'XXDXX'],
          1: ['PwPPwP', 'PwFFwP'],
          2: ['PPgPP', 'PPgPP'],
          3: ['PPwPPP', 'PPwFPP'],
        },
        slab: '#494743',
      },
    ],
    [
      'w1033214038',
      'studentRooms',
      {
        front: 6,
        paths: false,
        floors: 3,
        eaves: 10.5,
        ridge: 11.7,
        roof: 'gable',
        parapet: 0,
        wall: 'brick:#866552',
        cover: slate,
        panel: 'zinc:#727775',
        roofLights: 6,
        bars: [
          { edge: 6, deep: 8.44 },
          { edge: 2, deep: 6.75, roof: 'hip', ridge: 11.43 },
        ],
        walls: {
          6: ['PPwPPPP', 'PPwPFFP'],
          1: ['gww', 'Dww'],
          2: ['wPPPPgw', 'wPPPPDw'],
          3: ['ww'],
          5: ['Pnw'],
        },
      },
    ],
    // The small detached building on the approach has a much lower eaves
    // return than the surrounding courts. Turn the ridge along the plot.
    [
      'w162295175',
      'store',
      {
        front: 4,
        floors: 2,
        eaves: 4.8,
        ridge: 7.1,
        roof: 'gable',
        wall: 'gault:#b29f79',
        cover: 'slate:#615c58',
        stacks: [
          [4.69, 4.1, 2],
          [6.1, 15.6, 2],
        ],
        stackWall: 'gault:#a7926d',
        frame: '#f5f0e6',
        door: '#455449',
        glazing: 'top',
        head: 2.1,
        sizes: { w: [1.07, 1.27, 2] },
        bars: [
          { edge: 3, deep: 6.59, more: [0, 0.1] },
          { edge: 4, deep: 4.07, ridge: 6.38 },
        ],
        walls: { 4: ['wnw', 'wdw'], 1: ['swnww', 'dwnww'], 2: ['ww'], 3: ['wwnwnww', 'wwdwsww'] },
      },
    ],
    // Behind the Portland Arms on the south side of the service drive.
    [
      'w323602111',
      'store',
      {
        front: 0,
        floors: 2,
        eaves: 5.9,
        ridge: 7.4,
        roof: 'hip',
        wall: 'brick:#9a5745',
        cover: 'plain:#7e4533',
        stacks: [[2.2, 2.84, 2]],
        walls: { 0: ['sww', 'LdW'], 1: ['sw'], 2: ['wws', 'wdL'], 3: ['s'] },
        frame: '#dbd2be',
        door: '#37483b',
      },
    ],
    // Milton Road frontage and the return onto Victoria Road.
    [
      'w367298799',
      'studentRooms',
      {
        front: 4,
        paths: false,
        floors: 3,
        eaves: 9.9,
        ground: 3.54,
        wall: light,
        base: brown,
        panel: steel,
        parapet: 0.26,
        plant: [[8.8, 8.79, 6.1, 3.37, 0.83]],
        slab: '#5d6364',
        sizes: { P: [1.21, 1.96, 1] },
        walls: {
          4: ['PPPwgPP', 'XXXFDXX'],
          5: ['PPPww', 'PFFww'],
          6: ['wPPPgPw', 'wPPPDPw'],
          1: ['FFw', 'XXw'],
          7: ['Pw'],
        },
        clad: { 4: ['...bb..'], 1: ['bb.'] },
        finishes: { b: brown },
      },
    ],
    // The reception on Mitcham's Corner has seven tall lights, a dark
    // upper strip and a lower wing stepping back beside the Portland Arms.
    // https://public.sturents.com/photos/9446241.jpg
    [
      'w367298800',
      'studentRooms',
      {
        front: 8,
        paths: false,
        floors: 3,
        eaves: 8.6,
        ridge: 11.7,
        roof: 'gable',
        cover: slate,
        parapet: 0,
        overhang: 0.11,
        bars: [
          { at: [-0.05, 18.691, 0, 15.6], ridges: 'along', crown: 5.65 },
          { at: [18.691, 29.18, 1.19, 15.63], eaves: 6.01, ridge: 8.74, ridges: 'along', crown: 4.91 },
        ],
        wall: 'brick:#b69c82',
        roofLights: 2.57,
        panel: 'zinc:#53575a',
        ground: 3,
        frame: '#28282b',
        sill: '#3d3935',
        trim: '#474645',
        head: 2.39,
        sizes: { F: [1.241, 2.183, 1], n: [1.173, 1.674, 1] },
        walls: {
          8: ['nnnnnnn', 'FFFFFFF', '.......'],
          1: ['...', 'FFF', '...'],
          4: ['....', 'PPwP', 'PFwP'],
          5: ['..', 'ww', 'Fw'],
          6: ['wPPPwPPw', 'wdPPwPPw'],
          7: ['wPPPw', 'wFFFw'],
        },
        displayWindows: { 8: [0.04, 2.606], 1: [0.04, 2.656] },
        recesses: { 8: { deep: 0.124, sill: 0.021 }, 1: { deep: 0.132, sill: 0.021 } },
        finishes: { b: 'tile:#524844' },
        clad: { 8: ['bbbbbbb', '.......', '.......'] },
        slab: '#4f5558',
      },
    ],
  ],
} satisfies StreetStudy
