import type { StreetStudy } from '../streetStudies'

// Hope Street Yard. Refurbished workshops rather than a row of shops.
// https://www.nparchitects.co.uk/portfolios/hope-street-yard-cambridge/
// https://www.hopestreetyard.co.uk/media/1qalp1dj/hsy_brochure_may23.pdf
// (May 2023). Dark metal lights, pale sheet cladding and stock brick.
// Use OSM storeys, roof form and yard widths at 774e0cc2a. Workshop
// heights and glazing rhythms estimated. The L to the west is flat in
// the EA 2022 composite. Keep the east-west cut-through and both
// north-south footways free of steps, signs and projecting hoods.
export default {
  blocks: [
    [
      'w133151986',
      'store',
      {
        front: 0,
        eaves: 3.4,
        ridge: 3.4,
        wall: 'gault:#b9a47e',
        cover: 'felt:#595c5c',
        parapet: 0.16,
        frame: '#444d4e',
        glazing: 'top',
        door: '#3d5c5c',
        walls: { 0: ['wdWw'], 1: ['nW'], 2: ['s'], 3: ['ss.'], 4: ['L'], 5: ['.w.ws'] },
      },
    ],
    [
      'w1185852808',
      'store',
      {
        front: 0,
        floors: 2,
        eaves: 6.02,
        ridge: 6.02,
        wall: 'gault:#b9aa8a',
        upper: 'zinc:#bec1bc',
        cover: 'zinc:#a8aca9',
        parapet: 0.2,
        frame: '#303638',
        glazing: 'bars',
        door: '#244847',
        sizes: { W: [1.93, 1.64, 3] },
        walls: { 0: ['WWWW', 'WdWd'], 1: ['WW', 'ws'], 2: ['wwww', 's..s'], 3: ['.'] },
        solar: 4,
      },
    ],
    [
      'w1185852809',
      'store',
      {
        front: 1,
        eaves: 2.92,
        ridge: 4.07,
        roof: 'gable',
        cover: 'slate:#626769',
        wall: 'gault:#bca880',
        frame: '#3d4748',
        glazing: 'bars',
        door: '#276363',
        walls: { 0: ['w'], 1: ['wdw'], 2: ['.'], 3: ['ww'] },
        overhang: 0.19,
      },
    ],
    [
      'w1446614429',
      'store',
      {
        front: 2,
        eaves: 3.61,
        ridge: 3.61,
        wall: 'gault:#bba882',
        cover: 'zinc:#a2a7a6',
        frame: '#343b3e',
        glazing: 'bars',
        door: '#275053',
        bands: [[3.26, 0.28, 'zinc:#a9afa9']],
        sizes: { W: [2.06, 1.78, 3] },
        head: 2.6,
        walls: { 2: ['WdWWdWWdWWd'], 1: ['ws'], 0: ['.s..s..s.'], 3: ['Wd'] },
        solar: 10,
      },
    ],
  ],
} satisfies StreetStudy
