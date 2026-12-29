import type { BlockOptions } from '../homeBlocks'
import type { StreetStudy } from '../streetStudies'

// Lot 4, Block A on either side of a garden. Hill's plan of 15 November
// 2021 (p. 4) shows the link on the Ridgeway edge. North looks towards
// Appleton Way, south to Aston Terrace and the splayed return to the track.
// https://eddington-cambridge.co.uk/wp-content/uploads/211115__CG_Hill_Lot4_web.pdf
// https://alisonbrooksarchitects.com/project/lot-4/
// The mapped floors on w1302322173 guide both heights. The buildings
// postdate the 2019 flight. Brown brick, doors, balcony bays and screens
// are estimates. The short path through the single-storey link is tagged
// private. Follow its alignment through the store, without a public pin.
const front = {
  eaves: 12.55,
  ridge: 12.55,
  wall: 'brick:#aa9982',
  base: 'brick:#897962',
  frame: '#48433c',
  door: '#55483b',
  trim: '#786951',
  panel: 'zinc:#947f68',
  parapet: 0.33,
  balcony: [1.28],
  rail: '#645345',
  slab: '#bfb39f',
  cover: 'felt:#8b9071',
  bands: [
    [3.16, 0.11, 'brick:#d1c3a9'],
    [12.49, 0.14, 'zinc:#a79e89'],
  ],
  head: 2.55,
  glazing: 'plain',
  sizes: { F: [1.56, 2.27, 2], w: [1.4, 1.8, 1], J: [1.94, 2.28, 2] },
  paths: false,
} satisfies BlockOptions

export default {
  blocks: [
    [
      'w1302322173',
      'cityFlats',
      {
        ...front,
        front: 8,
        // John Sutton, 29 May 2024, https://www.geograph.org.uk/photo/7784875
        // The exposed frame fixes the bend and the two intermediate slab
        // lines. Carry the existing brick detail round at those levels.
        // The photograph predates the cladding and glazing.
        bands: [front.bands[0], [5.98, 0.145, 'brick:#d1c3a9'], [9.04, 0.145, 'brick:#d1c3a9'], front.bands[1]],
        // Estimate the wider spans between columns on Appleton Way.
        // Each run totals 900 shares. The doors and service panels stay
        // centred at 350 and 750, as on the original nine-bay grid.
        widths: {
          7: [106, 94, 104, 92, 133, 108, 65, 96, 102],
          8: [104, 99, 99, 96, 103, 110, 92, 94, 103],
        },
        recesses: {
          7: { deep: 0.24, sill: 0.035 },
          8: { deep: 0.28, sill: 0.035 },
        },
        // Two wider lights share the open span next to the Ridgeway
        // corner. Keep the existing inset balconies and stair screen.
        sizes: { ...front.sizes, W: [2.55, 2.27, 3] },
        walls: {
          0: ['.FBwFJF', '...wFFF'],
          1: ['FwBFJ', 'FwFFF'],
          3: ['FgF', 'FDF'],
          5: ['FJwBF', 'FFwFF'],
          6: ['F.w'],
          7: ['JFPFRFFwF', 'FFPLFFFDw'],
          8: ['wFJgFRPWW', 'wFFDFFFLF'],
          9: ['FJwFR', 'FFwFF'],
        },
        solar: 10,
      },
    ],
    [
      'w1301991781',
      'cityFlats',
      {
        ...front,
        wall: 'brick:#ad9e8b',
        front: 2,
        walls: {
          0: ['FwJ', 'FwF'],
          1: ['FwJFFRPFJ', 'FFFDFLFFF'],
          2: ['wFRFPFJgFFRFPFJ', 'wFLFFFFDFFLFFFF'],
          3: ['F.w'],
          4: ['FJwFBF', 'FFwFFF'],
          6: ['FgF', 'FDF'],
          8: ['FBFwFJ', 'FFFwFF'],
          9: ['FFBFwFBF', 'FF.FwF..'],
          10: ['JFPF', 'FFPF'],
        },
        solar: 12,
      },
    ],
    [
      'w1491360025',
      'store',
      {
        front: 3,
        eaves: 3.16,
        ridge: 3.16,
        wall: 'plank:#827667',
        cover: 'felt:#787b59',
        frame: '#5a5045',
        door: '#594737',
        parapet: 0.14,
        // The returns splay slightly. Cut from the eastern end of
        // w1491360026, 7.58 m along edge 1, to clear both western jambs.
        walls: { 1: ['.LTL.'], 3: ['.L.L.'] },
        widths: { 1: [2.95, 3.08, 3.1, 2.74, 2.62] },
        sizes: { T: [2.74, 2.42, 0] },
        head: 2.5,
      },
    ],
  ],
} satisfies StreetStudy
