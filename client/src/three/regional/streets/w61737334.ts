import type { StreetStudy } from '../streetStudies'

// The sports ground and the two outlying ranges along the footpath
// from Grange Drive. OSM and EA 1 m regional heights at b4224293.
// The John Marks Pavilion opened in 2013. Its long north side faces
// the cricket pitch w29205442. The south approach is from w26801452.
// https://www.girton.cam.ac.uk/sports-facilities
// https://www.girton.cam.ac.uk/sites/default/files/2023-09/_NewVisitormap.pdf
// AccessAble describes double main doors and separate changing doors.
// https://www.accessable.co.uk/girton-college/access-guides/sports-pavilion
// Checked 26 Dec 2026. Cladding, glazing pattern and roof ends estimated.
// The Grange outbuildings are unnamed. Their uses, openings and colours
// are uncertain. The small eastern shed has no reliable height fit.
export default {
  blocks: [
    [
      'w1369118296',
      'store',
      {
        front: 0,
        roof: 'hip',
        eaves: 3.5,
        ridge: 5.6,
        overhang: 0.46,
        wall: 'plank:#967452',
        cover: 'zinc:#636865',
        trim: '#494e4d',
        gutter: '#454a4b',
        frame: '#3e4644',
        door: '#49574d',
        glazing: 'top',
        canopy: 'slab',
        walls: { 0: ['dswDwsd'], 1: ['.ss.s'], 2: ['.WXXXW.'], 3: ['.ws.w'] },
        sizes: { D: [1.7, 2.35, 2], d: [0.99, 2.09, 1], s: [0.88, 0.5, 2], W: [1.88, 1.72, 3] },
        bands: [[0.23, 0.43, 'brick:#8f5d49']],
      },
    ],
    [
      'w488878396',
      'store',
      {
        front: 0,
        eaves: 4.8,
        ridge: 9.7,
        roof: 'gable',
        wall: 'brick:#9f6952',
        trim: '#56483c',
        cover: 'plain:#714636',
        door: '#39463e',
        frame: '#ddd5c5',
        glazing: 'bars',
        overhang: 0.22,
        walls: { 0: ['wLswL'], 1: ['.n.', '.w.'], 2: ['s.s.s'], 3: ['.n.', '.L.'] },
        widths: { 0: [1, 1.4, 0.65, 1, 1.4] },
        sizes: { L: [2.5, 3.3, 0], n: [0.62, 1.1, 1] },
        head: 2.85,
        bands: [[4.44, 0.14, 'brick:#733f32']],
      },
    ],
    [
      'w488878397',
      'store',
      {
        front: 0,
        eaves: 2.45,
        ridge: 3.2,
        roof: 'mono',
        wall: 'plank:#776553',
        cover: 'felt:#595c57',
        trim: '#4a433b',
        door: '#4a5545',
        walls: { 0: ['LsL'], 3: ['s.'] },
      },
    ],
  ],
} satisfies StreetStudy
