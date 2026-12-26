import { yawOf } from '../streetPlan'
import type { BuildingDetail } from './types'

// The Rock, on the east corner of Blinco Grove. The proprietor's exterior
// view shows the dark gable timbers, pale walls and hanging sign. Use
// plain lettering only. Truss dimensions and sign positions are estimates.
// https://www.greeneking.co.uk/pubs/cambridgeshire/rock
// https://www.geograph.org.uk/photo/4046361
// The three gable roofs and both elevations are in regional/streets/w766248716.
export default {
  id: 'w172294607',
  name: 'The Rock',
  view: [1994.9, 1815.98, 1998.35, 1827.36, 3.94],
  extra(k, { points: p }) {
    const timber = '#383534'
    const iron = 'metal:#323433'
    const gold = '#ead5a2'
    function truss(x: number, w: number, base: number, rise: number) {
      const half = w / 2
      const pitch = Math.atan2(rise, half)
      k.box(x, base - 0.025, 0.118, w + 0.041, 0.156, 0.161, timber)
      k.box(x, base + rise / 2 - 0.05, 0.106, 0.128, rise - 0.03, 0.143, timber)
      for (const side of [-1, 1]) {
        k.box(
          x + (side * half) / 2,
          base + rise / 2 - 0.064,
          0.146,
          Math.hypot(half, rise),
          0.159,
          0.16,
          timber,
          0,
          0,
          -side * pitch
        )
        k.box(x + side * half * 0.45, base + rise * 0.25, 0.109, 0.099, rise * 0.49, 0.131, timber)
        k.box(
          x + side * half * 0.233,
          base + rise * 0.257,
          0.114,
          Math.hypot(half * 0.39, rise * 0.424),
          0.093,
          0.12,
          timber,
          0,
          0,
          -side * Math.atan2(rise * 0.424, half * 0.39)
        )
      }
    }
    k.at(p[3][0], 0, p[3][1], yawOf(p[3], p[4]), () => {
      truss(2.55, 4.46, 5.78, 2.13)
      truss(10.87, 4.46, 5.78, 2.13)
      const centre = 6.706
      k.box(centre, 2.853, 0.136, 3.724, 0.609, 0.193, iron)
      for (const y of [2.594, 3.111]) k.box(centre, y, 0.241, 3.623, 0.029, 0.022, gold)
      k.sign(centre, 2.856, 0.25, 2.986, 0.412, 'THE ROCK', 'transparent', '#f5ecdd', 0, {
        font: 'Georgia,serif',
        weight: 600,
        tracking: 0.109,
      })
      for (const s of [-1, 1]) k.box(centre + s * 1.154, 1.305, 0.094, 0.154, 2.547, 0.184, iron)
    })
    k.at(p[4][0], 0, p[4][1], yawOf(p[4], p[5]), () => {
      truss(13.38, 4.68, 4.9, 1.94)
      // A two-sided blade on the Blinco return, above the footway.
      const x = 0.633
      k.box(x, 4.441, 0.779, 0.067, 0.082, 1.61, iron)
      k.box(x, 4.642, 0.385, 0.049, 0.05, 0.927, iron, 0.552)
      for (const z of [0.587, 1.31]) k.box(x, 4.308, z, 0.044, 0.302, 0.044, iron)
      k.box(x, 3.596, 0.953, 0.114, 1.202, 1.073, iron)
      for (const s of [-1, 1]) {
        for (const y of [3.117, 4.071]) k.box(x + s * 0.063, y, 0.953, 0.023, 0.031, 0.94, gold)
        for (const [i, word] of ['THE', 'ROCK'].entries())
          k.sign(
            x + s * 0.071,
            3.731 - i * 0.258,
            0.953,
            i ? 0.854 : 0.572,
            0.205,
            word,
            'transparent',
            gold,
            (s * Math.PI) / 2,
            { font: 'Georgia,serif', weight: 600 }
          )
      }
    })
  },
} satisfies BuildingDetail
