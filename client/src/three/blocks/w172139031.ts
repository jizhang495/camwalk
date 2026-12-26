import type { BuildingDetail } from './types'
import { luardForm, luardRoad, bay, chimney, hood, linkDoor } from './luardRoad'

const form = { eaves: 5.67, roofRise: 3, wall: 'brick:#995341', roof: 'plain:#8a503d' }

export default {
  id: 'w172139031',
  name: 'Luard Road cycle link gable',
  partOf: 'w172138970',
  view: [1220.4, 2273.1, 1220.15, 2256.4, 3.55],
  ...luardForm(form),
  mass(k, b) {
    const { wall, point: p, crest, roof, ridge } = luardRoad(k, b, form)
    // The neighbour at the cycle link has its own wall along edge 9.
    // Keep both ends of our lower west link tight to that party line.
    const link = { h: 2.84 }
    wall(0, 1, {
      ...link,
      more(w) {
        linkDoor(k, w)
      },
    })
    wall(8, 9, { ...link, windows: [[1.55, 1.21, 1.89, 1.08, 2]] })
    wall(8, 1, { from: 2.79 })
    roof(...[0, 1, 8, 9].map((i) => p(i, link.h)))
    wall(1, 2, { pipe: 2.89, windows: [[1.12, 3.75, 1.27, 1.46, 2]] })
    const render = 'dash:#e6decf'
    const gable = wall(2, 3, {
      gable: 8.3,
      finish: render,
      windows: [
        [2.47, 0.85, 2.71, 1.7, 4],
        [2.47, 3.59, 2.4, 1.68, 3],
        [2.47, 5.97, 1.18, 1.03, 2, 'plain'],
      ],
      more(w) {
        for (const h of [2.65, 5.35]) k.box(w / 2, h, 0.03, 2.97, 0.123, 0.16, 'stone:#e4d9c6')
      },
    })
    wall(3, 4)
    wall(4, 5, {
      pipe: 5.53,
      door: [1.1, 0.012, '#32483f'],
      windows: [
        [1.1, 3.84, 1.44, 1.47, 2],
        [3.83, 3.56, 2.28, 1.75, 3],
      ],
      more() {
        hood(k, 1.1, 2.65, 2.11, form.roof, 0.44)
        bay(k, 3.83, 2.89, 0.82, 2.55, 'brick:#ba6855')
        hood(k, 3.83, 2.66, 3.04, form.roof, 0.45)
        chimney(k, 0.69, -4.43, 5.42, 9.26)
      },
    })
    wall(5, 6, {
      windows: [
        [2, 1.26, 1.51, 1.21, 2],
        [4.33, 2.36, 1.06, 1.73, 1],
        [6.44, 0.91, 1.92, 1.62, 2],
        [6.44, 3.65, 1.74, 1.59, 2],
      ],
    })
    wall(6, 7, {
      pipe: 0.32,
      door: [6.01, -0.165, '#f1e7d3'],
      windows: [
        [2.39, 0.83, 2.79, 1.71, 4],
        [4.57, 1.39, 0.93, 1.11, 1],
        [8.18, 0.98, 2.15, 1.53, 3],
        [2.39, 3.67, 2.49, 1.57, 3],
        [5.24, 3.84, 1.48, 1.32, 2],
        [8.18, 3.67, 2.19, 1.57, 3],
      ],
    })
    wall(7, 8)
    const left = p(2.5, 8.3, 6.24),
      centre = p(4.46, crest, 4.09)
    roof(1, 2, gable, left)
    roof(3, 4, left, gable)
    roof(4, 5, centre, left)
    roof(5, 6, centre)
    roof(6, 7, left, centre)
    roof(7, 8, left)
    roof(8, 1, left)
    ridge(gable, left)
    ridge(left, centre)
    ridge(5, centre)
    ridge(6, centre)
    ridge(7, left)

    return true
  },
} satisfies BuildingDetail
