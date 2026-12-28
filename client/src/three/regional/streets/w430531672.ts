import type { StreetStudy } from '../streetStudies'

// Shop on the north-west edge of the Newnham Road filling station.
// https://www.geograph.org.uk/photo/4631168 (Hugh Venables, 14 August 2015)
// https://find.shell.com/gb/fuel/10019209-shell-co-op-newnham/en_GB
// OSM forecourt alignment, EA 2022 flat roof. Estimated service doors
// and vents. The canopy, fascia and apron belong to places/newnhamGarage.
const shop = {
  deep: 0.12,
  sill: 0.05,
  screen: { deep: 0.54, frame: '#363836', glass: 'glass:#2c3639', fullHeight: true },
}
export default {
  blocks: [
    [
      'w206376725',
      'store',
      {
        front: 0,
        eaves: 3.6,
        ridge: 3.6,
        wall: 'painted:#ecece6',
        parapet: 0.21,
        frame: '#4a5051',
        trim: '#f3e9d2',
        cover: 'felt:#7d7d78',
        walls: { 0: ['.Ds.XX'], 1: ['DXX'], 3: ['.L..'], 5: ['.Ls...L'], 6: ['.sL'] },
        widths: { 0: [0.5, 1.5, 2.1, 1.2, 3.15, 3.15] },
        sizes: { s: [1.05, 1.05, 2] },
        recesses: { 0: shop, 1: shop },
        bands: [[0.04, 0.2, 'board:#727275']],
        door: '#515d60',
        canopy: 'none',
        plant: [
          [3.3, 4.2, 1.64, 1.21, 0.84],
          [6.01, 4.2, 1.42, 1.14, 0.67],
        ],
      },
    ],
  ],
} satisfies StreetStudy
