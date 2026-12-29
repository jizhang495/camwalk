import type { StreetStudy } from '../streetStudies'

// Cheddars Lane and the service yards between the cycle route w3875402
// and the curve of the road. OSM 16 Dec 2026 and EA 2022 1 m composite.
// Narrow gable front and eave direction of w137329824 are surveyed.
// Estimated colours, uses of the two narrow units south of the bend
// (no height returns), gate pattern, plant, returns and all openings.
// No assumption of public access from the private service road.
export default {
  blocks: [
    // Cambridge Sea Scouts beyond the Pye roof. In the EA TL4555
    // cross sections the south hall rises from 8.3 m to a hip near 9.6 m.
    // To the north the roof drops to 3.4–4.7 m. Estimate the break from
    // edge 3 and retain the service doors. Allen's 23 October 2022 yard
    // view shows the pale upper wall, dark high lights and projecting eaves.
    // https://commons.wikimedia.org/wiki/File:Cambridge_Museum_of_Technology_-_Pye_Building_-_geograph.org.uk_-_7330149.jpg
    [
      'w136004552',
      'store',
      {
        front: 3,
        floors: 2,
        eaves: 8.3,
        ridge: 9.58,
        roof: 'hip',
        ridges: 'across',
        bars: [
          { at: [-0.08, 13.86, -0.03, 12.86] },
          { at: [-0.08, 13.86, 12.82, 23.5], roof: 'gable', eaves: 3.42, ridge: 4.64 },
        ],
        overhang: 0.47,
        wall: 'brick:#9b694e',
        upper: 'render:#aba89e',
        cover: 'zinc:#8a9799',
        trim: '#38454b',
        gutter: '#283439',
        door: '#26495a',
        garageDoor: '#324f59',
        frame: '#344041',
        glazing: 'plain',
        walls: { 3: ['WwW', 'GGD'], 2: ['...ww..', '.ss..s.'], 1: ['....', 'GLL.'], 0: ['wWw....', 's.s..sL'] },
        widths: { 3: [1.3, 1.3, 0.76] },
        bands: [
          [0.33, 0.25, 'brick:#6c483b'],
          [4.06, 0.22, 'board:#495658'],
        ],
        ground: 4.34,
        head: 3.22,
        sizes: { G: [4.12, 3.17, 0], W: [2.36, 1.52, 3], w: [1.35, 1.61, 1], s: [1.38, 0.71, 2] },
      },
    ],
    // Pye Building. The EA cross section rises a metre to a long ridge.
    // Edge 2 faces the museum yard. Its boarding and entrance are in blocks/w115607112.
    [
      'w115607112',
      'store',
      {
        front: 2,
        eaves: 3.23,
        ridge: 4.32,
        roof: 'gable',
        ridges: 'along',
        overhang: 0.18,
        wall: 'board:#13171c',
        cover: 'zinc:#73777e',
        trim: '#24282e',
        gutter: '#191c22',
        glazing: 'top',
        frame: '#373c3d',
        garageDoor: '#464d4b',
        head: 2.52,
        walls: { 0: ['GG.Ld'], 1: ['.ss.'], 2: ['.'], 3: ['wwL'] },
        sizes: { G: [3.42, 2.96, 0] },
      },
    ],
    [
      'w137329824',
      'store',
      {
        front: 3,
        eaves: 5.8,
        ridge: 8.1,
        floors: 2,
        roof: 'gable',
        ridges: 'across',
        wall: 'gault:#bf9e70',
        trim: '#d8d4cb',
        door: '#46525c',
        cover: 'slate:#5a5a5a',
        lintel: 'brick:#935443',
        frame: '#e6e1d6',
        glazing: 'bars',
        walls: { 0: ['wwww', 'wWw.'], 1: ['w', 'L'], 2: ['.w.w'], 3: ['ww', 'dw'] },
        sizes: { w: [1.18, 1.53, 2] },
        bands: [[2.96, 0.14, 'brick:#9a624b']],
      },
    ],
    [
      'w137329828',
      'store',
      {
        front: 2,
        eaves: 3.3,
        ridge: 7.3,
        roof: 'gable',
        ridges: 'across',
        cover: 'zinc:#736c67',
        wall: 'brick:#986149',
        door: '#4b5f59',
        garageDoor: '#445852',
        head: 2.71,
        frame: '#dfdbcd',
        walls: { 0: ['.Lw'], 1: ['ss.sss.'], 2: ['GGd'], 3: ['...s.s'] },
        widths: { 2: [1.4, 1.4, 0.64] },
        sizes: { G: [4.1, 2.87, 0], s: [1.71, 0.77, 3] },
        roofLights: 5.3,
      },
    ],
    [
      'w326345388',
      'store',
      {
        front: 2,
        wall: 'plank:#a07c58',
        cover: 'felt:#62605b',
        eaves: 3.1,
        door: '#455243',
        trim: '#524836',
        walls: { 2: ['Ld'], 3: ['W.WdW.'], 0: ['s.'] },
        frame: '#e8e2d6',
        head: 2.38,
      },
    ],
    [
      'w1021738884',
      'store',
      {
        front: 0,
        eaves: 2.86,
        roof: 'mono',
        ridge: 3.22,
        wall: 'zinc:#858782',
        cover: 'zinc:#686d6d',
        trim: '#304143',
        walls: { 0: ['Ldw'], 1: ['s'], 3: ['L'] },
      },
    ],
    [
      'w1021738885',
      'store',
      {
        front: 2,
        eaves: 2.92,
        roof: 'mono',
        ridge: 3.34,
        wall: 'board:#717d77',
        cover: 'zinc:#717675',
        door: '#384c4c',
        walls: { 2: ['sdL'], 1: ['L'], 3: ['s'] },
      },
    ],
    // Broad glazing and the entrance turn towards the supermarket forecourt
    // on the SE. Smaller bays and loading shutters face the service road.
    // Keep the cycleway at the north corner clear of canopy supports.
    [
      'w3875404',
      'store',
      {
        front: 5,
        eaves: 7.1,
        parapet: 0.44,
        wall: 'brick:#a97958',
        cover: 'felt:#797873',
        frame: '#385568',
        trim: '#616d73',
        door: '#38617c',
        canopy: 'slab',
        slab: '#bcbcb4',
        garageDoor: '#777d7d',
        ground: 7.1,
        head: 4.13,
        piers: 0.16,
        glazing: 'top',
        bands: [
          [0.42, 0.37, 'brick:#66483c'],
          [5.04, 1.73, 'zinc:#b4b8b8'],
          [6.95, 0.27, 'board:#566e81'],
        ],
        walls: {
          0: ['L..'],
          1: ['.ss.'],
          2: ['.WWW'],
          3: ['.s...L.'],
          5: ['....WWWWWWFFDFFWWWWWW..L..'],
          6: ['...'],
          8: ['.GGG..LL.'],
          10: ['Ls'],
          12: ['.'],
          14: ['.s..s..s..s..L..s..s.'],
          15: ['Ls..'],
        },
        sizes: { G: [3.61, 3.78, 0], s: [2.63, 0.78, 3], W: [3.63, 3.06, 4], F: [3.61, 3.88, 4] },
        plant: [
          [22, 24, 8.2, 5.4, 1.46],
          [31, 24, 6.1, 5.4, 1.17],
          [75, 37, 11.1, 6.7, 1.32],
          [87, 37, 9.7, 6.7, 1.32],
        ],
      },
    ],
  ],
} satisfies StreetStudy
