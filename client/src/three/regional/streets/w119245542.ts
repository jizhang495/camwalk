import type { StreetStudy } from '../streetStudies'

// Corn Store at Gravel Hill. OSM b4224293 puts the private service yard
// against edge 3. EA lidar, 11 December 2019, finds the opposite eave on 1.
// Estimate the corrugated covering, vent rhythm, blockwork base and doors.
// The farm moved out in 1997 (Cambridge Estates Division, About the Farm).
// The observed use of the yard today is unknown.
export default {
  blocks: [
    [
      'w119245548',
      'store',
      {
        front: 3,
        roof: 'gable',
        ridges: 'along',
        eaves: 4.3,
        ridge: 7.1,
        wall: 'zinc:#84857a',
        cover: 'zinc:#787c7c',
        trim: '#605e52',
        frame: '#4a4b45',
        gutter: '#363834',
        piers: 0.12,
        bands: [[0.55, 1.1, 'gault:#a08d6c']],
        garageDoor: '#585d54',
        door: '#444942',
        sizes: { s: [1.6, 0.52, 3] },
        head: 3.6,
        walls: { 0: ['.Gs'], 1: ['s.s.s.s.s.s'], 2: ['.L.'], 3: ['Gsd..GG..sG'] },
        widths: { 3: [1.6, 1, 0.78, 1, 1, 1.8, 1.8, 1, 1, 1, 1.6] },
      },
    ],
  ],
} satisfies StreetStudy
