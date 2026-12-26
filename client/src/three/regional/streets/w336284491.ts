import type { StreetStudy } from '../streetStudies'

// Occupation Road. OSM 774e0cc2a for turns, court openings and drive
// alignments. EA 2022 composite for heights. Estimated colours, floor
// counts where unrecorded, rhythm, small wings and position of entrances.
// Keep paths off the narrow pavement at Varsity and the turning head.
export default {
  blocks: [
    // Student accommodation around two courts. Four floors per the Kaplan
    // accommodation sheet, including the rooms within the steep roof.
    // https://www.global-study.jp/kaplan/pdf/CAM_accom_residence_Varsity_tcm.pdf
    // w1044445941 enters from Occupation Road at u35.03 and bends to
    // u36.37. The opposing wall ends at u35.45. Move the straight opening
    // along to u37.12 to keep its west jamb on this side of the return.
    [
      'w104337983',
      'studentRooms',
      {
        front: 27,
        eaves: 9.4,
        ridge: 13.4,
        floors: 3,
        ground: 3.26,
        paths: false,
        roof: 'hip',
        cover: 'concrete:#62554e',
        parapet: 0,
        overhang: 0.23,
        wall: 'brick:#aa6c51',
        frame: '#dfded6',
        door: '#314340',
        canopy: 'none',
        panel: 'board:#496564',
        bands: [
          [3.09, 0.18, 'gault:#cdb387'],
          [9.06, 0.21, 'gault:#cdb387'],
        ],
        usual: ['wwPw'],
        pitch: 3.23,
        sizes: { w: [1.13, 1.55, 2], T: [3.12, 2.93, 0] },
        walls: {
          6: ['wwPwwPwwPw', 'wwPwwDww.w'],
          22: ['wggw', 'wDLw'],
          27: ['wwPwwggwwPwwPwwwggwwPwwwPww', 'wwPwwgDwwPwTPwwwgDwwPwwwPLw'],
          31: ['wwPw', 'wDPw'],
          32: ['wPwwP'],
          34: ['ww'],
        },
        widths: {
          27: [
            3.2, 3.2, 3.2, 3.2, 3.2, 3.2, 3.2, 3.2, 3.2, 3.2, 3.2, 3.84, 3.35, 3.35, 3.35, 3.35, 3.35, 3.35,
            3.35, 3.35, 3.35, 3.35, 3.35, 3.35, 3.35, 3.35, 3.32,
          ],
        },
        bars: [
          { at: [-2.71, 92.6, -0.05, 13.46] },
          { at: [-6.9, 6.57, 6.1, 21.97] },
          { at: [6.41, 11.45, 6, 16.61], ridge: 11.44 },
          { at: [21.65, 35.56, 6.5, 35.63] },
          { at: [7.22, 43.87, 28.89, 38.59], ridge: 12.41 },
          { at: [64.43, 77, 6.57, 28.83] },
          { edge: 32, deep: 12.6, more: [4.12, 2.21] },
          { edge: 35, deep: 11.75, more: [4.29, 2.34] },
        ],
        dormers: [4.48, 1.28, 1.43],
        dormerWall: 'board:#d7d4ce',
      },
    ],
    // Mallory House. 2015 brochure shows the double frontage towards
    // the turn of the road. Set the two banks of windows on the kink.
    // https://dudley-developments.co.uk/wp-content/uploads/2015/06/MALLORY-HOUSE-1.pdf
    [
      'w134638378',
      'studentRooms',
      {
        front: 7,
        eaves: 14.38,
        ridge: 14.38,
        floors: 5,
        parapet: 0.32,
        paths: false,
        wall: 'gault:#b19775',
        base: 'brick:#876758',
        frame: '#414446',
        panel: 'zinc:#687074',
        walls: { 7: ['FPF', 'XDX'], 8: ['PFP', 'XLX'], 9: ['wwgw', 'wwgw'], 6: ['PwwP', 'XwwX'] },
        usual: ['wwP'],
        canopy: 'none',
        plant: [[12.58, 8.11, 3.17, 5.03, 0.92]],
        bands: [[2.84, 0.12, 'render:#bdb6a7']],
      },
    ],
    // Opposite the long block, gables and a continuous row of loft lights.
    [
      'w192953722',
      'gardenCourt',
      {
        front: 5,
        eaves: 9.8,
        ridge: 14.3,
        floors: 3,
        ground: 3.51,
        wall: 'gault:#bda682',
        cover: 'slate:#5e6062',
        roof: 'hip',
        walls: { 5: ['wJJwJw', 'wwDwWw'], 1: ['ww', 'Lw'], 3: ['WJwwJwW', 'WwwwdwW'] },
        gablets: [
          [5, 0.25, 5.95, 2.67],
          [5, 0.75, 5.95, 2.67],
        ],
        roofLights: 4.2,
        rail: '#414c4c',
        canopy: 'slab',
        door: '#40504f',
      },
    ],
    // Abbey Street at the head of the old rear yards. Long east and west
    // wings are staggered opposite the lane w149561515.
    [
      'w258082762',
      'mansardFlats',
      {
        front: 7,
        eaves: 6.5,
        ridge: 12,
        floors: 2,
        ground: 3.38,
        wall: 'gault:#bea985',
        base: 'brick:#9e6246',
        cover: 'slate:#555960',
        dormers: [3.65, 1.44, 1.47],
        dormerWall: 'board:#dfdcd1',
        knee: [2.84, 1.23],
        bars: [
          { at: [-0.12, 14.31, -0.04, 10.31] },
          { at: [4.78, 14.34, 4.5, 27.2], ridge: 10.52 },
          { at: [1.65, 14.31, 21.28, 34.19], ridge: 11.22 },
        ],
        walls: { 7: ['wJgJw', 'wwDww'], 8: ['wwwJwwJwwJw', 'wwwWwwWwwWw'], 4: ['wJw', 'wDw'] },
        door: '#3f5056',
        frame: '#ece9e2',
        canopy: 'hood',
      },
    ],
    [
      'w258084017',
      'store',
      {
        front: 0,
        eaves: 3,
        ridge: 3.9,
        roof: 'gable',
        ridges: 'along',
        wall: 'gault:#aa9475',
        cover: 'concrete:#74625a',
        garageDoor: '#565f60',
        walls: { 0: ['GGGGGL'], 1: ['.s.'], 2: ['s.s.s'] },
      },
    ],
    // Eden House. NP Architects, completed 2014, describes obscure
    // glass balconies, ventilated ground level parking and cycle stores.
    // https://www.nparchitects.co.uk/portfolios/eden-house-occupation-road/
    [
      'w444401391',
      'cityFlats',
      {
        front: 3,
        eaves: 11.07,
        ridge: 11.07,
        parapet: 0.23,
        floors: 4,
        ground: 2.97,
        wall: 'gault:#bcab8c',
        upper: 'zinc:#686967',
        frame: '#494f52',
        walls: { 3: ['BFFB', 'UDLL'], 0: ['FBwBF', 'UUULL'], 1: ['JwwJ', 'Ls.L'], 2: ['wggwF', 'wggwL'] },
        rail: 'glass',
        balcony: [1.12],
        slab: '#a6a8a4',
        parking: 4.92,
        canopy: 'slab',
        plant: [[5.4, 7.72, 2.72, 4.42, 0.71]],
      },
    ],
  ],
} satisfies StreetStudy
