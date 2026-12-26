import type { StreetStudy } from '../streetStudies'

// Ironworks, railway side of Eagle Street. OpenStreetMap (774e0cc2a)
// gives five, five and six levels, the small single-storey infill and
// the courtyard paths. Hill's 2022 apartment plans show the enclosed
// winter gardens. Red balcony framing and the contrast with the lighter
// masonry follow the Eagle Street photographs.
// https://www.hill.co.uk/sites/default/files/2022-01/Ironworks%20Apartment%20Brochure.pdf
// https://www.alliesandmorrison.com/projects/ironworks-mill-road
// https://www.onthemarket.com/details/16900905/
// Estimate heights, brick tones and the positions of the individual bays.
// Group the wide glazed lights on the railway elevations. On the courtyard
// side the red metal balcony frames run down to the ground between doors.

export default {
  blocks: [
    [
      'w914709753',
      'cityFlats',
      {
        front: 2,
        floors: 5,
        eaves: 15.5,
        ridge: 15.5,
        parapet: 0.43,
        overhang: 0,
        wall: 'gault:#c4ad92',
        base: 'brick:#9a7966',
        cover: 'felt:#737778',
        trim: '#69635e',
        frame: '#474342',
        door: '#814036',
        sill: '#796057',
        slab: '#a04635',
        rail: '#983f31',
        balcony: [1.22, true],
        panel: 'zinc:#815348',
        canopy: 'slab',
        head: 2.43,
        sizes: { F: [1.49, 2.21, 2], B: [2.04, 2.29, 2], g: [1.7, 2.29, 2] },
        // Seventh bay from the north, 18.05 m along a 27.77 m front.
        // Continue the transverse walk w1180553229 to this entrance.
        walls: {
          2: ['FBwPBFgFBw', 'FFwPFFDFwF'],
          0: ['PXwFXwPXwF', 'PwwFFwPwwF'],
          1: ['nFFn', 'nFLn'],
          3: ['.wF.'],
        },
        finishes: { r: 'zinc:#973f32', s: 'brick:#917363' },
        clad: { 2: ['.r..r.s.r.'], 0: ['.r..r..r..'] },
      },
    ],
    [
      'w914709754',
      'cityFlats',
      {
        front: 2,
        floors: 5,
        eaves: 15.5,
        ridge: 15.5,
        parapet: 0.43,
        overhang: 0,
        wall: 'gault:#c1a78e',
        base: 'brick:#987661',
        cover: 'felt:#737778',
        trim: '#69635e',
        frame: '#474342',
        door: '#834032',
        sill: '#796057',
        slab: '#a04635',
        rail: '#983f31',
        balcony: [1.22, true],
        panel: 'zinc:#815348',
        canopy: 'slab',
        head: 2.43,
        sizes: { F: [1.49, 2.21, 2], B: [2.04, 2.29, 2], g: [1.7, 2.29, 2] },
        walls: {
          2: ['wBFgFBPwBF', 'FwFDFFPwFF'],
          0: ['FwXPwXFwXP', 'FwwPwFFwwP'],
          1: ['.Fw.'],
          // Keep the base beside the low link closed.
          3: ['wFFn', '....'],
        },
        finishes: { r: 'zinc:#973f32', s: 'brick:#917363' },
        clad: { 2: ['.r.s.r..r.'], 0: ['..r..r..r.'] },
      },
    ],
    [
      // One-storey link. The long side walls face the adjoining blocks.
      // Its function is uncertain, so no sign or public entry here.
      'w1183800805',
      'store',
      {
        front: 2,
        eaves: 3.08,
        ridge: 3.08,
        parapet: 0.24,
        overhang: 0,
        wall: 'brick:#997965',
        cover: 'felt:#767a77',
        frame: '#534940',
        trim: '#6c6663',
        door: '#7a4a3b',
        walls: { 2: ['Lw'], 0: ['ss'] },
        sizes: { L: [2.1, 2.33, 0], w: [1.46, 1.24, 2] },
      },
    ],
    [
      // The taller block turns back to Eagle Street, with a deep notch
      // at the south-west corner. Keep winter gardens within its line
      // beside w1180553227 and the drive around the south. Service way
      // w1183464758 terminates on the south wall 14.36 m from its west
      // end. Show the mouth of the parking access, with depth inferred.
      'w860622267',
      'cityFlats',
      {
        front: 4,
        floors: 6,
        eaves: 18.65,
        ridge: 18.65,
        parapet: 0.48,
        overhang: 0,
        wall: 'gault:#c6af94',
        base: 'brick:#9e7962',
        cover: 'felt:#777a7a',
        trim: '#655952',
        frame: '#4a4240',
        door: '#794335',
        sill: '#816158',
        rail: '#98412e',
        slab: '#a64332',
        panel: 'zinc:#815147',
        head: 2.43,
        canopy: 'slab',
        parking: 4.25,
        sizes: {
          F: [1.5, 2.22, 2],
          R: [2.24, 2.25, 2],
          g: [1.52, 2.3, 2],
          W: [2.84, 1.84, 3],
          U: [4.38, 2.57, 0],
        },
        walls: {
          4: ['RFgFR', 'FwDwF'],
          5: ['PF', 'FL'],
          0: ['n'],
          1: ['wRFPFW', 'wFFPFU'],
          2: ['FXwPPwX', 'FFwPPwF'],
          3: ['FPwXFPwF', '....FPwF'],
        },
        widths: { 1: [1, 1.08, 1, 1, 1, 2.48], 4: [1.24, 0.92, 0.8, 0.92, 1.24] },
        finishes: { r: 'zinc:#a34b38', s: 'brick:#93725e' },
        clad: { 4: ['r.s.r'], 1: ['.r....'], 2: ['.r....r'], 3: ['...r....'] },
      },
    ],
  ],
} satisfies StreetStudy
