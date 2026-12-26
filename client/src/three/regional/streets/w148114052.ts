import type { StreetStudy } from '../streetStudies'

// John Hammond Science Education Centre beside the new dining hall.
// OSM (16 December 2026), Homerton site plan 2024.1 and EA 3.6–5.8 m.
// Low hipped roof, window rhythm, cladding and door positions estimated.
// https://www.homerton.cam.ac.uk/sites/default/files/2025-02/homerton_site_plan_2025.pdf
export default {
  blocks: [
    [
      'w148113998',
      'store',
      {
        front: 2,
        eaves: 3.6,
        ridge: 5.8,
        roof: 'hip',
        crown: 6.4,
        cover: 'zinc:#737f7d',
        wall: 'brick:#bb8463',
        frame: '#e1e5db',
        trim: '#5f625d',
        sill: '#d0c7ba',
        walls: { 0: ['Ww'], 1: ['wDw'], 2: ['WWWgWWW'], 3: ['WWWssWWW'], 4: ['WWsW.WsWW'], 5: ['L.WW'] },
        sizes: { W: [2.37, 1.72, 3] },
        glazing: 'top',
        canopy: 'slab',
        paths: false,
      },
    ],
  ],
} satisfies StreetStudy
