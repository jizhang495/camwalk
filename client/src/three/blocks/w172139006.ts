import type { BuildingDetail } from './types'
import { luardForm, luardRoad, bay, chimney, hood } from './luardRoad'

const form = { eaves: 5.76, roofRise: 2.84, wall: 'brick:#a45540', roof: 'plain:#8c503d' }

export default {
  id: 'w172139006',
  name: 'Luard Road red brick bay',
  partOf: 'w172138970',
  view: [1379.5, 2226.87, 1372.45, 2216.5, 3.35],
  ...luardForm(form),
  mass(k, b) {
    const { point: p, wall, roof, ridge, crest } = luardRoad(k, b, form)
    const gable = wall(0, 1, {
      gable: crest,
      windows: [
        [5.38, 0.95, 1.02, 1.65, 1, 'sash'],
        [5.38, 3.72, 1.02, 1.56, 1, 'sash'],
      ],
      more() {
        k.box(2.35, 2.99, 0.018, 3.51, 5.64, 0.046, 'brick:#cf836d')
        bay(k, 2.35, 3.43, 0.88, 2.62, 'brick:#d0806e', 1)
        bay(k, 2.35, 3.43, 3.61, 5.44, 'brick:#d0806e', 1)
        hood(k, 2.35, 5.56, 3.98, form.roof, 0.75)
        for (const y of [2.68, 5.37]) k.box(5.38, y, 0.04, 1.36, 0.18, 0.15, 'stone:#dfcdb2')
        chimney(k, 0.6, -4.56, 5.57, 9.37)
      },
    })
    wall(1, 2)
    wall(2, 3, {
      door: [1.06, 0.14, '#1f3336'],
      pipe: 1.93,
      windows: [[1.04, 3.5, 1.14, 1.8, 1, 'sash']],
      more(w) {
        hood(k, w / 2, 2.72, w + 0.15, form.roof, 0.52)
      },
    })
    wall(3, 4, {
      pipe: 0.46,
      windows: [
        [2.68, 1.1, 1.28, 1.52, 1, 'sash'],
        [4.92, 2.26, 1.18, 2.21, 1, 'sash'],
        [7.68, 0.94, 1.49, 1.65, 2],
        [7.68, 3.76, 1.53, 1.51, 2],
      ],
    })
    wall(4, 5, {
      windows: [
        [1.6, 1.2, 1.44, 1.22, 2],
        [1.6, 3.64, 1.51, 1.6, 2],
      ],
    })
    wall(5, 6, {
      pipe: 11.48,
      windows: [
        [1.43, 1.18, 1.45, 1.28, 2],
        [4.99, 1.32, 1.1, 1.16, 2],
        [8.8, 0.85, 2.48, 1.68, 3],
        [1.43, 3.69, 1.45, 1.51, 2],
        [7.39, 3.69, 1.53, 1.51, 2],
        [10.26, 3.69, 1.53, 1.51, 2],
      ],
    })
    const rear = wall(6, 7, {
      gable: 7.78,
      windows: [
        [1.42, 0.95, 1.93, 1.69, 3],
        [1.42, 3.66, 1.93, 1.52, 2],
        [3.74, 3.66, 1.49, 1.52, 2],
      ],
      door: [3.76, -0.28, '#5f493b'],
    })
    wall(7, 8, {
      windows: [
        [2.3, 1.14, 1.94, 1.33, 3],
        [5.22, 1.55, 1.31, 0.8, 2],
        [4.65, 3.7, 2.21, 1.49, 3],
      ],
    })
    wall(8, 9, {
      pipe: 6.44,
      windows: [
        [1.19, 1.12, 1.26, 1.53, 2],
        [4.47, 0.77, 2.93, 1.92, 4],
        [1.19, 3.68, 1.26, 1.61, 2],
        [4.47, 3.64, 2.36, 1.66, 3],
      ],
    })
    wall(9, 0, {
      windows: [
        [3.69, 1.09, 1.74, 1.48, 2],
        [3.69, 3.74, 1.74, 1.48, 2],
        [7.44, 1.53, 0.97, 1.1, 1],
        [11.45, 3.99, 1.05, 1.34, 1],
      ],
    })
    // Tall cross ridge above the bay and an offset, narrower garden range.
    const centre = p(0.5, crest, 6.8),
      hip = p(0.5, 8.31, 10.9),
      join = p(6.5, 7.78, 9.13)
    roof(1, 2, centre, gable)
    roof(2, 3, centre)
    roof(3, 4, hip, centre)
    roof(4, 5, join)
    roof(5, 6, rear, join)
    roof(7, 8, join, rear)
    roof(8, 4, join)
    roof(4, 8, hip)
    roof(8, 9, hip)
    roof(9, 0, gable, centre, hip)
    ridge(gable, centre)
    ridge(centre, hip)
    ridge(join, rear)
    return true
  },
} satisfies BuildingDetail
