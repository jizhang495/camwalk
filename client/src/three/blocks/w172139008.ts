import type { BuildingDetail } from './types'
import { luardForm, luardRoad, bay, chimney, hood } from './luardRoad'

const form = { eaves: 6.34, roofRise: 3.06, wall: 'render:#f2e7c9', roof: 'plain:#ae674d' }

export default {
  id: 'w172139008',
  name: 'Luard Road twin hips',
  partOf: 'w172138970',
  view: [1281.1, 2265.5, 1276.25, 2249.4, 3.8],
  ...luardForm(form),
  mass(k, b) {
    const { wall, point: p, roof, ridge, crest } = luardRoad(k, b, form)
    const plaster = 'paintedStock:#eee4ce'
    const brick = 'brick:#9c5842'
    // Existing front and rear in the 2014 survey. The later gables in
    // the application are a proposal whose construction is unconfirmed.
    wall(0, 1, {
      pipe: 0.18,
      door: [8.04, 0.076, '#614136'],
      windows: [
        [1.28, 0.76, 1.54, 1.97, 3],
        [1.28, 3.92, 1.36, 1.5, 2],
        [8.04, 4.22, 1.19, 1.31, 2, 'plain'],
      ],
      more() {
        bay(k, 4.63, 3.94, 0.82, 2.86, plaster, 3)
        bay(k, 4.63, 3.94, 3.94, 5.76, plaster, 3)
        k.box(4.63, 3.41, 0.018, 3.47, 0.98, 0.26, plaster)
        hood(k, 4.63, 5.94, 4.07, form.roof, 0.36)
        hood(k, 1.32, 2.96, 2.56, form.roof)
        // A brick stair tower sits over the entrance behind the porch.
        for (const s of [-1, 1]) k.box(8.04 + s * 0.925, 4.85, 0.044, 0.56, 3.58, 0.14, 'brick:#c8826a')
        k.box(8.04, 3.52, 0.042, 1.31, 1.06, 0.123, 'brick:#c8826a')
        k.box(8.04, 6.11, 0.041, 1.31, 1.09, 0.127, 'brick:#c8826a')
        k.box(8.04, 6.68, 0.038, 2.5, 0.14, 0.24, 'stone:#e2d4bf')
        hood(k, 8.03, 2.64, 2.81, form.roof, 0.63)
        chimney(k, 2.46, -3.63, 6.12, 9.31)
        chimney(k, 2.57, -7.06, 6.11, 9.02)
      },
    })
    wall(1, 2, {
      windows: [
        [2.41, 1.07, 1.41, 1.55, 2],
        [4.93, 2.3, 0.82, 1.6, 1],
      ],
    })
    wall(2, 3, {
      pipe: 4.83,
      windows: [
        [2.34, 0.9, 2.46, 1.82, 3],
        [2.34, 4.15, 2.42, 1.38, 3],
      ],
    })
    wall(3, 4, {
      pipe: 8.97,
      windows: [
        [2.61, 1.23, 1.47, 1.43, 2],
        [6.63, 1.23, 2.32, 1.43, 3],
        [2.61, 3.95, 1.86, 1.63, 2],
        [6.63, 3.95, 1.92, 1.63, 2],
      ],
      more() {
        chimney(k, 4.25, -1.57, 6.08, 9.42)
      },
    })
    wall(4, 5, {
      lower: [0.65, brick],
      windows: [
        [1.67, 1.07, 2.27, 1.42, 3],
        [1.67, 4.21, 2.23, 1.34, 3],
        [4.6, 4.21, 2.14, 1.34, 3],
        [6.87, 4.21, 0.98, 1.34, 2],
        [4.25, 0.4, 1.38, 2.21, 2],
        [7.25, 0.4, 1.38, 2.21, 2],
      ],
      door: [5.75, -0.13, '#f6f4ea'],
      more() {
        hood(k, 5.75, 2.82, 5.2, form.roof)
      },
    })
    wall(5, 6, {
      windows: [
        [1.63, 1.15, 1.84, 1.36, 2],
        [2.99, 4.13, 1.58, 1.36, 2],
      ],
    })
    wall(6, 7, {
      windows: [
        [2.91, 0.85, 3.19, 1.83, 4],
        [2.91, 4.05, 3.19, 1.45, 4],
      ],
    })
    wall(7, 8, {
      pipe: 0.35,
      windows: [
        [1.93, 1.1, 1.89, 1.57, 2],
        [4.97, 0.81, 2.33, 1.86, 3],
        [8.73, 0.81, 3.02, 1.86, 4],
        [1.93, 3.99, 1.89, 1.53, 2],
        [5.42, 3.94, 2.37, 1.67, 3],
      ],
      more() {
        hood(k, 8.75, 2.94, 3.72, form.roof, 0.48)
      },
    })
    const nose = p(0.495, 8.79, 4.48),
      tail = p(0.495, 8.79, 6.48)
    const valley = p(0.81, 7.75, 8.62),
      peak = p(4.5, crest, 4.59)
    roof(0, 1, nose)
    roof(1, 2, tail, nose)
    roof(2, valley, tail)
    roof(6, valley, tail)
    roof(6, 7, tail)
    roof(7, 0, nose, tail)
    roof(2, 3, peak)
    roof(3, 4, peak)
    roof(4, 5, peak)
    roof(5, 6, peak)
    roof(6, valley, peak)
    roof(2, valley, peak)
    ridge(nose, tail)
    for (const c of [0, 1]) ridge(c, nose)
    for (const c of [3, 4, 5]) ridge(c, peak)
    ridge(7, tail)
    ridge(peak, valley)
    ridge(valley, tail)

    return true
  },
} satisfies BuildingDetail
