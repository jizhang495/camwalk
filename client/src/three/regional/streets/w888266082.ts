import type { StreetStudy } from '../streetStudies'

// Rustat Road, the long straight terrace and the house spanning the
// cycle link. Cambridge Planning, 23 Feb 2005 §1.3, on the buff brick,
// orientation and contrast with the crescents of the former Leica site.
// https://democracy.cambridge.gov.uk/Data/Planning/20050223/Agenda/Item%204.2%20-%20Development%20Site%20Rustat%20Avenue%20Cambridge%20Cambridgeshire.pdf
// Compare the weathered boarding and covered way on Rustat Avenue,
// Redmayne Arnold & Harris, consulted Dec 2026.
// https://alto2-live.s3.amazonaws.com/LIBBrc2QFTr1GA5MGOIsOxYcJeg/xfnrP-ePUKEGHkydjjNIuLF7Xu4/Brochure/%5B0%5D/YnMi31DaNUCtvNmSJey_3w.pdf
// OSM at 774e0cc2a and EA 1 m composite (2022). Follow the paired
// doors, grey frames and Juliet rails of w143731095 round to this side.
// Eight divisions over 47.5 m, rear openings and headroom inferred.
export default {
  blocks: [
    // Edge 0 has a 4.39 m frontage. The cycleway enters 2.23 m along it
    // and leaves almost exactly at the middle of the 4.30 m west wall.
    // The north and south walls meet their neighbours over the passage.
    [
      'w888266083',
      'slopeFlats',
      {
        front: 0,
        floors: 2,
        ground: 3.46,
        eaves: 7.2,
        ridge: 8.7,
        roof: 'gable',
        ridges: 'along',
        wall: 'gault:#c9ad7e',
        frame: '#575c5e',
        cover: 'zinc:#777e82',
        trim: '#858a8b',
        sizes: { T: [3.82, 3.1, 0], W: [2.43, 1.66, 3] },
        bands: [[3.18, 0.14, 'zinc:#62696b']],
        walls: { 0: ['W', 'T'], 1: ['.'], 2: ['ww', '..'], 3: ['.'] },
        clad: { 0: ['b', '.'], 2: ['b', '.'] },
        finishes: { b: 'board:#8e6a51' },
      },
    ],
    // Continuous eaves. The first-floor sitting rooms have rails and
    // longer panes than the second-floor bedrooms. Keep the northern
    // return blind except for the strip east of the covered link.
    [
      'w143731150',
      'slopeFlats',
      {
        front: 0,
        floors: 3,
        eaves: 8.4,
        ridge: 10.2,
        roof: 'gable',
        ridges: 'along',
        cover: 'zinc:#797e7f',
        overhang: 0.28,
        wall: 'gault:#ceb282',
        frame: '#64635f',
        trim: '#888782',
        rail: '#4e5254',
        panel: 'board:#8c6046',
        door: '#5e5046',
        head: 2.32,
        sizes: { w: [1.42, 1.55, 2], J: [1.96, 2.12, 2], W: [2.24, 1.53, 3] },
        walls: {
          0: ['wWWwwWWwwWWwwWWw', 'nJJnnJJnnJJnnJJn', 'dwwddwwddwwddwwd'],
          1: ['w.', '..'],
          2: ['wwWwwWwwwwWwwWww', 'wFFwwFFwwFFwwFFw'],
          3: ['wn.w', '...w'],
        },
        widths: { 1: [2.34, 8] },
        clad: { 0: ['b..bb..bb..bb..b', '................'] },
        finishes: { b: 'board:#a47755' },
      },
    ],
  ],
} satisfies StreetStudy
