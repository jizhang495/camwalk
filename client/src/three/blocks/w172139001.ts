import type { BuildingDetail } from './types'
import { luardForm, luardRoad, chimney, hood } from './luardRoad'

const form = { eaves: 6.2, roofRise: 2.1, wall: 'brick:#ab604c', roof: 'plain:#795146' }

export default {
  id: 'w172139001',
  name: 'Luard Road eastern gabled bay',
  partOf: 'w172138970',
  view: [1394, 2220.7, 1390, 2208.84, 3.45],
  ...luardForm(form),
  mass(k, b) {
    const { point: p, wall, roof, ridge, crest } = luardRoad(k, b, form)
    const bay = wall(2, 3, {
      gable: 8.07,
      trim: '#ede1ca',
      windows: [
        [1.47, 0.87, 2.3, 1.95, 3],
        [1.47, 3.83, 2.18, 1.78, 3],
      ],
      more(w) {
        k.box(w / 2, 3.22, 0.035, w, 0.64, 0.1, 'slate:#d5856a')
        k.box(w / 2, 6.82, 0.06, 0.42, 0.45, 0.16, 'stone:#bca188')
      },
    })
    wall(0, 1, { pipe: 0.33 })
    wall(1, 2)
    wall(3, 4)
    wall(4, 5, {
      door: [1.48, 0.13, '#3f5957'],
      windows: [
        [1.54, 3.93, 1.56, 1.54, 2],
        [4.72, 0.93, 2.48, 1.8, 3],
        [4.72, 3.79, 2.48, 1.67, 3],
      ],
      pipe: 6.51,
      more() {
        // Carved keystone at the entrance. The lettering is omitted at this scale.
        for (const s of [-1, 1]) k.box(1.48 + s * 0.72, 1.41, 0.066, 0.19, 2.42, 0.17, 'stone:#dabfa0')
        k.box(1.48, 2.67, 0.07, 1.77, 0.2, 0.21, 'stone:#e2d2b6')
        k.box(1.48, 2.73, 0.133, 0.36, 0.38, 0.16, 'portland:#ecd9b6')
        hood(k, 1.48, 2.97, 2.21, form.roof, 0.33)
        chimney(k, 5.78, -4.08, 6, 9.05)
      },
    })
    const east = wall(5, 5.76, {
      gable: crest,
      windows: [
        [2.93, 1.15, 1.51, 1.56, 2],
        [2.93, 4.03, 1.51, 1.41, 2],
        [6.7, 3.68, 1.04, 1.71, 1],
        [4.33, 6.45, 0.77, 0.93, 1, 'plain'],
      ],
    })
    const west = wall(13, 14, {
      gable: crest,
      windows: [
        [2.17, 1.18, 1.73, 1.53, 2],
        [2.17, 3.9, 1.73, 1.54, 2],
        [5.9, 1.68, 1.04, 0.94, 1],
      ],
    })
    // Close the taller side gables above the narrower service wing.
    wall(5.76, 12, { from: 5.37 })
    const lower = { h: 5.43 }
    wall(5.76, 6, { ...lower, windows: [[1.5, 1.48, 1.13, 0.91, 2]] })
    wall(6, 7, lower)
    wall(7, 8, lower)
    wall(8, 9, {
      ...lower,
      door: [1, -0.085, '#714e34'],
      windows: [
        [2.37, 1.18, 0.83, 1.14, 1],
        [1.59, 3.32, 1.94, 1.66, 2],
      ],
    })
    wall(9, 10, lower)
    wall(10, 11, {
      ...lower,
      windows: [
        [1.64, 0.87, 2.13, 1.57, 3],
        [1.64, 3.34, 2.13, 1.57, 3],
      ],
    })
    wall(11, 12, {
      ...lower,
      pipe: 0.38,
      windows: [
        [2, 1.22, 1.3, 1.14, 2],
        [3.78, 3.44, 1.21, 1.36, 2],
      ],
    })
    wall(12, 13, {
      windows: [
        [1.91, 0.98, 2.05, 1.65, 2],
        [1.91, 3.77, 2.05, 1.65, 2],
      ],
    })
    const spine: typeof west = [west[0] * 0.76 + east[0] * 0.24, crest, west[2] * 0.76 + east[2] * 0.24]
    roof(0, 1, spine, west)
    roof(1, 2, bay, spine)
    roof(3, 4, spine, bay)
    roof(4, 5, east, spine)
    roof(5.76, 12, east)
    roof(12, 13, west, east)
    ridge(west, east)
    ridge(bay, spine)
    const low = (i: number) => p(i, lower.h)
    const back = p(10.02, 7.09, 2.52)
    for (const [a, c] of [
      [5.76, 6],
      [6, 7],
      [7, 8],
      [8, 9],
      [9, 10],
      [10, 11],
      [11, 12],
      [12, 5.76],
    ])
      roof(low(a), low(c), back)
    return true
  },
} satisfies BuildingDetail
